"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Star from "../icons/Star";
import Vuesax from "../icons/Vuesax";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import TextareaForm from "@/components/reusableComponents/Textarea";

import RateStar from "../icons/RateStar";
import Image from "next/image";
import ApiClient from "@/service/ApiService";
import { Comment as CommentType, userID } from "@/types/Comments";
import Undo from "../icons/Undo";
import { useToast } from "@/components/hooks/useToast";
import { useForm } from "react-hook-form";
import CheckMark from "../icons/CheckMark";
import Verify from "../icons/Verify";
import Close from "../icons/Close";
import { CookieValueTypes, getCookie } from "cookies-next";
import { usePathname, useRouter } from "next/navigation";

const formatRelativeTime = (timestamp: number): string => {
  const now = new Date();
  const commentDate = new Date(timestamp * 1000);

  const diffTime = now.getTime() - commentDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 7) {
    if (diffDays === 0) {
      return "امروز";
    } else if (diffDays === 1) {
      return "دیروز";
    } else if (diffDays === 2) {
      return "۲ روز پیش";
    } else if (diffDays === 3) {
      return "۳ روز پیش";
    } else if (diffDays === 4) {
      return "۴ روز پیش";
    } else if (diffDays === 5) {
      return "۵ روز پیش";
    } else if (diffDays === 6) {
      return "۶ روز پیش";
    } else {
      return "یک هفته پیش";
    }
  } else {
    return new Date(timestamp * 1000).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  }
};

export default function Comments({
  courseID,
  instructorID,
  episodeID,
  userRateProp,
  isIcon = true,
  setIsLoginModalOpen,
}: {
  courseID?: string;
  instructorID?: any;
  episodeID?: string;
  userRateProp?: number;
  isIcon?: boolean;
  setIsLoginModalOpen?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [replyText, setReplyText] = useState("");
  const [commentList, setCommentList] = useState<CommentType[]>([]);
  const [userRate, setUserRate] = useState(() => {
    return userRateProp || 0;
  });
  const [avgRate, setAvgRate] = useState<number>(0);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [showAllComments, setShowAllComments] = useState(false);
  const { success, error, warning } = useToast();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      comment: "",
      reply: "",
    },
  });
  const apiClient = new ApiClient();
  const pathname = usePathname();
  const [authToken, setAuthToken] = useState<
    string | Promise<CookieValueTypes> | null
  >();

  useEffect(() => {
    const token = getCookie("auth_token");
    if (token) {
      apiClient.setAccessToken(token as string);
      setAuthToken(token);
    } else {
      setAuthToken(null);
    }
  }, [pathname]);

  const commentValue = watch("comment");
  const replyValue = watch("reply");

  useEffect(() => {
    setComment(commentValue || "");
  }, [commentValue]);

  useEffect(() => {
    setReplyText(replyValue || "");
  }, [replyValue]);

  const commentsCount = commentList.length;

  const loginHandler = () => {
    if (!!setIsLoginModalOpen && window.innerWidth > 1024) {
      setIsLoginModalOpen(true);
    } else {
      router.push("/login?redirect=" + encodeURIComponent(pathname));
    }
  };

  useEffect(() => {
    (async () => {
      try {
        if (courseID) {
          const res = await apiClient.get(
            `/comments?courseID=${courseID}&status=approve&open[userID]=role,name,displayName,imageUrl,isInstructor&open[userID.instructorID]=displayName,username,imageUrl&open[courseID]=instructorID,avgRate,userRate&open[courseID.instructorID]=_id,userID,username,displayName,imageUrl&sort=-createDateTime`,
          );

          const fetchedComments = (res as any)?.data?.data?.comments || [];

          setAvgRate(fetchedComments[0].courseID.avgRate);
          setCommentList(fetchedComments);
        } else if (instructorID) {
          const res = await apiClient.get(
            `/comments?instructorID=${instructorID}&status=approve&open[userID]=role,name,displayName,imageUrl,instructorID,isInstructor&sort=-createDateTime`,
          );

          const fetchedComments = (res as any)?.data?.data?.comments || [];

          setAvgRate(fetchedComments[0].instructorID.avgRate);
          setCommentList(fetchedComments);
        } else if (episodeID) {
          const res = await apiClient.get(
            `/comments?episodeID=${episodeID}&status=approve&open[userID]=role,name,displayName,imageUrl&open[episodeID]=instructorID,avgRate,userRate&open[instructorID]=_id,userID_id,userID,username,displayName,imageUrl&sort=-createDateTime`,
          );

          const fetchedComments = (res as any)?.data?.data?.comments || [];

          setAvgRate(fetchedComments[0].episodeID.avgRate);
          setCommentList(fetchedComments);
        }
      } catch (fetchError) {
        setCommentList([]);
      }
    })();
  }, [courseID, episodeID, instructorID]);

  useEffect(() => {
    if (userRateProp !== undefined) {
      setUserRate(userRateProp);
    }
  }, [userRateProp]);

  const handleSubmitComment = async () => {
    if (!comment) {
      warning("لطفا متن نظر خود را وارد کنید.");
      return;
    }

    // >---------------------------CHANGE-----------------------------<
    const newCommentData = {
      text: comment,
      ...(courseID ? { courseID } : {}),
      ...(episodeID ? { episodeID } : {}),
      ...(instructorID ? { instructorID } : {}),
      isAnonymous: isAnonymous,
    };
    // >---------------------------CHANGE-----------------------------<
    try {
      const response = await apiClient.post("/comments", newCommentData);
      if (userRate > 0) {
        try {
          const res = await apiClient.post(
            `/rates`,
            {
              score: userRate,
              // >---------------------------CHANGE-----------------------------<
              ...(courseID ? { courseID } : {}),
              ...(episodeID ? { episodeID } : {}),
              ...(instructorID ? { instructorID } : {}),
            },
            {},
            false,
          );
        } catch (apiError: any) {
          console.error("rates api error: " + apiError);
        }
      }
      const createdComment = (response as any)?.data?.data?.comment;

      if (createdComment) {
        success(
          "دیدگاه شما با موفقیت ثبت شد و پس از تایید نمایش داده خواهد شد!",
        );
        setComment("");
        setValue("comment", "");
        setIsAnonymous(false);
        setOpen(false);
      } else {
        error("دیدگاه ثبت شد اما پاسخی دریافت نشد.");
        setComment("");
        setValue("comment", "");
        setIsAnonymous(false);
        setOpen(false);
      }
    } catch (submitError: any) {
      console.error("Failed to submit comment:", submitError);
      error("خطا در ثبت دیدگاه!");
    }
  };

  const handleReply = async (commentID: string) => {
    if (!authToken) {
      warning("برای پاسخ به دیدگاه‌ها لطفا ابتدا وارد سایت شوید.");
      return;
    } else {
      setReplyingTo(commentID);
    }
  };

  const handleSubmitReply = async () => {
    if (!replyText) {
      warning("لطفا متن پاسخ خود را وارد کنید.");
      return;
    }

    if (!replyingTo) {
      warning("خطا در ارسال پاسخ. لطفا دوباره تلاش کنید.");
      return;
    }
    // >---------------------------CHANGE-----------------------------<
    const replyData = {
      text: replyText,
      ...(courseID ? { courseID } : {}),
      ...(episodeID ? { episodeID } : {}),
      ...(instructorID ? { instructorID } : {}),
      isAnonymous: isAnonymous,
      parentID: replyingTo,
    };
    // >---------------------------CHANGE-----------------------------<
    try {
      const response = await apiClient.post("/comments", replyData, {}, false);
      const createdReply = (response as any)?.data?.data?.comment;

      if (createdReply) {
        success("پاسخ شما با موفقیت ثبت شد و پس از تایید نمایش داده خواهد شد!");
        setReplyText("");
        setValue("reply", "");
        setIsAnonymous(false);
        setReplyingTo(null);
      } else {
        error("کامنت شما ثبت نشد!");
        setReplyText("");
        setValue("reply", "");
        setIsAnonymous(false);
        setReplyingTo(null);
      }
    } catch (submitError: any) {
      console.error("Failed to submit reply:", submitError);
      error(submitError?.response?.data?.message || "خطا در ثبت پاسخ!");
    }
  };

  const cancelReply = () => {
    setReplyingTo(null);
    setReplyText("");
    setValue("reply", "");
    setIsAnonymous(false);
  };

  function isReplyFromInstructor(comment: any) {
    if (courseID) {
      return comment?.userID?._id === comment.courseID?.instructorID?.userID;
    } else if (episodeID) {
      return (
        comment.userID._id ===
        comment.episodeID.seasonID.courseID.instructorID.userID
      );
    } else if (instructorID) {
      return instructorID === comment?.userID?.instructorID;
    }
  }

  return (
    <div className="rounded-3xl lg:py-10 lg:mt-6 lg:px-9 p-4 w-full flex flex-col px-4 pt-6 lg:pt-10 lg:p-8 pb-10 -mt-5 relative bg-white">
      <div className="flex gap-2">
        {isIcon && <Vuesax />}
        <h6>دیدگاه و پرسش</h6>
      </div>
      <div className="pt-6">
        <div className="flex items-center gap-2 text-neutral-900">
          <Star />
          <div className=" text-xs font-medium leading-3">
            {avgRate} (میانگین دیدگاه‌های فراگیران)
          </div>
          <div className="text-sm font-normal">|</div>
          <div className="text-xs font-medium leading-3">
            {commentsCount} نظر
          </div>
        </div>
      </div>
      <div className="pt-9">
        <>
          {!!authToken ? (
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <button className="border border-Neutral-6 px-3 py-5 w-full text-start rounded-lg text-Neutral-7 text-xs cursor-pointer">
                  نظر خود را درباره این دوره بنویسید
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[770px] p-4 gap-0">
                <DialogHeader>
                  <DialogTitle className="text-start">ثبت ‌دیدگاه</DialogTitle>
                  <DialogDescription className="hidden">
                    نظر خود را درباره این دوره بنویسید
                  </DialogDescription>
                  <DialogClose className="absolute left-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 cursor-pointer">
                    <Close />
                    <span className="sr-only">Close</span>
                  </DialogClose>
                </DialogHeader>
                <div className="my-6 flex flex-col gap-4">
                  <p className="text-start">امتیاز شما به این دوره</p>
                  <div className="flex justify-end" dir="ltr">
                    <div className="flex justify-between w-32 items-center">
                      {[1, 2, 3, 4, 5].map((starValue) => (
                        <RateStar
                          key={starValue}
                          filled={starValue <= userRate}
                          onClick={() => setUserRate(starValue)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="">
                  <TextareaForm
                    placeholder="اگر نظر یا پیشنهادی در مورد این دوره دارید با ما در میان بگذارید:"
                    className="resize-none border rounded-lg h-[188px] w-full text-xs text-gray-secondary p-4 md:text-xs"
                    isLength={true}
                    maxLength={1500}
                    inputProps={{
                      name: "comment",
                      control: control as any,
                      defaultValue: "",
                    }}
                  />
                </div>
                <div
                  className="flex items-center gap-2 text-xs font-light mt-8 cursor-pointer select-none"
                  onClick={() => setIsAnonymous(!isAnonymous)}
                >
                  <input
                    type="checkbox"
                    id="anonymousCheckbox"
                    checked={isAnonymous}
                    onChange={() => setIsAnonymous(!isAnonymous)}
                    className="sr-only"
                  />
                  <div
                    className={`h-4 w-4 rounded border flex items-center justify-center cursor-pointer
                               ${
                                 isAnonymous
                                   ? "bg-Primary-1 border-Primary-6"
                                   : "bg-white border-gray-300"
                               }`}
                  >
                    {isAnonymous && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3 w-3 text-Primary-6"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="pr-1">
                    مایلم دیدگاهم را به صورت ناشناس ثبت کنم.
                  </span>
                </div>
                <div className="flex justify-end mt-8">
                  <Button
                    type="button"
                    onClick={handleSubmitComment}
                    className="bg-Primary-6 cursor-pointer"
                  >
                    ثبت دیدگاه
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          ) : (
            <div className="rounded-2xl border border-Neutral-6 px-4 w-full flex justify-between items-center h-16 text-xs gap-5 lg:gap-0 lg:text-base leading-relaxed lg:leading-normal">
              <p>
                برای ارسال دیدگاه، لطفاً ابتدا وارد سایت شوید یا در سایت ثبت‌نام
                کنید.
              </p>
              <Button
                onClick={loginHandler}
                className="bg-Primary-6 text-white rounded-lg h-10 lg:w-28 min-w-28 flex justify-center items-center lg:text-xs lg:font-medium text-base font-light cursor-pointer"
              >
                ورود / ثبت&zwnj;نام
              </Button>
            </div>
          )}
        </>
        <section className="mt-4">
          {commentList.length === 0 && (
            <p className="text-center text-Neutral-7">
              هنوز دیدگاهی ثبت نشده است.
            </p>
          )}
          {commentList
            .filter((comment) => !comment.parentID)
            .slice(0, showAllComments ? undefined : 7)
            .map((topLevelComment: CommentType) => {
              let topLevelUserName = "کاربر";
              let topLevelUserImageSrc = "/images/default-avatar.svg";

              if (topLevelComment.isAnonymous) {
                topLevelUserName = "ناشناس";
              } else if (
                typeof topLevelComment.userID === "object" &&
                topLevelComment.userID !== null &&
                topLevelComment?.userID?.role === "administrator"
              ) {
                topLevelUserName = "مدیر هانیل";
                topLevelUserImageSrc = "/images/logoOnly.png";
              } else if (
                typeof topLevelComment.userID === "object" &&
                topLevelComment.userID !== null
              ) {
                const user = topLevelComment.userID as userID;
                topLevelUserName = user.displayName || user.name || "کاربر";
                topLevelUserImageSrc =
                  user.imageUrl || "/images/default-avatar.svg";
              }

              const replies = commentList.filter(
                (reply) => reply.parentID === topLevelComment._id,
              );

              return (
                <div key={topLevelComment._id} className="mb-6">
                  {/* Top-level comment */}
                  <div className="rounded-2xl p-4 bg-Neutral-3 border border-Neutral-6 text-Generic-Black">
                    <div className="flex items-center gap-2">
                      <Image
                        src={topLevelUserImageSrc}
                        alt={topLevelUserName + " avatar"}
                        height={64} // changed because the quality wasnt good enough with 32 px size
                        width={64}
                        className="object-cover aspect-square rounded-sm w-8 h-8"
                      />
                      <h6 className="text-sm">{topLevelUserName}</h6>
                      {(isReplyFromInstructor(topLevelComment) ||
                        topLevelComment?.userID?.role === "administrator") && (
                        <div className="">
                          <Verify />
                        </div>
                      )}
                    </div>
                    <p className="mt-3 text-xs">{topLevelComment.text}</p>
                    <div className="flex mt-4 w-full justify-between">
                      <p className="text-xs text-Neutral-8 font-light self-end">
                        {formatRelativeTime(topLevelComment.createDateTime)}
                      </p>
                      <button
                        className="text-xs text-Primary-6 flex gap-1 items-center justify-center cursor-pointer"
                        onClick={() => handleReply(topLevelComment._id)}
                      >
                        <Undo />
                        <p>پاسخ</p>
                      </button>
                    </div>
                  </div>

                  {/* Reply form - show only when replying to this comment */}
                  {replyingTo === topLevelComment._id && (
                    <div className="mt-3 mr-6 rounded-2xl border border-Neutral-6 p-4">
                      <h6 className="text-right mb-4 text-sm font-medium">
                        پاسخ به ‌دیدگاه
                      </h6>
                      <div className="">
                        <TextareaForm
                          placeholder="متن مورد نظر خود را وارد کنید ..."
                          className="resize-none border border-Neutral-6 rounded-lg h-[150px] w-full text-xs text-Generic-Black p-4 placeholder:text-Neutral-7"
                          isLength={true}
                          maxLength={1500}
                          inputProps={{
                            name: "reply",
                            control: control as any,
                            defaultValue: "",
                          }}
                        />
                      </div>
                      <div
                        className="flex items-center gap-2 text-xs font-light mt-4 cursor-pointer select-none"
                        onClick={() => setIsAnonymous((prev) => !prev)}
                      >
                        <input
                          type="checkbox"
                          id="anonymousReplyCheckbox"
                          checked={isAnonymous}
                          onChange={() => setIsAnonymous((prev) => !prev)}
                          className="sr-only"
                        />
                        <div
                          className={`h-4 w-4 rounded border flex items-center justify-center cursor-pointer
                                     ${
                                       isAnonymous
                                         ? "bg-Primary-1 border-Primary-6"
                                         : "bg-white border-gray-300"
                                     }`}
                        >
                          {isAnonymous && <CheckMark />}
                        </div>
                        <span className="pr-1">
                          مایلم دیدگاهم را به صورت ناشناس ثبت کنم.
                        </span>
                      </div>
                      <div className="flex justify-end gap-2 mt-4">
                        <Button
                          type="button"
                          onClick={cancelReply}
                          className="bg-white text-Primary-6 border border-Primary-6 hover:bg-Primary-1 cursor-pointer h-12 px-[18px]"
                        >
                          انصراف
                        </Button>
                        <Button
                          type="button"
                          onClick={handleSubmitReply}
                          className="bg-Primary-6 cursor-pointer h-12 px-[18px]"
                        >
                          ثبت پاسخ
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Replies */}
                  {replies.length > 0 && (
                    <div>
                      {replies.map((replyItem: any) => {
                        let replyUserName = "کاربر";
                        let replyUserImageSrc = "/images/default-avatar.svg";

                        if (replyItem.isAnonymous) {
                          replyUserName = "ناشناس";
                        } else if (
                          typeof replyItem.userID === "object" &&
                          replyItem.userID !== null &&
                          replyItem.userID.role === "administrator"
                        ) {
                          replyUserName = "مدیر هانیل";
                          replyUserImageSrc = topLevelUserImageSrc =
                            "/images/logoOnly.png";
                        } else if (
                          typeof replyItem.userID === "object" &&
                          replyItem.userID !== null
                        ) {
                          // if the user was instructor and was the instructor of this course show the insturctor info else show the user
                          if (isReplyFromInstructor(replyItem)) {
                            if (courseID) {
                              const instructorUser =
                                replyItem.userID.instructorID;
                              replyUserName =
                                instructorUser?.displayName ||
                                instructorUser?.username ||
                                "کاربر";
                              replyUserImageSrc =
                                instructorUser?.imageUrl ||
                                "/images/default-avatar.svg";
                            } else if (episodeID) {
                              const instructorUser =
                                replyItem.episodeID.seasonID.courseID
                                  .instructorID;
                              replyUserName =
                                instructorUser?.displayName ||
                                instructorUser?.username ||
                                "کاربر";
                              replyUserImageSrc =
                                instructorUser?.imageUrl ||
                                "/images/default-avatar.svg";
                            } else if (instructorID) {
                              const instructorUser = replyItem.instructorID;
                              replyUserName =
                                instructorUser?.displayName ||
                                instructorUser?.username ||
                                "کاربر";
                              replyUserImageSrc =
                                instructorUser?.imageUrl ||
                                "/images/default-avatar.svg";
                            }
                          } else {
                            replyUserName =
                              replyItem.userID?.displayName ||
                              replyItem.userID?.name ||
                              "کاربر";
                            replyUserImageSrc =
                              replyItem.userID?.imageUrl ||
                              "/images/default-avatar.svg";
                          }
                        }

                        return (
                          <div key={replyItem._id}>
                            <div className="flex justify-between px-10">
                              <div className="w-1 h-2 bg-Neutral-8"></div>
                              <div className="w-1 h-2 bg-Neutral-8"></div>
                            </div>
                            <div className="rounded-2xl p-4 bg-white border border-Neutral-6 text-Generic-Black">
                              <div className="flex items-center gap-2">
                                <Image
                                  src={replyUserImageSrc}
                                  alt={replyUserName + " avatar"}
                                  height={64} // changed because the quality wasnt good enough with 32 px size
                                  width={64}
                                  className="object-cover aspect-square rounded-sm w-8 h-8"
                                />
                                <h6 className="text-sm">{replyUserName}</h6>
                                {(isReplyFromInstructor(replyItem) ||
                                  topLevelComment?.userID?.role ===
                                    "administrator") && (
                                  <div className="">
                                    <Verify />
                                  </div>
                                )}
                              </div>
                              <p className="mt-3 text-xs">{replyItem.text}</p>
                              <div className="flex mt-4 w-full justify-between">
                                <p className="text-xs text-Neutral-8 font-light self-end">
                                  {formatRelativeTime(replyItem.createDateTime)}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
        </section>
      </div>

      {/* Show "See More" button if there are more than 7 comments */}
      {commentList.filter((comment) => !comment.parentID).length > 7 && (
        <div className="flex justify-center mt-6">
          <Button
            type="button"
            onClick={() => setShowAllComments(!showAllComments)}
            className="bg-white text-Primary-6 border border-Primary-6 hover:bg-Primary-1"
          >
            {showAllComments ? "نمایش کمتر" : "نمایش بیشتر"}
          </Button>
        </div>
      )}
    </div>
  );
}
