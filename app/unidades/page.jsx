"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building, Users, Car } from "lucide-react"

export default function UnidadesPage() {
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
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { key: "numero", label: "Número", sortable: true },
    { key: "torre", label: "Torre", sortable: true },
    { key: "propietario", label: "Propietario", sortable: true },
    { key: "telefono", label: "Teléfono" },
    { key: "metrosCuadrados", label: "M²", sortable: true },
    { key: "habitaciones", label: "Hab.", sortable: true },
    { key: "banos", label: "Baños", sortable: true },
    { key: "estacionamientos", label: "Est.", sortable: true },
    {
      key: "estado",
      label: "Estado",
      type: "badge",
      getVariant: (value) => (value === "ocupada" ? "default" : "secondary"),
    },
  ]

  const formFields = [
    { name: "numero", label: "Número de Unidad", type: "text", required: true },
    {
      name: "torre",
      label: "Torre",
      type: "select",
      required: true,
      options: [
        { value: "A", label: "Torre A" },
        { value: "B", label: "Torre B" },
        { value: "C", label: "Torre C" },
      ],
    },
    { name: "propietario", label: "Propietario", type: "text", required: true },
    { name: "telefono", label: "Teléfono", type: "tel", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "metrosCuadrados", label: "Metros Cuadrados", type: "number", required: true, min: 1 },
    { name: "habitaciones", label: "Habitaciones", type: "number", required: true, min: 1, max: 10 },
    { name: "banos", label: "Baños", type: "number", required: true, min: 1, max: 5 },
    { name: "estacionamientos", label: "Estacionamientos", type: "number", required: true, min: 0, max: 5 },
    {
      name: "estado",
      label: "Estado",
      type: "select",
      required: true,
      options: [
        { value: "ocupada", label: "Ocupada" },
        { value: "disponible", label: "Disponible" },
        { value: "mantenimiento", label: "En Mantenimiento" },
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
    if (confirm(`¿Está seguro de eliminar la unidad ${item.numero}?`)) {
      setUnidades((prev) => prev.filter((u) => u.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      // Simular API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        // Editar
        setUnidades((prev) => prev.map((u) => (u.id === editingItem.id ? { ...u, ...formData } : u)))
      } else {
        // Agregar
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setUnidades((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: unidades.length,
    ocupadas: unidades.filter((u) => u.estado === "ocupada").length,
    disponibles: unidades.filter((u) => u.estado === "disponible").length,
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
            <CardTitle className="text-sm font-medium">Total Unidades</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ocupadas</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.ocupadas}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Disponibles</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.disponibles}</div>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <DataTable
        data={unidades}
        columns={columns}
        title="Unidades Habitacionales"
        searchPlaceholder="Buscar por número, torre, propietario..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Unidad" : "Agregar Unidad"}
        fields={formFields}
        initialData={editingItem || {}}
        loading={formLoading}
      />
    </div>
  )
}
