import EditInstructorProfile from "@/components/DashboardComponents/EditInstructorProfile";
import { UserInfo } from "@/types/Auth";
import { Enrollment } from "@/types/Enrollments";
import { NextPage } from "next";
import { useParams, useSearchParams } from "next/navigation";
import UserAccount from "../profile/UserAccount";
import Bookmarks from "./Bookmarks";
import Counter from "./Counter";
import Messages from "./Messages";
import StudentList from "@/components/DashboardComponents/StudentList/StudentList";
import Instructor from "@/components/DashboardComponents/myCourses/Instructor";
import Student from "@/components/DashboardComponents/myCourses/Student";
import CourseStatistics from "./courseStatistics/CourseStatistics";
import FinancialReport from "./FinancialReport";
import StudentListEvents from "@/components/DashboardComponents/Studentlistevent/StudentListEvents";
import Events from "@/components/InstructorDashboard/Events";
import EventStatistics from "./eventStatistics/EventStatistics";

interface Props {
  user: UserInfo;
  courses: Enrollment[];
}

const InstructorDashboardDesktop: NextPage<Props> = ({ user, courses }) => {
  const searchParams = useSearchParams();
  const position = searchParams?.get("tab");
  const params = useParams();

  return (
    <div className=" w-full">
      {(params.dashboard === "instructor" || params.dashboard === "student") &&
        position === null && <Counter courses={courses} user={user} />}
      {!!(searchParams.get("tab") === "edit-instructor") && (
        <EditInstructorProfile />
      )}
      {!!(searchParams.get("tab") === "edit-student") && <UserAccount />}
      {!!(searchParams.get("tab") === "messages") && <Messages />}
      {!!(searchParams.get("tab") === "course-statistics") && (
        <CourseStatistics />
      )}
      {!!(searchParams.get("tab") === "financial-report") && (
        <FinancialReport />
      )}
      {!!(searchParams.get("tab") === "bookmarks") &&
        params.dashboard === "student" && <Bookmarks />}
      {!!(searchParams.get("tab") === "studentlist") && <StudentList />}
      {!!(searchParams.get("tab") === "my-courses") &&
        params.dashboard === "instructor" && <Instructor />}
      {!!(searchParams.get("tab") === "my-courses") &&
        params.dashboard === "student" && <Student user={user} type="course" />}
      {!!(searchParams.get("tab") === "my-events") &&
        params.dashboard === "student" && <Student user={user} type="event" />}
      {!!(searchParams.get("tab") === "studentlistEvent") && (
        <StudentListEvents />
      )}
      {!!(searchParams.get("tab") === "events-statistics") && (
        <EventStatistics />
      )}
      {!!(searchParams.get("tab") === "my-events") &&
        params.dashboard === "instructor" && <Events />}
    </div>
  );
};

export default InstructorDashboardDesktop;
