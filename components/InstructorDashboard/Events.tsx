"use client";

import ArrowRight from "@/components/icons/ArrowRight";
import InstructorCourseList from "@/components/InstructorDashboard/InstructorCourseList";
import AddSquere from "@/components/icons/AddSquere";
import { useRouter } from "next/navigation";
import { Event } from "@/types/event";
import { useEffect, useState } from "react";
import ApiClient from "@/service/ApiService";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchCategories } from "@/store/categorySlice";
import { useToast } from "@/components/hooks/useToast";
import { AuthResponse } from "@/types/Auth";
import { convertToShamsi } from "@/utils/date";
import Filters from "@/components/icons/Filters";
import Image from "next/image";
import EyeIcon from "../icons/EyeIcon";
import EyeIconDesktop from "../icons/EyeIconDesktop";
import EditIcon from "../icons/EditIcon";
import EditIconDesktop from "../icons/EditIconDesktop";
import HideIcon from "../icons/HideIcon";
import HideIconDesktop2 from "../icons/HideIconDesktop2";
import OptionsComponent from "@/components/reusableComponents/Options/OptionsComponent";
import CreateEventModal from "@/components/reusableComponents/CreateEventModal/CreateEventModal";
import FilterModal from "@/components/InstructorDashboard/FilterModal";
import ClosePrimary from "@/components/icons/ClosePrimary";

type ApiResponse<T> = {
  data: {
    events: T[];
  };
};

const apiClient = new ApiClient();

export default function Events() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { categories } = useSelector((state: RootState) => state.category);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [noEvents, setNoEvents] = useState(true);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string>("");
  const [showCreateEventModal, setShowCreateEventModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const { error: showError, success: showSuccess } = useToast();

  const fetchEvents = async (
    statusFilters: string[],
    categoryFilters: string[],
  ) => {
    try {
      const authResponse = await apiClient.get<AuthResponse>("auth/me");

      if (authResponse?.data?.data?.user?.instructorID) {
        const instructorID = authResponse.data.data.user.instructorID._id;
        setLoading(true);

        let url = `/events?instructorIDs=${instructorID}&open[categoryID]=title&sort=-createdAt`;

        if (statusFilters.length > 0) {
          url += `&releaseStatus=${statusFilters.join(",")}`;
        }

        if (categoryFilters.length > 0) {
          url += `&categoryID=${categoryFilters.join(",")}`;
        }

        const eventsResponse = await apiClient.get<ApiResponse<Event>>(
          url,
          {},
          {},
          false,
        );

        if (eventsResponse?.data?.data?.events) {
          setEvents(eventsResponse.data.data.events);

          if (eventsResponse.data.data.events.length === 0) {
            setNoEvents(true);
          } else {
            setNoEvents(false);
          }
        }
      }
    } catch {
      showError("رویدادی یافت نشد", {
        description: "لطفا دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    dispatch(fetchCategories());
    fetchEvents([], []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  useEffect(() => {
    fetchEvents(selectedStatus, selectedCategories);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedStatus, selectedCategories]);

  const handleStatusSelect = (statusId: string) => {
    setSelectedStatus((prev) => {
      if (prev.includes(statusId)) {
        return prev.filter((id) => id !== statusId);
      } else {
        return [...prev, statusId];
      }
    });
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
  };

  const clearAllFilters = () => {
    setSelectedStatus([]);
    setSelectedCategories([]);
  };

  const activeFiltersCount = selectedStatus.length + selectedCategories.length;

  const options = [
    {
      id: "preview",
      icon: <EyeIcon />,
      desktopIcon: <EyeIconDesktop />,
      label: "پیش‌نمایش رویداد",
      onClick: (eventId: string) => {
        router.push(`/events/${eventId}?preview=true`);
      },
    },
    {
      id: "edit",
      icon: <EditIcon color="black" size={24} />,
      desktopIcon: <EditIconDesktop />,
      label: "ویرایش رویداد",
      onClick: (eventId: string) => {
        const event = events.find((e) => e._id === eventId);
        const mode = event?.holdingType;
        router.push(`/events/createevent?step=1&mode=${mode}&id=${eventId}`);
      },
    },
    {
      id: "hide",
      icon: <HideIcon />,
      desktopIcon: <HideIconDesktop2 />,
      label: "درخواست عدم نمایش رویداد",
      onClick: async (eventId: string) => {
        try {
          await apiClient.patch(
            `events/${eventId}`,
            {
              releaseStatus: "hidden",
            },
            {},
            false,
          );

          setEvents((prevEvents) =>
            prevEvents.map((event) =>
              event._id === eventId
                ? { ...event, releaseStatus: "hidden" }
                : event,
            ),
          );

          showSuccess("رویداد پنهان شد", {
            description: "تغییرات با موفقیت اعمال شد",
            duration: 3000,
          });
        } catch (error) {
          showError("خطا در مخفی کردن رویداد", {
            description: "لطفا دوباره تلاش کنید",
            duration: 3000,
          });
          return error;
        }
      },
    },
  ];

  return (
    <div dir="rtl" className="relative ">
      <div className="lg:hidden">
        <OptionsComponent
          isOpen={showOptions}
          onClose={() => setShowOptions(false)}
          options={options}
          courseId={selectedEventId}
        />
      </div>

      <div className="flex gap-2 items-center px-4 mb-3 pt-4 lg:pt-0 lg:hidden">
        <button onClick={() => router.back()} className="cursor-pointer">
          <ArrowRight />
        </button>
        <p>رویدادها</p>
      </div>
      <section className="pt-6 bg-white rounded-t-4xl lg:rounded-2xl min-h-[calc(100vh-175px)] overflow-y-auto  hide-scrollbar">
        <div className="hidden lg:flex justify-between items-center px-4 lg:px-8">
          <div className="flex gap-6">
            <button
              onClick={() => setShowFilterModal(true)}
              className="flex items-center text-lg font-medium gap-2 border rounded-full py-[9px] pl-[18px] pr-3 border-neutral-900 cursor-pointer"
            >
              <Filters />
              <p>فیلترها</p>
            </button>
          </div>
          <button
            onClick={() => setShowCreateEventModal(true)}
            className="flex bg-Primary-6 text-white font-medium gap-1 rounded-lg  justify-center items-center h-12 w-32 cursor-pointer"
          >
            <AddSquere />
            <p>ایجاد رویداد</p>
          </button>
        </div>
        <div className="lg:hidden">
          {activeFiltersCount === 0 ? (
            <div className="flex justify-between px-4">
              <button
                onClick={() => setShowFilterModal(true)}
                className="flex items-center gap-[5px] border rounded-full py-2 px-3 border-neutral-900 cursor-pointer"
              >
                <Filters />
                <p>فیلترها</p>
              </button>
              <button
                onClick={() => setShowCreateEventModal(true)}
                className="flex bg-Primary-6 text-white font-medium gap-1 rounded-lg justify-center items-center h-12 w-32 cursor-pointer"
              >
                <AddSquere />
                <p>ایجاد رویداد</p>
              </button>
            </div>
          ) : (
            <div className="py-4 bg-white rounded-t-lg">
              <div className="flex items-center justify-between gap-2 px-4">
                <div className="flex items-center gap-2 whitespace-nowrap overflow-x-auto hide-scrollbar flex-1">
                  <button
                    onClick={() => setShowFilterModal(true)}
                    className="flex items-center gap-[5px] border rounded-full py-2 px-3 border-Primary-6 bg-Primary-1 text-Primary-6 cursor-pointer flex-shrink-0"
                  >
                    <Filters color="#0fa3b3" />
                    <p>فیلترها</p>
                    <span className="text-Primary-6">
                      ({activeFiltersCount})
                    </span>
                  </button>
                  {selectedStatus.map((status) => {
                    const STATUS_OPTIONS = [
                      { id: "pending", label: "در حال بررسی" },
                      { id: "approve", label: "منتشر شده" },
                      { id: "reject", label: "تایید نشده" },
                      { id: "hidden", label: "عدم نمایش" },
                      { id: "draft", label: "پیش نویس" },
                    ];
                    const statusLabel = STATUS_OPTIONS.find(
                      (opt) => opt.id === status,
                    )?.label;
                    if (!statusLabel) return null;
                    return (
                      <button
                        key={`status-${status}`}
                        className="flex-shrink-0 flex items-center gap-1 px-3 py-1 bg-white text-Primary-6 border border-Primary-6 rounded-full text-sm cursor-pointer h-10"
                        onClick={() => handleStatusSelect(status)}
                      >
                        <span>{statusLabel}</span>
                        <ClosePrimary />
                      </button>
                    );
                  })}

                  {selectedCategories.map((catId) => {
                    const category = categories.find(
                      (cat) => cat._id === catId,
                    );
                    if (!category) return null;
                    return (
                      <button
                        key={`cat-${catId}`}
                        className="flex items-center gap-1 px-3 py-1 bg-white text-Primary-6 border border-Primary-6 rounded-full text-sm h-10 flex-shrink-0"
                        onClick={() => handleCategorySelect(catId)}
                      >
                        <span>{category.title}</span>
                        <ClosePrimary />
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setShowCreateEventModal(true)}
                  className="flex bg-Primary-6 text-white font-medium gap-1 rounded-lg justify-center items-center h-12 w-32 cursor-pointer flex-shrink-0"
                >
                  <AddSquere />
                  <p>ایجاد رویداد</p>
                </button>
              </div>
            </div>
          )}
        </div>
        {loading && (
          <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-Primary-6"></div>
          </div>
        )}
        {!loading && noEvents ? (
          <div className="flex justify-center items-center h-[calc(100vh-275px)]">
            <div className="flex flex-col justify-center items-center h-full">
              <Image
                src="/images/NoItemsCart.png"
                alt="no-events"
                width={225}
                height={180}
              />
              <p className="text-black text-center text-lg font-medium mt-5">
                هنوز رویدادی ایجاد نکرده‌اید.
              </p>
            </div>
          </div>
        ) : null}
        {!loading && !noEvents && (
          <>
            <InstructorCourseList
              className="mt-5 px-4 lg:m-0"
              courses={events.map((event) => ({
                _id: event._id,
                title: event.title,
                releaseStatus: event.releaseStatus,
                categoryID: event.categoryID,
                imageUrl: event.imageURL,
                numberOfParticipants: event.numberOfParticipants,
                commentCount: 0,
                eventStartDate: convertToShamsi(event.startTime),
                holdingType: event.holdingType,
              }))}
              loading={loading}
              setShowSetting={(show, eventId) => {
                setShowOptions(show);
                setSelectedEventId(eventId);
              }}
              options={options}
              type="event"
            />
          </>
        )}
      </section>

      <FilterModal
        isOpen={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        selectedStatus={selectedStatus}
        selectedCategories={selectedCategories}
        onStatusSelect={handleStatusSelect}
        onCategorySelect={handleCategorySelect}
        onResetAll={clearAllFilters}
        categories={categories}
      />

      <CreateEventModal
        isOpen={showCreateEventModal}
        onClose={() => setShowCreateEventModal(false)}
      />
    </div>
  );
}
