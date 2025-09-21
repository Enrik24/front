"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, AlertCircle, CheckCircle, Info } from "lucide-react"

export default function RecentActivity({ data }) {
  // Combinar diferentes tipos de actividad
  const activities = []

  // Agregar avisos recientes
  if (data?.avisos) {
    data.avisos.forEach((aviso) => {
      activities.push({
        id: `aviso-${aviso.id}`,
        type: "aviso",
        title: aviso.titulo,
        description: aviso.contenido.substring(0, 100) + "...",
        date: aviso.fechaPublicacion,
        priority: aviso.prioridad,
        icon: Info,
      })
    })
  }

  // Agregar tareas de mantenimiento
  if (data?.tareasMantenimiento) {
    data.tareasMantenimiento.forEach((tarea) => {
      activities.push({
        id: `tarea-${tarea.id}`,
        type: "mantenimiento",
        title: tarea.titulo,
        description: tarea.descripcion,
        date: tarea.fechaCreacion,
        priority: tarea.prioridad,
        status: tarea.estado,
        icon: tarea.estado === "completada" ? CheckCircle : Clock,
      })
    })
  }

  // Agregar multas recientes
  if (data?.multas) {
    data.multas.forEach((multa) => {
      activities.push({
        id: `multa-${multa.id}`,
        type: "multa",
        title: `Multa - ${multa.concepto}`,
        description: `Unidad ${multa.unidad} - $${multa.monto}`,
        date: multa.fecha,
        status: multa.estado,
        icon: AlertCircle,
      })
    })
  }

  // Ordenar por fecha más reciente
  activities.sort((a, b) => new Date(b.date) - new Date(a.date))

  const getStatusColor = (status, priority) => {
    if (status === "completada" || status === "pagada") return "bg-green-100 text-green-800"
    if (status === "en_progreso") return "bg-blue-100 text-blue-800"
    if (priority === "alta") return "bg-red-100 text-red-800"
    if (priority === "media") return "bg-yellow-100 text-yellow-800"
    return "bg-gray-100 text-gray-800"
  }

  const getStatusText = (activity) => {
    if (activity.status) return activity.status.replace("_", " ")
    if (activity.priority) return activity.priority
    return "nuevo"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividad Reciente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.slice(0, 8).map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <activity.icon className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-500 truncate">{activity.description}</p>
                <div className="flex items-center mt-1 space-x-2">
                  <Badge variant="secondary" className={getStatusColor(activity.status, activity.priority)}>
                    {getStatusText(activity)}
                  </Badge>
                  <span className="text-xs text-gray-400">{new Date(activity.date).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
