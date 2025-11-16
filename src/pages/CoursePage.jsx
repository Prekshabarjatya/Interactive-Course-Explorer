import {useParams} from "react-router-dom";
import Sidebar from "../components/layout/Sidebar"
import Breadcrumbs from "../components/layout/Breadcrumbs"

const CoursePage = () => {
    const {courseId, topicId, subtopicId} = useParams();
return (
    <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 p-6 overflow-y-auto">
            <Breadcrumbs />
            <div className="mt-4">
                Rendering Content for {courseId}/{topicId}/{subtopicId}
            </div>
        </div>
    </div>
)
}

export default CoursePage;