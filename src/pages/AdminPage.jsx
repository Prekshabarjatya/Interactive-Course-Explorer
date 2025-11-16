import Sidebar from "../components/layout/Sidebar"

const AdminPage = () => {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 p-6">
                Admin Panel
            </div>
        </div>
    )
}

export default AdminPage;