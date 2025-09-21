"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Shield, Clock, CheckCircle } from "lucide-react"

export default function InfraccionesPage() {
  const [infracciones, setInfracciones] = useState([])
  const [unidades, setUnidades] = useState([])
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
      setUnidades(data.unidadesHabitacionales || [])

      // Generar datos mock para infracciones
      const infraccionesMock = [
        {
          id: "1",
          unidad: "101",
          residente: "Juan Pérez",
          tipoInfraccion: "ruido",
          descripcion: "Música alta después de las 22:00 horas",
          fecha: "2024-03-15",
          hora: "23:30",
          reportadoPor: "Carlos Rodríguez",
          estado: "resuelta",
          accionTomada: "Conversación con el residente, se comprometió a respetar horarios",
          fechaResolucion: "2024-03-16",
        },
        {
          id: "2",
          unidad: "102",
          residente: "María García",
          tipoInfraccion: "mascotas",
          descripcion: "Perro sin correa en áreas comunes",
          fecha: "2024-03-18",
          hora: "16:45",
          reportadoPor: "Ana Martínez",
          estado: "pendiente",
          accionTomada: null,
          fechaResolucion: null,
        },
        {
          id: "3",
          unidad: "201",
          residente: "Carlos López",
          tipoInfraccion: "estacionamiento",
          descripcion: "Vehículo estacionado en lugar reservado para discapacitados",
          fecha: "2024-03-20",
          hora: "14:20",
          reportadoPor: "Miguel Torres",
          estado: "en_proceso",
          accionTomada: "Notificación enviada al residente",
          fechaResolucion: null,
        },
        {
          id: "4",
          unidad: "101",
          residente: "Juan Pérez",
          tipoInfraccion: "basura",
          descripcion: "Basura dejada fuera del horario establecido",
          fecha: "2024-03-19",
          hora: "20:00",
          reportadoPor: "Personal de Limpieza",
          estado: "resuelta",
          accionTomada: "Multa aplicada según reglamento",
          fechaResolucion: "2024-03-20",
        },
      ]

      setInfracciones(infraccionesMock)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { key: "unidad", label: "Unidad", sortable: true },
    { key: "residente", label: "Residente", sortable: true },
    {
      key: "tipoInfraccion",
      label: "Tipo",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "ruido":
            return "destructive"
          case "mascotas":
            return "secondary"
          case "estacionamiento":
            return "default"
          case "basura":
            return "outline"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          ruido: "Ruido",
          mascotas: "Mascotas",
          estacionamiento: "Estacionamiento",
          basura: "Basura",
          otros: "Otros",
        }
        return labels[value] || value
      },
    },
    {
      key: "descripcion",
      label: "Descripción",
      render: (value) => (value.length > 50 ? `${value.substring(0, 50)}...` : value),
    },
    { key: "fecha", label: "Fecha", type: "date", sortable: true },
    { key: "hora", label: "Hora" },
    { key: "reportadoPor", label: "Reportado Por" },
    {
      key: "estado",
      label: "Estado",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "resuelta":
            return "default"
          case "en_proceso":
            return "secondary"
          case "pendiente":
            return "destructive"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          resuelta: "Resuelta",
          en_proceso: "En Proceso",
          pendiente: "Pendiente",
        }
        return labels[value] || value
      },
    },
  ]

  const formFields = [
    {
      name: "unidad",
      label: "Unidad",
      type: "select",
      required: true,
      options: unidades.map((u) => ({ value: u.numero, label: `${u.numero} - ${u.propietario}` })),
    },
    { name: "residente", label: "Residente", type: "text", required: true },
    {
      name: "tipoInfraccion",
      label: "Tipo de Infracción",
      type: "select",
      required: true,
      options: [
        { value: "ruido", label: "Ruido" },
        { value: "mascotas", label: "Mascotas" },
        { value: "estacionamiento", label: "Estacionamiento" },
        { value: "basura", label: "Basura" },
        { value: "otros", label: "Otros" },
      ],
    },
    { name: "descripcion", label: "Descripción", type: "textarea", required: true, rows: 3 },
    { name: "fecha", label: "Fecha", type: "date", required: true },
    { name: "hora", label: "Hora", type: "time", required: true },
    { name: "reportadoPor", label: "Reportado Por", type: "text", required: true },
    {
      name: "estado",
      label: "Estado",
      type: "select",
      required: true,
      options: [
        { value: "pendiente", label: "Pendiente" },
        { value: "en_proceso", label: "En Proceso" },
        { value: "resuelta", label: "Resuelta" },
      ],
    },
    { name: "accionTomada", label: "Acción Tomada", type: "textarea", rows: 2 },
    { name: "fechaResolucion", label: "Fecha de Resolución", type: "date" },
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
    if (confirm(`¿Está seguro de eliminar la infracción de la unidad ${item.unidad}?`)) {
      setInfracciones((prev) => prev.filter((i) => i.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setInfracciones((prev) => prev.map((i) => (i.id === editingItem.id ? { ...i, ...formData } : i)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setInfracciones((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: infracciones.length,
    pendientes: infracciones.filter((i) => i.estado === "pendiente").length,
    enProceso: infracciones.filter((i) => i.estado === "en_proceso").length,
    resueltas: infracciones.filter((i) => i.estado === "resuelta").length,
    ruido: infracciones.filter((i) => i.tipoInfraccion === "ruido").length,
    mascotas: infracciones.filter((i) => i.tipoInfraccion === "mascotas").length,
    estacionamiento: infracciones.filter((i) => i.tipoInfraccion === "estacionamiento").length,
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Infracciones</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.pendientes}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Proceso</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.enProceso}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resueltas</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.resueltas}</div>
          </CardContent>
        </Card>
      </div>

      {/* Infracciones por Tipo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ruido</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{stats.ruido}</div>
            <p className="text-gray-600">Infracciones por ruido</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mascotas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{stats.mascotas}</div>
            <p className="text-gray-600">Infracciones de mascotas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estacionamiento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{stats.estacionamiento}</div>
            <p className="text-gray-600">Infracciones de estacionamiento</p>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <DataTable
        data={infracciones}
        columns={columns}
        title="Registro de Infracciones"
        searchPlaceholder="Buscar por unidad, residente, tipo..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Infracción" : "Registrar Infracción"}
        fields={formFields}
        initialData={
          editingItem || {
            fecha: new Date().toISOString().split("T")[0],
            hora: new Date().toTimeString().slice(0, 5),
            estado: "pendiente",
          }
        }
        loading={formLoading}
      />
    </div>
  )
}
