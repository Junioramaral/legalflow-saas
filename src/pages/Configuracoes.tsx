import { AppLayout } from "@/components/Layout/AppLayout"

export default function Configuracoes() {
  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
          <p className="text-muted-foreground">
            Configure seu sistema e preferências
          </p>
        </div>
      </div>
      
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <p className="text-muted-foreground">
          Módulo de configurações em desenvolvimento...
        </p>
      </div>
    </AppLayout>
  )
}