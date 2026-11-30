// src/app/admin/layout.jsx
import AdminLayoutContent from "@/components/admin/AdminLayoutContent";

export const metadata = {
  title: "Admin Panel | Markazul Lisan",
};
export default function AdminLayout({ children }) {
  return <AdminLayoutContent>{children}</AdminLayoutContent>;
}