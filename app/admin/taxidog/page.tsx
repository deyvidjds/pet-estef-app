"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { AdminNavigation } from "@/components/admin-navigation"
import { Edit, Save, X } from "lucide-react"

// Mock data for taxidog pricing
const initialPricing = [
  { id: 1, size: "Pequeno", price: 15, description: "Até 10kg" },
  { id: 2, size: "Médio", price: 20, description: "11kg a 25kg" },
  { id: 3, size: "Grande", price: 25, description: "26kg a 40kg" },
  { id: 4, size: "Gigante", price: 30, description: "Acima de 40kg" },
]

export default function TaxidogPage() {
  const [pricing, setPricing] = useState(initialPricing)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editPrice, setEditPrice] = useState("")

  const handleEdit = (id: number, currentPrice: number) => {
    setEditingId(id)
    setEditPrice(currentPrice.toString())
  }

  const handleSave = (id: number) => {
    const newPrice = Number.parseFloat(editPrice)
    if (!isNaN(newPrice) && newPrice > 0) {
      setPricing((prev) => prev.map((item) => (item.id === id ? { ...item, price: newPrice } : item)))
    }
    setEditingId(null)
    setEditPrice("")
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditPrice("")
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Gerenciar TaxiDog</h1>
          <p className="text-muted-foreground">Configure os preços do serviço de transporte por porte do animal</p>
        </div>

        <div className="grid gap-6">
          {/* Pricing Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>Preços por Porte</CardTitle>
              <CardDescription>
                Configure os valores do TaxiDog baseado no porte do animal (ida e volta inclusos)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {pricing.map((item) => (
                  <Card key={item.id} className="border-2">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-lg">{item.size}</h3>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <Badge variant="secondary" className="text-lg px-3 py-1">
                          🚗
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        {editingId === item.id ? (
                          <div className="flex items-center gap-2 flex-1">
                            <Label htmlFor={`price-${item.id}`} className="text-sm">
                              R$
                            </Label>
                            <Input
                              id={`price-${item.id}`}
                              type="number"
                              value={editPrice}
                              onChange={(e) => setEditPrice(e.target.value)}
                              className="w-20"
                              min="0"
                              step="0.01"
                            />
                            <Button size="sm" onClick={() => handleSave(item.id)}>
                              <Save className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={handleCancel}>
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between w-full">
                            <span className="text-2xl font-bold text-primary">R$ {item.price}</span>
                            <Button size="sm" variant="outline" onClick={() => handleEdit(item.id, item.price)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Service Information */}
          <Card>
            <CardHeader>
              <CardTitle>Informações do Serviço</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">O que está incluído:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Busca no endereço do cliente
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Transporte seguro até o Pet Estef
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Retorno para o endereço após o serviço
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Cuidado especializado durante o transporte
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold">Horários de funcionamento:</h4>
                  <div className="text-sm space-y-1">
                    <p>
                      <strong>Segunda a Sábado:</strong> 08:00 às 18:00
                    </p>
                    <p>
                      <strong>Domingo:</strong> Não disponível
                    </p>
                    <p className="text-muted-foreground mt-2">* O TaxiDog chega 15 minutos antes do horário agendado</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Estatísticas do TaxiDog</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">47</p>
                  <p className="text-sm text-muted-foreground">Transportes este mês</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">R$ 1.180</p>
                  <p className="text-sm text-muted-foreground">Receita do mês</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">23</p>
                  <p className="text-sm text-muted-foreground">Clientes atendidos</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">4.8</p>
                  <p className="text-sm text-muted-foreground">Avaliação média</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
