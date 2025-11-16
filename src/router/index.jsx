import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "../pages/Home"
import CoursePage from "../pages/CoursePage";
import AdminPage from "../pages/AdminPage"

export default function AppRouter(){
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/course/:courseId/topic/:topicId/subtopic/:subtopicId"
            element={<CoursePage />}
          />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </BrowserRouter>
    );
}
