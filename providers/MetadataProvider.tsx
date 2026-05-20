"use client";
import {
  createContext,
  useContext,
  useCallback,
  useRef,
  useMemo,
  useEffect,
} from "react";

interface MetadataContextValue {
  getTitle: () => string;
  getDescription: () => string;
  setMetadata: (title: string, description: string) => void;
  resetMetadata: () => void;
}

const MetadataContext = createContext<MetadataContextValue | undefined>(
  undefined,
);

const DEFAULT_TITLE = "هانیل";
const DEFAULT_DESCRIPTION =
  "پلتفرمی نوین و جامع برای زنان است که بستری برای ارتقای سبک زندگی، ایفای نقش‌های اجتماعی و اشتغال منعطف را فراهم می‌کند.";

export function MetadataProvider({ children }: { children: React.ReactNode }) {
  const titleRef = useRef(DEFAULT_TITLE);
  const descriptionRef = useRef(DEFAULT_DESCRIPTION);

  useEffect(() => {
    document.title = DEFAULT_TITLE;
    titleRef.current = DEFAULT_TITLE;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", DEFAULT_DESCRIPTION);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = DEFAULT_DESCRIPTION;
      document.head.appendChild(meta);
    }
    descriptionRef.current = DEFAULT_DESCRIPTION;
  }, []);

  const setMetadata = useCallback(
    (newTitle: string, newDescription: string) => {
      const changed =
        titleRef.current !== newTitle ||
        descriptionRef.current !== newDescription;

      if (changed) {
        titleRef.current = newTitle;
        descriptionRef.current = newDescription;

        // Update document head immediately
        document.title = newTitle;
        const metaDescription = document.querySelector(
          'meta[name="description"]',
        );
        if (metaDescription) {
          metaDescription.setAttribute("content", newDescription);
        } else {
          const meta = document.createElement("meta");
          meta.name = "description";
          meta.content = newDescription;
          document.head.appendChild(meta);
        }
      }
    },
    [],
  );

  const resetMetadata = useCallback(() => {
    setMetadata(DEFAULT_TITLE, DEFAULT_DESCRIPTION);
  }, [setMetadata]);

  const getTitle = useCallback(() => titleRef.current, []);
  const getDescription = useCallback(() => descriptionRef.current, []);

  const value = useMemo(
    () => ({ getTitle, getDescription, setMetadata, resetMetadata }),
    [getTitle, getDescription, setMetadata, resetMetadata],
  );

  return (
    <MetadataContext.Provider value={value}>
      {children}
    </MetadataContext.Provider>
  );
}

export function useMetadata() {
  const context = useContext(MetadataContext);
  if (context === undefined) {
    throw new Error("useMetadata must be used within a MetadataProvider");
  }
  return context;
}
