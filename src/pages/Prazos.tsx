import { AppLayout } from "@/components/Layout/AppLayout"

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
      
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <p className="text-muted-foreground">
          Módulo de prazos e audiências em desenvolvimento...
        </p>
      </div>
    </AppLayout>
  )
}