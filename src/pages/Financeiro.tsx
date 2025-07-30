import { AppLayout } from "@/components/Layout/AppLayout"

export default function Financeiro() {
  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financeiro</h1>
          <p className="text-muted-foreground">
            Controle receitas, despesas e fluxo de caixa
          </p>
        </div>
      </div>
      
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <p className="text-muted-foreground">
          Módulo financeiro em desenvolvimento...
        </p>
      </div>
    </AppLayout>
  )
}