"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Car, Bike } from "lucide-react"

export default function VehiculosPage() {
  const [vehiculos, setVehiculos] = useState([])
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
      setVehiculos(data.vehiculos || [])
      setUnidades(data.unidadesHabitacionales || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { key: "placa", label: "Placa", sortable: true },
    { key: "marca", label: "Marca", sortable: true },
    { key: "modelo", label: "Modelo", sortable: true },
    { key: "color", label: "Color" },
    { key: "propietario", label: "Propietario", sortable: true },
    { key: "unidad", label: "Unidad", sortable: true },
    {
      key: "tipo",
      label: "Tipo",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "automovil":
            return "default"
          case "motocicleta":
            return "secondary"
          case "camioneta":
            return "outline"
          default:
            return "default"
        }
      },
    },
    { key: "fechaRegistro", label: "Fecha Registro", type: "date", sortable: true },
  ]

  const formFields = [
    { name: "placa", label: "Placa", type: "text", required: true, placeholder: "ABC123" },
    { name: "marca", label: "Marca", type: "text", required: true },
    { name: "modelo", label: "Modelo", type: "text", required: true },
    { name: "color", label: "Color", type: "text", required: true },
    { name: "propietario", label: "Propietario", type: "text", required: true },
    {
      name: "unidad",
      label: "Unidad",
      type: "select",
      required: true,
      options: unidades.map((u) => ({ value: u.numero, label: `${u.numero} - ${u.propietario}` })),
    },
    {
      name: "tipo",
      label: "Tipo de Vehículo",
      type: "select",
      required: true,
      options: [
        { value: "automovil", label: "Automóvil" },
        { value: "motocicleta", label: "Motocicleta" },
        { value: "camioneta", label: "Camioneta" },
        { value: "bicicleta", label: "Bicicleta" },
      ],
    },
    { name: "fechaRegistro", label: "Fecha de Registro", type: "date", required: true },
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
    if (confirm(`¿Está seguro de eliminar el vehículo ${item.placa}?`)) {
      setVehiculos((prev) => prev.filter((v) => v.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setVehiculos((prev) => prev.map((v) => (v.id === editingItem.id ? { ...v, ...formData } : v)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setVehiculos((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: vehiculos.length,
    automoviles: vehiculos.filter((v) => v.tipo === "automovil").length,
    motocicletas: vehiculos.filter((v) => v.tipo === "motocicleta").length,
    otros: vehiculos.filter((v) => !["automovil", "motocicleta"].includes(v.tipo)).length,
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vehículos</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Automóviles</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.automoviles}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Motocicletas</CardTitle>
            <Bike className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.motocicletas}</div>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <DataTable
        data={vehiculos}
        columns={columns}
        title="Vehículos Registrados"
        searchPlaceholder="Buscar por placa, marca, propietario..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Vehículo" : "Registrar Vehículo"}
        fields={formFields}
        initialData={editingItem || { fechaRegistro: new Date().toISOString().split("T")[0] }}
        loading={formLoading}
      />
    </div>
  )
}
