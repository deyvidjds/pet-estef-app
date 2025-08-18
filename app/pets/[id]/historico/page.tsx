import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import Link from "next/link"

// Mock data - in a real app this would come from a database based on pet ID
const getPetHistory = (petId: string) => {
  const allHistory = [
    {
      id: 1,
      petId: "1",
      petName: "Rex",
      petBreed: "Golden Retriever",
      service: "Banho Completo",
      date: "2024-01-08",
      time: "15:30",
      price: 55,
      duration: "45 min",
      professional: "Maria Silva",
      rating: 5,
      notes: "Pet muito comportado, adorou o banho!",
      status: "Concluído",
    },
    {
      id: 3,
      petId: "1",
      petName: "Rex",
      petBreed: "Golden Retriever",
      service: "Pacote Completo",
      date: "2023-12-20",
      time: "14:00",
      price: 85,
      duration: "90 min",
      professional: "Carlos Santos",
      rating: 4,
      notes: "Serviço completo, pet ficou cheiroso e bonito.",
      status: "Concluído",
    },
    {
      id: 5,
      petId: "1",
      petName: "Rex",
      petBreed: "Golden Retriever",
      service: "Tosa Higiênica",
      date: "2023-11-15",
      time: "10:00",
      price: 25,
      duration: "30 min",
      professional: "Ana Costa",
      rating: 5,
      notes: "Tosa perfeita, pet ficou muito limpo.",
      status: "Concluído",
    },
    {
      id: 2,
      petId: "2",
      petName: "Bella",
      petBreed: "Poodle",
      service: "Tosa Higiênica",
      date: "2024-01-03",
      time: "10:00",
      price: 25,
      duration: "30 min",
      professional: "Ana Costa",
      rating: 5,
      notes: "Tosa perfeita, pet ficou linda!",
      status: "Concluído",
    },
    {
      id: 4,
      petId: "2",
      petName: "Bella",
      petBreed: "Poodle",
      service: "Banho Completo",
      date: "2023-12-15",
      time: "11:30",
      price: 35,
      duration: "45 min",
      professional: "Maria Silva",
      rating: 5,
      notes: "Excelente atendimento como sempre!",
      status: "Concluído",
    },
  ]

  return allHistory.filter((service) => service.petId === petId)
}

const getPetInfo = (petId: string) => {
  const pets = [
    {
      id: "1",
      name: "Rex",
      breed: "Golden Retriever",
      age: 3,
      weight: 28,
      size: "Grande",
    },
    {
      id: "2",
      name: "Bella",
      breed: "Poodle",
      age: 2,
      weight: 8,
      size: "Pequeno",
    },
  ]

  return pets.find((pet) => pet.id === petId)
}

const renderStars = (rating: number) => {
  return "⭐".repeat(rating) + "☆".repeat(5 - rating)
}

export default function PetHistoricoPage({ params }: { params: { id: string } }) {
  const petHistory = getPetHistory(params.id)
  const petInfo = getPetInfo(params.id)

  if (!petInfo) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="max-w-6xl mx-auto px-4 py-8">
          <Card className="text-center py-12">
            <CardContent>
              <h3 className="text-xl font-semibold mb-2">Pet não encontrado</h3>
              <Button asChild>
                <Link href="/pets">← Voltar aos Pets</Link>
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  const totalSpent = petHistory.reduce((sum, service) => sum + service.price, 0)
  const averageRating =
    petHistory.length > 0 ? petHistory.reduce((sum, service) => sum + service.rating, 0) / petHistory.length : 0
  const lastService = petHistory.length > 0 ? petHistory[0].date : null

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/pets">← Voltar</Link>
            </Button>
            <div className="flex items-center gap-3">
              <span className="text-3xl">🐕</span>
              <div>
                <h1 className="text-3xl font-bold">{petInfo.name}</h1>
                <p className="text-muted-foreground">
                  {petInfo.breed} • {petInfo.age} anos • {petInfo.weight}kg
                </p>
              </div>
              <Badge variant="secondary">{petInfo.size}</Badge>
            </div>
          </div>
          <p className="text-muted-foreground">Histórico completo de serviços realizados</p>
        </div>

        {/* Pet Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <span className="text-xl">📊</span>
                Total de Visitas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">{petHistory.length}</p>
              <p className="text-sm text-muted-foreground">serviços realizados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <span className="text-xl">💰</span>
                Total Gasto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">R$ {totalSpent}</p>
              <p className="text-sm text-muted-foreground">investido no pet</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <span className="text-xl">⭐</span>
                Avaliação Média
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">{averageRating.toFixed(1)}</p>
              <p className="text-sm text-muted-foreground">{renderStars(Math.round(averageRating))}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <span className="text-xl">📅</span>
                Última Visita
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">
                {lastService ? new Date(lastService).toLocaleDateString("pt-BR") : "Nunca"}
              </p>
              <p className="text-sm text-muted-foreground">último serviço</p>
            </CardContent>
          </Card>
        </div>

        {/* Service History */}
        {petHistory.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Histórico de Serviços - {petInfo.name}</CardTitle>
              <CardDescription>Todos os serviços realizados, do mais recente ao mais antigo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {petHistory.map((service) => (
                  <div key={service.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">✨</span>
                        <div>
                          <h3 className="text-lg font-semibold">{service.service}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {service.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">R$ {service.price}</p>
                        <p className="text-sm text-muted-foreground">{service.duration}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Data e Horário</p>
                        <p className="font-semibold">
                          {new Date(service.date).toLocaleDateString("pt-BR")} às {service.time}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Profissional</p>
                        <p className="font-semibold">{service.professional}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-muted-foreground mb-1">Avaliação</p>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{renderStars(service.rating)}</span>
                        <span className="text-sm text-muted-foreground">({service.rating}/5)</span>
                      </div>
                    </div>

                    {service.notes && (
                      <div className="mb-4">
                        <p className="text-sm text-muted-foreground mb-1">Observações</p>
                        <p className="text-sm bg-muted p-3 rounded">{service.notes}</p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent" asChild>
                        <Link href="/agendar">Reagendar Serviço</Link>
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Avaliar Novamente
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <div className="text-6xl mb-4">🐾</div>
              <h3 className="text-xl font-semibold mb-2">Nenhum serviço realizado</h3>
              <p className="text-muted-foreground mb-6">
                {petInfo.name} ainda não teve nenhum serviço realizado na Pet Estef
              </p>
              <Button asChild>
                <Link href="/agendar">Agendar Primeiro Serviço</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
