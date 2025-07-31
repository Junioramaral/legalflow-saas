import { AppLayout } from "@/components/Layout/AppLayout"
import { ProcessosList } from "@/components/Processos/ProcessosList"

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
      
      <ProcessosList />
    </AppLayout>
  )
}