"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import FormModal from "@/components/common/form-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UserPlus, Clock, CheckCircle, AlertCircle } from "lucide-react"

export default function InvitadosPage() {
  const [invitados, setInvitados] = useState([])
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

      // Generar datos mock para invitados
      const invitadosMock = [
        {
          id: "1",
          nombre: "Roberto Silva",
          cedula: "98765432",
          telefono: "+1234567894",
          unidadAnfitrion: "101",
          nombreAnfitrion: "Juan Pérez",
          fechaVisita: "2024-03-20",
          horaEntrada: "15:30",
          horaSalida: "18:45",
          estado: "completada",
          motivo: "Visita familiar",
          observaciones: "Visita de hermano",
        },
        {
          id: "2",
          nombre: "María Fernández",
          cedula: "11111111",
          telefono: "+1234567895",
          unidadAnfitrion: "102",
          nombreAnfitrion: "María García",
          fechaVisita: "2024-03-21",
          horaEntrada: "10:00",
          horaSalida: null,
          estado: "en_curso",
          motivo: "Trabajo doméstico",
          observaciones: "Empleada doméstica",
        },
        {
          id: "3",
          nombre: "Pedro Ramírez",
          cedula: "22222222",
          telefono: "+1234567896",
          unidadAnfitrion: "201",
          nombreAnfitrion: "Carlos López",
          fechaVisita: "2024-03-22",
          horaEntrada: "14:00",
          horaSalida: null,
          estado: "programada",
          motivo: "Entrega de paquete",
          observaciones: "Delivery de Amazon",
        },
      ]

      setInvitados(invitadosMock)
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
    { key: "unidadAnfitrion", label: "Unidad", sortable: true },
    { key: "nombreAnfitrion", label: "Anfitrión", sortable: true },
    { key: "fechaVisita", label: "Fecha", type: "date", sortable: true },
    { key: "horaEntrada", label: "Entrada" },
    { key: "horaSalida", label: "Salida" },
    {
      key: "estado",
      label: "Estado",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "completada":
            return "default"
          case "en_curso":
            return "secondary"
          case "programada":
            return "outline"
          case "cancelada":
            return "destructive"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          completada: "Completada",
          en_curso: "En Curso",
          programada: "Programada",
          cancelada: "Cancelada",
        }
        return labels[value] || value
      },
    },
    { key: "motivo", label: "Motivo" },
  ]

  const formFields = [
    { name: "nombre", label: "Nombre del Invitado", type: "text", required: true },
    { name: "cedula", label: "Cédula", type: "text", required: true },
    { name: "telefono", label: "Teléfono", type: "tel", required: true },
    {
      name: "unidadAnfitrion",
      label: "Unidad Anfitrión",
      type: "select",
      required: true,
      options: unidades.map((u) => ({ value: u.numero, label: `${u.numero} - ${u.propietario}` })),
    },
    { name: "nombreAnfitrion", label: "Nombre del Anfitrión", type: "text", required: true },
    { name: "fechaVisita", label: "Fecha de Visita", type: "date", required: true },
    { name: "horaEntrada", label: "Hora de Entrada", type: "time", required: true },
    { name: "horaSalida", label: "Hora de Salida", type: "time" },
    {
      name: "estado",
      label: "Estado",
      type: "select",
      required: true,
      options: [
        { value: "programada", label: "Programada" },
        { value: "en_curso", label: "En Curso" },
        { value: "completada", label: "Completada" },
        { value: "cancelada", label: "Cancelada" },
      ],
    },
    { name: "motivo", label: "Motivo de la Visita", type: "text", required: true },
    { name: "observaciones", label: "Observaciones", type: "textarea", rows: 3 },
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
    if (confirm(`¿Está seguro de eliminar la visita de ${item.nombre}?`)) {
      setInvitados((prev) => prev.filter((i) => i.id !== item.id))
    }
  }

  const handleSubmit = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (editingItem) {
        setInvitados((prev) => prev.map((i) => (i.id === editingItem.id ? { ...i, ...formData } : i)))
      } else {
        const newItem = {
          id: Date.now().toString(),
          ...formData,
        }
        setInvitados((prev) => [...prev, newItem])
      }

      setModalOpen(false)
    } catch (error) {
      console.error("Error saving:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: invitados.length,
    hoy: invitados.filter((i) => i.fechaVisita === new Date().toISOString().split("T")[0]).length,
    enCurso: invitados.filter((i) => i.estado === "en_curso").length,
    programadas: invitados.filter((i) => i.estado === "programada").length,
    completadas: invitados.filter((i) => i.estado === "completada").length,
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
            <CardTitle className="text-sm font-medium">Total Visitas</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Visitas Hoy</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.hoy}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Curso</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.enCurso}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Programadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.programadas}</div>
          </CardContent>
        </Card>
      </div>

      {/* Visitas de Hoy */}
      <Card>
        <CardHeader>
          <CardTitle>Visitas de Hoy</CardTitle>
        </CardHeader>
        <CardContent>
          {stats.hoy === 0 ? (
            <p className="text-gray-500">No hay visitas programadas para hoy</p>
          ) : (
            <div className="space-y-3">
              {invitados
                .filter((i) => i.fechaVisita === new Date().toISOString().split("T")[0])
                .map((invitado) => (
                  <div key={invitado.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium">{invitado.nombre}</div>
                      <div className="text-sm text-gray-600">
                        Unidad {invitado.unidadAnfitrion} - {invitado.horaEntrada}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{invitado.motivo}</div>
                      <div className="text-xs text-gray-500">{invitado.estado}</div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Data Table */}
      <DataTable
        data={invitados}
        columns={columns}
        title="Registro de Invitados"
        searchPlaceholder="Buscar por nombre, cédula, unidad..."
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? "Editar Visita" : "Registrar Invitado"}
        fields={formFields}
        initialData={
          editingItem || {
            fechaVisita: new Date().toISOString().split("T")[0],
            estado: "programada",
          }
        }
        loading={formLoading}
      />
    </div>
  )
}
