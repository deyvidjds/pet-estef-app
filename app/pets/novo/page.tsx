"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function NovoPetPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to pets page
      router.push("/pets")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-primary">
            PetCare
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Olá, João!</span>
            <Button variant="outline" size="sm">
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Cadastrar Novo Pet</h1>
          <p className="text-muted-foreground">Preencha as informações do seu pet para facilitar o atendimento</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informações do Pet</CardTitle>
            <CardDescription>Todas as informações são importantes para oferecermos o melhor cuidado</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome do Pet *</Label>
                  <Input id="name" placeholder="Ex: Rex, Bella, Luna" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="breed">Raça *</Label>
                  <Input id="breed" placeholder="Ex: Golden Retriever, SRD" required />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Idade *</Label>
                  <Input id="age" type="number" placeholder="Em anos" min="0" max="30" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Peso (kg) *</Label>
                  <Input id="weight" type="number" placeholder="Em kg" min="0.5" max="100" step="0.1" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="size">Porte *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pequeno">Pequeno (até 10kg)</SelectItem>
                      <SelectItem value="medio">Médio (10-25kg)</SelectItem>
                      <SelectItem value="grande">Grande (25-45kg)</SelectItem>
                      <SelectItem value="gigante">Gigante (acima de 45kg)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gender">Sexo</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="macho">Macho</SelectItem>
                      <SelectItem value="femea">Fêmea</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="color">Cor da Pelagem</Label>
                  <Input id="color" placeholder="Ex: Dourado, Preto, Malhado" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="temperament">Temperamento</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Como é o comportamento do seu pet?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="docil">Dócil e calmo</SelectItem>
                    <SelectItem value="brincalhao">Brincalhão e ativo</SelectItem>
                    <SelectItem value="timido">Tímido e reservado</SelectItem>
                    <SelectItem value="agitado">Agitado e ansioso</SelectItem>
                    <SelectItem value="agressivo">Pode ser agressivo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="health">Condições de Saúde</Label>
                <Textarea
                  id="health"
                  placeholder="Informe sobre alergias, problemas de pele, medicamentos ou qualquer condição especial..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Observações Gerais</Label>
                <Textarea
                  id="notes"
                  placeholder="Informações adicionais que podem ajudar no atendimento (medos, preferências, comportamentos especiais...)"
                  rows={3}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="outline" className="flex-1 bg-transparent" asChild>
                  <Link href="/pets">Cancelar</Link>
                </Button>
                <Button type="submit" className="flex-1" disabled={isLoading}>
                  {isLoading ? "Cadastrando..." : "Cadastrar Pet"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
