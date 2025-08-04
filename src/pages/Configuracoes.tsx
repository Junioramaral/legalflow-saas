import { AppLayout } from "@/components/Layout/AppLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useToast } from "@/components/ui/use-toast"

export default function Configuracoes() {
  const { toast } = useToast()
  const [userData, setUserData] = useState({
    nomeCompleto: "Dr. João Silva Santos",
    registroOAB: "SP 123.456",
    email: "joao@exemplo.com",
    telefone: "(11) 99999-9999"
  })

  const handleSave = () => {
    // Aqui será implementada a integração com Supabase
    // para salvar na tabela de advogados (multi-tenant)
    
    // Simular salvamento por enquanto
    console.log("Dados salvos:", userData)
    
    // Atualizar estado local (simulando sincronização)
    setUserData({...userData})
    
    toast({
      title: "Configurações salvas",
      description: "Suas informações foram atualizadas com sucesso.",
    })
  }

  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
          <p className="text-muted-foreground">
            Configure suas informações profissionais
          </p>
        </div>
      </div>
      
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Informações Profissionais</CardTitle>
            <CardDescription>
              Mantenha seus dados profissionais atualizados. Essas informações serão utilizadas em documentos e relatórios.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome Completo</Label>
                <Input
                  id="nome"
                  value={userData.nomeCompleto}
                  onChange={(e) => setUserData({...userData, nomeCompleto: e.target.value})}
                  placeholder="Seu nome completo"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="oab">Registro OAB</Label>
                <Input
                  id="oab"
                  value={userData.registroOAB}
                  onChange={(e) => setUserData({...userData, registroOAB: e.target.value})}
                  placeholder="Ex: SP 123.456"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={userData.email}
                  onChange={(e) => setUserData({...userData, email: e.target.value})}
                  placeholder="seu@email.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefone">Telefone</Label>
                <Input
                  id="telefone"
                  value={userData.telefone}
                  onChange={(e) => setUserData({...userData, telefone: e.target.value})}
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button onClick={handleSave}>Salvar Alterações</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preferências do Sistema</CardTitle>
            <CardDescription>
              Configurações gerais do sistema LPMS
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Outras configurações em desenvolvimento...
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}