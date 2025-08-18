"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"

// Mock data
const pets = [
  { id: 1, name: "Rex", breed: "Golden Retriever", size: "Grande" },
  { id: 2, name: "Bella", breed: "Poodle", size: "Pequeno" },
]

const services = [
  {
    id: 1,
    name: "Banho Completo",
    description: "Banho com produtos especializados e secagem profissional",
    duration: "45 min",
    prices: { pequeno: 35, medio: 45, grande: 55, gigante: 65 },
    icon: "🛁",
  },
  {
    id: 2,
    name: "Tosa Higiênica",
    description: "Corte especializado para higiene e conforto do seu pet",
    duration: "30 min",
    prices: { pequeno: 25, medio: 30, grande: 35, gigante: 40 },
    icon: "✂️",
  },
  {
    id: 3,
    name: "Tosa Completa",
    description: "Corte estético completo conforme padrão da raça",
    duration: "60 min",
    prices: { pequeno: 45, medio: 55, grande: 65, gigante: 75 },
    icon: "💇",
  },
  {
    id: 4,
    name: "Pacote Completo",
    description: "Banho, tosa, corte de unhas e limpeza de ouvidos",
    duration: "90 min",
    prices: { pequeno: 65, medio: 75, grande: 85, gigante: 95 },
    icon: "💅",
  },
]

const taxidogPrices = {
  pequeno: 15,
  medio: 20,
  grande: 25,
  gigante: 30,
}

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

export default function AgendarPage() {
  const [step, setStep] = useState(1)
  const [selectedPet, setSelectedPet] = useState<number | null>(null)
  const [selectedService, setSelectedService] = useState<number | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [needsTaxidog, setNeedsTaxidog] = useState(false)
  const [pickupAddress, setPickupAddress] = useState("")
  const [notes, setNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const selectedPetData = pets.find((pet) => pet.id === selectedPet)
  const selectedServiceData = services.find((service) => service.id === selectedService)

  const getServicePrice = () => {
    if (!selectedPetData || !selectedServiceData) return 0
    const sizeKey = selectedPetData.size.toLowerCase() as keyof typeof selectedServiceData.prices
    return selectedServiceData.prices[sizeKey] || 0
  }

  const getTaxidogPrice = () => {
    if (!selectedPetData || !needsTaxidog) return 0
    const sizeKey = selectedPetData.size.toLowerCase() as keyof typeof taxidogPrices
    return taxidogPrices[sizeKey] || 0
  }

  const getTotalPrice = () => {
    return getServicePrice() + getTaxidogPrice()
  }

  const handleConfirm = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      router.push("/dashboard")
    }, 1500)
  }

  const canProceedToStep2 = selectedPet !== null
  const canProceedToStep3 = selectedService !== null
  const canProceedToStep4 = selectedDate && selectedTime
  const canConfirm =
    selectedPet && selectedService && selectedDate && selectedTime && (!needsTaxidog || pickupAddress.trim())

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Agendar Serviço</h1>
          <p className="text-muted-foreground">Siga os passos para agendar o serviço para seu pet</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3, 4].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step >= stepNumber ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {stepNumber}
                </div>
                {stepNumber < 4 && (
                  <div className={`w-12 h-0.5 mx-2 ${step > stepNumber ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Select Pet */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>1. Selecione o Pet</CardTitle>
              <CardDescription>Escolha qual pet receberá o serviço</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {pets.map((pet) => (
                  <Card
                    key={pet.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedPet === pet.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedPet(pet.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🐕</span>
                        <div>
                          <h3 className="font-semibold">{pet.name}</h3>
                          <p className="text-sm text-muted-foreground">{pet.breed}</p>
                          <Badge variant="secondary" className="mt-1">
                            {pet.size}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="flex justify-between mt-6">
                <Button variant="outline" asChild>
                  <Link href="/dashboard">Cancelar</Link>
                </Button>
                <Button onClick={() => setStep(2)} disabled={!canProceedToStep2}>
                  Próximo
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Select Service */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>2. Escolha o Serviço</CardTitle>
              <CardDescription>Selecione o serviço desejado para {selectedPetData?.name}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {services.map((service) => {
                  const price = selectedPetData
                    ? service.prices[selectedPetData.size.toLowerCase() as keyof typeof service.prices]
                    : 0
                  return (
                    <Card
                      key={service.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedService === service.id ? "ring-2 ring-primary" : ""
                      }`}
                      onClick={() => setSelectedService(service.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">{service.icon}</span>
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-semibold">{service.name}</h3>
                              <div className="text-right">
                                <p className="text-lg font-bold text-primary">R$ {price}</p>
                                <p className="text-xs text-muted-foreground">{service.duration}</p>
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{service.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Voltar
                </Button>
                <Button onClick={() => setStep(3)} disabled={!canProceedToStep3}>
                  Próximo
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Select Date, Time and Transport */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>3. Data, Horário e Transporte</CardTitle>
              <CardDescription>
                Escolha quando deseja o serviço de {selectedServiceData?.name} para {selectedPetData?.name}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <Label className="text-base font-semibold mb-4 block">Selecione a Data</Label>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date() || date.getDay() === 0} // Disable past dates and Sundays
                      className="rounded-md border"
                    />
                  </div>
                  <div>
                    <Label className="text-base font-semibold mb-4 block">Horários Disponíveis</Label>
                    {selectedDate ? (
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map((time) => (
                          <Button
                            key={time}
                            variant={selectedTime === time ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedTime(time)}
                            className="bg-transparent"
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">Selecione uma data para ver os horários disponíveis</p>
                    )}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <Label className="text-base font-semibold">Precisa de Transporte (TaxiDog)?</Label>
                      <p className="text-sm text-muted-foreground">Buscaremos e levaremos seu pet de volta para casa</p>
                    </div>
                    <Switch checked={needsTaxidog} onCheckedChange={setNeedsTaxidog} />
                  </div>

                  {needsTaxidog && (
                    <div className="space-y-4 bg-muted p-4 rounded-lg">
                      <div>
                        <Label htmlFor="pickup-address">Endereço para Busca e Entrega</Label>
                        <Input
                          id="pickup-address"
                          placeholder="Digite o endereço completo..."
                          value={pickupAddress}
                          onChange={(e) => setPickupAddress(e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Valor do Transporte:</p>
                          <p className="text-xs text-muted-foreground">Ida e volta inclusos</p>
                        </div>
                        <p className="text-lg font-bold text-primary">+ R$ {getTaxidogPrice()}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Voltar
                </Button>
                <Button onClick={() => setStep(4)} disabled={!canProceedToStep4}>
                  Próximo
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <Card>
            <CardHeader>
              <CardTitle>4. Confirmação</CardTitle>
              <CardDescription>Revise os detalhes do seu agendamento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-semibold text-muted-foreground">PET</Label>
                      <p className="text-lg">{selectedPetData?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedPetData?.breed} - {selectedPetData?.size}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-semibold text-muted-foreground">SERVIÇO</Label>
                      <p className="text-lg">{selectedServiceData?.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedServiceData?.description}</p>
                    </div>
                    {needsTaxidog && (
                      <div>
                        <Label className="text-sm font-semibold text-muted-foreground">TRANSPORTE</Label>
                        <p className="text-lg">TaxiDog - Ida e Volta</p>
                        <p className="text-sm text-muted-foreground">{pickupAddress}</p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-semibold text-muted-foreground">DATA E HORÁRIO</Label>
                      <p className="text-lg">
                        {selectedDate?.toLocaleDateString("pt-BR", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">{selectedTime}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-semibold text-muted-foreground">VALORES</Label>
                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-sm">Serviço:</span>
                          <span className="text-sm">R$ {getServicePrice()}</span>
                        </div>
                        {needsTaxidog && (
                          <div className="flex justify-between">
                            <span className="text-sm">Transporte:</span>
                            <span className="text-sm">R$ {getTaxidogPrice()}</span>
                          </div>
                        )}
                        <div className="border-t pt-1 flex justify-between">
                          <span className="font-bold">Total:</span>
                          <span className="text-xl font-bold text-primary">R$ {getTotalPrice()}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">Duração: {selectedServiceData?.duration}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Observações (opcional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Alguma observação especial para este agendamento?"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Informações Importantes:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {needsTaxidog ? (
                      <>
                        <li>• O TaxiDog chegará 15 minutos antes do horário agendado</li>
                        <li>• Certifique-se de que alguém estará no endereço para receber o pet</li>
                        <li>• Traga a carteira de vacinação atualizada</li>
                        <li>• Cancelamentos devem ser feitos com 24h de antecedência</li>
                        <li>• Pagamento pode ser feito em dinheiro, cartão ou PIX</li>
                      </>
                    ) : (
                      <>
                        <li>• Chegue 10 minutos antes do horário agendado</li>
                        <li>• Traga a carteira de vacinação atualizada</li>
                        <li>• Cancelamentos devem ser feitos com 24h de antecedência</li>
                        <li>• Pagamento pode ser feito em dinheiro, cartão ou PIX</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={() => setStep(3)}>
                  Voltar
                </Button>
                <Button onClick={handleConfirm} disabled={!canConfirm || isLoading} className="min-w-32">
                  {isLoading ? "Confirmando..." : "Confirmar Agendamento"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
