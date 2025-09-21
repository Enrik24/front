"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building, DollarSign, AlertTriangle, Wrench } from "lucide-react"

export default function StatsCards({ data }) {
  const stats = [
    {
      title: "Total Unidades",
      value: data?.unidadesHabitacionales?.length || 0,
      icon: Building,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Ingresos del Mes",
      value: `$${data?.expensas?.reduce((sum, exp) => sum + (exp.estado === "pagada" ? exp.total : 0), 0).toLocaleString() || 0}`,
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Multas Pendientes",
      value: data?.multas?.filter((multa) => multa.estado === "pendiente").length || 0,
      icon: AlertTriangle,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      title: "Tareas Mantenimiento",
      value: data?.tareasMantenimiento?.filter((tarea) => tarea.estado !== "completada").length || 0,
      icon: Wrench,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
