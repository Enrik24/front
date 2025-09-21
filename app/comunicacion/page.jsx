"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Send, Inbox, Users, Plus } from "lucide-react"
import FormModal from "@/components/common/form-modal"

export default function ComunicacionPage() {
  const [messages, setMessages] = useState([])
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [formLoading, setFormLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const response = await fetch("/data/mock-data.json")
      const data = await response.json()
      setMessages(data.messages || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const formFields = [
    { name: "recipient", label: "Destinatario", type: "text", required: true },
    { name: "subject", label: "Asunto", type: "text", required: true },
    { name: "message", label: "Mensaje", type: "textarea", required: true, rows: 5 },
  ]

  const handleSendMessage = async (formData) => {
    setFormLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const newMessage = {
        id: Date.now(),
        subject: formData.subject,
        sender: "Administración",
        recipient: formData.recipient,
        message: formData.message,
        date: new Date().toISOString().split("T")[0],
        status: "enviado",
      }

      setMessages((prev) => [newMessage, ...prev])
      setModalOpen(false)
    } catch (error) {
      console.error("Error sending message:", error)
    } finally {
      setFormLoading(false)
    }
  }

  const stats = {
    total: messages.length,
    leidos: messages.filter((m) => m.status === "leído").length,
    noLeidos: messages.filter((m) => m.status === "no_leído").length,
    enviados: messages.filter((m) => m.sender === "Administración").length,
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
        <h1 className="text-3xl font-bold text-gray-900">Centro de Comunicación</h1>
        <Button onClick={() => setModalOpen(true)} className="bg-cyan-600 hover:bg-cyan-700">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Mensaje
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Mensajes</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mensajes Leídos</CardTitle>
            <Inbox className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.leidos}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">No Leídos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.noLeidos}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enviados</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.enviados}</div>
          </CardContent>
        </Card>
      </div>

      {/* Messages Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Mensajes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedMessage?.id === message.id
                        ? "bg-cyan-50 border-cyan-200 border"
                        : "bg-gray-50 hover:bg-gray-100"
                    }`}
                    onClick={() => setSelectedMessage(message)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium text-sm truncate">{message.subject}</div>
                      <Badge variant={message.status === "leído" ? "default" : "secondary"}>
                        {message.status === "leído" ? "Leído" : "No leído"}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-600">
                      De: {message.sender} → Para: {message.recipient}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{message.date}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>{selectedMessage ? "Detalle del Mensaje" : "Selecciona un mensaje"}</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedMessage ? (
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold">{selectedMessage.subject}</h3>
                    <div className="text-sm text-gray-600 mt-2">
                      <div>De: {selectedMessage.sender}</div>
                      <div>Para: {selectedMessage.recipient}</div>
                      <div>Fecha: {selectedMessage.date}</div>
                    </div>
                  </div>
                  <div className="prose max-w-none">
                    <p className="text-gray-800 whitespace-pre-wrap">{selectedMessage.message}</p>
                  </div>
                  <div className="flex space-x-2 pt-4">
                    <Button variant="outline" size="sm">
                      Responder
                    </Button>
                    <Button variant="outline" size="sm">
                      Reenviar
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500 py-12">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Selecciona un mensaje para ver su contenido</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Mensajes Recientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {messages.slice(0, 5).map((message) => (
                <div key={message.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <div className="font-medium text-sm">{message.subject}</div>
                    <div className="text-xs text-gray-600">{message.recipient}</div>
                  </div>
                  <div className="text-xs text-gray-500">{message.date}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Users className="w-4 h-4 mr-2" />
                Mensaje a Todos los Residentes
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <MessageSquare className="w-4 h-4 mr-2" />
                Aviso General
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Send className="w-4 h-4 mr-2" />
                Recordatorio de Pagos
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSendMessage}
        title="Enviar Nuevo Mensaje"
        fields={formFields}
        initialData={{}}
        loading={formLoading}
      />
    </div>
  )
}
