import { AppLayout } from "@/components/Layout/AppLayout"

export default function Processos() {
  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Processos</h1>
          <p className="text-muted-foreground">
            Gerencie processos judiciais e extrajudiciais
          </p>
        </div>
      </div>
      
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <p className="text-muted-foreground">
          Módulo de processos em desenvolvimento...
        </p>
      </div>
    </AppLayout>
  )
}