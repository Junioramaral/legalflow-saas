import { AppLayout } from "@/components/Layout/AppLayout"
import { DashboardCards } from "@/components/Dashboard/DashboardCards"
import { RecentProcesses } from "@/components/Dashboard/RecentProcesses" 
import { UpcomingDeadlines } from "@/components/Dashboard/UpcomingDeadlines"

const Index = () => {
  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Visão geral do seu escritório de advocacia
          </p>
        </div>
      </div>
      
      <DashboardCards />
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <RecentProcesses />
        </div>
        <div className="lg:col-span-3">
          <UpcomingDeadlines />
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
