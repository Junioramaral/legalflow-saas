import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { 
  validateCPF, 
  validateCNPJ, 
  formatCPF, 
  formatCNPJ, 
  formatPhone, 
  formatCEP, 
  consultarCEP 
} from "@/lib/validations"
import { Cliente } from "./ClientesList"

interface ClienteFormProps {
  cliente?: Cliente | null
  onSave: (data: Omit<Cliente, "id" | "createdAt">) => void
  onCancel: () => void
}

export function ClienteForm({ cliente, onSave, onCancel }: ClienteFormProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    // Dados básicos
    nome: cliente?.nome || "",
    tipo: cliente?.tipo || "PF" as "PF" | "PJ",
    nomeFantasia: "",
    
    // Contatos
    telefone: cliente?.telefone || "",
    celular: "",
    telefoneComercial: "",
    email: cliente?.email || "",
    emailCobranca: "",
    
    // Dados Pessoa Física
    cpf: "",
    rg: "",
    orgaoEmissor: "",
    ufRG: "",
    dataNascimento: "",
    nacionalidade: "Brasileira",
    estadoCivil: "",
    profissao: "",
    nomeMae: "",
    nomePai: "",
    
    // Dados Pessoa Jurídica
    cnpj: "",
    inscricaoEstadual: "",
    inscricaoMunicipal: "",
    dataFundacao: "",
    naturezaJuridica: "",
    atividadePrincipal: "",
    atividadesSecundarias: "",
    capitalSocial: "",
    representanteLegal: "",
    
    // Endereço
    cep: cliente?.cep || "",
    logradouro: cliente?.rua || "",
    numero: cliente?.numero || "",
    complemento: cliente?.complemento || "",
    bairro: cliente?.bairro || "",
    cidade: cliente?.cidade || "",
    estado: cliente?.estado || "",
    pais: "Brasil",
    
    // Informações adicionais
    observacoes: "",
    origemCliente: "",
    status: cliente?.status || "Ativo" as "Ativo" | "Inativo" | "Encerrado" | "Negociando",
    parte: cliente?.parte || "Autor(a)" as "Autor(a)" | "Reu(a)" | "Reclamante" | "Reclamado",
    tipoContrato: cliente?.tipoContrato || "Assessoria Juridica Continua" as "Assessoria Juridica Continua" | "Quota Litius(êxito)" | "Valor fixo" | "Por Hora" | "Cobrança" | "Consulta" | "Demanda" | "Contratos"
  })
  const [loadingCEP, setLoadingCEP] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validação de documento
    if (formData.tipo === "PF" && !validateCPF(formData.cpf)) {
      toast({
        title: "Erro de validação",
        description: "CPF inválido. Verifique os dados inseridos.",
        variant: "destructive"
      })
      return
    }
    
    if (formData.tipo === "PJ" && !validateCNPJ(formData.cnpj)) {
      toast({
        title: "Erro de validação", 
        description: "CNPJ inválido. Verifique os dados inseridos.",
        variant: "destructive"
      })
      return
    }
    
    // Preparar dados para salvar
    const dataToSave = {
      nome: formData.nome,
      tipo: formData.tipo,
      documento: formData.tipo === "PF" ? formData.cpf : formData.cnpj,
      email: formData.email,
      telefone: formData.telefone,
      status: formData.status,
      parte: formData.parte,
      tipoContrato: formData.tipoContrato,
      cep: formData.cep,
      rua: formData.logradouro,
      numero: formData.numero,
      complemento: formData.complemento,
      bairro: formData.bairro,
      cidade: formData.cidade,
      estado: formData.estado
    }
    
    onSave(dataToSave)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleCPFChange = (value: string) => {
    const formatted = formatCPF(value)
    setFormData(prev => ({ ...prev, cpf: formatted }))
  }

  const handleCNPJChange = (value: string) => {
    const formatted = formatCNPJ(value)
    setFormData(prev => ({ ...prev, cnpj: formatted }))
  }

  const handleTelefoneChange = (field: string, value: string) => {
    const formatted = formatPhone(value)
    setFormData(prev => ({ ...prev, [field]: formatted }))
  }

  const handleCEPChange = async (value: string) => {
    const formatted = formatCEP(value)
    setFormData(prev => ({ ...prev, cep: formatted }))
    
    // Consultar CEP quando completo
    if (formatted.replace(/\D/g, '').length === 8) {
      setLoadingCEP(true)
      const endereco = await consultarCEP(formatted)
      if (endereco) {
        setFormData(prev => ({
          ...prev,
          logradouro: endereco.rua,
          bairro: endereco.bairro,
          cidade: endereco.cidade,
          estado: endereco.estado
        }))
        toast({
          title: "CEP encontrado",
          description: "Endereço preenchido automaticamente."
        })
      } else {
        toast({
          title: "CEP não encontrado",
          description: "Verifique o CEP informado.",
          variant: "destructive"
        })
      }
      setLoadingCEP(false)
    }
  }

  const handleLimparCampos = () => {
    setFormData({
      nome: "",
      tipo: "PF",
      nomeFantasia: "",
      telefone: "",
      celular: "",
      telefoneComercial: "",
      email: "",
      emailCobranca: "",
      cpf: "",
      rg: "",
      orgaoEmissor: "",
      ufRG: "",
      dataNascimento: "",
      nacionalidade: "Brasileira",
      estadoCivil: "",
      profissao: "",
      nomeMae: "",
      nomePai: "",
      cnpj: "",
      inscricaoEstadual: "",
      inscricaoMunicipal: "",
      dataFundacao: "",
      naturezaJuridica: "",
      atividadePrincipal: "",
      atividadesSecundarias: "",
      capitalSocial: "",
      representanteLegal: "",
      cep: "",
      logradouro: "",
      numero: "",
      complemento: "",
      bairro: "",
      cidade: "",
      estado: "",
      pais: "Brasil",
      observacoes: "",
      origemCliente: "",
      status: "Ativo",
      parte: "Autor(a)",
      tipoContrato: "Assessoria Juridica Continua"
    })
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Cadastro de Cliente</CardTitle>
          <CardDescription>
            Preencha as informações do cliente de acordo com o tipo selecionado
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Seleção do Tipo de Cliente */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">Tipo de Cliente *</Label>
              <RadioGroup 
                value={formData.tipo} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, tipo: value as "PF" | "PJ" }))}
                className="flex space-x-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="PF" id="pf" />
                  <Label htmlFor="pf">Pessoa Física</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="PJ" id="pj" />
                  <Label htmlFor="pj">Pessoa Jurídica</Label>
                </div>
              </RadioGroup>
            </div>

            <Tabs defaultValue="dados" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="dados">
                  {formData.tipo === "PF" ? "Dados Pessoais" : "Dados Empresariais"}
                </TabsTrigger>
                <TabsTrigger value="contatos">Contatos</TabsTrigger>
                <TabsTrigger value="endereco">Endereço</TabsTrigger>
                <TabsTrigger value="adicionais">Informações Adicionais</TabsTrigger>
              </TabsList>

              {/* Aba: Dados Pessoais/Empresariais */}
              <TabsContent value="dados" className="space-y-6">
                {/* Campos Comuns */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">
                      {formData.tipo === "PF" ? "Nome Completo *" : "Razão Social *"}
                    </Label>
                    <Input
                      id="nome"
                      value={formData.nome}
                      onChange={(e) => handleInputChange("nome", e.target.value)}
                      placeholder={formData.tipo === "PF" ? "Nome completo" : "Razão social da empresa"}
                      required
                    />
                  </div>
                  
                  {formData.tipo === "PJ" && (
                    <div className="space-y-2">
                      <Label htmlFor="nomeFantasia">Nome Fantasia</Label>
                      <Input
                        id="nomeFantasia"
                        value={formData.nomeFantasia}
                        onChange={(e) => handleInputChange("nomeFantasia", e.target.value)}
                        placeholder="Nome fantasia"
                      />
                    </div>
                  )}
                </div>

                {/* Campos Específicos para Pessoa Física */}
                {formData.tipo === "PF" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cpf">CPF *</Label>
                        <Input
                          id="cpf"
                          value={formData.cpf}
                          onChange={(e) => handleCPFChange(e.target.value)}
                          placeholder="000.000.000-00"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="rg">RG</Label>
                        <Input
                          id="rg"
                          value={formData.rg}
                          onChange={(e) => handleInputChange("rg", e.target.value)}
                          placeholder="00.000.000-0"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="orgaoEmissor">Órgão Emissor / UF</Label>
                        <div className="flex space-x-2">
                          <Input
                            id="orgaoEmissor"
                            value={formData.orgaoEmissor}
                            onChange={(e) => handleInputChange("orgaoEmissor", e.target.value)}
                            placeholder="SSP"
                            className="flex-1"
                          />
                          <Input
                            value={formData.ufRG}
                            onChange={(e) => handleInputChange("ufRG", e.target.value)}
                            placeholder="SP"
                            maxLength={2}
                            className="w-16"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dataNascimento">Data de Nascimento</Label>
                        <Input
                          id="dataNascimento"
                          type="date"
                          value={formData.dataNascimento}
                          onChange={(e) => handleInputChange("dataNascimento", e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="nacionalidade">Nacionalidade</Label>
                        <Input
                          id="nacionalidade"
                          value={formData.nacionalidade}
                          onChange={(e) => handleInputChange("nacionalidade", e.target.value)}
                          placeholder="Brasileira"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="estadoCivil">Estado Civil</Label>
                        <Select value={formData.estadoCivil} onValueChange={(value) => handleInputChange("estadoCivil", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Solteiro(a)">Solteiro(a)</SelectItem>
                            <SelectItem value="Casado(a)">Casado(a)</SelectItem>
                            <SelectItem value="Divorciado(a)">Divorciado(a)</SelectItem>
                            <SelectItem value="Viúvo(a)">Viúvo(a)</SelectItem>
                            <SelectItem value="União Estável">União Estável</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="profissao">Profissão</Label>
                        <Input
                          id="profissao"
                          value={formData.profissao}
                          onChange={(e) => handleInputChange("profissao", e.target.value)}
                          placeholder="Profissão"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="nomeMae">Nome da Mãe</Label>
                        <Input
                          id="nomeMae"
                          value={formData.nomeMae}
                          onChange={(e) => handleInputChange("nomeMae", e.target.value)}
                          placeholder="Nome completo da mãe"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="nomePai">Nome do Pai</Label>
                        <Input
                          id="nomePai"
                          value={formData.nomePai}
                          onChange={(e) => handleInputChange("nomePai", e.target.value)}
                          placeholder="Nome completo do pai"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Campos Específicos para Pessoa Jurídica */}
                {formData.tipo === "PJ" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cnpj">CNPJ *</Label>
                        <Input
                          id="cnpj"
                          value={formData.cnpj}
                          onChange={(e) => handleCNPJChange(e.target.value)}
                          placeholder="00.000.000/0000-00"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="inscricaoEstadual">Inscrição Estadual</Label>
                        <Input
                          id="inscricaoEstadual"
                          value={formData.inscricaoEstadual}
                          onChange={(e) => handleInputChange("inscricaoEstadual", e.target.value)}
                          placeholder="000.000.000.000"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="inscricaoMunicipal">Inscrição Municipal</Label>
                        <Input
                          id="inscricaoMunicipal"
                          value={formData.inscricaoMunicipal}
                          onChange={(e) => handleInputChange("inscricaoMunicipal", e.target.value)}
                          placeholder="0000000-0"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dataFundacao">Data de Fundação</Label>
                        <Input
                          id="dataFundacao"
                          type="date"
                          value={formData.dataFundacao}
                          onChange={(e) => handleInputChange("dataFundacao", e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="naturezaJuridica">Natureza Jurídica</Label>
                        <Input
                          id="naturezaJuridica"
                          value={formData.naturezaJuridica}
                          onChange={(e) => handleInputChange("naturezaJuridica", e.target.value)}
                          placeholder="Ex: Ltda, S/A, MEI"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="capitalSocial">Capital Social</Label>
                        <Input
                          id="capitalSocial"
                          value={formData.capitalSocial}
                          onChange={(e) => handleInputChange("capitalSocial", e.target.value)}
                          placeholder="R$ 0,00"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="atividadePrincipal">Atividade Principal (CNAE)</Label>
                        <Input
                          id="atividadePrincipal"
                          value={formData.atividadePrincipal}
                          onChange={(e) => handleInputChange("atividadePrincipal", e.target.value)}
                          placeholder="Código e descrição CNAE"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="representanteLegal">Representante Legal</Label>
                        <Input
                          id="representanteLegal"
                          value={formData.representanteLegal}
                          onChange={(e) => handleInputChange("representanteLegal", e.target.value)}
                          placeholder="Nome do responsável"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="atividadesSecundarias">Atividades Secundárias (CNAE)</Label>
                      <Textarea
                        id="atividadesSecundarias"
                        value={formData.atividadesSecundarias}
                        onChange={(e) => handleInputChange("atividadesSecundarias", e.target.value)}
                        placeholder="Códigos e descrições CNAE secundários"
                        rows={3}
                      />
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Aba: Contatos */}
              <TabsContent value="contatos" className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone Principal</Label>
                    <Input
                      id="telefone"
                      value={formData.telefone}
                      onChange={(e) => handleTelefoneChange("telefone", e.target.value)}
                      placeholder="(11) 1234-5678"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="celular">Celular</Label>
                    <Input
                      id="celular"
                      value={formData.celular}
                      onChange={(e) => handleTelefoneChange("celular", e.target.value)}
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="telefoneComercial">Telefone Comercial</Label>
                    <Input
                      id="telefoneComercial"
                      value={formData.telefoneComercial}
                      onChange={(e) => handleTelefoneChange("telefoneComercial", e.target.value)}
                      placeholder="(11) 1234-5678"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail Principal</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="email@exemplo.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="emailCobranca">E-mail para Cobrança</Label>
                    <Input
                      id="emailCobranca"
                      type="email"
                      value={formData.emailCobranca}
                      onChange={(e) => handleInputChange("emailCobranca", e.target.value)}
                      placeholder="cobranca@exemplo.com"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Aba: Endereço */}
              <TabsContent value="endereco" className="space-y-6">
                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cep">CEP</Label>
                    <Input
                      id="cep"
                      value={formData.cep}
                      onChange={(e) => handleCEPChange(e.target.value)}
                      placeholder="00000-000"
                      disabled={loadingCEP}
                    />
                    {loadingCEP && <span className="text-xs text-muted-foreground">Consultando CEP...</span>}
                  </div>
                  
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="logradouro">Logradouro</Label>
                    <Input
                      id="logradouro"
                      value={formData.logradouro}
                      onChange={(e) => handleInputChange("logradouro", e.target.value)}
                      placeholder="Rua, Avenida, etc."
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="numero">Número</Label>
                    <Input
                      id="numero"
                      value={formData.numero}
                      onChange={(e) => handleInputChange("numero", e.target.value)}
                      placeholder="123"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="complemento">Complemento</Label>
                    <Input
                      id="complemento"
                      value={formData.complemento}
                      onChange={(e) => handleInputChange("complemento", e.target.value)}
                      placeholder="Apto, Sala, etc."
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bairro">Bairro</Label>
                    <Input
                      id="bairro"
                      value={formData.bairro}
                      onChange={(e) => handleInputChange("bairro", e.target.value)}
                      placeholder="Bairro"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="cidade">Cidade</Label>
                    <Input
                      id="cidade"
                      value={formData.cidade}
                      onChange={(e) => handleInputChange("cidade", e.target.value)}
                      placeholder="Cidade"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="estado">Estado</Label>
                    <Select value={formData.estado} onValueChange={(value) => handleInputChange("estado", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="UF" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AC">AC</SelectItem>
                        <SelectItem value="AL">AL</SelectItem>
                        <SelectItem value="AP">AP</SelectItem>
                        <SelectItem value="AM">AM</SelectItem>
                        <SelectItem value="BA">BA</SelectItem>
                        <SelectItem value="CE">CE</SelectItem>
                        <SelectItem value="DF">DF</SelectItem>
                        <SelectItem value="ES">ES</SelectItem>
                        <SelectItem value="GO">GO</SelectItem>
                        <SelectItem value="MA">MA</SelectItem>
                        <SelectItem value="MT">MT</SelectItem>
                        <SelectItem value="MS">MS</SelectItem>
                        <SelectItem value="MG">MG</SelectItem>
                        <SelectItem value="PA">PA</SelectItem>
                        <SelectItem value="PB">PB</SelectItem>
                        <SelectItem value="PR">PR</SelectItem>
                        <SelectItem value="PE">PE</SelectItem>
                        <SelectItem value="PI">PI</SelectItem>
                        <SelectItem value="RJ">RJ</SelectItem>
                        <SelectItem value="RN">RN</SelectItem>
                        <SelectItem value="RS">RS</SelectItem>
                        <SelectItem value="RO">RO</SelectItem>
                        <SelectItem value="RR">RR</SelectItem>
                        <SelectItem value="SC">SC</SelectItem>
                        <SelectItem value="SP">SP</SelectItem>
                        <SelectItem value="SE">SE</SelectItem>
                        <SelectItem value="TO">TO</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pais">País</Label>
                    <Input
                      id="pais"
                      value={formData.pais}
                      onChange={(e) => handleInputChange("pais", e.target.value)}
                      placeholder="Brasil"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Aba: Informações Adicionais */}
              <TabsContent value="adicionais" className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ativo">Ativo</SelectItem>
                        <SelectItem value="Inativo">Inativo</SelectItem>
                        <SelectItem value="Encerrado">Encerrado</SelectItem>
                        <SelectItem value="Negociando">Negociando</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="parte">Parte</Label>
                    <Select value={formData.parte} onValueChange={(value) => handleInputChange("parte", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a parte" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Autor(a)">Autor(a)</SelectItem>
                        <SelectItem value="Reu(a)">Réu(Ré)</SelectItem>
                        <SelectItem value="Reclamante">Reclamante</SelectItem>
                        <SelectItem value="Reclamado">Reclamado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="origemCliente">Origem do Cliente</Label>
                    <Select value={formData.origemCliente} onValueChange={(value) => handleInputChange("origemCliente", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Como conheceu?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Indicação">Indicação</SelectItem>
                        <SelectItem value="Website">Website</SelectItem>
                        <SelectItem value="Redes Sociais">Redes Sociais</SelectItem>
                        <SelectItem value="Evento">Evento</SelectItem>
                        <SelectItem value="Publicidade">Publicidade</SelectItem>
                        <SelectItem value="Outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tipoContrato">Tipo de Contrato</Label>
                  <Select value={formData.tipoContrato} onValueChange={(value) => handleInputChange("tipoContrato", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Assessoria Juridica Continua">Assessoria Jurídica Contínua</SelectItem>
                      <SelectItem value="Quota Litius(êxito)">Quota Litis (êxito)</SelectItem>
                      <SelectItem value="Valor fixo">Valor Fixo</SelectItem>
                      <SelectItem value="Por Hora">Por Hora</SelectItem>
                      <SelectItem value="Cobrança">Cobrança</SelectItem>
                      <SelectItem value="Consulta">Consulta</SelectItem>
                      <SelectItem value="Demanda">Demanda</SelectItem>
                      <SelectItem value="Contratos">Contratos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="observacoes">Observações</Label>
                  <Textarea
                    id="observacoes"
                    value={formData.observacoes}
                    onChange={(e) => handleInputChange("observacoes", e.target.value)}
                    placeholder="Anotações gerais sobre o cliente..."
                    rows={4}
                  />
                </div>
              </TabsContent>
            </Tabs>

            {/* Botões de Ação */}
            <div className="flex justify-between pt-6">
              <div className="space-x-2">
                <Button type="button" variant="outline" onClick={onCancel}>
                  Cancelar
                </Button>
                <Button type="button" variant="secondary" onClick={handleLimparCampos}>
                  Limpar Campos
                </Button>
              </div>
              <Button type="submit" className="px-8">
                {cliente ? "Atualizar Cliente" : "Salvar Cliente"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}