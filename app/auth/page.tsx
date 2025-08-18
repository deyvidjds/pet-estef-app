"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image"

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [showPetRegistration, setShowPetRegistration] = useState(false)
  const [userData, setUserData] = useState({})

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to dashboard
      window.location.href = "/dashboard"
    }, 1000)
  }

  const handleUserRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.target as HTMLFormElement)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      password: formData.get("password"),
    }

    setUserData(data)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setShowPetRegistration(true)
    }, 1000)
  }

  const handlePetRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call to save both user and pet data
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to dashboard
      window.location.href = "/dashboard"
    }, 1000)
  }

  if (showPetRegistration) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Image
              src="/images/pet-estef-logo.jpg"
              alt="Pet Estef - Estética Animal"
              width={150}
              height={75}
              className="object-contain mx-auto mb-4"
            />
            <h2 className="text-2xl font-bold text-primary">Cadastre seu Pet</h2>
            <p className="text-muted-foreground mt-2">Agora vamos conhecer seu companheiro!</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Informações do Pet</CardTitle>
              <CardDescription>Cadastre as informações do seu pet para personalizar nossos serviços</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePetRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pet-name">Nome do Pet</Label>
                  <Input id="pet-name" name="pet-name" type="text" placeholder="Ex: Rex, Luna, Mel..." required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pet-type">Tipo</Label>
                  <Select name="pet-type" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cachorro">Cachorro</SelectItem>
                      <SelectItem value="gato">Gato</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pet-breed">Raça</Label>
                  <Input
                    id="pet-breed"
                    name="pet-breed"
                    type="text"
                    placeholder="Ex: Golden Retriever, SRD..."
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pet-age">Idade</Label>
                    <Input id="pet-age" name="pet-age" type="number" placeholder="Anos" min="0" max="30" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pet-weight">Peso (kg)</Label>
                    <Input
                      id="pet-weight"
                      name="pet-weight"
                      type="number"
                      step="0.1"
                      placeholder="Ex: 15.5"
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pet-size">Porte</Label>
                  <Select name="pet-size" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o porte" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pequeno">Pequeno (até 10kg)</SelectItem>
                      <SelectItem value="medio">Médio (10-25kg)</SelectItem>
                      <SelectItem value="grande">Grande (25-45kg)</SelectItem>
                      <SelectItem value="gigante">Gigante (acima de 45kg)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pet-temperament">Temperamento</Label>
                  <Select name="pet-temperament" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Como é o comportamento?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="docil">Dócil e calmo</SelectItem>
                      <SelectItem value="agitado">Agitado mas amigável</SelectItem>
                      <SelectItem value="timido">Tímido e reservado</SelectItem>
                      <SelectItem value="agressivo">Pode ser agressivo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pet-observations">Observações Especiais</Label>
                  <Textarea
                    id="pet-observations"
                    name="pet-observations"
                    placeholder="Alergias, medicamentos, cuidados especiais..."
                    className="min-h-[80px]"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Finalizando cadastro..." : "Finalizar Cadastro"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Image
            src="/images/pet-estef-logo.jpg"
            alt="Pet Estef - Estética Animal"
            width={150}
            height={75}
            className="object-contain mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-primary">Pet Estef</h1>
          <p className="text-muted-foreground mt-2">Entre ou cadastre-se para agendar</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Entrar</TabsTrigger>
            <TabsTrigger value="register">Cadastrar</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Fazer Login</CardTitle>
                <CardDescription>Entre com suas credenciais para acessar sua conta</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input id="email" type="email" placeholder="seu@email.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Senha</Label>
                    <Input id="password" type="password" placeholder="Sua senha" required />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Entrando..." : "Entrar"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <Card>
              <CardHeader>
                <CardTitle>Criar Conta</CardTitle>
                <CardDescription>Cadastre-se para começar a agendar serviços</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUserRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input id="name" name="name" type="text" placeholder="Seu nome completo" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email-register">E-mail</Label>
                    <Input id="email-register" name="email" type="email" placeholder="seu@email.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="(11) 99999-9999" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-register">Senha</Label>
                    <Input
                      id="password-register"
                      name="password"
                      type="password"
                      placeholder="Crie uma senha"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Próximo passo..." : "Continuar"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
