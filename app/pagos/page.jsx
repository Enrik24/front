"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, DollarSign, TrendingUp, Calendar } from "lucide-react"

export default function PagosPage() {
  const [pagos, setPagos] = useState([])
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

      // Generar datos de pagos basados en expensas y multas pagadas
      const pagosMock = []

      // Pagos de expensas
      if (data.expensas) {
        data.expensas
          .filter((exp) => exp.estado === "pagada" && exp.fechaPago)
          .forEach((exp, index) => {
            pagosMock.push({
              id: `pago-exp-${exp.id}`,
              unidad: exp.unidad,
              concepto: `Expensa ${exp.mes}`,
              monto: exp.total,
              fecha: exp.fechaPago,
              metodoPago: index % 3 === 0 ? "transferencia" : index % 3 === 1 ? "efectivo" : "tarjeta",
              referencia: `EXP-${exp.id}-${Date.now()}`,
              tipo: "expensa",
            })
          })
      }

      // Pagos de multas
      if (data.multas) {
        data.multas
          .filter((multa) => multa.estado === "pagada" && multa.fechaPago)
          .forEach((multa, index) => {
            pagosMock.push({
              id: `pago-multa-${multa.id}`,
              unidad: multa.unidad,
              concepto: `Multa: ${multa.concepto}`,
              monto: multa.monto,
              fecha: multa.fechaPago,
              metodoPago: index % 2 === 0 ? "efectivo" : "transferencia",
              referencia: `MULTA-${multa.id}-${Date.now()}`,
              tipo: "multa",
            })
          })
      }

      setPagos(pagosMock)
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
      key: "metodoPago",
      label: "Método",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "efectivo":
            return "default"
          case "transferencia":
            return "secondary"
          case "tarjeta":
            return "outline"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          efectivo: "Efectivo",
          transferencia: "Transferencia",
          tarjeta: "Tarjeta",
        }
        return labels[value] || value
      },
    },
    { key: "referencia", label: "Referencia" },
    {
      key: "tipo",
      label: "Tipo",
      type: "badge",
      getVariant: (value) => (value === "expensa" ? "default" : "secondary"),
      render: (value) => {
        const labels = {
          expensa: "Expensa",
          multa: "Multa",
          otro: "Otro",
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
    { name: "concepto", label: "Concepto", type: "text", required: true },
    { name: "monto", label: "Monto", type: "number", required: true, min: 0, step: 0.01 },
    { name: "fecha", label: "Fecha", type: "date", required: true },
    {
      name: "metodoPago",
      label: "Método de Pago",
      type: "select",
      required: true,
      options: [
        { value: "efectivo", label: "Efectivo" },
        { value: "transferencia", label: "Transferencia Bancaria" },
        { value: "tarjeta", label: "Tarjeta de Crédito/Débito" },
        { value: "cheque", label: "Cheque" },
      ],
    },
    { name: "referencia", label: "Referencia", type: "text", required: true },
    {
      name: "tipo",
      label: "Tipo de Pago",
      type: "select",
      required: true,
      options: [
        { value: "expensa", label: "Expensa" },
        { value: "multa", label: "Multa" },
        { value: "otro", label: "Otro" },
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
    if (confirm(`¿Está seguro de eliminar el pago "${item.concepto}"?`)) {
      setPagos((prev) => prev.filter((p) => p.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setPagos((prev) => prev.map((p) => (p.id === editingItem.id ? { ...p, ...formData } : p)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setPagos((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: pagos.length,
    montoTotal: pagos.reduce((sum, p) => sum + (Number.parseFloat(p.monto) || 0), 0),
    efectivo: pagos.filter((p) => p.metodoPago === "efectivo").length,
    transferencias: pagos.filter((p) => p.metodoPago === "transferencia").length,
    tarjetas: pagos.filter((p) => p.metodoPago === "tarjeta").length,
    expensas: pagos.filter((p) => p.tipo === "expensa").length,
    multas: pagos.filter((p) => p.tipo === "multa").length,
  }

  // Calcular pagos por mes
  const pagosPorMes = pagos.reduce((acc, pago) => {
    const mes = new Date(pago.fecha).toISOString().slice(0, 7)
    acc[mes] = (acc[mes] || 0) + Number.parseFloat(pago.monto)
    return acc
  }, {})

  const mesActual = new Date().toISOString().slice(0, 7)
  const ingresoMesActual = pagosPorMes[mesActual] || 0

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
            <CardTitle className="text-sm font-medium">Total Pagos</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">${stats.montoTotal.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mes Actual</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${ingresoMesActual.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Ingresos del mes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transferencias</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.transferencias}</div>
            <p className="text-xs text-muted-foreground">Pagos electrónicos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Efectivo</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.efectivo}</div>
            <p className="text-xs text-muted-foreground">Pagos en efectivo</p>
          </CardContent>
        </Card>
      </div>

      {/* Resumen por Tipo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Pagos por Tipo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Expensas</span>
                <span className="font-bold text-cyan-600">{stats.expensas}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Multas</span>
                <span className="font-bold text-red-600">{stats.multas}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Métodos de Pago</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Transferencias</span>
                <span className="font-bold text-blue-600">{stats.transferencias}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Efectivo</span>
                <span className="font-bold text-yellow-600">{stats.efectivo}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Tarjetas</span>
                <span className="font-bold text-green-600">{stats.tarjetas}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <DataTable
        data={pagos}
        columns={columns}
        title="Registro de Pagos"
        searchPlaceholder="Buscar por unidad, concepto, método..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Pago" : "Registrar Pago"}
        fields={formFields}
        initialData={
          editingItem || {
            fecha: new Date().toISOString().split("T")[0],
            metodoPago: "transferencia",
            tipo: "expensa",
            referencia: `PAG-${Date.now()}`,
          }
        }
        loading={formLoading}
      />
    </div>
  )
}
