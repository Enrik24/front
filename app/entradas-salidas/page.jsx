"use client"

import { useState, useEffect } from "react"
import DataTable from "@/components/common/data-table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LogIn, LogOut, Clock, Users } from "lucide-react"

export default function EntradasSalidasPage() {
  const [registros, setRegistros] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      // Generar datos mock para entradas y salidas
      const registrosMock = [
        {
          id: "1",
          tipo: "entrada",
          persona: "Juan Pérez",
          tipoPersona: "residente",
          unidad: "101",
          fecha: "2024-03-21",
          hora: "08:30",
          puerta: "Principal",
          vehiculo: "ABC123",
          observaciones: "Residente llegando del trabajo",
        },
        {
          id: "2",
          tipo: "salida",
          persona: "Juan Pérez",
          tipoPersona: "residente",
          unidad: "101",
          fecha: "2024-03-21",
          hora: "07:45",
          puerta: "Principal",
          vehiculo: "ABC123",
          observaciones: "Salida hacia el trabajo",
        },
        {
          id: "3",
          tipo: "entrada",
          persona: "María Fernández",
          tipoPersona: "invitado",
          unidad: "102",
          fecha: "2024-03-21",
          hora: "10:00",
          puerta: "Principal",
          vehiculo: null,
          observaciones: "Empleada doméstica",
        },
        {
          id: "4",
          tipo: "entrada",
          persona: "Carlos López",
          tipoPersona: "residente",
          unidad: "201",
          fecha: "2024-03-21",
          hora: "19:30",
          puerta: "Secundaria",
          vehiculo: "XYZ789",
          observaciones: "Llegada nocturna",
        },
        {
          id: "5",
          tipo: "salida",
          persona: "Ana García",
          tipoPersona: "residente",
          unidad: "102",
          fecha: "2024-03-21",
          hora: "09:15",
          puerta: "Principal",
          vehiculo: null,
          observaciones: "Salida a pie",
        },
        {
          id: "6",
          tipo: "entrada",
          persona: "Delivery Express",
          tipoPersona: "servicio",
          unidad: "201",
          fecha: "2024-03-21",
          hora: "14:20",
          puerta: "Principal",
          vehiculo: "MOTO456",
          observaciones: "Entrega de paquete",
        },
      ]

      setRegistros(registrosMock)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key: "tipo",
      label: "Tipo",
      type: "badge",
      getVariant: (value) => (value === "entrada" ? "default" : "secondary"),
      render: (value) => (value === "entrada" ? "Entrada" : "Salida"),
    },
    { key: "persona", label: "Persona", sortable: true },
    {
      key: "tipoPersona",
      label: "Tipo Persona",
      type: "badge",
      getVariant: (value) => {
        switch (value) {
          case "residente":
            return "default"
          case "invitado":
            return "secondary"
          case "servicio":
            return "outline"
          default:
            return "outline"
        }
      },
      render: (value) => {
        const labels = {
          residente: "Residente",
          invitado: "Invitado",
          servicio: "Servicio",
        }
        return labels[value] || value
      },
    },
    { key: "unidad", label: "Unidad", sortable: true },
    { key: "fecha", label: "Fecha", type: "date", sortable: true },
    { key: "hora", label: "Hora", sortable: true },
    { key: "puerta", label: "Puerta", sortable: true },
    { key: "vehiculo", label: "Vehículo" },
    {
      key: "observaciones",
      label: "Observaciones",
      render: (value) => (value && value.length > 30 ? `${value.substring(0, 30)}...` : value || ""),
    },
  ]

  const stats = {
    total: registros.length,
    hoy: registros.filter((r) => r.fecha === new Date().toISOString().split("T")[0]).length,
    entradas: registros.filter((r) => r.tipo === "entrada").length,
    salidas: registros.filter((r) => r.tipo === "salida").length,
    residentes: registros.filter((r) => r.tipoPersona === "residente").length,
    invitados: registros.filter((r) => r.tipoPersona === "invitado").length,
    servicios: registros.filter((r) => r.tipoPersona === "servicio").length,
  }

  // Registros de hoy por hora
  const registrosHoy = registros.filter((r) => r.fecha === new Date().toISOString().split("T")[0])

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
            <CardTitle className="text-sm font-medium">Total Registros</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">{stats.hoy} hoy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Entradas</CardTitle>
            <LogIn className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.entradas}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Salidas</CardTitle>
            <LogOut className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.salidas}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Residentes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-cyan-600">{stats.residentes}</div>
          </CardContent>
        </Card>
      </div>

      {/* Resumen por Tipo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Residentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-cyan-600">{stats.residentes}</div>
            <p className="text-gray-600">Movimientos de residentes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Invitados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.invitados}</div>
            <p className="text-gray-600">Visitas registradas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Servicios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{stats.servicios}</div>
            <p className="text-gray-600">Personal de servicio</p>
          </CardContent>
        </Card>
      </div>

      {/* Actividad de Hoy */}
      <Card>
        <CardHeader>
          <CardTitle>Actividad de Hoy</CardTitle>
        </CardHeader>
        <CardContent>
          {registrosHoy.length === 0 ? (
            <p className="text-gray-500">No hay registros para hoy</p>
          ) : (
            <div className="space-y-3">
              {registrosHoy
                .sort((a, b) => b.hora.localeCompare(a.hora))
                .slice(0, 10)
                .map((registro) => (
                  <div key={registro.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {registro.tipo === "entrada" ? (
                        <LogIn className="w-4 h-4 text-green-600" />
                      ) : (
                        <LogOut className="w-4 h-4 text-blue-600" />
                      )}
                      <div>
                        <div className="font-medium">{registro.persona}</div>
                        <div className="text-sm text-gray-600">
                          {registro.tipoPersona} - Unidad {registro.unidad}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{registro.hora}</div>
                      <div className="text-xs text-gray-500">{registro.puerta}</div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Data Table */}
      <DataTable
        data={registros}
        columns={columns}
        title="Registro de Entradas y Salidas"
        searchPlaceholder="Buscar por persona, unidad, tipo..."
      />
    </div>
  )
}
