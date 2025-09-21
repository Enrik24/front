"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"

export default function ExpensasPage() {
  const [expensas, setExpensas] = useState([])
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
      setExpensas(data.expensas || [])
      setUnidades(data.unidadesHabitacionales || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { key: "unidad", label: "Unidad", sortable: true },
    { key: "mes", label: "Mes", sortable: true },
    { key: "montoBase", label: "Monto Base", type: "currency", sortable: true },
    { key: "gastoComun", label: "Gasto Común", type: "currency", sortable: true },
    { key: "fondoReserva", label: "Fondo Reserva", type: "currency", sortable: true },
    { key: "servicios", label: "Servicios", type: "currency", sortable: true },
    { key: "total", label: "Total", type: "currency", sortable: true },
    { key: "fechaVencimiento", label: "Vencimiento", type: "date", sortable: true },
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
          case "vencida":
            return "secondary"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          pagada: "Pagada",
          pendiente: "Pendiente",
          vencida: "Vencida",
        }
        return labels[value] || value
      },
    },
    { key: "fechaPago", label: "Fecha Pago", type: "date" },
  ]

  const formFields = [
    {
      name: "unidad",
      label: "Unidad",
      type: "select",
      required: true,
      options: unidades.map((u) => ({ value: u.numero, label: `${u.numero} - ${u.propietario}` })),
    },
    { name: "mes", label: "Mes", type: "month", required: true },
    { name: "montoBase", label: "Monto Base", type: "number", required: true, min: 0, step: 0.01 },
    { name: "gastoComun", label: "Gasto Común", type: "number", required: true, min: 0, step: 0.01 },
    { name: "fondoReserva", label: "Fondo de Reserva", type: "number", required: true, min: 0, step: 0.01 },
    { name: "servicios", label: "Servicios", type: "number", required: true, min: 0, step: 0.01 },
    { name: "fechaVencimiento", label: "Fecha de Vencimiento", type: "date", required: true },
    {
      name: "estado",
      label: "Estado",
      type: "select",
      required: true,
      options: [
        { value: "pendiente", label: "Pendiente" },
        { value: "pagada", label: "Pagada" },
        { value: "vencida", label: "Vencida" },
      ],
    },
    { name: "fechaPago", label: "Fecha de Pago", type: "date" },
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
    if (confirm(`¿Está seguro de eliminar la expensa de la unidad ${item.unidad}?`)) {
      setExpensas((prev) => prev.filter((e) => e.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      // Calcular total automáticamente
      const total =
        (Number.parseFloat(formData.montoBase) || 0) +
        (Number.parseFloat(formData.gastoComun) || 0) +
        (Number.parseFloat(formData.fondoReserva) || 0) +
        (Number.parseFloat(formData.servicios) || 0)

      const dataWithTotal = { ...formData, total }

      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setExpensas((prev) => prev.map((e) => (e.id === editingItem.id ? { ...e, ...dataWithTotal } : e)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...dataWithTotal,
        }
        setExpensas((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: expensas.length,
    pagadas: expensas.filter((e) => e.estado === "pagada").length,
    pendientes: expensas.filter((e) => e.estado === "pendiente").length,
    vencidas: expensas.filter((e) => e.estado === "vencida").length,
    ingresoTotal: expensas
      .filter((e) => e.estado === "pagada")
      .reduce((sum, e) => sum + (Number.parseFloat(e.total) || 0), 0),
    pendienteTotal: expensas
      .filter((e) => e.estado === "pendiente")
      .reduce((sum, e) => sum + (Number.parseFloat(e.total) || 0), 0),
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
            <CardTitle className="text-sm font-medium">Total Expensas</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pagadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.pagadas}</div>
            <p className="text-xs text-muted-foreground">${stats.ingresoTotal.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pendientes}</div>
            <p className="text-xs text-muted-foreground">${stats.pendienteTotal.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vencidas</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.vencidas}</div>
          </CardContent>
        </Card>
      </div>

      {/* Resumen Financiero */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ingresos del Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">${stats.ingresoTotal.toLocaleString()}</div>
            <p className="text-gray-600">Total recaudado</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pendiente de Cobro</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">${stats.pendienteTotal.toLocaleString()}</div>
            <p className="text-gray-600">Por cobrar</p>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <DataTable
        data={expensas}
        columns={columns}
        title="Gestión de Expensas"
        searchPlaceholder="Buscar por unidad, mes, estado..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Expensa" : "Crear Expensa"}
        fields={formFields}
        initialData={
          editingItem || {
            mes: new Date().toISOString().slice(0, 7),
            fechaVencimiento: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
            estado: "pendiente",
          }
        }
        loading={formLoading}
      />
    </div>
  )
}
