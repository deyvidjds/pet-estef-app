import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-card to-background py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <Image
              src="/images/pet-estef-logo.jpg"
              alt="Pet Estef - Estética Animal"
              width={200}
              height={100}
              className="object-contain"
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Cuidado Especial para seu Pet</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Agende serviços de banho e tosa com profissionais qualificados. Seu pet merece o melhor cuidado!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/auth">Agendar Agora</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              <Link href="#servicos">Ver Serviços</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Nossos Serviços</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🛁</span>
                </div>
                <CardTitle>Banho Completo</CardTitle>
                <CardDescription>Banho com produtos especializados e secagem profissional</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">R$ 35</p>
                <p className="text-sm text-muted-foreground">Cães pequenos</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✂️</span>
                </div>
                <CardTitle>Tosa Higiênica</CardTitle>
                <CardDescription>Corte especializado para higiene e conforto do seu pet</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">R$ 25</p>
                <p className="text-sm text-muted-foreground">Todas as raças</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💅</span>
                </div>
                <CardTitle>Pacote Completo</CardTitle>
                <CardDescription>Banho, tosa, corte de unhas e limpeza de ouvidos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">R$ 55</p>
                <p className="text-sm text-muted-foreground">Serviço premium</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Por que escolher a Pet Estef?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Profissionais Qualificados</h3>
              <p className="text-muted-foreground">
                Nossa equipe possui anos de experiência no cuidado com pets de todas as raças e tamanhos.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Produtos de Qualidade</h3>
              <p className="text-muted-foreground">
                Utilizamos apenas produtos especializados e seguros para a pele e pelo do seu pet.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Ambiente Acolhedor</h3>
              <p className="text-muted-foreground">
                Nosso espaço foi pensado para proporcionar conforto e tranquilidade aos animais.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Agendamento Fácil</h3>
              <p className="text-muted-foreground">
                Sistema online simples e intuitivo para agendar seus serviços quando for conveniente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Pronto para cuidar do seu pet?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Faça seu cadastro e agende o primeiro serviço hoje mesmo!
          </p>
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/auth">Começar Agora</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/images/pet-estef-logo.jpg"
              alt="Pet Estef - Estética Animal"
              width={150}
              height={75}
              className="object-contain"
            />
          </div>
          <p className="text-muted-foreground mb-4">Estética animal com amor e profissionalismo</p>
          <div className="flex justify-center gap-8 text-sm text-muted-foreground">
            <span>📞 (11) 99999-9999</span>
            <span>📧 contato@petestef.com.br</span>
            <span>📍 Rua dos Pets, 123 - São Paulo</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
