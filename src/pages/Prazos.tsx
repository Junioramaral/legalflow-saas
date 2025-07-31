import { AppLayout } from "@/components/Layout/AppLayout"
import { PrazosList } from "@/components/Prazos/PrazosList"

export default function Prazos() {
  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Prazos & Audiências</h1>
          <p className="text-muted-foreground">
            Gerencie prazos processuais e audiências
          </p>
        </div>
      </div>
      
      <PrazosList />
    </AppLayout>
  )
}