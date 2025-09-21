"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { FileText, Download, TrendingUp, DollarSign, Users } from "lucide-react"

export default function ReportesPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedReport, setSelectedReport] = useState("financiero")
  const [selectedPeriod, setSelectedPeriod] = useState("mes")

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const response = await fetch("/data/mock-data.json")
      const mockData = await response.json()
      setData(mockData)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  // Procesar datos para gráficos
  const processFinancialData = () => {
    if (!data) return []

    const expensasPagadas = data.expensas?.filter((exp) => exp.estado === "pagada") || []
    const multasPagadas = data.multas?.filter((multa) => multa.estado === "pagada") || []

    return [
      {
        mes: "Enero",
        expensas: 15000,
        multas: 800,
        total: 15800,
      },
      {
        mes: "Febrero",
        expensas: 18000,
        multas: 1200,
        total: 19200,
      },
      {
        mes: "Marzo",
        expensas: expensasPagadas.reduce((sum, exp) => sum + exp.total, 0),
        multas: multasPagadas.reduce((sum, multa) => sum + multa.monto, 0),
        total:
          expensasPagadas.reduce((sum, exp) => sum + exp.total, 0) +
          multasPagadas.reduce((sum, multa) => sum + multa.monto, 0),
      },
    ]
  }

  const processOccupancyData = () => {
    if (!data) return []

    const unidades = data.unidadesHabitacionales || []
    const ocupadas = unidades.filter((u) => u.estado === "ocupada").length
    const disponibles = unidades.filter((u) => u.estado === "disponible").length

    return [
      { name: "Ocupadas", value: ocupadas, color: "#06b6d4" },
      { name: "Disponibles", value: disponibles, color: "#10b981" },
      { name: "Mantenimiento", value: unidades.filter((u) => u.estado === "mantenimiento").length, color: "#f59e0b" },
    ]
  }

  const processMaintenanceData = () => {
    if (!data) return []

    const tareas = data.tareasMantenimiento || []
    return [
      {
        estado: "Completadas",
        cantidad: tareas.filter((t) => t.estado === "completada").length,
        costo: tareas.filter((t) => t.estado === "completada").reduce((sum, t) => sum + t.costo, 0),
      },
      {
        estado: "En Progreso",
        cantidad: tareas.filter((t) => t.estado === "en_progreso").length,
        costo: tareas.filter((t) => t.estado === "en_progreso").reduce((sum, t) => sum + t.costo, 0),
      },
      {
        estado: "Pendientes",
        cantidad: tareas.filter((t) => t.estado === "pendiente").length,
        costo: tareas.filter((t) => t.estado === "pendiente").reduce((sum, t) => sum + t.costo, 0),
      },
    ]
  }

  const generateReport = () => {
    // Simular generación de reporte
    const reportName = `Reporte_${selectedReport}_${selectedPeriod}_${new Date().toISOString().split("T")[0]}.pdf`
    alert(`Generando reporte: ${reportName}`)
  }

  const financialData = processFinancialData()
  const occupancyData = processOccupancyData()
  const maintenanceData = processMaintenanceData()

  const stats = {
    totalIngresos: financialData.reduce((sum, item) => sum + item.total, 0),
    totalUnidades: data?.unidadesHabitacionales?.length || 0,
    totalTareas: data?.tareasMantenimiento?.length || 0,
    totalMultas: data?.multas?.length || 0,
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
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Centro de Reportes</h1>
        <div className="flex space-x-4">
          <Select value={selectedReport} onValueChange={setSelectedReport}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Tipo de reporte" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="financiero">Reporte Financiero</SelectItem>
              <SelectItem value="ocupacion">Reporte de Ocupación</SelectItem>
              <SelectItem value="mantenimiento">Reporte de Mantenimiento</SelectItem>
              <SelectItem value="seguridad">Reporte de Seguridad</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="semana">Semana</SelectItem>
              <SelectItem value="mes">Mes</SelectItem>
              <SelectItem value="trimestre">Trimestre</SelectItem>
              <SelectItem value="año">Año</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={generateReport} className="bg-cyan-600 hover:bg-cyan-700">
            <Download className="w-4 h-4 mr-2" />
            Generar Reporte
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${stats.totalIngresos.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Último trimestre</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Unidades</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.totalUnidades}</div>
            <p className="text-xs text-muted-foreground">Unidades registradas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tareas Mantenimiento</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{stats.totalTareas}</div>
            <p className="text-xs text-muted-foreground">Total registradas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Multas Aplicadas</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.totalMultas}</div>
            <p className="text-xs text-muted-foreground">Este período</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Ingresos por Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={financialData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, ""]} />
                <Bar dataKey="expensas" fill="#06b6d4" name="Expensas" />
                <Bar dataKey="multas" fill="#ef4444" name="Multas" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Occupancy Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Ocupación de Unidades</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={occupancyData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {occupancyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Maintenance Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Estado de Tareas de Mantenimiento</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={maintenanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="estado" />
              <YAxis />
              <Tooltip
                formatter={(value, name) => [
                  name === "cantidad" ? `${value} tareas` : `$${value.toLocaleString()}`,
                  name === "cantidad" ? "Cantidad" : "Costo",
                ]}
              />
              <Bar dataKey="cantidad" fill="#10b981" name="Cantidad" />
              <Bar dataKey="costo" fill="#f59e0b" name="Costo" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Report Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Plantillas de Reportes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
              <FileText className="w-6 h-6 mb-2" />
              <span className="text-sm">Reporte Mensual</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
              <DollarSign className="w-6 h-6 mb-2" />
              <span className="text-sm">Estado Financiero</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
              <Users className="w-6 h-6 mb-2" />
              <span className="text-sm">Reporte de Residentes</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
              <TrendingUp className="w-6 h-6 mb-2" />
              <span className="text-sm">Análisis de Tendencias</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Reportes Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "Reporte Financiero Marzo 2024", date: "2024-03-21", size: "2.3 MB" },
              { name: "Estado de Mantenimiento Q1 2024", date: "2024-03-15", size: "1.8 MB" },
              { name: "Reporte de Ocupación Febrero 2024", date: "2024-02-28", size: "1.2 MB" },
              { name: "Análisis de Multas Trimestral", date: "2024-02-20", size: "950 KB" },
            ].map((report, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-medium text-sm">{report.name}</div>
                    <div className="text-xs text-gray-600">
                      {report.date} • {report.size}
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
