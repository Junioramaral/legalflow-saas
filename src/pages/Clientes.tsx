import { AppLayout } from "@/components/Layout/AppLayout"
import { ClientesList } from "@/components/Clientes/ClientesList"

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
      
      <ClientesList />
    </AppLayout>
  )
}