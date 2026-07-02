import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Submit } from "./pages/Submit";
import { Lessons } from "./pages/Lessons";
import { LessonDetail } from "./pages/LessonDetail";
import { Growth } from "./pages/Growth";
import { ReportCard } from "./pages/ReportCard";
import { Store } from "./pages/Store";
import { Profile, Fees, Attendance, ConnectWithTeacher } from "./pages/Placeholders";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "lessons", Component: Lessons },
      { path: "growth", Component: Growth },
      { path: "attendance", Component: Attendance },
      { path: "connect", Component: ConnectWithTeacher },
      { path: "report", Component: ReportCard },
      { path: "store", Component: Store },
      { path: "profile", Component: Profile },
      { path: "fees", Component: Fees },
    ],
  },
  {
    path: "/submit",
    Component: Submit,
  },
  {
    path: "/lessons/:id",
    Component: LessonDetail,
  }
]);
