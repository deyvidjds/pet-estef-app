"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"

const navItems = [
  { href: "/dashboard", label: "Painel", icon: "🏠" },
  { href: "/pets", label: "Meus Pets", icon: "🐕" },
  { href: "/agenda", label: "Agenda", icon: "📅" },
  { href: "/agendar", label: "Agendar", icon: "➕" },
  { href: "/agendamentos", label: "Agendamentos", icon: "📋" },
  { href: "/perfil", label: "Perfil", icon: "👤" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <header className="border-b bg-card">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/dashboard" className="flex items-center gap-3">
            <Image
              src="/images/pet-estef-logo.jpg"
              alt="Pet Estef - Estética Animal"
              width={120}
              height={60}
              className="object-contain"
            />
            <span className="text-2xl font-bold text-primary">Pet Estef</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${
                  pathname === item.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Olá, João!</span>
            <Button variant="outline" size="sm">
              Sair
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
