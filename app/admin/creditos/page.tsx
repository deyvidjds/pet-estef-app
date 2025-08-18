"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AdminNavigation } from "@/components/admin-navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data - in a real app this would come from a database
const clientsWithCredit = [
  {
    id: 1,
    name: "João Silva",
    email: "joao@email.com",
    phone: "(11) 99999-9999",
    creditLimit: 500,
    currentDebt: 120,
    dueDate: "2024-02-15",
    status: "Em dia",
    lastPayment: "2024-01-10",
  },
  {
    id: 2,
    name: "Maria Santos",
    email: "maria@email.com",
    phone: "(11) 88888-8888",
    creditLimit: 300,
    currentDebt: 85,
    dueDate: "2024-02-20",
    status: "Em dia",
    lastPayment: "2024-01-15",
  },
  {
    id: 3,
    name: "Carlos Lima",
    email: "carlos@email.com",
    phone: "(11) 77777-7777",
    creditLimit: 200,
    currentDebt: 200,
    dueDate: "2024-01-25",
    status: "Vencido",
    lastPayment: "2023-12-20",
  },
]

const allClients = [
  { id: 1, name: "João Silva", email: "joao@email.com" },
  { id: 2, name: "Maria Santos", email: "maria@email.com" },
  { id: 3, name: "Carlos Lima", email: "carlos@email.com" },
  { id: 4, name: "Ana Costa", email: "ana@email.com" },
  { id: 5, name: "Pedro Oliveira", email: "pedro@email.com" },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "Em dia":
      return "bg-green-100 text-green-800"
    case "Vencido":
      return "bg-red-100 text-red-800"
    case "Próximo ao vencimento":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function AdminCreditosPage() {
  const [selectedClient, setSelectedClient] = useState("")
  const [creditLimit, setCreditLimit] = useState("")
  const [debtAmount, setDebtAmount] = useState("")
  const [dueDate, setDueDate] = useState("")

  const totalCreditGiven = clientsWithCredit.reduce((sum, client) => sum + client.creditLimit, 0)
  const totalDebt = clientsWithCredit.reduce((sum, client) => sum + client.currentDebt, 0)
  const overdueClients = clientsWithCredit.filter((client) => client.status === "Vencido").length

  const handleOpenCredit = () => {
    // In a real app, this would save to database
    console.log("Opening credit for client:", selectedClient, "Limit:", creditLimit)
    setSelectedClient("")
    setCreditLimit("")
  }

  const handleAddDebt = () => {
    // In a real app, this would save to database
    console.log("Adding debt:", debtAmount, "Due date:", dueDate)
    setDebtAmount("")
    setDueDate("")
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Gestão de Créditos</h1>
          <p className="text-muted-foreground">Gerencie limites de crédito e débitos dos clientes</p>
        </div>

        {/* Credit Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">💳</span>
                Crédito Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R$ {totalCreditGiven}</p>
              <p className="text-sm text-muted-foreground">limite concedido</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                Total em Débito
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">R$ {totalDebt}</p>
              <p className="text-sm text-muted-foreground">valor em aberto</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">⚠️</span>
                Clientes em Atraso
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">{overdueClients}</p>
              <p className="text-sm text-muted-foreground">precisam de atenção</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">👥</span>
                Com Crédito
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">{clientsWithCredit.length}</p>
              <p className="text-sm text-muted-foreground">clientes ativos</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <span className="mr-2">➕</span>
                Abrir Crédito
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Abrir Limite de Crédito</DialogTitle>
                <DialogDescription>Selecione um cliente e defina o limite de crédito</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="client">Cliente</Label>
                  <Select value={selectedClient} onValueChange={setSelectedClient}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um cliente" />
                    </SelectTrigger>
                    <SelectContent>
                      {allClients.map((client) => (
                        <SelectItem key={client.id} value={client.id.toString()}>
                          {client.name} - {client.email}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="limit">Limite de Crédito (R$)</Label>
                  <Input
                    id="limit"
                    type="number"
                    placeholder="0,00"
                    value={creditLimit}
                    onChange={(e) => setCreditLimit(e.target.value)}
                  />
                </div>
                <Button onClick={handleOpenCredit} className="w-full">
                  Abrir Crédito
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <span className="mr-2">💰</span>
                Adicionar Débito
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar Débito</DialogTitle>
                <DialogDescription>Registre um novo débito para um cliente</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="client-debt">Cliente</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um cliente" />
                    </SelectTrigger>
                    <SelectContent>
                      {clientsWithCredit.map((client) => (
                        <SelectItem key={client.id} value={client.id.toString()}>
                          {client.name} - Limite: R$ {client.creditLimit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="amount">Valor do Débito (R$)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0,00"
                    value={debtAmount}
                    onChange={(e) => setDebtAmount(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="due-date">Data de Vencimento</Label>
                  <Input id="due-date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                </div>
                <Button onClick={handleAddDebt} className="w-full">
                  Adicionar Débito
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Clients with Credit */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Clientes com Crédito</h2>
          {clientsWithCredit.map((client) => (
            <Card key={client.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-3">
                      <span className="text-2xl">👤</span>
                      {client.name}
                    </CardTitle>
                    <CardDescription>
                      {client.email} • {client.phone}
                    </CardDescription>
                  </div>
                  <Badge className={getStatusColor(client.status)}>{client.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Limite de Crédito</p>
                      <p className="text-2xl font-bold text-primary">R$ {client.creditLimit}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Crédito Disponível</p>
                      <p className="text-lg font-semibold text-green-600">
                        R$ {client.creditLimit - client.currentDebt}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Débito Atual</p>
                      <p className="text-2xl font-bold text-red-600">R$ {client.currentDebt}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Data de Vencimento</p>
                      <p className="font-semibold">{new Date(client.dueDate).toLocaleDateString("pt-BR")}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Último Pagamento</p>
                      <p className="font-semibold">{new Date(client.lastPayment).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Editar Limite
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Registrar Pagamento
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Histórico
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
