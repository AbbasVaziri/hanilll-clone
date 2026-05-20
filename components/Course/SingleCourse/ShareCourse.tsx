import { useToast } from "@/components/hooks/useToast";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import Bale from "@/components/icons/Bale";
import Ita from "@/components/icons/Ita";
import Share from "@/components/icons/Share";
import Telegram from "@/components/icons/Telegram";
import Whatsapp from "@/components/icons/Whatsapp";
import ShareLink from "@/components/icons/ShareLink";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import BaleD from "@/components/icons/bale-d.svg";
import { buildBaleWebShareUrl } from "@/lib/baleWebShare";
import Image from "next/image";

interface Props {
  courseTitle: string;
  courseDescription?: string;
  desktop?: boolean;
}

const MAX_SHARE_DESCRIPTION_LENGTH = 140;

const normalizeText = (value?: string) =>
  (value ?? "").replace(/\s+/g, " ").trim();

const buildCourseShareText = (params: {
  courseTitle: string;
  courseDescription?: string;
  shareUrl: string;
  inviterName: string;
}) => {
  const description = normalizeText(params.courseDescription);
  const shortDescription =
    description.length > MAX_SHARE_DESCRIPTION_LENGTH
      ? `${description.slice(0, MAX_SHARE_DESCRIPTION_LENGTH - 1)}…`
      : description;

  return [
    "بپا این دوره رو از دست ندی!",
    `از طرف ${params.inviterName} دعوتی به دوره‌ی:`,
    params.courseTitle,
    shortDescription || "",
    params.shareUrl,
    "هانیل🩵| برای زندگی پرقدرت",
  ]
    .filter(Boolean)
    .join("\n");
};

const ShareCourse = ({ courseTitle, courseDescription, desktop }: Props) => {
  const { success: successToast, error: errorToast } = useToast();
  const { user } = useAuthSlice();

  const inviterName = normalizeText(
    `${user?.name ?? ""} ${user?.lastName ?? ""}`.trim() ||
      user?.displayName ||
      user?.userName ||
      "کاربر هانیل",
  );

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      successToast("لینک با موفقیت کپی شد!", { duration: 3000 });
    } catch (err) {
      errorToast("خطا در کپی لینک", {
        description: err instanceof Error ? err.message : String(err),
      });
    }
  };

  const getShareText = () =>
    buildCourseShareText({
      courseTitle,
      courseDescription,
      shareUrl: window.location.href,
      inviterName,
    });

  const shareButtons = [
    {
      Icon: Share,
      onClick: () =>
        navigator.share &&
        navigator.share({
          title: courseTitle,
          text: getShareText(),
          url: window.location.href,
        }),
    },
    {
      Icon: Whatsapp,
      onClick: () =>
        window.open(
          `https://wa.me/?text=${encodeURIComponent(getShareText())}`,
          "_blank",
        ),
    },
    {
      Icon: Telegram,
      onClick: () =>
        window.open(
          `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(getShareText().replace(window.location.href, "").trim())}`,
          "_blank",
        ),
    },
    {
      Icon: Ita,
      onClick: () =>
        window.open(
          `https://www.eitaa.com/share/url?url=${encodeURIComponent(window.location.href)}`,
          "_blank",
        ),
    },
    {
      Icon: Bale,
      name: "Bale",
      onClick: () =>
        window.open(
          buildBaleWebShareUrl(window.location.href, getShareText()),
          "_blank",
        ),
    },
  ];

  const containerClasses = desktop
    ? "md:rounded-3xl md:bg-white md:mt-6 flex flex-col gap-6 py-10 pb-8 px-9"
    : "rounded-t-4xl bg-white flex flex-col gap-6 px-4 pt-6 pb-10";

  return (
    <div className={containerClasses}>
      <div className="flex gap-2 items-center flex-row">
        <IntroductionIcon />
        <p className="text-Generic-Black text-lg font-medium leading-[110%]">
          اشتراک گذاری دوره
        </p>
      </div>
      <div
        className={`flex justify-between items-center gap-4 ${desktop ? "justify-end" : ""}`}
      >
        <div className={`flex gap-4 ${desktop ? "gap-6" : ""}`}>
          {shareButtons.map(({ Icon, onClick, name }, index) => (
            <button
              key={index}
              onClick={onClick}
              className="flex flex-col items-center gap-2 cursor-pointer"
            >
              <div className="w-6 h-6 lg:w-8 lg:h-8 flex items-center justify-center">
                {name === "Bale" ? (
                  <Image src={BaleD} alt="Bale" width={32} height={32} />
                ) : (
                  <Icon />
                )}
              </div>
            </button>
          ))}
        </div>
        <div>
          <button
            onClick={handleCopyLink}
            className={
              desktop
                ? "flex items-center gap-1 border border-Primary-6 rounded-lg text-Primary-6 text-sm h-10 w-[104px] justify-center cursor-pointer"
                : "flex items-center gap-1 border border-Primary-6 p-2 rounded-lg text-Primary-6 text-xs cursor-pointer"
            }
          >
            <ShareLink />
            کپی لینک
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareCourse;
