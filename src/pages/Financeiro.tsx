import { AppLayout } from "@/components/Layout/AppLayout"
import { FinanceiroList } from "@/components/Financeiro/FinanceiroList"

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
      
      <FinanceiroList />
    </AppLayout>
  )
}