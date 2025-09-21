"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCheck, Shield } from "lucide-react"

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([])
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
      setUsuarios(data.usuarios || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { key: "nombre", label: "Nombre", sortable: true },
    { key: "email", label: "Email", sortable: true },
    { key: "telefono", label: "Teléfono" },
    {
      key: "rol",
      label: "Rol",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "admin":
            return "destructive"
          case "manager":
            return "default"
          case "resident":
            return "secondary"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          admin: "Administrador",
          manager: "Gerente",
          resident: "Residente",
        }
        return labels[value] || value
      },
    },
    { key: "fechaRegistro", label: "Fecha Registro", type: "date", sortable: true },
    {
      key: "activo",
      label: "Estado",
      type: "badge",
      getVariant: (value) => (value ? "default" : "secondary"),
      render: (value) => (value ? "Activo" : "Inactivo"),
    },
  ]

  const formFields = [
    { name: "nombre", label: "Nombre Completo", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "telefono", label: "Teléfono", type: "tel", required: true },
    {
      name: "rol",
      label: "Rol",
      type: "select",
      required: true,
      options: [
        { value: "admin", label: "Administrador" },
        { value: "manager", label: "Gerente" },
        { value: "resident", label: "Residente" },
      ],
    },
    { name: "fechaRegistro", label: "Fecha de Registro", type: "date", required: true },
    {
      name: "activo",
      label: "Estado",
      type: "select",
      required: true,
      options: [
        { value: true, label: "Activo" },
        { value: false, label: "Inactivo" },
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
    if (confirm(`¿Está seguro de eliminar el usuario ${item.nombre}?`)) {
      setUsuarios((prev) => prev.filter((u) => u.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setUsuarios((prev) => prev.map((u) => (u.id === editingItem.id ? { ...u, ...formData } : u)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setUsuarios((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: usuarios.length,
    activos: usuarios.filter((u) => u.activo).length,
    admins: usuarios.filter((u) => u.rol === "admin").length,
    residentes: usuarios.filter((u) => u.rol === "resident").length,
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Activos</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.activos}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Administradores</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.admins}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Residentes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.residentes}</div>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <DataTable
        data={usuarios}
        columns={columns}
        title="Gestión de Usuarios"
        searchPlaceholder="Buscar por nombre, email, rol..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Usuario" : "Agregar Usuario"}
        fields={formFields}
        initialData={editingItem || { fechaRegistro: new Date().toISOString().split("T")[0], activo: true }}
        loading={formLoading}
      />
    </div>
  )
}
