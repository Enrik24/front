"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Settings, Save, Bell, Shield, Database, Mail } from "lucide-react"

export default function ConfiguracionPage() {
  const [settings, setSettings] = useState({
    // Configuración general
    nombreCondominio: "Condominio Los Jardines",
    direccion: "Av. Principal 123, Ciudad",
    telefono: "+1234567890",
    email: "admin@condominio.com",

    // Configuración de notificaciones
    notificacionesEmail: true,
    notificacionesSMS: false,
    recordatoriosPago: true,
    alertasSeguridad: true,

    // Configuración de seguridad
    sesionTimeout: "30",
    intentosLogin: "3",
    cambioPasswordObligatorio: true,

    // Configuración financiera
    monedaDefault: "USD",
    diasVencimientoExpensas: "15",
    interesesMora: "2.5",

    // Configuración de mantenimiento
    horariosMantenimiento: "08:00-17:00",
    diasAnticipacionAvisos: "7",
  })

  const [loading, setLoading] = useState(false)

  const handleInputChange = (name, value) => {
    setSettings((prev) => ({ ...prev, [name]: value }))
  }

  const handleSwitchChange = (name, checked) => {
    setSettings((prev) => ({ ...prev, [name]: checked }))
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      // Simular guardado
      await new Promise((resolve) => setTimeout(resolve, 1000))
      alert("Configuración guardada exitosamente")
    } catch (error) {
      console.error("Error saving settings:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Configuración del Sistema</h1>
        <Button onClick={handleSave} disabled={loading} className="bg-cyan-600 hover:bg-cyan-700">
          <Save className="w-4 h-4 mr-2" />
          {loading ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configuración General */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              Configuración General
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="nombreCondominio">Nombre del Condominio</Label>
              <Input
                id="nombreCondominio"
                value={settings.nombreCondominio}
                onChange={(e) => handleInputChange("nombreCondominio", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="direccion">Dirección</Label>
              <Textarea
                id="direccion"
                value={settings.direccion}
                onChange={(e) => handleInputChange("direccion", e.target.value)}
                rows={2}
              />
            </div>

            <div>
              <Label htmlFor="telefono">Teléfono</Label>
              <Input
                id="telefono"
                value={settings.telefono}
                onChange={(e) => handleInputChange("telefono", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={settings.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Configuración de Notificaciones */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Notificaciones
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="notificacionesEmail">Notificaciones por Email</Label>
              <Switch
                id="notificacionesEmail"
                checked={settings.notificacionesEmail}
                onCheckedChange={(checked) => handleSwitchChange("notificacionesEmail", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="notificacionesSMS">Notificaciones por SMS</Label>
              <Switch
                id="notificacionesSMS"
                checked={settings.notificacionesSMS}
                onCheckedChange={(checked) => handleSwitchChange("notificacionesSMS", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="recordatoriosPago">Recordatorios de Pago</Label>
              <Switch
                id="recordatoriosPago"
                checked={settings.recordatoriosPago}
                onCheckedChange={(checked) => handleSwitchChange("recordatoriosPago", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="alertasSeguridad">Alertas de Seguridad</Label>
              <Switch
                id="alertasSeguridad"
                checked={settings.alertasSeguridad}
                onCheckedChange={(checked) => handleSwitchChange("alertasSeguridad", checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Configuración de Seguridad */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Seguridad
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="sesionTimeout">Tiempo de Sesión (minutos)</Label>
              <Select
                value={settings.sesionTimeout}
                onValueChange={(value) => handleInputChange("sesionTimeout", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutos</SelectItem>
                  <SelectItem value="30">30 minutos</SelectItem>
                  <SelectItem value="60">1 hora</SelectItem>
                  <SelectItem value="120">2 horas</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="intentosLogin">Intentos de Login Permitidos</Label>
              <Select
                value={settings.intentosLogin}
                onValueChange={(value) => handleInputChange("intentosLogin", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 intentos</SelectItem>
                  <SelectItem value="5">5 intentos</SelectItem>
                  <SelectItem value="10">10 intentos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="cambioPasswordObligatorio">Cambio de Contraseña Obligatorio</Label>
              <Switch
                id="cambioPasswordObligatorio"
                checked={settings.cambioPasswordObligatorio}
                onCheckedChange={(checked) => handleSwitchChange("cambioPasswordObligatorio", checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Configuración Financiera */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="w-5 h-5 mr-2" />
              Configuración Financiera
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="monedaDefault">Moneda por Defecto</Label>
              <Select
                value={settings.monedaDefault}
                onValueChange={(value) => handleInputChange("monedaDefault", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD - Dólar</SelectItem>
                  <SelectItem value="EUR">EUR - Euro</SelectItem>
                  <SelectItem value="MXN">MXN - Peso Mexicano</SelectItem>
                  <SelectItem value="COP">COP - Peso Colombiano</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="diasVencimientoExpensas">Días para Vencimiento de Expensas</Label>
              <Input
                id="diasVencimientoExpensas"
                type="number"
                value={settings.diasVencimientoExpensas}
                onChange={(e) => handleInputChange("diasVencimientoExpensas", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="interesesMora">Intereses por Mora (%)</Label>
              <Input
                id="interesesMora"
                type="number"
                step="0.1"
                value={settings.interesesMora}
                onChange={(e) => handleInputChange("interesesMora", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Configuración de Mantenimiento */}
      <Card>
        <CardHeader>
          <CardTitle>Configuración de Mantenimiento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="horariosMantenimiento">Horarios de Mantenimiento</Label>
              <Input
                id="horariosMantenimiento"
                value={settings.horariosMantenimiento}
                onChange={(e) => handleInputChange("horariosMantenimiento", e.target.value)}
                placeholder="08:00-17:00"
              />
            </div>

            <div>
              <Label htmlFor="diasAnticipacionAvisos">Días de Anticipación para Avisos</Label>
              <Input
                id="diasAnticipacionAvisos"
                type="number"
                value={settings.diasAnticipacionAvisos}
                onChange={(e) => handleInputChange("diasAnticipacionAvisos", e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Acciones del Sistema */}
      <Card>
        <CardHeader>
          <CardTitle>Acciones del Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
              <Database className="w-6 h-6 mb-2" />
              <span className="text-sm">Respaldar Base de Datos</span>
            </Button>

            <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
              <Mail className="w-6 h-6 mb-2" />
              <span className="text-sm">Enviar Reporte de Estado</span>
            </Button>

            <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
              <Settings className="w-6 h-6 mb-2" />
              <span className="text-sm">Reiniciar Sistema</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
