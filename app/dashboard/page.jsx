"use client"

import { useState, useEffect } from "react"
import StatsCards from "@/components/dashboard/stats-cards"
import FinancialChart from "@/components/dashboard/financial-chart"
import RecentActivity from "@/components/dashboard/recent-activity"
import MaintenanceOverview from "@/components/dashboard/maintenance-overview"

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carga de datos
    const loadData = async () => {
      try {
        const response = await fetch("/data/mock-data.json")
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const mockData = await response.json()
        setData(mockData)
      } catch (error) {
        console.error("Error loading data:", error)
        setData({
          usuarios: [],
          unidadesHabitacionales: [],
          expensas: [],
          multas: [],
          tareasMantenimiento: [],
          avisos: [],
          vehiculos: [],
          messages: [],
          notifications: [],
        })
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-80 bg-gray-200 rounded"></div>
            <div className="h-80 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Resumen general del condominio</p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="mb-8">
        <StatsCards data={data} />
      </div>

      {/* Gráficos y actividad */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <FinancialChart data={data} />
        <RecentActivity data={data} />
      </div>

      {/* Resumen de mantenimiento */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MaintenanceOverview data={data} />
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Próximos Vencimientos</h3>
          <div className="space-y-3">
            {data?.expensas
              ?.filter((exp) => exp.estado === "pendiente")
              .map((exp) => (
                <div key={exp.id} className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <div className="font-medium">Expensa Unidad {exp.unidad}</div>
                    <div className="text-sm text-gray-600">
                      Vence: {new Date(exp.fechaVencimiento).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-lg font-bold text-yellow-600">${exp.total.toLocaleString()}</div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
