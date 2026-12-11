import { Link } from "react-router-dom";

function AdminDashboard() {
    const stats = [
        { title: "Total Users", value: "—", icon: "👥" },
        { title: "Repair Requests", value: "—", icon: "🔧" },
        { title: "Pending Requests", value: "—", icon: "⏳" },
        { title: "Spare Parts", value: "—", icon: "📦" }
    ];

    const menu = [
        { title: "User Details", description: "View and manage registered users", link: "/admin/users", icon: "👥" },
        { title: "Repair Requests", description: "Manage customer repair requests", link: "/admin/requests", icon: "🔧" },
        { title: "Spare Parts", description: "Manage available spare parts", link: "/admin/spareparts", icon: "📦" },
        { title: "Settings", description: "Manage admin settings", link: "/admin/settings", icon: "⚙️" }
    ];

    return (
        <div className="min-h-screen">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-teal-900">Admin Dashboard</h1>
                    <p className="text-gray-500 mt-2">Welcome to the ReTechLoop Admin Panel.</p>
                </div>
                <span className="bg-teal-100 text-teal-800 px-4 py-2 rounded-lg text-sm font-semibold">
                    Administrator
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                {stats.map((item, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-gray-500 text-sm">{item.title}</p>
                                <h2 className="text-3xl font-bold text-teal-900 mt-3">{item.value}</h2>
                            </div>
                            <span className="text-3xl bg-teal-50 p-3 rounded-xl">{item.icon}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Access</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {menu.map((item, index) => (
                        <Link
                            to={item.link}
                            key={index}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-300 transition"
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-3xl bg-teal-50 p-3 rounded-xl">{item.icon}</span>
                                <div>
                                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                                </div>
                                <span className="ml-auto text-teal-700 text-xl">→</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-3">Recent Activity</h2>
                <p className="text-gray-500 text-sm">
                    Recent user registrations and repair request activities will appear here.
                </p>
            </div>
        </div>
    );
}

export default AdminDashboard;