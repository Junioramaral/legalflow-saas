import { AppLayout } from "@/components/Layout/AppLayout"

export default function Clientes() {
  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Clientes</h1>
          <p className="text-muted-foreground">
            Gerencie seus clientes e informações de contato
          </p>
        </div>
      </div>
      
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <p className="text-muted-foreground">
          Módulo de clientes em desenvolvimento...
        </p>
      </div>
    </AppLayout>
  )
}