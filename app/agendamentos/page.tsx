import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import Link from "next/link"

// Mock data - in a real app this would come from a database
const appointments = [
  {
    id: 1,
    petName: "Rex",
    petBreed: "Golden Retriever",
    service: "Banho Completo",
    date: "2024-01-15",
    time: "14:00",
    status: "confirmado",
    price: 55,
    duration: "45 min",
  },
  {
    id: 2,
    petName: "Bella",
    petBreed: "Poodle",
    service: "Tosa Higiênica",
    date: "2024-01-20",
    time: "10:00",
    status: "pendente",
    price: 25,
    duration: "30 min",
  },
  {
    id: 3,
    petName: "Rex",
    petBreed: "Golden Retriever",
    service: "Pacote Completo",
    date: "2024-01-08",
    time: "15:30",
    status: "concluido",
    price: 85,
    duration: "90 min",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmado":
      return "bg-primary text-primary-foreground"
    case "pendente":
      return "bg-secondary text-secondary-foreground"
    case "concluido":
      return "bg-muted text-muted-foreground"
    case "cancelado":
      return "bg-destructive text-destructive-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

const getStatusText = (status: string) => {
  switch (status) {
    case "confirmado":
      return "Confirmado"
    case "pendente":
      return "Pendente"
    case "concluido":
      return "Concluído"
    case "cancelado":
      return "Cancelado"
    default:
      return status
  }
}

export default function AgendamentosPage() {
  const upcomingAppointments = appointments.filter((apt) => apt.status === "confirmado" || apt.status === "pendente")
  const pastAppointments = appointments.filter((apt) => apt.status === "concluido" || apt.status === "cancelado")

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Meus Agendamentos</h1>
            <p className="text-muted-foreground">Visualize e gerencie todos os seus agendamentos</p>
          </div>
          <Button asChild>
            <Link href="/agendar">Novo Agendamento</Link>
          </Button>
        </div>

        {/* Upcoming Appointments */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Próximos Agendamentos</h2>
          {upcomingAppointments.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {upcomingAppointments.map((appointment) => (
                <Card key={appointment.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <span className="text-xl">🐕</span>
                          {appointment.service}
                        </CardTitle>
                        <CardDescription>
                          {appointment.petName} - {appointment.petBreed}
                        </CardDescription>
                      </div>
                      <Badge className={getStatusColor(appointment.status)}>{getStatusText(appointment.status)}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Data:</span>
                        <span className="font-semibold">{new Date(appointment.date).toLocaleDateString("pt-BR")}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Horário:</span>
                        <span className="font-semibold">{appointment.time}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Duração:</span>
                        <span>{appointment.duration}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Valor:</span>
                        <span className="font-bold text-primary">R$ {appointment.price}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Reagendar
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Cancelar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <div className="text-4xl mb-4">📅</div>
                <h3 className="text-lg font-semibold mb-2">Nenhum agendamento próximo</h3>
                <p className="text-muted-foreground mb-4">Que tal agendar um serviço para seu pet?</p>
                <Button asChild>
                  <Link href="/agendar">Agendar Agora</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Past Appointments */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Histórico</h2>
          {pastAppointments.length > 0 ? (
            <div className="space-y-4">
              {pastAppointments.map((appointment) => (
                <Card key={appointment.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <span className="text-xl">🐕</span>
                        <div>
                          <h3 className="font-semibold">
                            {appointment.service} - {appointment.petName}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {new Date(appointment.date).toLocaleDateString("pt-BR")} às {appointment.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-primary">R$ {appointment.price}</span>
                        <Badge className={getStatusColor(appointment.status)}>
                          {getStatusText(appointment.status)}
                        </Badge>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Reagendar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <div className="text-4xl mb-4">📋</div>
                <h3 className="text-lg font-semibold mb-2">Nenhum histórico ainda</h3>
                <p className="text-muted-foreground">Seus agendamentos concluídos aparecerão aqui</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="mt-8">
          <Button variant="outline" asChild>
            <Link href="/dashboard">← Voltar ao Painel</Link>
          </Button>
        </div>
      </main>
    </div>
  )
}
