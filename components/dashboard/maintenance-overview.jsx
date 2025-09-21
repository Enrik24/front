"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Wrench, Clock, CheckCircle, AlertTriangle } from "lucide-react"

export default function MaintenanceOverview({ data }) {
  const tareas = data?.tareasMantenimiento || []

  const stats = {
    total: tareas.length,
    completadas: tareas.filter((t) => t.estado === "completada").length,
    enProgreso: tareas.filter((t) => t.estado === "en_progreso").length,
    pendientes: tareas.filter((t) => t.estado === "pendiente").length,
    alta: tareas.filter((t) => t.prioridad === "alta").length,
  }

  const completionRate = stats.total > 0 ? (stats.completadas / stats.total) * 100 : 0

  const getPriorityColor = (prioridad) => {
    switch (prioridad) {
      case "alta":
        return "bg-red-100 text-red-800"
      case "media":
        return "bg-yellow-100 text-yellow-800"
      case "baja":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (estado) => {
    switch (estado) {
      case "completada":
        return CheckCircle
      case "en_progreso":
        return Clock
      case "pendiente":
        return AlertTriangle
      default:
        return Wrench
    }
  }

  const getStatusColor = (estado) => {
    switch (estado) {
      case "completada":
        return "text-green-600"
      case "en_progreso":
        return "text-blue-600"
      case "pendiente":
        return "text-yellow-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Wrench className="w-5 h-5 mr-2" />
          Estado del Mantenimiento
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Resumen general */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-500">Total Tareas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{completionRate.toFixed(0)}%</div>
              <div className="text-sm text-gray-500">Completadas</div>
            </div>
          </div>

          {/* Barra de progreso */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Progreso General</span>
              <span>
                {stats.completadas}/{stats.total}
              </span>
            </div>
            <Progress value={completionRate} className="h-2" />
          </div>

          {/* Estados */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-blue-50 rounded-lg">
              <div className="text-lg font-semibold text-blue-600">{stats.enProgreso}</div>
              <div className="text-xs text-blue-600">En Progreso</div>
            </div>
            <div className="p-2 bg-yellow-50 rounded-lg">
              <div className="text-lg font-semibold text-yellow-600">{stats.pendientes}</div>
              <div className="text-xs text-yellow-600">Pendientes</div>
            </div>
            <div className="p-2 bg-red-50 rounded-lg">
              <div className="text-lg font-semibold text-red-600">{stats.alta}</div>
              <div className="text-xs text-red-600">Alta Prioridad</div>
            </div>
          </div>

          {/* Lista de tareas recientes */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Tareas Recientes</h4>
            <div className="space-y-3">
              {tareas.slice(0, 3).map((tarea) => {
                const StatusIcon = getStatusIcon(tarea.estado)
                return (
                  <div key={tarea.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <StatusIcon className={`w-4 h-4 ${getStatusColor(tarea.estado)}`} />
                      <div>
                        <div className="text-sm font-medium text-gray-900 truncate">{tarea.titulo}</div>
                        <div className="text-xs text-gray-500">${tarea.costo?.toLocaleString()}</div>
                      </div>
                    </div>
                    <Badge variant="secondary" className={getPriorityColor(tarea.prioridad)}>
                      {tarea.prioridad}
                    </Badge>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
