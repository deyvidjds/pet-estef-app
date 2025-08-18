"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Navigation } from "@/components/navigation"
import { Clock } from "lucide-react"

// Mock data
const pets = [
  { id: 1, name: "Rex", breed: "Golden Retriever", size: "Grande" },
  { id: 2, name: "Bella", breed: "Poodle", size: "Pequeno" },
]

const services = [
  {
    id: 1,
    name: "Banho Completo",
    duration: "45 min",
    prices: { pequeno: 35, medio: 45, grande: 55, gigante: 65 },
    icon: "🛁",
  },
  {
    id: 2,
    name: "Tosa Higiênica",
    duration: "30 min",
    prices: { pequeno: 25, medio: 30, grande: 35, gigante: 40 },
    icon: "✂️",
  },
  {
    id: 3,
    name: "Tosa Completa",
    duration: "60 min",
    prices: { pequeno: 45, medio: 55, grande: 65, gigante: 75 },
    icon: "💇",
  },
  {
    id: 4,
    name: "Pacote Completo",
    duration: "90 min",
    prices: { pequeno: 65, medio: 75, grande: 85, gigante: 95 },
    icon: "💅",
  },
]

const timeSlots = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
]

// Mock appointments for calendar view
const appointments = [
  { id: 1, date: new Date(2024, 11, 15), time: "09:00", pet: "Rex", service: "Banho Completo", status: "confirmado" },
  { id: 2, date: new Date(2024, 11, 15), time: "10:30", pet: "Bella", service: "Tosa Higiênica", status: "confirmado" },
  { id: 3, date: new Date(2024, 11, 16), time: "14:00", pet: "Max", service: "Pacote Completo", status: "pendente" },
]

export default function AgendaPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedPet, setSelectedPet] = useState<string>("")
  const [selectedService, setSelectedService] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [notes, setNotes] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const selectedDateAppointments = appointments.filter(
    (apt) => selectedDate && apt.date.toDateString() === selectedDate.toDateString(),
  )

  const availableSlots = timeSlots.filter((slot) => !selectedDateAppointments.some((apt) => apt.time === slot))

  const handleBooking = () => {
    // Handle booking logic
    setIsDialogOpen(false)
    // Reset form
    setSelectedPet("")
    setSelectedService("")
    setSelectedTime("")
    setNotes("")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Agenda</h1>
          <p className="text-muted-foreground">Visualize e gerencie seus agendamentos</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Calendário
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date() || date.getDay() === 0}
                  className="rounded-md border"
                />

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Confirmado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Pendente</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm">Cancelado</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Day View */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {selectedDate?.toLocaleDateString("pt-BR", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </CardTitle>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>Novo Agendamento</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Novo Agendamento</DialogTitle>
                        <DialogDescription>
                          Agende um serviço para {selectedDate?.toLocaleDateString("pt-BR")}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Pet</Label>
                          <Select value={selectedPet} onValueChange={setSelectedPet}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o pet" />
                            </SelectTrigger>
                            <SelectContent>
                              {pets.map((pet) => (
                                <SelectItem key={pet.id} value={pet.name}>
                                  {pet.name} - {pet.breed}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Serviço</Label>
                          <Select value={selectedService} onValueChange={setSelectedService}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o serviço" />
                            </SelectTrigger>
                            <SelectContent>
                              {services.map((service) => (
                                <SelectItem key={service.id} value={service.name}>
                                  {service.icon} {service.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Horário</Label>
                          <Select value={selectedTime} onValueChange={setSelectedTime}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o horário" />
                            </SelectTrigger>
                            <SelectContent>
                              {availableSlots.map((slot) => (
                                <SelectItem key={slot} value={slot}>
                                  {slot}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Observações</Label>
                          <Textarea
                            placeholder="Observações especiais..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={3}
                          />
                        </div>

                        <Button
                          onClick={handleBooking}
                          className="w-full"
                          disabled={!selectedPet || !selectedService || !selectedTime}
                        >
                          Confirmar Agendamento
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                {selectedDateAppointments.length > 0 ? (
                  <div className="space-y-3">
                    {selectedDateAppointments.map((appointment) => (
                      <Card key={appointment.id} className="border-l-4 border-l-green-500">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                {appointment.time}
                              </div>
                              <div>
                                <p className="font-semibold">{appointment.pet}</p>
                                <p className="text-sm text-muted-foreground">{appointment.service}</p>
                              </div>
                            </div>
                            <Badge variant={appointment.status === "confirmado" ? "default" : "secondary"}>
                              {appointment.status}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Nenhum agendamento para esta data</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Clique em "Novo Agendamento" para adicionar um serviço
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Available Time Slots */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Horários Disponíveis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-2">
                  {availableSlots.map((slot) => (
                    <Button key={slot} variant="outline" size="sm" className="text-xs bg-transparent">
                      {slot}
                    </Button>
                  ))}
                </div>
                {availableSlots.length === 0 && (
                  <p className="text-center text-muted-foreground py-4">
                    Todos os horários estão ocupados para esta data
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
