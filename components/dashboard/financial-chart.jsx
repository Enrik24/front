"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function FinancialChart({ data }) {
  // Procesar datos para el gráfico
  const chartData = [
    { mes: "Ene", ingresos: 15000, gastos: 8000 },
    { mes: "Feb", ingresos: 18000, gastos: 9500 },
    {
      mes: "Mar",
      ingresos: data?.expensas?.reduce((sum, exp) => sum + (exp.estado === "pagada" ? exp.total : 0), 0) || 16500,
      gastos: 10200,
    },
    { mes: "Abr", ingresos: 17200, gastos: 9800 },
    { mes: "May", ingresos: 19500, gastos: 11000 },
    { mes: "Jun", ingresos: 21000, gastos: 12500 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumen Financiero</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip
              formatter={(value) => [`$${value.toLocaleString()}`, ""]}
              labelFormatter={(label) => `Mes: ${label}`}
            />
            <Bar dataKey="ingresos" fill="#06b6d4" name="Ingresos" />
            <Bar dataKey="gastos" fill="#ef4444" name="Gastos" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
