import { NavLink, Outlet } from "react-router-dom";

function AdminLayout() {
    return (
        <>
            <style>{`
                .admin-layout { display: flex; min-height: 100vh; background: #f8fafc; }
                .admin-sidebar { width: 250px; background: #103f40; padding: 25px 18px; color: white; flex-shrink: 0; }
                .admin-title { font-size: 23px; font-weight: bold; margin-bottom: 40px; }
                .admin-link { display: block; padding: 13px; margin-bottom: 8px; border-radius: 7px; color: #d5e5e3; text-decoration: none; }
                .admin-link:hover { background: #24595a; color: white; }
                .admin-link.active { background: #14b8a6; color: white; font-weight: bold; }
                .admin-content { flex: 1; padding: 35px; min-width: 0; }
            `}</style>

            <div className="admin-layout">
                <aside className="admin-sidebar">
                    <h2 className="admin-title">ReTechLoop</h2>
                    <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? "admin-link active" : "admin-link"}>Dashboard</NavLink>
                    <NavLink to="/admin/users" className={({ isActive }) => isActive ? "admin-link active" : "admin-link"}>User Details</NavLink>
                    <NavLink to="/admin/requests" className={({ isActive }) => isActive ? "admin-link active" : "admin-link"}>Repair Requests</NavLink>
                    <NavLink to="/admin/spareparts" className={({ isActive }) => isActive ? "admin-link active" : "admin-link"}>Spare Parts</NavLink>
                    <NavLink to="/admin/settings" className={({ isActive }) => isActive ? "admin-link active" : "admin-link"}>Settings</NavLink>
                </aside>
                <main className="admin-content">
                    <Outlet />
                </main>
            </div>
        </>
    );
}

export default AdminLayout;