"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AdminNavigation } from "@/components/admin-navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

// Mock data
const mockWeeklyData = [
  { week: "Semana 1 (01-07 Jan)", receitas: 2800, despesas: 1200, pets: 35, lucro: 1600 },
  { week: "Semana 2 (08-14 Jan)", receitas: 3200, despesas: 1400, pets: 42, lucro: 1800 },
  { week: "Semana 3 (15-21 Jan)", receitas: 2900, despesas: 1100, pets: 38, lucro: 1800 },
  { week: "Semana 4 (22-28 Jan)", receitas: 3400, despesas: 1500, pets: 45, lucro: 1900 },
]

const mockMonthlyData = [
  { month: "Janeiro 2024", receitas: 12500, despesas: 5200, pets: 160, lucro: 7300 },
  { month: "Dezembro 2023", receitas: 11200, despesas: 4800, pets: 145, lucro: 6400 },
  { month: "Novembro 2023", receitas: 10800, despesas: 4600, pets: 138, lucro: 6200 },
  { month: "Outubro 2023", receitas: 13200, despesas: 5400, pets: 172, lucro: 7800 },
]

const mockPetsByBreed = [
  { breed: "SRD (Sem Raça Definida)", count: 45, percentage: 28 },
  { breed: "Golden Retriever", count: 25, percentage: 16 },
  { breed: "Poodle", count: 22, percentage: 14 },
  { breed: "Labrador", count: 18, percentage: 11 },
  { breed: "Yorkshire", count: 15, percentage: 9 },
  { breed: "Shih Tzu", count: 12, percentage: 8 },
  { breed: "Outros", count: 23, percentage: 14 },
]

const mockPetsBySize = [
  { size: "Pequeno", count: 85, percentage: 53 },
  { size: "Médio", count: 45, percentage: 28 },
  { size: "Grande", count: 30, percentage: 19 },
]

export default function RelatoriosPage() {
  const [reportType, setReportType] = useState("semanal")

  const currentData = reportType === "semanal" ? mockWeeklyData : mockMonthlyData
  const totalPets = mockPetsBySize.reduce((sum, size) => sum + size.count, 0)

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Relatórios e Fechamentos</h1>
            <p className="text-muted-foreground">Análises detalhadas do desempenho do negócio</p>
          </div>
          <Select value={reportType} onValueChange={setReportType}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="semanal">Relatório Semanal</SelectItem>
              <SelectItem value="mensal">Relatório Mensal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Financial Performance */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Desempenho Financeiro - {reportType === "semanal" ? "Semanal" : "Mensal"}</CardTitle>
            <CardDescription>Evolução das receitas, despesas e lucros</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentData.map((period, index) => (
                <div key={period.week || period.month} className="p-4 bg-muted rounded-lg">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-lg">{period.week || period.month}</h3>
                    <Badge variant="outline">{period.pets} pets atendidos</Badge>
                  </div>

                  <div className="grid md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Receitas</p>
                      <p className="text-xl font-bold text-green-600">R$ {period.receitas.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Despesas</p>
                      <p className="text-xl font-bold text-red-600">R$ {period.despesas.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Lucro</p>
                      <p className="text-xl font-bold text-primary">R$ {period.lucro.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Margem</p>
                      <p className="text-xl font-bold text-primary">
                        {Math.round((period.lucro / period.receitas) * 100)}%
                      </p>
                    </div>
                  </div>

                  {index > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Crescimento em receitas:</span>
                        <span
                          className={
                            period.receitas > currentData[index - 1].receitas ? "text-green-600" : "text-red-600"
                          }
                        >
                          {period.receitas > currentData[index - 1].receitas ? "↗️" : "↘️"}
                          {Math.abs(
                            ((period.receitas - currentData[index - 1].receitas) / currentData[index - 1].receitas) *
                              100,
                          ).toFixed(1)}
                          %
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Pets by Breed */}
          <Card>
            <CardHeader>
              <CardTitle>Pets por Raça - Janeiro 2024</CardTitle>
              <CardDescription>Distribuição dos pets atendidos por raça</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPetsByBreed.map((breed) => (
                  <div key={breed.breed} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{breed.breed}</span>
                      <span className="text-primary font-bold">{breed.count} pets</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{breed.percentage}% do total</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${breed.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pets by Size */}
          <Card>
            <CardHeader>
              <CardTitle>Pets por Porte - Janeiro 2024</CardTitle>
              <CardDescription>Distribuição dos pets atendidos por porte</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockPetsBySize.map((size) => (
                  <div key={size.size} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-lg">{size.size}</span>
                      <span className="text-primary font-bold text-xl">{size.count} pets</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>
                        {size.percentage}% do total de {totalPets} pets
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div className="bg-primary h-3 rounded-full" style={{ width: `${size.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Export Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Exportar Relatórios</CardTitle>
            <CardDescription>Baixe relatórios detalhados para análise externa</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button variant="outline" className="bg-transparent">
                Fechamento Semanal (PDF)
              </Button>
              <Button variant="outline" className="bg-transparent">
                Fechamento Mensal (PDF)
              </Button>
              <Button variant="outline" className="bg-transparent">
                Relatório de Pets (Excel)
              </Button>
              <Button variant="outline" className="bg-transparent">
                Fluxo de Caixa (Excel)
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
