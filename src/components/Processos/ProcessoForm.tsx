import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Processo } from "./ProcessosList"

interface ProcessoFormProps {
  processo?: Processo | null
  onSave: (data: Omit<Processo, "id">) => void
  onCancel: () => void
}

export function ProcessoForm({ processo, onSave, onCancel }: ProcessoFormProps) {
  const [formData, setFormData] = useState({
    numero: processo?.numero || "",
    tipo: processo?.tipo || "",
    cliente: processo?.cliente || "",
    vara: processo?.vara || "",
    comarca: processo?.comarca || "",
    status: processo?.status || "Em Andamento" as "Em Andamento" | "Suspenso" | "Encerrado" | "Arquivado",
    valorCausa: processo?.valorCausa || "",
    dataAbertura: processo?.dataAbertura || "",
    advogadoResponsavel: processo?.advogadoResponsavel || "",
    objeto: processo?.objeto || ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="numero">Número do Processo</Label>
          <Input
            id="numero"
            value={formData.numero}
            onChange={(e) => handleInputChange("numero", e.target.value)}
            placeholder="0000000-00.0000.0.00.0000"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="tipo">Tipo de Ação</Label>
          <Input
            id="tipo"
            value={formData.tipo}
            onChange={(e) => handleInputChange("tipo", e.target.value)}
            placeholder="Ex: Ação de Cobrança"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cliente">Cliente</Label>
          <Input
            id="cliente"
            value={formData.cliente}
            onChange={(e) => handleInputChange("cliente", e.target.value)}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="advogadoResponsavel">Advogado Responsável</Label>
          <Input
            id="advogadoResponsavel"
            value={formData.advogadoResponsavel}
            onChange={(e) => handleInputChange("advogadoResponsavel", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="vara">Vara</Label>
          <Input
            id="vara"
            value={formData.vara}
            onChange={(e) => handleInputChange("vara", e.target.value)}
            placeholder="1ª Vara Cível"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="comarca">Comarca</Label>
          <Input
            id="comarca"
            value={formData.comarca}
            onChange={(e) => handleInputChange("comarca", e.target.value)}
            placeholder="São Paulo"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Em Andamento">Em Andamento</SelectItem>
              <SelectItem value="Suspenso">Suspenso</SelectItem>
              <SelectItem value="Encerrado">Encerrado</SelectItem>
              <SelectItem value="Arquivado">Arquivado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="valorCausa">Valor da Causa</Label>
          <Input
            id="valorCausa"
            value={formData.valorCausa}
            onChange={(e) => handleInputChange("valorCausa", e.target.value)}
            placeholder="R$ 0,00"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="dataAbertura">Data de Abertura</Label>
          <Input
            id="dataAbertura"
            type="date"
            value={formData.dataAbertura}
            onChange={(e) => handleInputChange("dataAbertura", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="objeto">Objeto/Ementa</Label>
        <Textarea
          id="objeto"
          value={formData.objeto}
          onChange={(e) => handleInputChange("objeto", e.target.value)}
          placeholder="Descrição do objeto do processo"
          rows={3}
          required
        />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">
          {processo ? "Atualizar" : "Salvar"}
        </Button>
      </div>
    </form>
  )
}