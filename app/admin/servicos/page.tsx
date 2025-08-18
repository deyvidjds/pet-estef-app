"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { AdminNavigation } from "@/components/admin-navigation"
import { Plus, Edit, Trash2, Package } from "lucide-react"

export default function AdminServicosPage() {
  // Mock data
  const [services, setServices] = useState([
    {
      id: 1,
      name: "Banho Completo",
      description: "Banho com produtos especializados e secagem profissional",
      duration: "45",
      prices: { pequeno: 35, medio: 45, grande: 55, gigante: 65 },
      icon: "🛁",
      active: true,
    },
    {
      id: 2,
      name: "Tosa Higiênica",
      description: "Corte especializado para higiene e conforto do seu pet",
      duration: "30",
      prices: { pequeno: 25, medio: 30, grande: 35, gigante: 40 },
      icon: "✂️",
      active: true,
    },
    {
      id: 3,
      name: "Tosa Completa",
      description: "Corte estético completo conforme padrão da raça",
      duration: "60",
      prices: { pequeno: 45, medio: 55, grande: 65, gigante: 75 },
      icon: "💇",
      active: true,
    },
  ])

  const [packages, setPackages] = useState([
    {
      id: 1,
      name: "Pacote Completo",
      description: "Banho, tosa, corte de unhas e limpeza de ouvidos",
      services: ["Banho Completo", "Tosa Completa"],
      duration: "90",
      prices: { pequeno: 65, medio: 75, grande: 85, gigante: 95 },
      discount: 10,
      active: true,
    },
    {
      id: 2,
      name: "Pacote Higiene",
      description: "Banho e tosa higiênica para manutenção",
      services: ["Banho Completo", "Tosa Higiênica"],
      duration: "75",
      prices: { pequeno: 55, medio: 65, grande: 75, gigante: 85 },
      discount: 5,
      active: true,
    },
  ])

  const [isServiceDialogOpen, setIsServiceDialogOpen] = useState(false)
  const [isPackageDialogOpen, setIsPackageDialogOpen] = useState(false)
  const [editingService, setEditingService] = useState<any>(null)
  const [editingPackage, setEditingPackage] = useState<any>(null)

  // Service form state
  const [serviceName, setServiceName] = useState("")
  const [serviceDescription, setServiceDescription] = useState("")
  const [serviceDuration, setServiceDuration] = useState("")
  const [serviceIcon, setServiceIcon] = useState("")
  const [servicePrices, setServicePrices] = useState({
    pequeno: 0,
    medio: 0,
    grande: 0,
    gigante: 0,
  })

  // Package form state
  const [packageName, setPackageName] = useState("")
  const [packageDescription, setPackageDescription] = useState("")
  const [packageServices, setPackageServices] = useState<string[]>([])
  const [packageDiscount, setPackageDiscount] = useState(0)

  const resetServiceForm = () => {
    setServiceName("")
    setServiceDescription("")
    setServiceDuration("")
    setServiceIcon("")
    setServicePrices({ pequeno: 0, medio: 0, grande: 0, gigante: 0 })
    setEditingService(null)
  }

  const resetPackageForm = () => {
    setPackageName("")
    setPackageDescription("")
    setPackageServices([])
    setPackageDiscount(0)
    setEditingPackage(null)
  }

  const handleEditService = (service: any) => {
    setEditingService(service)
    setServiceName(service.name)
    setServiceDescription(service.description)
    setServiceDuration(service.duration)
    setServiceIcon(service.icon)
    setServicePrices(service.prices)
    setIsServiceDialogOpen(true)
  }

  const handleEditPackage = (pkg: any) => {
    setEditingPackage(pkg)
    setPackageName(pkg.name)
    setPackageDescription(pkg.description)
    setPackageServices(pkg.services)
    setPackageDiscount(pkg.discount)
    setIsPackageDialogOpen(true)
  }

  const handleSaveService = () => {
    // Save service logic
    setIsServiceDialogOpen(false)
    resetServiceForm()
  }

  const handleSavePackage = () => {
    // Save package logic
    setIsPackageDialogOpen(false)
    resetPackageForm()
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Gerenciar Serviços</h1>
          <p className="text-muted-foreground">Configure serviços individuais e pacotes promocionais</p>
        </div>

        <div className="space-y-8">
          {/* Services Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Serviços Individuais</h2>
              <Dialog open={isServiceDialogOpen} onOpenChange={setIsServiceDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={resetServiceForm}>
                    <Plus className="h-4 w-4 mr-2" />
                    Novo Serviço
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{editingService ? "Editar Serviço" : "Novo Serviço"}</DialogTitle>
                    <DialogDescription>Configure os detalhes do serviço</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Nome do Serviço</Label>
                        <Input
                          value={serviceName}
                          onChange={(e) => setServiceName(e.target.value)}
                          placeholder="Ex: Banho Completo"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Ícone</Label>
                        <Input
                          value={serviceIcon}
                          onChange={(e) => setServiceIcon(e.target.value)}
                          placeholder="Ex: 🛁"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Descrição</Label>
                      <Textarea
                        value={serviceDescription}
                        onChange={(e) => setServiceDescription(e.target.value)}
                        placeholder="Descreva o serviço..."
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Duração (minutos)</Label>
                      <Input
                        type="number"
                        value={serviceDuration}
                        onChange={(e) => setServiceDuration(e.target.value)}
                        placeholder="45"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Preços por Porte</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm">Pequeno</Label>
                          <Input
                            type="number"
                            value={servicePrices.pequeno}
                            onChange={(e) => setServicePrices((prev) => ({ ...prev, pequeno: Number(e.target.value) }))}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Médio</Label>
                          <Input
                            type="number"
                            value={servicePrices.medio}
                            onChange={(e) => setServicePrices((prev) => ({ ...prev, medio: Number(e.target.value) }))}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Grande</Label>
                          <Input
                            type="number"
                            value={servicePrices.grande}
                            onChange={(e) => setServicePrices((prev) => ({ ...prev, grande: Number(e.target.value) }))}
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Gigante</Label>
                          <Input
                            type="number"
                            value={servicePrices.gigante}
                            onChange={(e) => setServicePrices((prev) => ({ ...prev, gigante: Number(e.target.value) }))}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsServiceDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleSaveService}>
                        {editingService ? "Salvar Alterações" : "Criar Serviço"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <Card key={service.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{service.icon}</span>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                      </div>
                      <Badge variant={service.active ? "default" : "secondary"}>
                        {service.active ? "Ativo" : "Inativo"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Duração:</span>
                        <span>{service.duration} min</span>
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Preços:</span>
                        <div className="grid grid-cols-2 gap-1 mt-1 text-xs">
                          <span>P: R$ {service.prices.pequeno}</span>
                          <span>M: R$ {service.prices.medio}</span>
                          <span>G: R$ {service.prices.grande}</span>
                          <span>GG: R$ {service.prices.gigante}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline" onClick={() => handleEditService(service)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Packages Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Pacotes Promocionais</h2>
              <Dialog open={isPackageDialogOpen} onOpenChange={setIsPackageDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={resetPackageForm}>
                    <Package className="h-4 w-4 mr-2" />
                    Novo Pacote
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{editingPackage ? "Editar Pacote" : "Novo Pacote"}</DialogTitle>
                    <DialogDescription>Configure os detalhes do pacote promocional</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Nome do Pacote</Label>
                      <Input
                        value={packageName}
                        onChange={(e) => setPackageName(e.target.value)}
                        placeholder="Ex: Pacote Completo"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Descrição</Label>
                      <Textarea
                        value={packageDescription}
                        onChange={(e) => setPackageDescription(e.target.value)}
                        placeholder="Descreva o pacote..."
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Desconto (%)</Label>
                      <Input
                        type="number"
                        value={packageDiscount}
                        onChange={(e) => setPackageDiscount(Number(e.target.value))}
                        placeholder="10"
                        max="50"
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsPackageDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleSavePackage}>
                        {editingPackage ? "Salvar Alterações" : "Criar Pacote"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {packages.map((pkg) => (
                <Card key={pkg.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{pkg.name}</CardTitle>
                      <div className="flex gap-2">
                        <Badge variant="secondary">{pkg.discount}% OFF</Badge>
                        <Badge variant={pkg.active ? "default" : "secondary"}>{pkg.active ? "Ativo" : "Inativo"}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">{pkg.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Duração:</span>
                        <span>{pkg.duration} min</span>
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Serviços inclusos:</span>
                        <ul className="list-disc list-inside mt-1 text-xs text-muted-foreground">
                          {pkg.services.map((service, index) => (
                            <li key={index}>{service}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Preços:</span>
                        <div className="grid grid-cols-2 gap-1 mt-1 text-xs">
                          <span>P: R$ {pkg.prices.pequeno}</span>
                          <span>M: R$ {pkg.prices.medio}</span>
                          <span>G: R$ {pkg.prices.grande}</span>
                          <span>GG: R$ {pkg.prices.gigante}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline" onClick={() => handleEditPackage(pkg)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
