import { RoleGate } from "@/components/shared/RoleGate";
import { DashboardSidebar } from "@/components/shared/DashboardSidebar";

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGate role="business">
    <div className="min-h-screen bg-field text-ink flex">
      <DashboardSidebar role="business" />
      <main className="flex-1 min-w-0 lg:pl-64 pt-14 lg:pt-0 flex flex-col min-h-screen">
        <div className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-24 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
    </RoleGate>
  );
}
