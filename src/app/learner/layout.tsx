import { RoleGate } from "@/components/shared/RoleGate";
import { DashboardSidebar } from "@/components/shared/DashboardSidebar";

export default function LearnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGate role="learner">
    <div className="min-h-screen bg-field text-ink flex">
      <DashboardSidebar role="learner" />
      <main className="flex-1 min-w-0 lg:pl-64 pt-14 lg:pt-0 flex flex-col min-h-screen">
        <div className="flex-1 px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pt-8 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
    </RoleGate>
  );
}
