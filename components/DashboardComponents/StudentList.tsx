import { NextPage } from "next";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useMediaQuery } from "react-responsive";
import ApiClient from "@/service/ApiService";
import { Enrollment, UserMainData, City } from "@/types/User";
import { UserData, UserInfo } from "@/types/Auth";
import { Course, CourseList } from "@/types/course";
import SelectForm from "@/components/reusableComponents/Select";
import Sort from "@/components/icons/Sort";
import Filters from "@/components/icons/Filters";
import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";
import Close from "@/components/icons/Close";
import StudentCard from "@/components/pages/StudentList/StudentCard";
import EmptyStudentList from "@/components/icons/EmptyStudentList";
import Pagination from "@/components/reusableComponents/Pagination";
import { calculateAge, convertToShamsi } from "@/utils/date";
import ArrowRight from "../icons/ArrowRight";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Props {
  courseId?: string;
}

const apiClient = new ApiClient();

const StudentList: NextPage<Props> = ({ courseId }) => {
  const [students, setStudents] = useState<Enrollment[] | undefined>([]);
  const [courses, setCourses] = useState<Course[]>();
  const [selectCourse, setSelectCourse] = useState<string>(courseId || "");
  const [user, setUser] = useState<UserInfo>();
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);
  const [showSortPanel, setShowSortPanel] = useState(false);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedMaritalStatus, setSelectedMaritalStatus] = useState<
    string | null
  >(null);
  const [cities, setCities] = useState<City[]>([]);
  const [selectedSortOption, setSelectedSortOption] =
    useState<string>("newest");
  const [selectedDiscountCode, setSelectedDiscountCode] = useState<string>("");
  const [citySearchQuery, setCitySearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalStudents, setTotalStudents] = useState(0);
  const [isLoading, setIsLoading] = useState(true); // New state for loading
  const studentsPerPage = 10;
  const router = useRouter();

  const isDesktop = useMediaQuery({ minWidth: 1024 });
  const toggleFilters = useCallback(() => {
    setShowFiltersPanel((prev) => !prev);
    if (isDesktop) {
      setSelectedMaritalStatus(null);
      setSelectCourse(courseId || "");
      setSelectedDiscountCode("");
    }
  }, [courseId, isDesktop]);

  const toggleSortPanel = useCallback(() => {
    setShowSortPanel((prev) => !prev);
  }, []);

  const handleCitySelect = useCallback((cityId: string) => {
    setSelectedCities((prev) =>
      prev.includes(cityId)
        ? prev.filter((id) => id !== cityId)
        : [...prev, cityId],
    );
  }, []);

  const handleMaritalStatusSelect = useCallback((status: string) => {
    setSelectedMaritalStatus((prev) => (prev === status ? null : status));
  }, []);

  const handleDiscountCodeChange = useCallback((value: string) => {
    setSelectedDiscountCode(value);
  }, []);

  const handleSortSelect = useCallback((sortOption: string) => {
    setSelectedSortOption(sortOption);
  }, []);

  const handleResetAllFilters = useCallback(() => {
    setSelectedCities([]);
    setSelectedMaritalStatus(null);
    setSelectCourse(courseId || ""); // Reset course selection too if needed
    setSelectedDiscountCode(""); // Reset discount code
  }, [courseId]);

  // const handleResetAllSort = useCallback(() => {
  //   setSelectedSortOption("newest");
  // }, []);

  const filterSections = useMemo(() => {
    return [
      {
        key: "city" as const,
        title: "محل سکونت",
        options: cities.map((city) => ({
          id: city._id,
          label: city.nameFa,
        })),
        selectedOptions: selectedCities,
        onOptionSelect: handleCitySelect,
        isLoading: cities.length === 0,
        singleSelect: false,
        hasSearch: true,
        onSearchInputChange: setCitySearchQuery,
      },
      {
        key: "maritalStatus" as const,
        title: "وضعیت تأهل",
        options: [
          { id: "single", label: "مجرد" },
          { id: "married", label: "متاهل" },
        ],
        selectedOptions: selectedMaritalStatus ? [selectedMaritalStatus] : [],
        onOptionSelect: handleMaritalStatusSelect,
        singleSelect: true,
        hasSearch: false,
      },
      {
        key: "discountCode" as const,
        title: "فیلتر براساس کد تخفیف",
        options: [{ id: "discount", label: "کد تخفیف" }],
        selectedOptions: selectedDiscountCode ? [selectedDiscountCode] : [],
        onTextChange: handleDiscountCodeChange,
        inputType: "text" as const,
      },
    ];
  }, [
    cities,
    selectedCities,
    selectedMaritalStatus,
    selectedDiscountCode,
    handleCitySelect,
    handleMaritalStatusSelect,
    handleDiscountCodeChange,
  ]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true); // Set loading to true before fetching
        const result = await apiClient.get<UserData>(`auth/me`);
        setUser(result?.data?.data?.user);
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setIsLoading(false); // Set loading to false after fetching (success or error)
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        setIsLoading(true); // Set loading to true before fetching
        const result = await apiClient.get<any>(
          `cities${citySearchQuery ? `?q.nameFa=${citySearchQuery}` : ""}`,
        );
        setCities(result?.data?.data?.cities || []);
      } catch (error) {
        console.error("Error fetching cities:", error);
      } finally {
        setIsLoading(false); // Set loading to false after fetching (success or error)
      }
    };
    fetchCities();
  }, [citySearchQuery]);

  useEffect(() => {
    const fetchStudents = async () => {
      let query = `enrollments?open[userID]&open[userID.city]&open[discountID]&open[courseID]&courseID.instructorID=${user?.instructorID?._id}&limit=${studentsPerPage}&page=${currentPage}`;

      if (selectCourse) {
        query += `&courseID=${selectCourse}`;
      }
      if (selectedCities.length > 0) {
        query += `&userID.city._id=${selectedCities.join(",")}`;
      }
      if (selectedMaritalStatus !== null) {
        query += `&userID.maritalStatus=${selectedMaritalStatus === "single" ? 0 : 1}`;
      }
      if (selectedDiscountCode) {
        query += `&discountID.code=${selectedDiscountCode}`;
      }

      // Add sorting
      if (selectedSortOption === "progress") {
        query += `&sort=-progress`;
      } else if (selectedSortOption === "enrollmentDate") {
        query += `&sort=-createdAt`;
      } else if (selectedSortOption === "newest") {
        query += `&sort=-createdAt`; // Default sort
      }

      try {
        setIsLoading(true); // Set loading to true before fetching
        const result = await apiClient.get<UserMainData>(query);
        // const uniqueEnrollments = result?.data?.data?.enrollments?.filter(
        //   (enrollment, index, self) =>
        //     index ===
        //     self.findIndex((e) => e?.userID?._id === enrollment?.userID?._id),
        // );

        setStudents(result?.data?.data?.enrollments);
        setTotalStudents(result?.data?.total || 0);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setIsLoading(false); // Set loading to false after fetching (success or error)
      }
    };

    if (user?.isInstructor) {
      fetchStudents();
    }
  }, [
    user,
    selectCourse,
    selectedCities,
    selectedMaritalStatus,
    selectedDiscountCode,
    selectedSortOption,
    currentPage,
  ]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true); // Set loading to true before fetching
        const result = await apiClient.get<CourseList>(`courses`);
        const courseInstructor =
          user &&
          result?.data?.data?.courses?.filter(
            (item: any) => item?.instructorID === user.instructorID._id,
          );
        setCourses(courseInstructor);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setIsLoading(false); // Set loading to false after fetching (success or error)
      }
    };
    fetchCourses();
  }, [user]);

  // const handleNavigateToDashboard = () => {
  //   router.push("/dashboard/instructor");
  // };
  // if (!user || !students) return <LoadingComponents />
  return (
    <div className="w-full">
      {!isDesktop && (
        <>
          <div className="flex justify-start items-center gap-2 p-4">
            <button
              onClick={() => router.push("/dashboard/instructor")}
              className="cursor-pointer"
            >
              <ArrowRight />
            </button>
            <p className="text-sm font-medium">لیست فراگیران</p>
          </div>
          <div className="p-4 bg-white flex flex-col gap-y-4 rounded-t-4xl min-h-[calc(100vh-180px)]">
            <div className="flex  justify-between items-center pt-2 bg-white rounded-t-lg">
              <button
                onClick={toggleSortPanel}
                className="flex items-center gap-2 px-[10px] py-2 border border-black rounded-full hover:bg-gray-50 text-sm font-medium cursor-pointer"
              >
                <Sort />
                <span>مرتب‌سازی</span>
              </button>
              <button
                onClick={() => setShowFiltersPanel(true)}
                className="flex items-center gap-2 px-[10px] py-2 border border-black rounded-full hover:bg-gray-50 text-sm font-medium cursor-pointer"
              >
                <Filters />
                <span>فیلترها</span>
              </button>
            </div>

            <div>
              <SelectForm
                title="انتخاب دوره"
                setValue={setSelectCourse}
                value={selectCourse}
                items={[
                  { label: "همه", value: "" },
                  ...(courses?.map((c) => ({ label: c.title, value: c._id })) ||
                    []),
                ]}
                placeholder="همه"
                isIcon={true}
              />
            </div>

            {showFiltersPanel && (
              <CourseFilters
                title="فیلترها"
                sections={filterSections}
                onClose={() => setShowFiltersPanel(false)}
                onResetAll={handleResetAllFilters}
              />
            )}

            {showSortPanel && (
              <div className="fixed inset-0 z-[9999] bg-backdrop flex flex-col justify-end">
                <div className="bg-white rounded-t-2xl shadow-lg">
                  <div className="flex justify-between border-b px-4 pt-6">
                    <h2 className="text-lg font-medium text-right mb-4">
                      مرتب سازی بر اساس
                    </h2>
                    <div onClick={() => setShowSortPanel(false)}>
                      <Close />
                    </div>
                  </div>
                  <div className="space-y-4 px-4 py-7">
                    <label className="flex items-center gap-2 text-md cursor-pointer">
                      <input
                        type="radio"
                        name="sortOption"
                        value="progress"
                        checked={selectedSortOption === "progress"}
                        onChange={() => {
                          handleSortSelect("progress");
                          setShowSortPanel(false);
                        }}
                        className="form-radio h-4 w-4 text-Primary-6 accent-Primary-6"
                      />
                      <span>درصد پیشرفت</span>
                    </label>
                    <label className="flex items-center gap-2 text-md cursor-pointer">
                      <input
                        type="radio"
                        name="sortOption"
                        value="enrollmentDate"
                        checked={selectedSortOption === "enrollmentDate"}
                        onChange={() => {
                          handleSortSelect("enrollmentDate");
                          setShowSortPanel(false);
                        }}
                        className="form-radio h-4 w-4 text-Primary-6 accent-Primary-6"
                      />
                      <span>تاریخ ثبت‌نام</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {isLoading ? ( // Conditional rendering for skeleton
              <div className="bg-white border border-border-Primary rounded-lg">
                {[...Array(studentsPerPage)].map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center p-4 border-b border-border-Secondary last:border-b-0 animate-pulse"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-300"></div>
                    <div className="ml-4 flex-grow">
                      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : students && students?.length > 0 ? (
              <div>
                <h1 className="text-sm font-medium text-right mb-2">
                  لیست فراگیران (
                  <span className="text-content-Primary">
                    {students?.length ?? 0}
                  </span>
                  )
                </h1>

                <div className="bg-white border border-border-Primary rounded-lg">
                  {students?.map((student) => (
                    <StudentCard key={student._id} student={student} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="mx-auto my-20 flex flex-col items-center">
                <div>
                  <EmptyStudentList />
                </div>
                <p className="text-center mt-4">
                  {!!selectCourse
                    ? "این دوره هنوز فراگیری نداشته است."
                    : "دوره‌های شما هنوز فراگیری نداشته‌اند."}
                </p>
              </div>
            )}
          </div>
        </>
      )}

      {isDesktop && (
        <div className="p-8 bg-white rounded-2xl border border-gray-100 flex flex-col">
          <div className=" mb-6 w-1/2 ml-auto">
            <SelectForm
              title="انتخاب دوره"
              setValue={setSelectCourse}
              value={selectCourse}
              items={[
                { label: "همه", value: "" },
                ...(courses?.map((c) => ({ label: c.title, value: c._id })) ||
                  []),
              ]}
              placeholder="طراحی تجربه کاربری"
              isIcon={true}
            />
          </div>
          <div className="flex flex-col items-center relative">
            <div className="flex w-full justify-between items-center text-xs font-medium bg-surface-Background rounded-t-lg p-4 gap-3">
              <div className="text-right font-medium">
                <h1 className=" mb-1">لیست فراگیران</h1>
              </div>
              <div className="flex items-center divide-x">
                <div
                  className="flex items-center gap-2 cursor-pointer pl-8"
                  // onClick={toggleSortPanel}
                >
                  <Sort />
                  <span className="">مرتب سازی بر اساس: </span>
                  <div className="flex gap-4">
                    <p
                      className={`${selectedSortOption === "progress" && "text-Primary-8"}`}
                      onClick={() => {
                        handleSortSelect("progress");
                        setShowSortPanel(false);
                      }}
                    >
                      درصد پیشرفت
                    </p>
                    <p
                      className={`${selectedSortOption === "enrollmentDate" && "text-Primary-8"}`}
                      onClick={() => {
                        handleSortSelect("enrollmentDate");
                        setShowSortPanel(false);
                      }}
                    >
                      تاریخ ثبت‌نام
                    </p>
                  </div>
                </div>
                <div
                  className="flex items-center gap-2 cursor-pointer pr-8"
                  onClick={toggleFilters}
                >
                  <Filters />
                  <span className="">فیلترها</span>
                </div>
              </div>
              {showFiltersPanel && (
                <div className="fixed inset-0 z-50 bg-backdrop flex flex-col justify-center">
                  <div onClick={() => setShowFiltersPanel(false)}>
                    <Close />
                  </div>
                  <div className="w-[375px] h-auto max-h-[788px] mx-auto relative">
                    <CourseFilters
                      title="فیلترها"
                      sections={filterSections}
                      onClose={() => setShowFiltersPanel(false)}
                      onResetAll={handleResetAllFilters}
                    />
                  </div>
                </div>
              )}
            </div>
            {isLoading ? ( // Conditional rendering for desktop skeleton
              <div className="overflow-x-auto rounded-b-lg w-full">
                <table className="min-w-full rounded-b-lg overflow-hidden">
                  <thead>
                    <tr className="text-right text-xs border-t border-border-Secondary">
                      <th className="py-4 px-6 text-right first:rounded-br-lg bg-surface-Background">
                        نام و نام خانوادگی
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        درصد پیشرفت
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        تاریخ ثبت‌نام
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        استان
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        کد تخفیف
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        وضعیت تأهل
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background last:rounded-bl-lg">
                        سن
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-light">
                    {[...Array(studentsPerPage)].map((_, index) => (
                      <tr
                        key={index}
                        className="border-b border-border-Secondary animate-pulse"
                      >
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-300"></div>
                            <div className="text-right">
                              <div className="h-4 bg-gray-300 rounded w-32 mb-1"></div>
                              <div className="h-3 bg-gray-200 rounded w-24"></div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <div className="h-4 bg-gray-300 rounded w-12 mx-auto"></div>
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <div className="h-4 bg-gray-300 rounded w-20 mx-auto"></div>
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <div className="h-4 bg-gray-300 rounded w-16 mx-auto"></div>
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <div className="h-4 bg-gray-300 rounded w-20 mx-auto"></div>
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <div className="h-4 bg-gray-300 rounded w-16 mx-auto"></div>
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <div className="h-4 bg-gray-300 rounded w-8 mx-auto"></div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : students && students?.length > 0 ? (
              <div className="overflow-x-auto rounded-b-lg w-full">
                <table className="min-w-full rounded-b-lg overflow-hidden">
                  <thead>
                    <tr className="text-right text-xs border-t border-border-Secondary">
                      <th className="py-4 px-6 text-right first:rounded-br-lg bg-surface-Background">
                        نام و نام خانوادگی
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        درصد پیشرفت
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        تاریخ ثبت‌نام
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        استان
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        کد تخفیف
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background">
                        وضعیت تأهل
                      </th>
                      <th className="py-4 px-6 text-center bg-surface-Background last:rounded-bl-lg">
                        سن
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-light">
                    {students.map((student) => (
                      <tr
                        key={student._id}
                        className="border-b border-border-Secondary"
                      >
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0">
                              <Image
                                className="w-10 h-10 rounded-full object-cover border-2 border-gray-300"
                                width={40}
                                height={40}
                                src={
                                  student.userID?.imageUrl ||
                                  "/default-avatar.svg"
                                }
                                alt={`${student.userID?.name} ${student.userID?.lastName}`}
                                // onError={(e) => {
                                //   e.currentTarget.src = "/default-avatar.svg";
                                // }}
                              />
                            </div>
                            <div className="text-right">
                              <div className="font-medium text-gray-900">
                                {student.userID?.name}{" "}
                                {student.userID?.lastName}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <div className="flex items-center justify-center">
                            <div className="flex items-center">
                              <span className="text-sm font-medium text-gray-700">
                                {student.progress}%
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          {convertToShamsi(student?.enrollmentDate)}
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          {student.userID?.city?.nameFa || "--"}
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          {student?.discountID?.code || "--"}
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <span
                            className={`px-2 py-1 rounded-full font-medium `}
                          >
                            {student.userID?.maritalStatus === 0
                              ? "مجرد"
                              : student.userID?.maritalStatus === 1
                                ? "متاهل"
                                : "--"}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          {student?.userID?.dateOfBirth
                            ? calculateAge(student.userID.dateOfBirth)
                            : "--"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mx-auto my-20 flex flex-col items-center">
                <div>
                  <EmptyStudentList />
                </div>
                <p className="text-center mt-4">
                  {!!selectCourse
                    ? "این دوره هنوز فراگیری نداشته است."
                    : "دوره‌های شما هنوز فراگیری نداشته‌اند."}
                </p>
              </div>
            )}
          </div>
          {students && students?.length > 0 && (
            <div className="flex justify-center mt-14">
              <Pagination
                currentPage={currentPage}
                totalPages={Math.ceil(totalStudents / studentsPerPage)}
                onPageChange={setCurrentPage}
                totalItems={totalStudents}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentList;
