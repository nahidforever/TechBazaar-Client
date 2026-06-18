import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-background">
      <div className="flex flex-1 overflow-hidden">
        {/* SideBar */}
        <DashboardSidebar></DashboardSidebar>

        <div className="flex-1 overflow-y-auto">
          {/* Navbar */}
          <div>Navbar</div>
          <main className="p-5">{children}</main>
        </div>
      </div>
    </div>
  );
}
