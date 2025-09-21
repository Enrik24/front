"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  Building,
  DollarSign,
  Shield,
  MessageSquare,
  FileText,
  Settings,
  ChevronDown,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  {
    name: "Administración",
    icon: Building,
    children: [
      { name: "Unidades", href: "/unidades" },
      { name: "Vehículos", href: "/vehiculos" },
      { name: "Usuarios", href: "/usuarios" },
      { name: "Avisos", href: "/avisos" },
      { name: "Mantenimiento", href: "/mantenimiento" },
    ],
  },
  {
    name: "Financiero",
    icon: DollarSign,
    children: [
      { name: "Expensas", href: "/expensas" },
      { name: "Multas", href: "/multas" },
      { name: "Pagos", href: "/pagos" },
    ],
  },
  {
    name: "Seguridad",
    icon: Shield,
    children: [
      { name: "Personal", href: "/personal-seguridad" },
      { name: "Invitados", href: "/invitados" },
      { name: "Entradas/Salidas", href: "/entradas-salidas" },
      { name: "Infracciones", href: "/infracciones" },
    ],
  },
  { name: "Comunicación", href: "/comunicacion", icon: MessageSquare },
  { name: "Reportes", href: "/reportes", icon: FileText },
  { name: "Configuración", href: "/configuracion", icon: Settings },
]

function Sidebar() {
  const [expandedItems, setExpandedItems] = useState({})
  const pathname = usePathname()

  const toggleExpanded = (itemName) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemName]: !prev[itemName],
    }))
  }

  const isActive = (href) => pathname === href

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full">
      <div className="p-6">
        <h2 className="text-xl font-bold text-cyan-600">Condominio Admin</h2>
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => (
          <div key={item.name}>
            {item.children ? (
              <div>
                <button
                  onClick={() => toggleExpanded(item.name)}
                  className="w-full flex items-center justify-between px-6 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center">
                    <item.icon className="w-5 h-5 mr-3" />
                    <span>{item.name}</span>
                  </div>
                  {expandedItems[item.name] ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>

                {expandedItems[item.name] && (
                  <div className="bg-gray-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        className={cn(
                          "block px-12 py-2 text-sm transition-colors",
                          isActive(child.href)
                            ? "text-cyan-600 bg-cyan-50 border-r-2 border-cyan-600"
                            : "text-gray-600 hover:text-gray-900 hover:bg-gray-100",
                        )}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                href={item.href}
                className={cn(
                  "flex items-center px-6 py-3 transition-colors",
                  isActive(item.href)
                    ? "text-cyan-600 bg-cyan-50 border-r-2 border-cyan-600"
                    : "text-gray-700 hover:bg-gray-50",
                )}
              >
                <item.icon className="w-5 h-5 mr-3" />
                <span>{item.name}</span>
              </Link>
            )}
          </div>
        ))}
      </nav>
    </div>
  )
}

export { Sidebar }
export default Sidebar
