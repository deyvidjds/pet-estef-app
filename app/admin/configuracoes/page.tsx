"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AdminNavigation } from "@/components/admin-navigation"

export default function AdminConfiguracoesPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [notifications, setNotifications] = useState({
    newAppointments: true,
    cancellations: true,
    dailyReport: false,
    weeklyReport: true,
  })

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Show success message
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Configurações</h1>
          <p className="text-muted-foreground">Gerencie as configurações do seu negócio</p>
        </div>

        <div className="space-y-8">
          {/* Business Information */}
          <Card>
            <CardHeader>
              <CardTitle>Informações do Negócio</CardTitle>
              <CardDescription>Dados básicos da sua empresa</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="business-name">Nome do Negócio</Label>
                    <Input id="business-name" defaultValue="Pet Estef - Estética Animal" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input id="phone" defaultValue="(11) 99999-9999" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Endereço</Label>
                  <Input id="address" defaultValue="Rua dos Pets, 123 - São Paulo, SP" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" defaultValue="contato@petestef.com.br" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    defaultValue="Cuidando do seu pet com amor e profissionalismo há mais de 10 anos."
                    rows={3}
                  />
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Operating Hours */}
          <Card>
            <CardHeader>
              <CardTitle>Horário de Funcionamento</CardTitle>
              <CardDescription>Configure os horários de atendimento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { day: "Segunda-feira", open: "08:00", close: "18:00" },
                  { day: "Terça-feira", open: "08:00", close: "18:00" },
                  { day: "Quarta-feira", open: "08:00", close: "18:00" },
                  { day: "Quinta-feira", open: "08:00", close: "18:00" },
                  { day: "Sexta-feira", open: "08:00", close: "18:00" },
                  { day: "Sábado", open: "08:00", close: "16:00" },
                  { day: "Domingo", open: "Fechado", close: "" },
                ].map((schedule) => (
                  <div key={schedule.day} className="flex items-center gap-4">
                    <div className="w-32">
                      <Label>{schedule.day}</Label>
                    </div>
                    {schedule.open === "Fechado" ? (
                      <span className="text-muted-foreground">Fechado</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Input type="time" defaultValue={schedule.open} className="w-32" />
                        <span>às</span>
                        <Input type="time" defaultValue={schedule.close} className="w-32" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Service Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Configurações de Serviços</CardTitle>
              <CardDescription>Gerencie preços e configurações dos serviços</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <Label className="text-base font-semibold mb-4 block">Preços por Porte</Label>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="small-bath">Banho - Pequeno</Label>
                      <Input id="small-bath" type="number" defaultValue="35" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="medium-bath">Banho - Médio</Label>
                      <Input id="medium-bath" type="number" defaultValue="45" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="large-bath">Banho - Grande</Label>
                      <Input id="large-bath" type="number" defaultValue="55" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="giant-bath">Banho - Gigante</Label>
                      <Input id="giant-bath" type="number" defaultValue="65" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="booking-advance">Antecedência mínima para agendamento</Label>
                  <Select defaultValue="24">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">2 horas</SelectItem>
                      <SelectItem value="12">12 horas</SelectItem>
                      <SelectItem value="24">24 horas</SelectItem>
                      <SelectItem value="48">48 horas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Configurações de Notificações</CardTitle>
              <CardDescription>Configure como deseja receber notificações</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="new-appointments">Novos Agendamentos</Label>
                  <p className="text-sm text-muted-foreground">Receber notificação para cada novo agendamento</p>
                </div>
                <Switch
                  id="new-appointments"
                  checked={notifications.newAppointments}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, newAppointments: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="cancellations">Cancelamentos</Label>
                  <p className="text-sm text-muted-foreground">
                    Receber notificação quando um agendamento for cancelado
                  </p>
                </div>
                <Switch
                  id="cancellations"
                  checked={notifications.cancellations}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, cancellations: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="daily-report">Relatório Diário</Label>
                  <p className="text-sm text-muted-foreground">Receber resumo diário por e-mail</p>
                </div>
                <Switch
                  id="daily-report"
                  checked={notifications.dailyReport}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, dailyReport: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="weekly-report">Relatório Semanal</Label>
                  <p className="text-sm text-muted-foreground">Receber resumo semanal por e-mail</p>
                </div>
                <Switch
                  id="weekly-report"
                  checked={notifications.weeklyReport}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, weeklyReport: checked }))}
                />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={isLoading} className="min-w-32">
              {isLoading ? "Salvando..." : "Salvar Configurações"}
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
