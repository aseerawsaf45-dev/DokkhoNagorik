import { DashboardSidebar } from "@/components/shared/DashboardSidebar";

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-field text-ink flex">
      <DashboardSidebar role="business" />
      <main className="flex-1 lg:pl-64 pt-14 lg:pt-0 flex flex-col min-h-screen">
        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
