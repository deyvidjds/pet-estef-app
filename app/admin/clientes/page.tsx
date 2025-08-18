import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AdminNavigation } from "@/components/admin-navigation"

// Mock data - in a real app this would come from a database
const clients = [
  {
    id: 1,
    name: "João Silva",
    email: "joao@email.com",
    phone: "(11) 99999-9999",
    address: "Rua das Flores, 123 - São Paulo, SP",
    joinDate: "2023-07-15",
    totalSpent: 420,
    totalServices: 8,
    lastService: "2024-01-10",
    pets: [{ name: "Rex", breed: "Golden Retriever", age: 3 }],
  },
  {
    id: 2,
    name: "Maria Santos",
    email: "maria@email.com",
    phone: "(11) 88888-8888",
    address: "Av. Paulista, 456 - São Paulo, SP",
    joinDate: "2023-09-20",
    totalSpent: 280,
    totalServices: 5,
    lastService: "2024-01-08",
    pets: [
      { name: "Bella", breed: "Poodle", age: 2 },
      { name: "Max", breed: "Labrador", age: 4 },
    ],
  },
  {
    id: 3,
    name: "Carlos Lima",
    email: "carlos@email.com",
    phone: "(11) 77777-7777",
    address: "Rua Augusta, 789 - São Paulo, SP",
    joinDate: "2023-11-10",
    totalSpent: 150,
    totalServices: 3,
    lastService: "2023-12-20",
    pets: [{ name: "Luna", breed: "SRD", age: 1 }],
  },
  {
    id: 4,
    name: "Ana Costa",
    email: "ana@email.com",
    phone: "(11) 66666-6666",
    address: "Rua Oscar Freire, 321 - São Paulo, SP",
    joinDate: "2024-01-05",
    totalSpent: 85,
    totalServices: 1,
    lastService: "2024-01-05",
    pets: [{ name: "Thor", breed: "Pastor Alemão", age: 5 }],
  },
]

const getClientStatus = (lastService: string) => {
  const lastServiceDate = new Date(lastService)
  const now = new Date()
  const daysDiff = Math.floor((now.getTime() - lastServiceDate.getTime()) / (1000 * 3600 * 24))

  if (daysDiff <= 30) return { status: "Ativo", color: "bg-primary text-primary-foreground" }
  if (daysDiff <= 90) return { status: "Regular", color: "bg-secondary text-secondary-foreground" }
  return { status: "Inativo", color: "bg-muted text-muted-foreground" }
}

export default function AdminClientesPage() {
  const totalClients = clients.length
  const activeClients = clients.filter((client) => getClientStatus(client.lastService).status === "Ativo").length
  const totalRevenue = clients.reduce((sum, client) => sum + client.totalSpent, 0)
  const averageSpent = Math.round(totalRevenue / totalClients)

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Gerenciar Clientes</h1>
          <p className="text-muted-foreground">Visualize informações detalhadas dos seus clientes</p>
        </div>

        {/* Client Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">👥</span>
                Total de Clientes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">{totalClients}</p>
              <p className="text-sm text-muted-foreground">{activeClients} ativos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                Receita Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R$ {totalRevenue}</p>
              <p className="text-sm text-muted-foreground">de todos os clientes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Gasto Médio
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R$ {averageSpent}</p>
              <p className="text-sm text-muted-foreground">por cliente</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🐕</span>
                Total de Pets
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">
                {clients.reduce((sum, client) => sum + client.pets.length, 0)}
              </p>
              <p className="text-sm text-muted-foreground">pets cadastrados</p>
            </CardContent>
          </Card>
        </div>

        {/* Clients List */}
        <div className="space-y-6">
          {clients.map((client) => {
            const clientStatus = getClientStatus(client.lastService)
            return (
              <Card key={client.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-3">
                        <span className="text-2xl">👤</span>
                        {client.name}
                      </CardTitle>
                      <CardDescription>
                        Cliente desde {new Date(client.joinDate).toLocaleDateString("pt-BR")}
                      </CardDescription>
                    </div>
                    <Badge className={clientStatus.color}>{clientStatus.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Contato</p>
                        <p className="font-semibold">{client.email}</p>
                        <p className="text-sm">{client.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Endereço</p>
                        <p className="text-sm">{client.address}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Pets</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {client.pets.map((pet, index) => (
                            <Badge key={index} variant="outline">
                              {pet.name} - {pet.breed}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Gasto</p>
                          <p className="text-2xl font-bold text-primary">R$ {client.totalSpent}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Serviços</p>
                          <p className="text-2xl font-bold text-primary">{client.totalServices}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Último Serviço</p>
                        <p className="font-semibold">{new Date(client.lastService).toLocaleDateString("pt-BR")}</p>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Ver Histórico
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Agendar Serviço
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Gerenciar Crédito
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Editar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}
