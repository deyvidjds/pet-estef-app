import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AdminNavigation } from "@/components/admin-navigation"
import Link from "next/link"

// Mock data - in a real app this would come from a database
const todayStats = {
  appointments: 8,
  revenue: 420,
  newClients: 2,
  completedServices: 6,
}

const recentAppointments = [
  {
    id: 1,
    time: "09:00",
    client: "João Silva",
    pet: "Rex",
    service: "Banho Completo",
    status: "confirmado",
    price: 55,
  },
  {
    id: 2,
    time: "10:30",
    client: "Maria Santos",
    pet: "Bella",
    service: "Tosa Higiênica",
    status: "em-andamento",
    price: 25,
  },
  {
    id: 3,
    time: "14:00",
    client: "Carlos Lima",
    pet: "Max",
    service: "Pacote Completo",
    status: "pendente",
    price: 85,
  },
  {
    id: 4,
    time: "15:30",
    client: "Ana Costa",
    pet: "Luna",
    service: "Banho Completo",
    status: "confirmado",
    price: 45,
  },
]

const monthlyStats = {
  totalRevenue: 12500,
  totalAppointments: 156,
  averageTicket: 80,
  clientRetention: 85,
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmado":
      return "bg-primary text-primary-foreground"
    case "em-andamento":
      return "bg-secondary text-secondary-foreground"
    case "pendente":
      return "bg-muted text-muted-foreground"
    case "concluido":
      return "bg-accent text-accent-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard Administrativo</h1>
          <p className="text-muted-foreground">Visão geral do seu negócio de banho e tosa</p>
        </div>

        {/* Today's Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📅</span>
                Agendamentos Hoje
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">{todayStats.appointments}</p>
              <p className="text-sm text-muted-foreground">{todayStats.completedServices} concluídos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                Receita Hoje
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R$ {todayStats.revenue}</p>
              <p className="text-sm text-muted-foreground">
                Ticket médio: R$ {Math.round(todayStats.revenue / todayStats.completedServices)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">👥</span>
                Novos Clientes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">{todayStats.newClients}</p>
              <p className="text-sm text-muted-foreground">hoje</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                Serviços Concluídos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">{todayStats.completedServices}</p>
              <p className="text-sm text-muted-foreground">de {todayStats.appointments} agendados</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Today's Appointments */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Agendamentos de Hoje</CardTitle>
                  <CardDescription>Próximos serviços agendados</CardDescription>
                </div>
                <Button size="sm" asChild>
                  <Link href="/admin/agendamentos">Ver Todos</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <p className="text-sm font-semibold">{appointment.time}</p>
                      </div>
                      <div>
                        <p className="font-semibold">{appointment.service}</p>
                        <p className="text-sm text-muted-foreground">
                          {appointment.client} - {appointment.pet}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-primary">R$ {appointment.price}</span>
                      <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Performance do Mês</CardTitle>
              <CardDescription>Estatísticas de Janeiro 2024</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Receita Total</span>
                  <span className="text-2xl font-bold text-primary">
                    R$ {monthlyStats.totalRevenue.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total de Agendamentos</span>
                  <span className="text-xl font-semibold">{monthlyStats.totalAppointments}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Ticket Médio</span>
                  <span className="text-xl font-semibold">R$ {monthlyStats.averageTicket}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Retenção de Clientes</span>
                  <span className="text-xl font-semibold">{monthlyStats.clientRetention}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Acesso rápido às principais funcionalidades administrativas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button asChild className="h-20 flex-col gap-2">
                <Link href="/admin/agendamentos">
                  <span className="text-2xl">📅</span>
                  Gerenciar Agendamentos
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-20 flex-col gap-2 bg-transparent">
                <Link href="/admin/clientes">
                  <span className="text-2xl">👥</span>
                  Ver Clientes
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-20 flex-col gap-2 bg-transparent">
                <Link href="/admin/financeiro">
                  <span className="text-2xl">💰</span>
                  Relatórios Financeiros
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-20 flex-col gap-2 bg-transparent">
                <Link href="/admin/configuracoes">
                  <span className="text-2xl">⚙️</span>
                  Configurações
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
