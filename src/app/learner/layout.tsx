import { DashboardSidebar } from "@/components/shared/DashboardSidebar";

export default function LearnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-field text-ink flex">
      <DashboardSidebar role="learner" />
      <main className="flex-1 lg:pl-64 pt-14 lg:pt-0 flex flex-col min-h-screen">
        <div className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
