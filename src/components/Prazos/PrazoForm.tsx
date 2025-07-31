import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Prazo } from "./PrazosList"

interface PrazoFormProps {
  prazo?: Prazo | null
  onSave: (data: Omit<Prazo, "id">) => void
  onCancel: () => void
}

export function PrazoForm({ prazo, onSave, onCancel }: PrazoFormProps) {
  const [formData, setFormData] = useState({
    tipo: prazo?.tipo || "Prazo" as "Prazo" | "Audiência",
    titulo: prazo?.titulo || "",
    processo: prazo?.processo || "",
    cliente: prazo?.cliente || "",
    dataVencimento: prazo?.dataVencimento || "",
    horaVencimento: prazo?.horaVencimento || "",
    local: prazo?.local || "",
    status: prazo?.status || "Pendente" as "Pendente" | "Cumprido" | "Vencido",
    responsavel: prazo?.responsavel || "",
    descricao: prazo?.descricao || "",
    prioridade: prazo?.prioridade || "Média" as "Baixa" | "Média" | "Alta"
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
          <Label htmlFor="tipo">Tipo</Label>
          <Select value={formData.tipo} onValueChange={(value) => handleInputChange("tipo", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Prazo">Prazo</SelectItem>
              <SelectItem value="Audiência">Audiência</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="prioridade">Prioridade</Label>
          <Select value={formData.prioridade} onValueChange={(value) => handleInputChange("prioridade", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione a prioridade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Baixa">Baixa</SelectItem>
              <SelectItem value="Média">Média</SelectItem>
              <SelectItem value="Alta">Alta</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="titulo">Título</Label>
        <Input
          id="titulo"
          value={formData.titulo}
          onChange={(e) => handleInputChange("titulo", e.target.value)}
          placeholder="Ex: Contestação, Audiência de Conciliação"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="processo">Processo</Label>
          <Input
            id="processo"
            value={formData.processo}
            onChange={(e) => handleInputChange("processo", e.target.value)}
            placeholder="Número do processo"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="cliente">Cliente</Label>
          <Input
            id="cliente"
            value={formData.cliente}
            onChange={(e) => handleInputChange("cliente", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="dataVencimento">Data de Vencimento</Label>
          <Input
            id="dataVencimento"
            type="date"
            value={formData.dataVencimento}
            onChange={(e) => handleInputChange("dataVencimento", e.target.value)}
            required
          />
        </div>
        
        {formData.tipo === "Audiência" && (
          <div className="space-y-2">
            <Label htmlFor="horaVencimento">Horário</Label>
            <Input
              id="horaVencimento"
              type="time"
              value={formData.horaVencimento}
              onChange={(e) => handleInputChange("horaVencimento", e.target.value)}
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Pendente">Pendente</SelectItem>
              <SelectItem value="Cumprido">Cumprido</SelectItem>
              <SelectItem value="Vencido">Vencido</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {formData.tipo === "Audiência" && (
        <div className="space-y-2">
          <Label htmlFor="local">Local</Label>
          <Input
            id="local"
            value={formData.local}
            onChange={(e) => handleInputChange("local", e.target.value)}
            placeholder="Ex: 1ª Vara Cível - Sala 2"
          />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="responsavel">Responsável</Label>
        <Input
          id="responsavel"
          value={formData.responsavel}
          onChange={(e) => handleInputChange("responsavel", e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="descricao">Descrição</Label>
        <Textarea
          id="descricao"
          value={formData.descricao}
          onChange={(e) => handleInputChange("descricao", e.target.value)}
          placeholder="Descrição detalhada do prazo ou audiência"
          rows={3}
        />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">
          {prazo ? "Atualizar" : "Salvar"}
        </Button>
      </div>
    </form>
  )
}