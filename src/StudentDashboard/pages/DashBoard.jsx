import CourseList from "../components/CourseList";
import EnrolledCourses from "../components/EnrolledCourses";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <CourseList />
      <EnrolledCourses />
    </div>
  );
};

export default Dashboard;