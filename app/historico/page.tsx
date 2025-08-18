import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import Link from "next/link"

// TypeScript interfaces for better type safety
interface ServiceHistoryItem {
  id: number
  petName: string
  petBreed: string
  service: string
  date: string
  time: string
  price: number
  duration: string
  professional: string
  rating: number
  notes: string
}

// Mock data - in a real app this would come from a database
const serviceHistory: ServiceHistoryItem[] = [
  {
    id: 1,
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
  },
  {
    id: 2,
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
  },
  {
    id: 3,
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
  },
  {
    id: 4,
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
  },
]

// Explicit return type annotation
const renderStars = (rating: number): string => {
  return "⭐".repeat(rating) + "☆".repeat(5 - rating)
}

export default function HistoricoPage() {
  const totalSpent: number = serviceHistory.reduce((sum, service) => sum + service.price, 0)
  const averageRating: number = serviceHistory.reduce((sum, service) => sum + service.rating, 0) / serviceHistory.length

  const uniquePets: string[] = Array.from(new Set(serviceHistory.map((service) => service.petName)))

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Histórico de Serviços</h1>
          <p className="text-muted-foreground">Veja todos os serviços realizados para seus pets</p>
          <div className="flex gap-2 mt-4">
            <p className="text-sm text-muted-foreground mr-2">Ver histórico individual:</p>
            {uniquePets.map((petName, index) => (
              <Button key={petName} size="sm" variant="outline" asChild>
                <Link href={`/pets/${index + 1}/historico`}>{petName}</Link>
              </Button>
            ))}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Total de Serviços
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">{serviceHistory.length}</p>
              <p className="text-sm text-muted-foreground">serviços realizados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                Total Investido
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R$ {totalSpent}</p>
              <p className="text-sm text-muted-foreground">em cuidados com pets</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                Avaliação Média
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">{averageRating.toFixed(1)}</p>
              <p className="text-sm text-muted-foreground">{renderStars(Math.round(averageRating))}</p>
            </CardContent>
          </Card>
        </div>

        {/* Service History */}
        <Card>
          <CardHeader>
            <CardTitle>Histórico Detalhado</CardTitle>
            <CardDescription>Todos os serviços realizados, do mais recente ao mais antigo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {serviceHistory.map((service) => (
                <div key={service.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">🐕</span>
                      <div>
                        <h3 className="text-lg font-semibold">{service.service}</h3>
                        <p className="text-muted-foreground">
                          {service.petName} - {service.petBreed}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">R$ {service.price}</p>
                      <p className="text-sm text-muted-foreground">{service.duration}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-
