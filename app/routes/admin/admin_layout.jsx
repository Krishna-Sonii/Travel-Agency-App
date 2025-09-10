import { Outlet } from "react-router";

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <h1>Admin Panel</h1>
      <Outlet /> {/* nested pages render here */}
    </div>
  );
}