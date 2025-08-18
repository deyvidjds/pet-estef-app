import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import Link from "next/link"

// Mock data - in a real app this would come from a database
const pets = [
  {
    id: 1,
    name: "Rex",
    breed: "Golden Retriever",
    age: 3,
    weight: 28,
    size: "Grande",
    notes: "Muito dócil, gosta de água",
    lastService: "2024-01-10",
    nextService: "2024-01-15",
  },
  {
    id: 2,
    name: "Bella",
    breed: "Poodle",
    age: 2,
    weight: 8,
    size: "Pequeno",
    notes: "Nervosa com barulhos altos",
    lastService: "2024-01-05",
    nextService: "2024-01-20",
  },
]

export default function PetsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Meus Pets</h1>
            <p className="text-muted-foreground">Gerencie as informações dos seus pets</p>
          </div>
          <Button asChild>
            <Link href="/pets/novo">Cadastrar Pet</Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <Card key={pet.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-2xl">🐕</span>
                      {pet.name}
                    </CardTitle>
                    <CardDescription>{pet.breed}</CardDescription>
                  </div>
                  <Badge variant="secondary">{pet.size}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Idade</p>
                    <p className="font-semibold">{pet.age} anos</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Peso</p>
                    <p className="font-semibold">{pet.weight} kg</p>
                  </div>
                </div>

                {pet.notes && (
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">Observações</p>
                    <p className="text-sm bg-muted p-2 rounded">{pet.notes}</p>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Último serviço:</span>
                    <span>{new Date(pet.lastService).toLocaleDateString("pt-BR")}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Próximo agendado:</span>
                    <span className="text-primary font-semibold">
                      {new Date(pet.nextService).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    Editar
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
                    <Link href={`/pets/${pet.id}/historico`}>Histórico</Link>
                  </Button>
                  <Button size="sm" className="flex-1" asChild>
                    <Link href="/agendar">Agendar</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {pets.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="text-6xl mb-4">🐾</div>
              <h3 className="text-xl font-semibold mb-2">Nenhum pet cadastrado</h3>
              <p className="text-muted-foreground mb-6">Cadastre seu primeiro pet para começar a agendar serviços</p>
              <Button asChild>
                <Link href="/pets/novo">Cadastrar Primeiro Pet</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="mt-8">
          <Button variant="outline" asChild>
            <Link href="/dashboard">← Voltar ao Painel</Link>
          </Button>
        </div>
      </main>
    </div>
  )
}
