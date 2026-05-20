import { NextPage } from "next";
import { useState, useEffect, MouseEvent } from "react";
import { episode } from "@/types/course";
import IntroductionVideo from "./IntroductionVideo";
import ButtonForm from "../../reusableComponents/Button";
import RemoveIcon from "../../icons/RemoveIcon";

interface Props {
  courseTitle?: string;
  courseImage?: string;
  previewepisodes: episode[];
  onepisodeClick: (episodeId: episode) => void;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  selectedEpisode?: episode;
}

const PreviewCourseDrawer: NextPage<Props> = ({
  // courseTitle,
  // courseImage,
  previewepisodes,
  onepisodeClick,
  isOpen,
  onOpenChange,
  selectedEpisode,
}) => {
  const [open, setOpen] = useState(isOpen || false);
  const [selectedepisode, setSelectedepisode] = useState<episode | null>(
    selectedEpisode ?? null,
  );

  useEffect(() => {
    if (isOpen !== undefined) {
      setOpen(isOpen);
    }
  }, [isOpen]);
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      // Set the first episode as selected by default if available
      // if (previewepisodes && previewepisodes.length > 0 && !selectedepisode) {
      //   setSelectedepisode(previewepisodes[0]);
      // }
      if (!!selectedEpisode) {
        setSelectedepisode(selectedEpisode);
      }
    } else {
      document.body.style.overflow = "";
      // Reset selected episode when drawer closes
      setSelectedepisode(null);
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open, previewepisodes, selectedepisode, selectedEpisode]);

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (onOpenChange) {
      onOpenChange(newOpen);
    }
  };

  const handleepisodeClick = (episode: episode) => {
    setSelectedepisode(episode);
    if (episode._id) {
      onepisodeClick(episode);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-backdrop"
      onClick={() => handleOpenChange(false)}
    >
      <div
        className="md:m-auto max-w-[632px] md:top-0 md:bottom-0 md:max-h-[80vh]  bg-white rounded-t-2xl md:rounded-b-2xl w-full max-h-[100vh] overflow-y-auto animate-slide-up fixed bottom-0"
        style={{
          transform: open ? "translateY(0)" : "translateY(100%)",
          transition: "transform 0.3s ease-in-out",
        }}
        onClick={(e: MouseEvent) => e.stopPropagation()}
      >
        <div className="p-4 space-y-4">
          {/* Close button */}
          <div className="flex items-center justify-between  md:w-full md:sticky md:top-0 md:pt-2 md:bg-white md:z-20">
            <h2 className="text-xl font-bold flex-1">پیش‌نمایش دوره</h2>
            <button onClick={() => handleOpenChange(false)}>
              <RemoveIcon />
            </button>
          </div>

          {/* Course title */}
          <h3 className="text-Generic-Black text-base font-normal leading-[160%] mt-6 text-right">
            {selectedepisode?.title}
          </h3>

          {/* Main preview video/image */}
          <div className="relative rounded-lg overflow-hidden aspect-video w-full md:mx-auto md:max-w-[600px] max-h-[194px] md:max-h-[339px] mb-6">
            {selectedepisode ? (
              <IntroductionVideo url={selectedepisode.video} poster={""} />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <p>هیچ ویدیویی انتخاب نشده است</p>
              </div>
            )}
          </div>

          {/* episode title if selected */}

          {/* Preview sections title */}
          <h4 className="text-md font-semibold text-right flex ">
            <p>قسمت‌های پیش‌نمایش</p> :
          </h4>

          {/* Preview episodes list */}
          <div className="">
            {previewepisodes.map((episode) => (
              <div
                key={episode._id}
                className={`flex items-center border-b cursor-pointer first:pt-0 last:border-none py-2`}
                onClick={() => handleepisodeClick(episode)}
              >
                <div
                  className={`w-full text-Generic-Black hover:bg-gray-50 text-right text-ellipsis text-xs font-medium leading-[160%] p-3 rounded-lg ${
                    selectedepisode?._id === episode._id
                      ? "border-Primary-6 bg-Primary-1"
                      : ""
                  }`}
                >
                  {episode.title}
                </div>
                {/* <div className="w-16 h-12 relative rounded overflow-hidden">
                  {false ? (
                    <></>
                  ) : (
                    // <Image
                    //   src={episode.imageUrl}
                    //   alt={episode.title || ''}
                    //   fill
                    //   className="object-cover"
                    // />
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M8 5V19L19 12L8 5Z" fill="#666" />
                      </svg>
                    </div>
                  )}
                </div> */}
              </div>
            ))}
          </div>
          <div className="w-full mt-auto sticky left-0 bottom-0 pb-2 bg-white">
            {/* Exit button */}
            <ButtonForm
              className="w-full"
              type="border"
              onClick={() => handleOpenChange(false)}
            >
              خروج از حالت پیش نمایش
            </ButtonForm>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewCourseDrawer;
