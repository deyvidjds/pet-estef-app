"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { AdminNavigation } from "@/components/admin-navigation"

// Mock data - in a real app this would come from a database
const allAppointments = [
  {
    id: 1,
    date: "2024-01-15",
    time: "09:00",
    client: "João Silva",
    phone: "(11) 99999-9999",
    pet: "Rex",
    breed: "Golden Retriever",
    service: "Banho Completo",
    status: "confirmado",
    price: 55,
    duration: "45 min",
    notes: "Pet muito dócil",
  },
  {
    id: 2,
    date: "2024-01-15",
    time: "10:30",
    client: "Maria Santos",
    phone: "(11) 88888-8888",
    pet: "Bella",
    breed: "Poodle",
    service: "Tosa Higiênica",
    status: "em-andamento",
    price: 25,
    duration: "30 min",
    notes: "Nervosa com barulhos",
  },
  {
    id: 3,
    date: "2024-01-15",
    time: "14:00",
    client: "Carlos Lima",
    phone: "(11) 77777-7777",
    pet: "Max",
    breed: "Labrador",
    service: "Pacote Completo",
    status: "pendente",
    price: 85,
    duration: "90 min",
    notes: "",
  },
  {
    id: 4,
    date: "2024-01-16",
    time: "08:30",
    client: "Ana Costa",
    phone: "(11) 66666-6666",
    pet: "Luna",
    breed: "SRD",
    service: "Banho Completo",
    status: "confirmado",
    price: 45,
    duration: "45 min",
    notes: "Primeira vez no estabelecimento",
  },
]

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
    case "cancelado":
      return "bg-destructive text-destructive-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export default function AdminAgendamentosPage() {
  const [statusFilter, setStatusFilter] = useState("todos")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredAppointments = allAppointments.filter((appointment) => {
    const matchesStatus = statusFilter === "todos" || appointment.status === statusFilter
    const matchesSearch =
      appointment.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.pet.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.service.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesStatus && matchesSearch
  })

  const handleStatusChange = (appointmentId: number, newStatus: string) => {
    // In a real app, this would update the database
    console.log(`Changing appointment ${appointmentId} status to ${newStatus}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Gerenciar Agendamentos</h1>
          <p className="text-muted-foreground">Visualize e gerencie todos os agendamentos</p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Filtros</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Buscar por cliente, pet ou serviço..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os Status</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="confirmado">Confirmado</SelectItem>
                  <SelectItem value="em-andamento">Em Andamento</SelectItem>
                  <SelectItem value="concluido">Concluído</SelectItem>
                  <SelectItem value="cancelado">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Appointments List */}
        <div className="space-y-4">
          {filteredAppointments.map((appointment) => (
            <Card key={appointment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">
                        {new Date(appointment.date).toLocaleDateString("pt-BR")}
                      </p>
                      <p className="text-lg font-bold">{appointment.time}</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{appointment.service}</h3>
                      <p className="text-muted-foreground">
                        {appointment.client} - {appointment.pet} ({appointment.breed})
                      </p>
                      <p className="text-sm text-muted-foreground">{appointment.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">R$ {appointment.price}</p>
                    <p className="text-sm text-muted-foreground">{appointment.duration}</p>
                  </div>
                </div>

                {appointment.notes && (
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-1">Observações:</p>
                    <p className="text-sm bg-muted p-2 rounded">{appointment.notes}</p>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                  <div className="flex gap-2">
                    {appointment.status === "pendente" && (
                      <Button size="sm" onClick={() => handleStatusChange(appointment.id, "confirmado")}>
                        Confirmar
                      </Button>
                    )}
                    {appointment.status === "confirmado" && (
                      <Button size="sm" onClick={() => handleStatusChange(appointment.id, "em-andamento")}>
                        Iniciar Serviço
                      </Button>
                    )}
                    {appointment.status === "em-andamento" && (
                      <Button size="sm" onClick={() => handleStatusChange(appointment.id, "concluido")}>
                        Finalizar
                      </Button>
                    )}
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Reagendar
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleStatusChange(appointment.id, "cancelado")}
                    >
                      Cancelar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAppointments.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-lg font-semibold mb-2">Nenhum agendamento encontrado</h3>
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== "todos"
                  ? "Tente ajustar os filtros de busca"
                  : "Não há agendamentos para exibir"}
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
