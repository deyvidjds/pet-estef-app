"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"

const adminNavItems = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/agendamentos", label: "Agendamentos", icon: "📅" },
  { href: "/admin/servicos", label: "Serviços", icon: "🛠️" },
  { href: "/admin/taxidog", label: "TaxiDog", icon: "🚗" },
  { href: "/admin/clientes", label: "Clientes", icon: "👥" },
  { href: "/admin/creditos", label: "Créditos", icon: "💳" },
  { href: "/admin/financeiro", label: "Financeiro", icon: "💰" },
  { href: "/admin/configuracoes", label: "Configurações", icon: "⚙️" },
]

export function AdminNavigation() {
  const pathname = usePathname()

  return (
    <header className="border-b bg-card">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/admin" className="flex items-center gap-3">
            <Image
              src="/images/pet-estef-logo.jpg"
              alt="Pet Estef - Estética Animal"
              width={120}
              height={60}
              className="object-contain"
            />
            <span className="text-lg font-semibold text-muted-foreground">Admin</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {adminNavItems.map((item) => (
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
            <span className="text-sm text-muted-foreground">Admin</span>
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Ver Site</Link>
            </Button>
            <Button variant="outline" size="sm">
              Sair
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
