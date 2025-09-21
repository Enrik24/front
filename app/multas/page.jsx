"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, DollarSign, CheckCircle, Clock } from "lucide-react"

export default function MultasPage() {
  const [multas, setMultas] = useState([])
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
      setMultas(data.multas || [])
      setUnidades(data.unidadesHabitacionales || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { key: "unidad", label: "Unidad", sortable: true },
    { key: "concepto", label: "Concepto", sortable: true },
    { key: "monto", label: "Monto", type: "currency", sortable: true },
    { key: "fecha", label: "Fecha", type: "date", sortable: true },
    {
      key: "estado",
      label: "Estado",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "pagada":
            return "default"
          case "pendiente":
            return "destructive"
          case "cancelada":
            return "secondary"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          pagada: "Pagada",
          pendiente: "Pendiente",
          cancelada: "Cancelada",
        }
        return labels[value] || value
      },
    },
    { key: "fechaPago", label: "Fecha Pago", type: "date" },
    {
      key: "descripcion",
      label: "Descripción",
      render: (value) => (value && value.length > 50 ? `${value.substring(0, 50)}...` : value || ""),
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
    { name: "concepto", label: "Concepto", type: "text", required: true },
    { name: "monto", label: "Monto", type: "number", required: true, min: 0, step: 0.01 },
    { name: "fecha", label: "Fecha", type: "date", required: true },
    {
      name: "estado",
      label: "Estado",
      type: "select",
      required: true,
      options: [
        { value: "pendiente", label: "Pendiente" },
        { value: "pagada", label: "Pagada" },
        { value: "cancelada", label: "Cancelada" },
      ],
    },
    { name: "fechaPago", label: "Fecha de Pago", type: "date" },
    { name: "descripcion", label: "Descripción", type: "textarea", rows: 3 },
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
    if (confirm(`¿Está seguro de eliminar la multa "${item.concepto}"?`)) {
      setMultas((prev) => prev.filter((m) => m.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setMultas((prev) => prev.map((m) => (m.id === editingItem.id ? { ...m, ...formData } : m)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setMultas((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: multas.length,
    pendientes: multas.filter((m) => m.estado === "pendiente").length,
    pagadas: multas.filter((m) => m.estado === "pagada").length,
    canceladas: multas.filter((m) => m.estado === "cancelada").length,
    montoTotal: multas.reduce((sum, m) => sum + (Number.parseFloat(m.monto) || 0), 0),
    montoPendiente: multas
      .filter((m) => m.estado === "pendiente")
      .reduce((sum, m) => sum + (Number.parseFloat(m.monto) || 0), 0),
    montoRecaudado: multas
      .filter((m) => m.estado === "pagada")
      .reduce((sum, m) => sum + (Number.parseFloat(m.monto) || 0), 0),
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
            <CardTitle className="text-sm font-medium">Total Multas</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">${stats.montoTotal.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pendientes}</div>
            <p className="text-xs text-muted-foreground">${stats.montoPendiente.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pagadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.pagadas}</div>
            <p className="text-xs text-muted-foreground">${stats.montoRecaudado.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Canceladas</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-600">{stats.canceladas}</div>
          </CardContent>
        </Card>
      </div>

      {/* Resumen Financiero */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monto Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-cyan-600">${stats.montoTotal.toLocaleString()}</div>
            <p className="text-gray-600">Todas las multas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pendiente de Cobro</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">${stats.montoPendiente.toLocaleString()}</div>
            <p className="text-gray-600">Por cobrar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recaudado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">${stats.montoRecaudado.toLocaleString()}</div>
            <p className="text-gray-600">Ya cobrado</p>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <DataTable
        data={multas}
        columns={columns}
        title="Gestión de Multas"
        searchPlaceholder="Buscar por unidad, concepto, estado..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Multa" : "Crear Multa"}
        fields={formFields}
        initialData={
          editingItem || {
            fecha: new Date().toISOString().split("T")[0],
            estado: "pendiente",
          }
        }
        loading={formLoading}
      />
    </div>
  )
}
