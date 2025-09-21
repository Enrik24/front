"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, Clock, CheckCircle, AlertTriangle } from "lucide-react"

export default function MantenimientoPage() {
  const [tareas, setTareas] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formLoading, setFormLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const response = await fetch("/data/mock-data.json")
      const data = await response.json()
      setTareas(data.tareasMantenimiento || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { key: "titulo", label: "Título", sortable: true },
    {
      key: "descripcion",
      label: "Descripción",
      render: (value) => (value.length > 80 ? `${value.substring(0, 80)}...` : value),
    },
    {
      key: "prioridad",
      label: "Prioridad",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "alta":
            return "destructive"
          case "media":
            return "default"
          case "baja":
            return "secondary"
          default:
            return "outline"
        }
      },
    },
    {
      key: "estado",
      label: "Estado",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "completada":
            return "default"
          case "en_progreso":
            return "secondary"
          case "pendiente":
            return "outline"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          completada: "Completada",
          en_progreso: "En Progreso",
          pendiente: "Pendiente",
        }
        return labels[value] || value
      },
    },
    { key: "fechaCreacion", label: "Fecha Creación", type: "date", sortable: true },
    { key: "fechaEstimada", label: "Fecha Estimada", type: "date", sortable: true },
    { key: "responsable", label: "Responsable", sortable: true },
    { key: "costo", label: "Costo", type: "currency", sortable: true },
  ]

  const formFields = [
    { name: "titulo", label: "Título de la Tarea", type: "text", required: true },
    { name: "descripcion", label: "Descripción", type: "textarea", required: true, rows: 3 },
    {
      name: "prioridad",
      label: "Prioridad",
      type: "select",
      required: true,
      options: [
        { value: "alta", label: "Alta" },
        { value: "media", label: "Media" },
        { value: "baja", label: "Baja" },
      ],
    },
    {
      name: "estado",
      label: "Estado",
      type: "select",
      required: true,
      options: [
        { value: "pendiente", label: "Pendiente" },
        { value: "en_progreso", label: "En Progreso" },
        { value: "completada", label: "Completada" },
      ],
    },
    { name: "fechaCreacion", label: "Fecha de Creación", type: "date", required: true },
    { name: "fechaEstimada", label: "Fecha Estimada", type: "date", required: true },
    { name: "responsable", label: "Responsable", type: "text", required: true },
    { name: "costo", label: "Costo Estimado", type: "number", required: true, min: 0, step: 0.01 },
  ]

  const handleAdd = () => {
    setEditingItem(null)
    setModalOpen(true)
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setModalOpen(true)
  }

  const handleDelete = (item) => {
    if (confirm(`¿Está seguro de eliminar la tarea "${item.titulo}"?`)) {
      setTareas((prev) => prev.filter((t) => t.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setTareas((prev) => prev.map((t) => (t.id === editingItem.id ? { ...t, ...formData } : t)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setTareas((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: tareas.length,
    pendientes: tareas.filter((t) => t.estado === "pendiente").length,
    enProgreso: tareas.filter((t) => t.estado === "en_progreso").length,
    completadas: tareas.filter((t) => t.estado === "completada").length,
    costoTotal: tareas.reduce((sum, t) => sum + (Number.parseFloat(t.costo) || 0), 0),
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tareas</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pendientes}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Progreso</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.enProgreso}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.completadas}</div>
          </CardContent>
        </Card>
      </div>

      {/* Costo Total */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen de Costos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-cyan-600">${stats.costoTotal.toLocaleString()}</div>
          <p className="text-gray-600">Costo total estimado de todas las tareas</p>
        </CardContent>
      </Card>

      {/* Data Table */}
      <DataTable
        data={tareas}
        columns={columns}
        title="Tareas de Mantenimiento"
        searchPlaceholder="Buscar por título, descripción, responsable..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Tarea" : "Crear Tarea de Mantenimiento"}
        fields={formFields}
        initialData={
          editingItem || {
            fechaCreacion: new Date().toISOString().split("T")[0],
            fechaEstimada: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
            estado: "pendiente",
            prioridad: "media",
          }
        }
        loading={formLoading}
      />
    </div>
  )
}
