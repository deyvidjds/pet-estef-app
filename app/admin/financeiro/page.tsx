import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AdminNavigation } from "@/components/admin-navigation"
import Link from "next/link"

// Mock data - in a real app this would come from a database
const monthlyRevenue = [
  { month: "Jan", revenue: 12500, appointments: 156, averageTicket: 80 },
  { month: "Dez", revenue: 11200, appointments: 140, averageTicket: 80 },
  { month: "Nov", revenue: 10800, appointments: 135, averageTicket: 80 },
  { month: "Out", revenue: 13200, appointments: 165, averageTicket: 80 },
]

const serviceRevenue = [
  { service: "Banho Completo", revenue: 4500, count: 90, percentage: 36 },
  { service: "Pacote Completo", revenue: 3400, count: 40, percentage: 27 },
  { service: "Tosa Completa", revenue: 2800, count: 50, percentage: 22 },
  { service: "Tosa Higiênica", revenue: 1800, count: 72, percentage: 15 },
]

const expenses = [
  { category: "Produtos", amount: 2500, percentage: 20 },
  { category: "Salários", amount: 4000, percentage: 32 },
  { category: "Aluguel", amount: 2000, percentage: 16 },
  { category: "Energia/Água", amount: 800, percentage: 6 },
  { category: "Marketing", amount: 500, percentage: 4 },
  { category: "Outros", amount: 2700, percentage: 22 },
]

const currentMonth = monthlyRevenue[0]
const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
const netProfit = currentMonth.revenue - totalExpenses
const profitMargin = Math.round((netProfit / currentMonth.revenue) * 100)

export default function AdminFinanceiroPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Relatórios Financeiros</h1>
          <p className="text-muted-foreground">Acompanhe a performance financeira do seu negócio</p>
        </div>

        {/* Financial Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                Receita do Mês
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R$ {currentMonth.revenue.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">{currentMonth.appointments} agendamentos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Gastos do Mês
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-destructive">R$ {totalExpenses.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">custos operacionais</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📈</span>
                Lucro Líquido
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R$ {netProfit.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">margem de {profitMargin}%</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                Ticket Médio
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R$ {currentMonth.averageTicket}</p>
              <p className="text-sm text-muted-foreground">por atendimento</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Access Buttons */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link href="/admin/financeiro/fluxo-caixa">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-2">💰</div>
                <h3 className="font-semibold">Fluxo de Caixa</h3>
                <p className="text-sm text-muted-foreground">Controle diário</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/financeiro/recebimentos">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-2">📥</div>
                <h3 className="font-semibold">Recebimentos</h3>
                <p className="text-sm text-muted-foreground">Serviços realizados</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/financeiro/despesas">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-2">📤</div>
                <h3 className="font-semibold">Despesas</h3>
                <p className="text-sm text-muted-foreground">Contas e gastos</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/financeiro/relatorios">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-2">📊</div>
                <h3 className="font-semibold">Relatórios</h3>
                <p className="text-sm text-muted-foreground">Fechamentos</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Monthly Revenue Trend */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Receita por Mês</CardTitle>
              <CardDescription>Evolução da receita nos últimos meses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyRevenue.map((month, index) => (
                  <div key={month.month} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">{month.month} 2024</p>
                      <p className="text-sm text-muted-foreground">{month.appointments} agendamentos</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">R$ {month.revenue.toLocaleString()}</p>
                      {index > 0 && (
                        <p className="text-sm text-muted-foreground">
                          {month.revenue > monthlyRevenue[index - 1].revenue ? "↗️" : "↘️"}
                          {Math.abs(
                            ((month.revenue - monthlyRevenue[index - 1].revenue) / monthlyRevenue[index - 1].revenue) *
                              100,
                          ).toFixed(1)}
                          %
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Service Revenue Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Receita por Serviço</CardTitle>
              <CardDescription>Performance de cada tipo de serviço</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {serviceRevenue.map((service) => (
                  <div key={service.service} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{service.service}</span>
                      <span className="text-primary font-bold">R$ {service.revenue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{service.count} serviços</span>
                      <span>{service.percentage}% da receita</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${service.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Expenses Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Breakdown de Gastos</CardTitle>
            <CardDescription>Distribuição dos custos operacionais do mês</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {expenses.map((expense) => (
                <div key={expense.category} className="p-4 bg-muted rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">{expense.category}</span>
                    <span className="text-destructive font-bold">R$ {expense.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{expense.percentage}% do total</span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2 mt-2">
                    <div className="bg-destructive h-2 rounded-full" style={{ width: `${expense.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Export Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Exportar Relatórios</CardTitle>
            <CardDescription>Baixe relatórios detalhados para análise</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button variant="outline" className="bg-transparent">
                Exportar Receitas (PDF)
              </Button>
              <Button variant="outline" className="bg-transparent">
                Exportar Gastos (Excel)
              </Button>
              <Button variant="outline" className="bg-transparent">
                Relatório Completo (PDF)
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
