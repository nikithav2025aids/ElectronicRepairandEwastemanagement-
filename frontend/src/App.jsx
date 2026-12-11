import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import Dashboard from "./pages/user/Dashboard";
import RepairService from "./pages/user/RepairService";
import BookRepair from "./pages/user/BookRepair";
import SpareParts from "./pages/user/SpareParts";
import UserLayout from "./pages/user/UserLayout";
import TrackRepair from "./pages/user/TrackRepair";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserDetails from "./pages/admin/UserDetails";
import RepairRequest from "./pages/admin/RepairRequest";
import AdminSpareParts from "./pages/admin/SpareParts";
import Settings from "./pages/admin/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>

        <Route element={<UserLayout/>}>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/repairservice" element={<RepairService/>}/>
          <Route path="/bookrepair" element={<BookRepair/>}/>
          <Route path="/spareparts" element={<SpareParts/>}/>
          <Route path="/trackrepair" element={<TrackRepair/>}/>
        </Route>
        <Route path="/admin" element={<AdminLayout/>}>
    <Route index element={<Navigate to="dashboard" replace/>}/>
    <Route path="dashboard" element={<AdminDashboard/>}/>
    <Route path="users" element={<UserDetails/>}/>
    <Route path="requests" element={<RepairRequest/>}/>
    <Route path="spareparts" element={<AdminSpareParts/>}/>
    <Route path="settings" element={<Settings/>}/>
</Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
