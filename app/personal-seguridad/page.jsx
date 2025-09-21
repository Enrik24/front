"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Users, Clock } from "lucide-react"

export default function PersonalSeguridadPage() {
  const [personal, setPersonal] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formLoading, setFormLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      // Generar datos mock para personal de seguridad
      const personalMock = [
        {
          id: "1",
          nombre: "Carlos Rodríguez",
          cedula: "12345678",
          telefono: "+1234567890",
          email: "carlos.rodriguez@seguridad.com",
          turno: "mañana",
          fechaIngreso: "2024-01-15",
          estado: "activo",
          puesto: "Portería Principal",
          salario: 1200.0,
        },
        {
          id: "2",
          nombre: "Ana Martínez",
          cedula: "87654321",
          telefono: "+1234567891",
          email: "ana.martinez@seguridad.com",
          turno: "tarde",
          fechaIngreso: "2024-02-01",
          estado: "activo",
          puesto: "Rondas de Seguridad",
          salario: 1100.0,
        },
        {
          id: "3",
          nombre: "Miguel Torres",
          cedula: "11223344",
          telefono: "+1234567892",
          email: "miguel.torres@seguridad.com",
          turno: "noche",
          fechaIngreso: "2024-01-20",
          estado: "activo",
          puesto: "Portería Secundaria",
          salario: 1250.0,
        },
        {
          id: "4",
          nombre: "Laura Gómez",
          cedula: "44332211",
          telefono: "+1234567893",
          email: "laura.gomez@seguridad.com",
          turno: "mañana",
          fechaIngreso: "2023-12-10",
          estado: "inactivo",
          puesto: "Supervisora",
          salario: 1500.0,
        },
      ]

      setPersonal(personalMock)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { key: "nombre", label: "Nombre", sortable: true },
    { key: "cedula", label: "Cédula", sortable: true },
    { key: "telefono", label: "Teléfono" },
    { key: "puesto", label: "Puesto", sortable: true },
    {
      key: "turno",
      label: "Turno",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "mañana":
            return "default"
          case "tarde":
            return "secondary"
          case "noche":
            return "outline"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          mañana: "Mañana",
          tarde: "Tarde",
          noche: "Noche",
        }
        return labels[value] || value
      },
    },
    { key: "fechaIngreso", label: "Fecha Ingreso", type: "date", sortable: true },
    { key: "salario", label: "Salario", type: "currency", sortable: true },
    {
      key: "estado",
      label: "Estado",
      type: "badge",
      getVariant: (value) => (value === "activo" ? "default" : "secondary"),
      render: (value) => (value === "activo" ? "Activo" : "Inactivo"),
    },
  ]

  const formFields = [
    { name: "nombre", label: "Nombre Completo", type: "text", required: true },
    { name: "cedula", label: "Cédula", type: "text", required: true },
    { name: "telefono", label: "Teléfono", type: "tel", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "puesto", label: "Puesto", type: "text", required: true },
    {
      name: "turno",
      label: "Turno",
      type: "select",
      required: true,
      options: [
        { value: "mañana", label: "Mañana (6:00 - 14:00)" },
        { value: "tarde", label: "Tarde (14:00 - 22:00)" },
        { value: "noche", label: "Noche (22:00 - 6:00)" },
      ],
    },
    { name: "fechaIngreso", label: "Fecha de Ingreso", type: "date", required: true },
    { name: "salario", label: "Salario", type: "number", required: true, min: 0, step: 0.01 },
    {
      name: "estado",
      label: "Estado",
      type: "select",
      required: true,
      options: [
        { value: "activo", label: "Activo" },
        { value: "inactivo", label: "Inactivo" },
      ],
    },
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
    if (confirm(`¿Está seguro de eliminar a ${item.nombre}?`)) {
      setPersonal((prev) => prev.filter((p) => p.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setPersonal((prev) => prev.map((p) => (p.id === editingItem.id ? { ...p, ...formData } : p)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setPersonal((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: personal.length,
    activos: personal.filter((p) => p.estado === "activo").length,
    mañana: personal.filter((p) => p.turno === "mañana" && p.estado === "activo").length,
    tarde: personal.filter((p) => p.turno === "tarde" && p.estado === "activo").length,
    noche: personal.filter((p) => p.turno === "noche" && p.estado === "activo").length,
    costoTotal: personal
      .filter((p) => p.estado === "activo")
      .reduce((sum, p) => sum + (Number.parseFloat(p.salario) || 0), 0),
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
            <CardTitle className="text-sm font-medium">Total Personal</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">{stats.activos} activos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Turno Mañana</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.mañana}</div>
            <p className="text-xs text-muted-foreground">6:00 - 14:00</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Turno Tarde</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.tarde}</div>
            <p className="text-xs text-muted-foreground">14:00 - 22:00</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Turno Noche</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{stats.noche}</div>
            <p className="text-xs text-muted-foreground">22:00 - 6:00</p>
          </CardContent>
        </Card>
      </div>

      {/* Costo Total */}
      <Card>
        <CardHeader>
          <CardTitle>Costo Mensual de Nómina</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-cyan-600">${stats.costoTotal.toLocaleString()}</div>
          <p className="text-gray-600">Salarios del personal activo</p>
        </CardContent>
      </Card>

      {/* Data Table */}
      <DataTable
        data={personal}
        columns={columns}
        title="Personal de Seguridad"
        searchPlaceholder="Buscar por nombre, cédula, puesto..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Personal" : "Agregar Personal de Seguridad"}
        fields={formFields}
        initialData={
          editingItem || {
            fechaIngreso: new Date().toISOString().split("T")[0],
            estado: "activo",
            turno: "mañana",
          }
        }
        loading={formLoading}
      />
    </div>
  )
}
