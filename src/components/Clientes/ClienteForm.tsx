import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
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
    nome: "",
    tipo: "PF" as "PF" | "PJ",
    documento: "",
    nomeFantasia: "",
    
    // Contatos
    telefone: "",
    celular: "",
    telefoneComercial: "",
    email: "",
    emailCobranca: "",
    
    // Endereço
    cep: "",
    rua: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
    pais: "Brasil",
    
    // Campos PF
    cpf: "",
    rg: "",
    orgaoEmissor: "",
    ufEmissor: "",
    dataNascimento: "",
    nacionalidade: "Brasileira",
    estadoCivil: "" as "Solteiro(a)" | "Casado(a)" | "Divorciado(a)" | "Viúvo(a)" | "União Estável" | "",
    profissao: "",
    nomeMae: "",
    nomePai: "",
    
    // Campos PJ
    cnpj: "",
    inscricaoEstadual: "",
    inscricaoMunicipal: "",
    dataFundacao: "",
    naturezaJuridica: "",
    atividadePrincipal: "",
    atividadesSecundarias: "",
    capitalSocial: 0,
    representanteLegal: "",
    
    // Campos adicionais
    observacoes: "",
    origemCliente: "" as "Indicação" | "Website" | "Redes Sociais" | "Evento" | "Outro" | "",
    status: "Ativo" as "Ativo" | "Inativo" | "Encerrado" | "Negociando",
    parte: "" as "Autor(a)" | "Reu(a)" | "Reclamante" | "Reclamado" | "",
    tipoContrato: "" as "Assessoria Juridica Continua" | "Quota Litius(êxito)" | "Valor fixo" | "Por Hora" | "Cobrança" | "Consulta" | "Demanda" | "Contratos" | ""
  })

  const [cepLoading, setCepLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [dataNascimento, setDataNascimento] = useState<Date>()
  const [dataFundacao, setDataFundacao] = useState<Date>()

  // Preenche os dados se estiver editando
  useEffect(() => {
    if (cliente) {
      setFormData({
        nome: cliente.nome || "",
        tipo: cliente.tipo || "PF",
        documento: cliente.documento || "",
        nomeFantasia: cliente.nomeFantasia || "",
        telefone: cliente.telefone || "",
        celular: cliente.celular || "",
        telefoneComercial: cliente.telefoneComercial || "",
        email: cliente.email || "",
        emailCobranca: cliente.emailCobranca || "",
        cep: cliente.cep || "",
        rua: cliente.rua || "",
        numero: cliente.numero || "",
        complemento: cliente.complemento || "",
        bairro: cliente.bairro || "",
        cidade: cliente.cidade || "",
        estado: cliente.estado || "",
        pais: cliente.pais || "Brasil",
        cpf: cliente.cpf || "",
        rg: cliente.rg || "",
        orgaoEmissor: cliente.orgaoEmissor || "",
        ufEmissor: cliente.ufEmissor || "",
        dataNascimento: cliente.dataNascimento || "",
        nacionalidade: cliente.nacionalidade || "Brasileira",
        estadoCivil: cliente.estadoCivil || "",
        profissao: cliente.profissao || "",
        nomeMae: cliente.nomeMae || "",
        nomePai: cliente.nomePai || "",
        cnpj: cliente.cnpj || "",
        inscricaoEstadual: cliente.inscricaoEstadual || "",
        inscricaoMunicipal: cliente.inscricaoMunicipal || "",
        dataFundacao: cliente.dataFundacao || "",
        naturezaJuridica: cliente.naturezaJuridica || "",
        atividadePrincipal: cliente.atividadePrincipal || "",
        atividadesSecundarias: cliente.atividadesSecundarias || "",
        capitalSocial: cliente.capitalSocial || 0,
        representanteLegal: cliente.representanteLegal || "",
        observacoes: cliente.observacoes || "",
        origemCliente: cliente.origemCliente || "",
        status: cliente.status || "Ativo",
        parte: cliente.parte || "",
        tipoContrato: cliente.tipoContrato || ""
      })
      
      if (cliente.dataNascimento) {
        setDataNascimento(new Date(cliente.dataNascimento))
      }
      if (cliente.dataFundacao) {
        setDataFundacao(new Date(cliente.dataFundacao))
      }
    }
  }, [cliente])

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Remove erro do campo quando usuário começa a digitar
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }

  const handleCPFChange = (value: string) => {
    const formatted = formatCPF(value)
    handleInputChange("cpf", formatted)
    handleInputChange("documento", formatted)
  }

  const handleCNPJChange = (value: string) => {
    const formatted = formatCNPJ(value)
    handleInputChange("cnpj", formatted)
    handleInputChange("documento", formatted)
  }

  const handleTelefoneChange = (field: string, value: string) => {
    const formatted = formatPhone(value)
    handleInputChange(field, formatted)
  }

  const handleCEPChange = async (value: string) => {
    const formatted = formatCEP(value)
    handleInputChange("cep", formatted)
    
    if (formatted.length === 9) {
      setCepLoading(true)
      try {
        const dadosCep = await consultarCEP(formatted)
        if (dadosCep) {
          setFormData(prev => ({
            ...prev,
            rua: dadosCep.rua,
            bairro: dadosCep.bairro,
            cidade: dadosCep.cidade,
            estado: dadosCep.estado
          }))
          toast({
            title: "CEP encontrado",
            description: "Endereço preenchido automaticamente"
          })
        } else {
          toast({
            title: "CEP não encontrado",
            description: "Verifique o CEP informado",
            variant: "destructive"
          })
        }
      } catch (error) {
        toast({
          title: "Erro ao consultar CEP",
          description: "Tente novamente mais tarde",
          variant: "destructive"
        })
      } finally {
        setCepLoading(false)
      }
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Validações básicas
    if (!formData.nome.trim()) {
      newErrors.nome = "Nome é obrigatório"
    }

    if (!formData.email.trim()) {
      newErrors.email = "E-mail principal é obrigatório"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "E-mail inválido"
    }

    if (formData.emailCobranca && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailCobranca)) {
      newErrors.emailCobranca = "E-mail de cobrança inválido"
    }

    if (!formData.telefone.trim()) {
      newErrors.telefone = "Telefone principal é obrigatório"
    }

    // Validações específicas por tipo
    if (formData.tipo === "PF") {
      if (!formData.cpf.trim()) {
        newErrors.cpf = "CPF é obrigatório"
      } else if (!validateCPF(formData.cpf)) {
        newErrors.cpf = "CPF inválido"
      }
    } else {
      if (!formData.cnpj.trim()) {
        newErrors.cnpj = "CNPJ é obrigatório"
      } else if (!validateCNPJ(formData.cnpj)) {
        newErrors.cnpj = "CNPJ inválido"
      }
    }

    // Validações de endereço
    if (!formData.cep.trim()) {
      newErrors.cep = "CEP é obrigatório"
    }
    if (!formData.rua.trim()) {
      newErrors.rua = "Logradouro é obrigatório"
    }
    if (!formData.numero.trim()) {
      newErrors.numero = "Número é obrigatório"
    }
    if (!formData.bairro.trim()) {
      newErrors.bairro = "Bairro é obrigatório"
    }
    if (!formData.cidade.trim()) {
      newErrors.cidade = "Cidade é obrigatória"
    }
    if (!formData.estado.trim()) {
      newErrors.estado = "Estado é obrigatório"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast({
        title: "Erro de validação",
        description: "Corrija os campos destacados",
        variant: "destructive"
      })
      return
    }

    const clienteData = {
      ...formData,
      dataNascimento: dataNascimento ? dataNascimento.toISOString().split('T')[0] : "",
      dataFundacao: dataFundacao ? dataFundacao.toISOString().split('T')[0] : "",
      // Converter campos vazios para undefined para campos opcionais
      estadoCivil: formData.estadoCivil || undefined,
      origemCliente: formData.origemCliente || undefined,
      parte: formData.parte || undefined,
      tipoContrato: formData.tipoContrato || undefined,
    }

    onSave(clienteData)
    toast({
      title: "Cliente salvo",
      description: `Cliente ${formData.nome} foi ${cliente ? "atualizado" : "cadastrado"} com sucesso`
    })
  }

  const handleLimparCampos = () => {
    setFormData({
      nome: "",
      tipo: "PF",
      documento: "",
      nomeFantasia: "",
      telefone: "",
      celular: "",
      telefoneComercial: "",
      email: "",
      emailCobranca: "",
      cep: "",
      rua: "",
      numero: "",
      complemento: "",
      bairro: "",
      cidade: "",
      estado: "",
      pais: "Brasil",
      cpf: "",
      rg: "",
      orgaoEmissor: "",
      ufEmissor: "",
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
      capitalSocial: 0,
      representanteLegal: "",
      observacoes: "",
      origemCliente: "",
      status: "Ativo",
      parte: "",
      tipoContrato: ""
    })
    setDataNascimento(undefined)
    setDataFundacao(undefined)
    setErrors({})
  }

  const estados = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA",
    "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN",
    "RS", "RO", "RR", "SC", "SP", "SE", "TO"
  ]

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{cliente ? "Editar Cliente" : "Novo Cliente"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Seleção de Tipo */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">Tipo de Cliente</Label>
            <RadioGroup
              value={formData.tipo}
              onValueChange={(value: "PF" | "PJ") => {
                handleInputChange("tipo", value)
                // Limpa documento quando troca tipo
                handleInputChange("documento", "")
                handleInputChange("cpf", "")
                handleInputChange("cnpj", "")
              }}
              className="flex space-x-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="PF" id="pf" />
                <Label htmlFor="pf">Pessoa Física (PF)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="PJ" id="pj" />
                <Label htmlFor="pj">Pessoa Jurídica (PJ)</Label>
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
            <TabsContent value="dados" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">
                    {formData.tipo === "PF" ? "Nome Completo" : "Razão Social"} *
                  </Label>
                  <Input
                    id="nome"
                    value={formData.nome}
                    onChange={(e) => handleInputChange("nome", e.target.value)}
                    placeholder={formData.tipo === "PF" ? "Digite o nome completo" : "Digite a razão social"}
                    className={errors.nome ? "border-destructive" : ""}
                  />
                  {errors.nome && <p className="text-sm text-destructive">{errors.nome}</p>}
                </div>

                {formData.tipo === "PJ" && (
                  <div className="space-y-2">
                    <Label htmlFor="nomeFantasia">Nome Fantasia</Label>
                    <Input
                      id="nomeFantasia"
                      value={formData.nomeFantasia}
                      onChange={(e) => handleInputChange("nomeFantasia", e.target.value)}
                      placeholder="Digite o nome fantasia"
                    />
                  </div>
                )}

                {formData.tipo === "PF" ? (
                  <div className="space-y-2">
                    <Label htmlFor="cpf">CPF *</Label>
                    <Input
                      id="cpf"
                      value={formData.cpf}
                      onChange={(e) => handleCPFChange(e.target.value)}
                      placeholder="000.000.000-00"
                      maxLength={14}
                      className={errors.cpf ? "border-destructive" : ""}
                    />
                    {errors.cpf && <p className="text-sm text-destructive">{errors.cpf}</p>}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label htmlFor="cnpj">CNPJ *</Label>
                    <Input
                      id="cnpj"
                      value={formData.cnpj}
                      onChange={(e) => handleCNPJChange(e.target.value)}
                      placeholder="00.000.000/0000-00"
                      maxLength={18}
                      className={errors.cnpj ? "border-destructive" : ""}
                    />
                    {errors.cnpj && <p className="text-sm text-destructive">{errors.cnpj}</p>}
                  </div>
                )}
              </div>

              {/* Campos específicos PF */}
              {formData.tipo === "PF" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="rg">RG</Label>
                      <Input
                        id="rg"
                        value={formData.rg}
                        onChange={(e) => handleInputChange("rg", e.target.value)}
                        placeholder="Digite o RG"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label htmlFor="orgaoEmissor">Órgão Emissor</Label>
                        <Input
                          id="orgaoEmissor"
                          value={formData.orgaoEmissor}
                          onChange={(e) => handleInputChange("orgaoEmissor", e.target.value)}
                          placeholder="SSP"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ufEmissor">UF</Label>
                        <Select value={formData.ufEmissor} onValueChange={(value) => handleInputChange("ufEmissor", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="UF" />
                          </SelectTrigger>
                          <SelectContent>
                            {estados.map(estado => (
                              <SelectItem key={estado} value={estado}>{estado}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Data de Nascimento</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !dataNascimento && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dataNascimento ? format(dataNascimento, "dd/MM/yyyy", { locale: ptBR }) : "Selecione uma data"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={dataNascimento}
                            onSelect={setDataNascimento}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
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
                          <SelectValue placeholder="Selecione o estado civil" />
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

                    <div className="space-y-2">
                      <Label htmlFor="profissao">Profissão</Label>
                      <Input
                        id="profissao"
                        value={formData.profissao}
                        onChange={(e) => handleInputChange("profissao", e.target.value)}
                        placeholder="Digite a profissão"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nomeMae">Nome da Mãe</Label>
                      <Input
                        id="nomeMae"
                        value={formData.nomeMae}
                        onChange={(e) => handleInputChange("nomeMae", e.target.value)}
                        placeholder="Digite o nome da mãe"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nomePai">Nome do Pai</Label>
                      <Input
                        id="nomePai"
                        value={formData.nomePai}
                        onChange={(e) => handleInputChange("nomePai", e.target.value)}
                        placeholder="Digite o nome do pai"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Campos específicos PJ */}
              {formData.tipo === "PJ" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="inscricaoEstadual">Inscrição Estadual (IE)</Label>
                      <Input
                        id="inscricaoEstadual"
                        value={formData.inscricaoEstadual}
                        onChange={(e) => handleInputChange("inscricaoEstadual", e.target.value)}
                        placeholder="Digite a IE"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="inscricaoMunicipal">Inscrição Municipal (IM)</Label>
                      <Input
                        id="inscricaoMunicipal"
                        value={formData.inscricaoMunicipal}
                        onChange={(e) => handleInputChange("inscricaoMunicipal", e.target.value)}
                        placeholder="Digite a IM"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Data de Fundação/Abertura</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !dataFundacao && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dataFundacao ? format(dataFundacao, "dd/MM/yyyy", { locale: ptBR }) : "Selecione uma data"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={dataFundacao}
                            onSelect={setDataFundacao}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="naturezaJuridica">Natureza Jurídica</Label>
                      <Input
                        id="naturezaJuridica"
                        value={formData.naturezaJuridica}
                        onChange={(e) => handleInputChange("naturezaJuridica", e.target.value)}
                        placeholder="Digite a natureza jurídica"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="atividadePrincipal">Atividade Principal (CNAE)</Label>
                      <Input
                        id="atividadePrincipal"
                        value={formData.atividadePrincipal}
                        onChange={(e) => handleInputChange("atividadePrincipal", e.target.value)}
                        placeholder="Digite a atividade principal"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="capitalSocial">Capital Social</Label>
                      <Input
                        id="capitalSocial"
                        type="number"
                        value={formData.capitalSocial}
                        onChange={(e) => handleInputChange("capitalSocial", parseFloat(e.target.value) || 0)}
                        placeholder="0"
                        step="0.01"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="atividadesSecundarias">Atividades Secundárias (CNAE)</Label>
                      <Textarea
                        id="atividadesSecundarias"
                        value={formData.atividadesSecundarias}
                        onChange={(e) => handleInputChange("atividadesSecundarias", e.target.value)}
                        placeholder="Digite as atividades secundárias (opcional)"
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="representanteLegal">Pessoa de Contato / Representante Legal</Label>
                      <Input
                        id="representanteLegal"
                        value={formData.representanteLegal}
                        onChange={(e) => handleInputChange("representanteLegal", e.target.value)}
                        placeholder="Nome da pessoa para contato"
                      />
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* Aba: Contatos */}
            <TabsContent value="contatos" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telefone">Telefone Principal *</Label>
                  <Input
                    id="telefone"
                    value={formData.telefone}
                    onChange={(e) => handleTelefoneChange("telefone", e.target.value)}
                    placeholder="(11) 1234-5678"
                    className={errors.telefone ? "border-destructive" : ""}
                  />
                  {errors.telefone && <p className="text-sm text-destructive">{errors.telefone}</p>}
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

                <div className="space-y-2">
                  <Label htmlFor="email">E-mail Principal *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="email@exemplo.com"
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emailCobranca">E-mail para Cobrança</Label>
                  <Input
                    id="emailCobranca"
                    type="email"
                    value={formData.emailCobranca}
                    onChange={(e) => handleInputChange("emailCobranca", e.target.value)}
                    placeholder="cobranca@exemplo.com"
                    className={errors.emailCobranca ? "border-destructive" : ""}
                  />
                  {errors.emailCobranca && <p className="text-sm text-destructive">{errors.emailCobranca}</p>}
                </div>
              </div>
            </TabsContent>

            {/* Aba: Endereço */}
            <TabsContent value="endereco" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cep">CEP *</Label>
                  <div className="relative">
                    <Input
                      id="cep"
                      value={formData.cep}
                      onChange={(e) => handleCEPChange(e.target.value)}
                      placeholder="00000-000"
                      maxLength={9}
                      className={errors.cep ? "border-destructive" : ""}
                    />
                    {cepLoading && (
                      <Loader2 className="absolute right-3 top-3 h-4 w-4 animate-spin" />
                    )}
                  </div>
                  {errors.cep && <p className="text-sm text-destructive">{errors.cep}</p>}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="rua">Logradouro *</Label>
                  <Input
                    id="rua"
                    value={formData.rua}
                    onChange={(e) => handleInputChange("rua", e.target.value)}
                    placeholder="Digite o logradouro"
                    className={errors.rua ? "border-destructive" : ""}
                  />
                  {errors.rua && <p className="text-sm text-destructive">{errors.rua}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="numero">Número *</Label>
                  <Input
                    id="numero"
                    value={formData.numero}
                    onChange={(e) => handleInputChange("numero", e.target.value)}
                    placeholder="123"
                    className={errors.numero ? "border-destructive" : ""}
                  />
                  {errors.numero && <p className="text-sm text-destructive">{errors.numero}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="complemento">Complemento</Label>
                  <Input
                    id="complemento"
                    value={formData.complemento}
                    onChange={(e) => handleInputChange("complemento", e.target.value)}
                    placeholder="Apto 101"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bairro">Bairro *</Label>
                  <Input
                    id="bairro"
                    value={formData.bairro}
                    onChange={(e) => handleInputChange("bairro", e.target.value)}
                    placeholder="Digite o bairro"
                    className={errors.bairro ? "border-destructive" : ""}
                  />
                  {errors.bairro && <p className="text-sm text-destructive">{errors.bairro}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cidade">Cidade *</Label>
                  <Input
                    id="cidade"
                    value={formData.cidade}
                    onChange={(e) => handleInputChange("cidade", e.target.value)}
                    placeholder="Digite a cidade"
                    className={errors.cidade ? "border-destructive" : ""}
                  />
                  {errors.cidade && <p className="text-sm text-destructive">{errors.cidade}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estado">Estado (UF) *</Label>
                  <Select value={formData.estado} onValueChange={(value) => handleInputChange("estado", value)}>
                    <SelectTrigger className={errors.estado ? "border-destructive" : ""}>
                      <SelectValue placeholder="Selecione o estado" />
                    </SelectTrigger>
                    <SelectContent>
                      {estados.map(estado => (
                        <SelectItem key={estado} value={estado}>{estado}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.estado && <p className="text-sm text-destructive">{errors.estado}</p>}
                </div>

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
            <TabsContent value="adicionais" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="origemCliente">Origem do Cliente</Label>
                  <Select value={formData.origemCliente} onValueChange={(value) => handleInputChange("origemCliente", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Como conheceu nossos serviços?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Indicação">Indicação</SelectItem>
                      <SelectItem value="Website">Website</SelectItem>
                      <SelectItem value="Redes Sociais">Redes Sociais</SelectItem>
                      <SelectItem value="Evento">Evento</SelectItem>
                      <SelectItem value="Outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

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
                      <SelectValue placeholder="Posição no processo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Autor(a)">Autor(a)</SelectItem>
                      <SelectItem value="Reu(a)">Reu(a)</SelectItem>
                      <SelectItem value="Reclamante">Reclamante</SelectItem>
                      <SelectItem value="Reclamado">Reclamado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tipoContrato">Tipo de Contrato</Label>
                  <Select value={formData.tipoContrato} onValueChange={(value) => handleInputChange("tipoContrato", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Tipo de contratação" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Assessoria Juridica Continua">Assessoria Jurídica Contínua</SelectItem>
                      <SelectItem value="Quota Litius(êxito)">Quota Litius (êxito)</SelectItem>
                      <SelectItem value="Valor fixo">Valor fixo</SelectItem>
                      <SelectItem value="Por Hora">Por Hora</SelectItem>
                      <SelectItem value="Cobrança">Cobrança</SelectItem>
                      <SelectItem value="Consulta">Consulta</SelectItem>
                      <SelectItem value="Demanda">Demanda</SelectItem>
                      <SelectItem value="Contratos">Contratos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="observacoes">Observações</Label>
                  <Textarea
                    id="observacoes"
                    value={formData.observacoes}
                    onChange={(e) => handleInputChange("observacoes", e.target.value)}
                    placeholder="Anotações gerais sobre o cliente..."
                    rows={4}
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Botões de Ação */}
          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="button" variant="outline" onClick={handleLimparCampos}>
              Limpar Campos
            </Button>
            <Button type="submit">
              {cliente ? "Atualizar Cliente" : "Salvar Cliente"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}