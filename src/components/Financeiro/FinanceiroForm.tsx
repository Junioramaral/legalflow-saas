import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Movimentacao } from "./FinanceiroList"

interface FinanceiroFormProps {
  movimentacao?: Movimentacao | null
  tipo: "Receita" | "Despesa"
  onSave: (data: Omit<Movimentacao, "id">) => void
  onCancel: () => void
}

const categoriasReceita = [
  "Honorários Contratuais",
  "Honorários de Êxito",
  "Honorários Avulsos",
  "Reembolso de Despesas",
  "Outras Receitas"
]

const categoriasDespesa = [
  "Custas Processuais",
  "Taxas Cartoriais",
  "Honorários de Terceiros",
  "Despesas de Deslocamento",
  "Material de Escritório",
  "Aluguel",
  "Outras Despesas"
]

export function FinanceiroForm({ movimentacao, tipo, onSave, onCancel }: FinanceiroFormProps) {
  const [formData, setFormData] = useState({
    tipo: movimentacao?.tipo || tipo,
    categoria: movimentacao?.categoria || "",
    descricao: movimentacao?.descricao || "",
    valor: movimentacao?.valor || 0,
    data: movimentacao?.data || "",
    status: movimentacao?.status || "Pendente" as "Pendente" | "Pago" | "Recebido" | "Vencido",
    cliente: movimentacao?.cliente || "",
    processo: movimentacao?.processo || "",
    contaBancaria: movimentacao?.contaBancaria || ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const categorias = formData.tipo === "Receita" ? categoriasReceita : categoriasDespesa

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="categoria">Categoria</Label>
          <Select value={formData.categoria} onValueChange={(value) => handleInputChange("categoria", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione a categoria" />
            </SelectTrigger>
            <SelectContent>
              {categorias.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="valor">Valor (R$)</Label>
          <Input
            id="valor"
            type="number"
            step="0.01"
            min="0"
            value={formData.valor}
            onChange={(e) => handleInputChange("valor", parseFloat(e.target.value) || 0)}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="descricao">Descrição</Label>
        <Textarea
          id="descricao"
          value={formData.descricao}
          onChange={(e) => handleInputChange("descricao", e.target.value)}
          placeholder="Descrição detalhada da movimentação"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="data">Data</Label>
          <Input
            id="data"
            type="date"
            value={formData.data}
            onChange={(e) => handleInputChange("data", e.target.value)}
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
              <SelectItem value="Pendente">Pendente</SelectItem>
              {formData.tipo === "Receita" && <SelectItem value="Recebido">Recebido</SelectItem>}
              {formData.tipo === "Despesa" && <SelectItem value="Pago">Pago</SelectItem>}
              <SelectItem value="Vencido">Vencido</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cliente">Cliente (opcional)</Label>
          <Input
            id="cliente"
            value={formData.cliente}
            onChange={(e) => handleInputChange("cliente", e.target.value)}
            placeholder="Nome do cliente"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="processo">Processo (opcional)</Label>
          <Input
            id="processo"
            value={formData.processo}
            onChange={(e) => handleInputChange("processo", e.target.value)}
            placeholder="Número do processo"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contaBancaria">Conta Bancária</Label>
        <Select value={formData.contaBancaria} onValueChange={(value) => handleInputChange("contaBancaria", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione a conta" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Banco do Brasil">Banco do Brasil</SelectItem>
            <SelectItem value="Itaú">Itaú</SelectItem>
            <SelectItem value="Bradesco">Bradesco</SelectItem>
            <SelectItem value="Santander">Santander</SelectItem>
            <SelectItem value="Caixa">Caixa Econômica</SelectItem>
            <SelectItem value="Outros">Outros</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">
          {movimentacao ? "Atualizar" : "Salvar"}
        </Button>
      </div>
    </form>
  )
}