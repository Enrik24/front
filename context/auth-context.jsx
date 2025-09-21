"use client"

import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext({})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Datos mock de usuarios
  const mockUsers = [
    {
      id: 1,
      email: "admin@condominio.com",
      password: "admin123",
      name: "Administrador Principal",
      role: "admin",
      avatar: "/admin-interface.png",
    },
    {
      id: 2,
      email: "portero@condominio.com",
      password: "portero123",
      name: "Juan Pérez",
      role: "security",
      avatar: "/digital-security-abstract.png",
    },
    {
      id: 3,
      email: "contador@condominio.com",
      password: "contador123",
      name: "María González",
      role: "accountant",
      avatar: "/accountant-desk.png",
    },
  ]

  useEffect(() => {
    // Verificar si hay un usuario guardado en localStorage
    const savedUser = localStorage.getItem("condominioUser")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    setIsLoading(true)

    // Simular delay de API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const foundUser = mockUsers.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      const userWithoutPassword = { ...foundUser }
      delete userWithoutPassword.password

      setUser(userWithoutPassword)
      localStorage.setItem("condominioUser", JSON.stringify(userWithoutPassword))
      setIsLoading(false)
      return { success: true }
    } else {
      setIsLoading(false)
      return { success: false, error: "Credenciales inválidas" }
    }
  }

  const register = async (userData) => {
    setIsLoading(true)

    // Simular delay de API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Verificar si el email ya existe
    const existingUser = mockUsers.find((u) => u.email === userData.email)
    if (existingUser) {
      setIsLoading(false)
      return { success: false, error: "El email ya está registrado" }
    }

    // Crear nuevo usuario
    const newUser = {
      id: mockUsers.length + 1,
      ...userData,
      role: "resident",
      avatar: "/resident.jpg",
    }

    const userWithoutPassword = { ...newUser }
    delete userWithoutPassword.password

    mockUsers.push(newUser)
    setUser(userWithoutPassword)
    localStorage.setItem("condominioUser", JSON.stringify(userWithoutPassword))
    setIsLoading(false)
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("condominioUser")
  }

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth debe ser usado dentro de AuthProvider")
  }
  return context
}
