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
const mockTransactions = [
  { id: 1, date: "2024-01-15", type: "entrada", description: "Banho - Rex", amount: 50, method: "dinheiro" },
  { id: 2, date: "2024-01-15", type: "entrada", description: "Tosa - Bella", amount: 80, method: "pix" },
  { id: 3, date: "2024-01-15", type: "saida", description: "Compra shampoo", amount: 120, method: "cartao" },
  { id: 4, date: "2024-01-14", type: "entrada", description: "Pacote completo - Max", amount: 120, method: "cartao" },
  { id: 5, date: "2024-01-14", type: "saida", description: "Conta de luz", amount: 280, method: "pix" },
]

export default function FluxoCaixaPage() {
  const [transactions, setTransactions] = useState(mockTransactions)
  const [newTransaction, setNewTransaction] = useState({
    type: "",
    description: "",
    amount: "",
    method: "",
  })

  const today = new Date().toISOString().split("T")[0]
  const todayTransactions = transactions.filter((t) => t.date === today)
  const totalEntradas = todayTransactions.filter((t) => t.type === "entrada").reduce((sum, t) => sum + t.amount, 0)
  const totalSaidas = todayTransactions.filter((t) => t.type === "saida").reduce((sum, t) => sum + t.amount, 0)
  const saldoDia = totalEntradas - totalSaidas

  const handleAddTransaction = () => {
    if (newTransaction.type && newTransaction.description && newTransaction.amount && newTransaction.method) {
      const transaction = {
        id: Date.now(),
        date: today,
        type: newTransaction.type,
        description: newTransaction.description,
        amount: Number.parseFloat(newTransaction.amount),
        method: newTransaction.method,
      }
      setTransactions([transaction, ...transactions])
      setNewTransaction({ type: "", description: "", amount: "", method: "" })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Fluxo de Caixa</h1>
          <p className="text-muted-foreground">Controle diário de entradas e saídas</p>
        </div>

        {/* Daily Summary */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-green-600">Entradas do Dia</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">R$ {totalEntradas.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Saídas do Dia</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">R$ {totalSaidas.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className={saldoDia >= 0 ? "text-green-600" : "text-red-600"}>Saldo do Dia</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-3xl font-bold ${saldoDia >= 0 ? "text-green-600" : "text-red-600"}`}>
                R$ {saldoDia.toLocaleString()}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Add Transaction */}
          <Card>
            <CardHeader>
              <CardTitle>Nova Transação</CardTitle>
              <CardDescription>Registre entradas e saídas do caixa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="type">Tipo</Label>
                <Select
                  value={newTransaction.type}
                  onValueChange={(value) => setNewTransaction({ ...newTransaction, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="entrada">Entrada</SelectItem>
                    <SelectItem value="saida">Saída</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Input
                  id="description"
                  value={newTransaction.description}
                  onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })}
                  placeholder="Ex: Banho - Rex"
                />
              </div>

              <div>
                <Label htmlFor="amount">Valor</Label>
                <Input
                  id="amount"
                  type="number"
                  value={newTransaction.amount}
                  onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })}
                  placeholder="0,00"
                />
              </div>

              <div>
                <Label htmlFor="method">Forma de Pagamento</Label>
                <Select
                  value={newTransaction.method}
                  onValueChange={(value) => setNewTransaction({ ...newTransaction, method: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a forma" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dinheiro">Dinheiro</SelectItem>
                    <SelectItem value="pix">PIX</SelectItem>
                    <SelectItem value="cartao">Cartão</SelectItem>
                    <SelectItem value="transferencia">Transferência</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleAddTransaction} className="w-full">
                Adicionar Transação
              </Button>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Transações Recentes</CardTitle>
              <CardDescription>Últimas movimentações do caixa</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {transactions.slice(0, 10).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">{transaction.description}</p>
                      <div className="flex gap-2 mt-1">
                        <Badge variant={transaction.type === "entrada" ? "default" : "destructive"}>
                          {transaction.type}
                        </Badge>
                        <Badge variant="outline">{transaction.method}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-lg font-bold ${transaction.type === "entrada" ? "text-green-600" : "text-red-600"}`}
                      >
                        {transaction.type === "entrada" ? "+" : "-"}R$ {transaction.amount.toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
