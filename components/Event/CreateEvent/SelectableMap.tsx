"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MapComponent, MapTypes } from "@neshan-maps-platform/mapbox-gl-react";
import nmp_mapboxgl from "@neshan-maps-platform/mapbox-gl";
import type { LngLatLike } from "mapbox-gl";
import { LatLngTuple, toLatLngTuple } from "@/types/geo";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface SelectableMapProps {
  initialPosition?: LatLngTuple | null;
  onSelect?: (pos: LatLngTuple) => void;
  zoom?: number;
  label?: string;
  className?: string;
  /** نقشه بدون کلیک و جابه‌جایی مارکر (مثلاً در صفحهٔ عمومی رویداد) */
  readOnly?: boolean;
  /**
   * روی عرض کم‌تر از ۷۶۸px با کلیک روی نقشه یا مارکر، دیالوگ مسیریابی باز می‌شود.
   */
  directionsOnMapClick?: boolean;
}

function isMobileViewport() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 768px)").matches;
}

export default function SelectableMap({
  initialPosition = null,
  onSelect,
  zoom = 13,
  label,
  className,
  readOnly = false,
  directionsOnMapClick = false,
}: SelectableMapProps) {
  const [position, setPosition] = useState<LatLngTuple | null>(initialPosition);
  const [mapInstance, setMapInstance] = useState<any>(null);
  const [navOpen, setNavOpen] = useState(false);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const markerNavCleanupRef = useRef<(() => void) | null>(null);

  const mapKey =
    process.env.NEXT_PUBLIC_NESHAN_MAP_KEY ||
    "web.59e10d7e10b046dc895e02bd01397434";

  const center = useMemo<LatLngTuple>(
    () => position ?? [35.6892, 51.389],
    [position],
  );

  const setPositionAndNotify = useCallback(
    (next: LatLngTuple) => {
      setPosition(next);
      onSelect?.(next);
    },
    [onSelect],
  );

  useEffect(() => {
    const next = toLatLngTuple(initialPosition);
    if (next) setPosition(next);
  }, [initialPosition]);

  useEffect(() => {
    if (readOnly) return;
    const map = mapInstance;
    if (!map) return;

    const onClick = (e: any) => {
      const next: LatLngTuple = [e.lngLat.lat, e.lngLat.lng];
      setPositionAndNotify(next);
    };

    map.on("click", onClick);
    return () => {
      map.off("click", onClick);
    };
  }, [setPositionAndNotify, readOnly, mapInstance]);

  useEffect(() => {
    if (!readOnly || !directionsOnMapClick) return;
    const map = mapInstance;
    if (!map) return;

    const onMapClick = () => {
      if (!position || !isMobileViewport()) return;
      setNavOpen(true);
    };

    map.on("click", onMapClick);
    return () => {
      map.off("click", onMapClick);
    };
  }, [readOnly, directionsOnMapClick, position, mapInstance]);

  useEffect(() => {
    const map = mapInstance;
    if (!map) return;

    markerNavCleanupRef.current?.();
    markerNavCleanupRef.current = null;

    // Ensure there is a marker only when we have a position
    if (!position) {
      markerRef.current?.remove();
      markerRef.current = null;
      return;
    }

    const lngLat: LngLatLike = { lng: position[1], lat: position[0] };

    if (!markerRef.current) {
      const el = document.createElement("div");
      el.style.width = "40px";
      el.style.height = "60px";
      el.style.backgroundImage = "url(/images/Marker.png)";
      el.style.backgroundSize = "contain";
      el.style.backgroundRepeat = "no-repeat";
      el.style.backgroundPosition = "center";

      const marker = new nmp_mapboxgl.Marker({
        element: el,
        draggable: !readOnly,
      })
        .setLngLat(lngLat)
        .addTo(map);

      if (!readOnly) {
        marker.on("dragend", () => {
          const p = marker.getLngLat();
          setPositionAndNotify([p.lat, p.lng]);
        });
      }

      markerRef.current = marker;
    } else {
      markerRef.current.setLngLat(lngLat);
    }

    if (readOnly && directionsOnMapClick && markerRef.current) {
      const el = markerRef.current.getElement() as HTMLElement;
      const onMarkerClick = (e: Event) => {
        e.stopPropagation();
        if (!isMobileViewport()) return;
        setNavOpen(true);
      };
      el.style.cursor = "pointer";
      el.addEventListener("click", onMarkerClick);
      markerNavCleanupRef.current = () => {
        el.removeEventListener("click", onMarkerClick);
      };
    }

    return () => {
      markerNavCleanupRef.current?.();
      markerNavCleanupRef.current = null;
    };
  }, [
    position,
    setPositionAndNotify,
    readOnly,
    mapInstance,
    directionsOnMapClick,
  ]);

  const navLinks = useMemo(() => {
    if (!position) return null;
    const [lat, lng] = position;
    const enc = (n: number) => encodeURIComponent(String(n));
    return {
      google: `https://www.google.com/maps/dir/?api=1&destination=${enc(lat)},${enc(lng)}`,
      neshan: `https://neshan.org/maps/@${lat},${lng},15z`,
    };
  }, [position]);

  return (
    <div className={`w-full relative z-20`}>
      {label ? (
        <p className="text-Generic-Black font-medium text-sm mb-2">{label}</p>
      ) : null}
      <MapComponent
        options={{
          mapKey,
          mapType: MapTypes.neshanVector,
          center: { lat: center[0], lng: center[1] } as any,
          zoom,
        }}
        mapSetter={(map) => {
          mapRef.current = map;
          setMapInstance(map);
        }}
        className={`w-full rounded-lg ${className}`}
      />
      <Dialog open={navOpen} onOpenChange={setNavOpen} dir="rtl">
        <DialogContent className="sm:max-w-[360px]">
          <DialogHeader>
            <DialogTitle className="text-right">مسیریابی</DialogTitle>
          </DialogHeader>
          {navLinks ? (
            <nav className="flex flex-col gap-2 pt-2">
              <a
                href={navLinks.google}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border-Secondary px-4 py-3 text-center text-sm font-medium hover:bg-muted"
              >
                Google Maps
              </a>
              <a
                href={navLinks.neshan}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border-Secondary px-4 py-3 text-center text-sm font-medium hover:bg-muted"
              >
                نشان
              </a>
            </nav>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
