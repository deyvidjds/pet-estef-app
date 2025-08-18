"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AdminNavigation } from "@/components/admin-navigation"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data
const mockRecebimentos = [
  {
    id: 1,
    date: "2024-01-15",
    client: "Maria Silva",
    pet: "Rex",
    service: "Banho Completo",
    amount: 50,
    status: "recebido",
    method: "pix",
  },
  {
    id: 2,
    date: "2024-01-15",
    client: "João Santos",
    pet: "Bella",
    service: "Tosa Completa",
    amount: 80,
    status: "pendente",
    method: "dinheiro",
  },
  {
    id: 3,
    date: "2024-01-14",
    client: "Ana Costa",
    pet: "Max",
    service: "Pacote Completo",
    amount: 120,
    status: "recebido",
    method: "cartao",
  },
  {
    id: 4,
    date: "2024-01-14",
    client: "Pedro Lima",
    pet: "Luna",
    service: "Tosa Higiênica",
    amount: 35,
    status: "recebido",
    method: "pix",
  },
  {
    id: 5,
    date: "2024-01-13",
    client: "Carla Souza",
    pet: "Thor",
    service: "Banho Completo",
    amount: 60,
    status: "pendente",
    method: "dinheiro",
  },
]

export default function RecebimentosPage() {
  const [recebimentos, setRecebimentos] = useState(mockRecebimentos)
  const [filter, setFilter] = useState("todos")

  const filteredRecebimentos = recebimentos.filter((r) => filter === "todos" || r.status === filter)

  const totalRecebido = recebimentos.filter((r) => r.status === "recebido").reduce((sum, r) => sum + r.amount, 0)
  const totalPendente = recebimentos.filter((r) => r.status === "pendente").reduce((sum, r) => sum + r.amount, 0)

  const updateStatus = (id: number, newStatus: string) => {
    setRecebimentos(recebimentos.map((r) => (r.id === id ? { ...r, status: newStatus } : r)))
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Controle de Recebimentos</h1>
          <p className="text-muted-foreground">Gerencie os pagamentos dos serviços realizados</p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-green-600">Total Recebido</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">R$ {totalRecebido.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-orange-600">Pendente</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-orange-600">R$ {totalPendente.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Total Geral</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R$ {(totalRecebido + totalPendente).toLocaleString()}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filter and List */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Serviços Realizados</CardTitle>
                <CardDescription>Lista de todos os serviços e seus pagamentos</CardDescription>
              </div>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="recebido">Recebidos</SelectItem>
                  <SelectItem value="pendente">Pendentes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredRecebimentos.map((recebimento) => (
                <div key={recebimento.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="font-semibold">{recebimento.client}</h3>
                      <Badge variant="outline">{recebimento.pet}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{recebimento.service}</p>
                    <p className="text-sm text-muted-foreground">{recebimento.date}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-lg font-bold">R$ {recebimento.amount.toLocaleString()}</p>
                      <Badge variant="outline">{recebimento.method}</Badge>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant={recebimento.status === "recebido" ? "default" : "secondary"}>
                        {recebimento.status}
                      </Badge>
                      {recebimento.status === "pendente" && (
                        <Button size="sm" onClick={() => updateStatus(recebimento.id, "recebido")}>
                          Marcar como Recebido
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
