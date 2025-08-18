import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import Link from "next/link"

// Mock data - in a real app this would come from a database
const pets = [
  {
    id: 1,
    name: "Rex",
    breed: "Golden Retriever",
    nextService: "2024-01-15",
  },
  {
    id: 2,
    name: "Bella",
    breed: "Poodle",
    nextService: "2024-01-20",
  },
]

const recentActivity = [
  {
    id: 1,
    type: "agendamento",
    message: "Agendamento confirmado para Rex - Banho Completo",
    date: "2024-01-10",
    icon: "✅",
  },
  {
    id: 2,
    type: "lembrete",
    message: "Lembrete: Agendamento amanhã às 14:00 para Rex",
    date: "2024-01-14",
    icon: "🔔",
  },
  {
    id: 3,
    type: "avaliacao",
    message: "Avalie o serviço realizado para Bella",
    date: "2024-01-08",
    icon: "⭐",
  },
]

export default function DashboardPage() {
  const creditInfo = {
    hasCredit: true,
    currentDebt: 120,
    dueDate: "2024-02-15",
    creditLimit: 500,
    status: "Em dia",
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Bem-vindo de volta, João!</h1>
          <p className="text-muted-foreground">Aqui está um resumo das atividades dos seus pets</p>
        </div>

        {creditInfo.hasCredit && creditInfo.currentDebt > 0 && (
          <Card className="mb-6 border-orange-200 bg-orange-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-800">
                <span className="text-2xl">💳</span>
                Informações de Crédito
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Valor em Aberto</p>
                  <p className="text-2xl font-bold text-orange-600">R$ {creditInfo.currentDebt}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Data de Vencimento</p>
                  <p className="font-semibold text-orange-800">
                    {new Date(creditInfo.dueDate).toLocaleDateString("pt-BR")}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Crédito Disponível</p>
                  <p className="font-semibold text-green-600">R$ {creditInfo.creditLimit - creditInfo.currentDebt}</p>
                </div>
              </div>
              <div className="mt-4">
                <Button size="sm" className="mr-2">
                  Quitar Débito
                </Button>
                <Button size="sm" variant="outline" className="bg-transparent">
                  Ver Histórico de Pagamentos
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📅</span>
                Próximo Agendamento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">15 de Janeiro, 14:00</p>
              <p className="font-semibold">Banho Completo - Rex</p>
              <Button size="sm" className="mt-3" asChild>
                <Link href="/agendamentos">Ver Detalhes</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🐕</span>
                Meus Pets
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary mb-2">{pets.length}</p>
              <p className="text-sm text-muted-foreground mb-3">pets cadastrados</p>
              <Button size="sm" variant="outline" asChild>
                <Link href="/pets">Gerenciar Pets</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                Histórico
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary mb-2">8</p>
              <p className="text-sm text-muted-foreground mb-3">serviços realizados</p>
              <Button size="sm" variant="outline" asChild>
                <Link href="/historico">Ver Histórico</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                Total Investido
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary mb-2">R$ 420</p>
              <p className="text-sm text-muted-foreground mb-3">em cuidados</p>
              <Button size="sm" variant="outline" asChild>
                <Link href="/historico">Ver Detalhes</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Atividades Recentes</CardTitle>
              <CardDescription>Últimas atualizações da sua conta</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                    <span className="text-lg">{activity.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(activity.date).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
              <CardDescription>Acesso rápido às principais funcionalidades</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button asChild className="w-full justify-start">
                <Link href="/agendar">
                  <span className="mr-2">📅</span>
                  Agendar Novo Serviço
                </Link>
              </Button>
              <Button variant="outline" asChild className="w-full justify-start bg-transparent">
                <Link href="/pets/novo">
                  <span className="mr-2">🐕</span>
                  Cadastrar Novo Pet
                </Link>
              </Button>
              <Button variant="outline" asChild className="w-full justify-start bg-transparent">
                <Link href="/perfil">
                  <span className="mr-2">👤</span>
                  Editar Perfil
                </Link>
              </Button>
              <Button variant="outline" asChild className="w-full justify-start bg-transparent">
                <Link href="/agendamentos">
                  <span className="mr-2">📋</span>
                  Ver Todos os Agendamentos
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* My Pets Quick View */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Meus Pets</CardTitle>
                <CardDescription>Visão rápida dos seus pets cadastrados</CardDescription>
              </div>
              <Button size="sm" variant="outline" asChild>
                <Link href="/pets/novo">Cadastrar Pet</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {pets.map((pet) => (
                <Card key={pet.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold flex items-center gap-2">
                          <span className="text-lg">🐕</span>
                          {pet.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{pet.breed}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Próximo: {new Date(pet.nextService).toLocaleDateString("pt-BR")}
                      </Badge>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
                        <Link href="/pets">Ver Detalhes</Link>
                      </Button>
                      <Button size="sm" className="flex-1" asChild>
                        <Link href="/agendar">Agendar</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
