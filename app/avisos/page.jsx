"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, AlertTriangle, Info, Calendar } from "lucide-react"

export default function AvisosPage() {
  const [avisos, setAvisos] = useState([])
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
      setAvisos(data.avisos || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { key: "titulo", label: "Título", sortable: true },
    {
      key: "contenido",
      label: "Contenido",
      render: (value) => (value.length > 100 ? `${value.substring(0, 100)}...` : value),
    },
    { key: "fechaPublicacion", label: "Fecha Publicación", type: "date", sortable: true },
    { key: "fechaVencimiento", label: "Fecha Vencimiento", type: "date", sortable: true },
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
    { key: "autor", label: "Autor", sortable: true },
  ]

  const formFields = [
    { name: "titulo", label: "Título del Aviso", type: "text", required: true },
    { name: "contenido", label: "Contenido", type: "textarea", required: true, rows: 4 },
    { name: "fechaPublicacion", label: "Fecha de Publicación", type: "date", required: true },
    { name: "fechaVencimiento", label: "Fecha de Vencimiento", type: "date", required: true },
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
    { name: "autor", label: "Autor", type: "text", required: true },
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
    if (confirm(`¿Está seguro de eliminar el aviso "${item.titulo}"?`)) {
      setAvisos((prev) => prev.filter((a) => a.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setAvisos((prev) => prev.map((a) => (a.id === editingItem.id ? { ...a, ...formData } : a)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setAvisos((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: avisos.length,
    activos: avisos.filter((a) => new Date(a.fechaVencimiento) > new Date()).length,
    alta: avisos.filter((a) => a.prioridad === "alta").length,
    vencidos: avisos.filter((a) => new Date(a.fechaVencimiento) < new Date()).length,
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
            <CardTitle className="text-sm font-medium">Total Avisos</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Activos</CardTitle>
            <Info className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.activos}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alta Prioridad</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.alta}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vencidos</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.vencidos}</div>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <DataTable
        data={avisos}
        columns={columns}
        title="Gestión de Avisos"
        searchPlaceholder="Buscar por título, contenido, autor..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Aviso" : "Crear Aviso"}
        fields={formFields}
        initialData={
          editingItem || {
            fechaPublicacion: new Date().toISOString().split("T")[0],
            fechaVencimiento: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
            autor: "Administración",
          }
        }
        loading={formLoading}
      />
    </div>
  )
}
