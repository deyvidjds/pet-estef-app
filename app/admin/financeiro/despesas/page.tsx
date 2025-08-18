"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AdminNavigation } from "@/components/admin-navigation"
import { Badge } from "@/components/ui/badge"

// Mock data
const mockDespesas = [
  {
    id: 1,
    date: "2024-01-15",
    description: "Shampoo profissional",
    category: "produtos",
    amount: 120,
    status: "pago",
    dueDate: "2024-01-15",
  },
  {
    id: 2,
    date: "2024-01-10",
    description: "Conta de luz",
    category: "utilidades",
    amount: 280,
    status: "pago",
    dueDate: "2024-01-10",
  },
  {
    id: 3,
    date: "2024-01-05",
    description: "Aluguel do espaço",
    category: "aluguel",
    amount: 2000,
    status: "pago",
    dueDate: "2024-01-05",
  },
  {
    id: 4,
    date: "2024-01-20",
    description: "Condicionador",
    category: "produtos",
    amount: 85,
    status: "pendente",
    dueDate: "2024-01-20",
  },
  {
    id: 5,
    date: "2024-01-25",
    description: "Internet",
    category: "utilidades",
    amount: 120,
    status: "pendente",
    dueDate: "2024-01-25",
  },
]

export default function DespesasPage() {
  const [despesas, setDespesas] = useState(mockDespesas)
  const [showForm, setShowForm] = useState(false)
  const [newDespesa, setNewDespesa] = useState({
    description: "",
    category: "",
    amount: "",
    dueDate: "",
  })

  const totalPago = despesas.filter((d) => d.status === "pago").reduce((sum, d) => sum + d.amount, 0)
  const totalPendente = despesas.filter((d) => d.status === "pendente").reduce((sum, d) => sum + d.amount, 0)

  const handleAddDespesa = () => {
    if (newDespesa.description && newDespesa.category && newDespesa.amount && newDespesa.dueDate) {
      const despesa = {
        id: Date.now(),
        date: new Date().toISOString().split("T")[0],
        description: newDespesa.description,
        category: newDespesa.category,
        amount: Number.parseFloat(newDespesa.amount),
        status: "pendente",
        dueDate: newDespesa.dueDate,
      }
      setDespesas([despesa, ...despesas])
      setNewDespesa({ description: "", category: "", amount: "", dueDate: "" })
      setShowForm(false)
    }
  }

  const updateStatus = (id: number, newStatus: string) => {
    setDespesas(
      despesas.map((d) =>
        d.id === id
          ? { ...d, status: newStatus, date: newStatus === "pago" ? new Date().toISOString().split("T")[0] : d.date }
          : d,
      ),
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Controle de Despesas</h1>
            <p className="text-muted-foreground">Gerencie contas e gastos do negócio</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>{showForm ? "Cancelar" : "Nova Despesa"}</Button>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Total Pago</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">R$ {totalPago.toLocaleString()}</p>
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
              <p className="text-3xl font-bold text-primary">R$ {(totalPago + totalPendente).toLocaleString()}</p>
            </CardContent>
          </Card>
        </div>

        {/* Add Expense Form */}
        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Nova Despesa</CardTitle>
              <CardDescription>Cadastre uma nova conta ou gasto</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="description">Descrição</Label>
                  <Input
                    id="description"
                    value={newDespesa.description}
                    onChange={(e) => setNewDespesa({ ...newDespesa, description: e.target.value })}
                    placeholder="Ex: Conta de luz"
                  />
                </div>

                <div>
                  <Label htmlFor="category">Categoria</Label>
                  <Select
                    value={newDespesa.category}
                    onValueChange={(value) => setNewDespesa({ ...newDespesa, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="produtos">Produtos</SelectItem>
                      <SelectItem value="utilidades">Utilidades</SelectItem>
                      <SelectItem value="aluguel">Aluguel</SelectItem>
                      <SelectItem value="salarios">Salários</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="equipamentos">Equipamentos</SelectItem>
                      <SelectItem value="outros">Outros</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="amount">Valor</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={newDespesa.amount}
                    onChange={(e) => setNewDespesa({ ...newDespesa, amount: e.target.value })}
                    placeholder="0,00"
                  />
                </div>

                <div>
                  <Label htmlFor="dueDate">Data de Vencimento</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={newDespesa.dueDate}
                    onChange={(e) => setNewDespesa({ ...newDespesa, dueDate: e.target.value })}
                  />
                </div>
              </div>

              <Button onClick={handleAddDespesa} className="w-full">
                Cadastrar Despesa
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Expenses List */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Despesas</CardTitle>
            <CardDescription>Todas as contas e gastos cadastrados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {despesas.map((despesa) => (
                <div key={despesa.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold">{despesa.description}</h3>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="outline">{despesa.category}</Badge>
                      <span className="text-sm text-muted-foreground">Venc: {despesa.dueDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-lg font-bold text-red-600">R$ {despesa.amount.toLocaleString()}</p>
                      {despesa.status === "pago" && (
                        <p className="text-sm text-muted-foreground">Pago em: {despesa.date}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant={despesa.status === "pago" ? "default" : "secondary"}>{despesa.status}</Badge>
                      {despesa.status === "pendente" ? (
                        <Button size="sm" onClick={() => updateStatus(despesa.id, "pago")}>
                          Marcar como Pago
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => updateStatus(despesa.id, "pendente")}>
                          Marcar como Pendente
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
