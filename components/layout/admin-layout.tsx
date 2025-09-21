"use client"

import type React from "react"

import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { ProtectedRoute } from "@/components/layout/protected-route"

interface AdminLayoutProps {
  children: React.ReactNode
  requiredRole?: "admin" | "manager" | "resident"
}

export function AdminLayout({ children, requiredRole }: AdminLayoutProps) {
  return (
    <ProtectedRoute requiredRole={requiredRole}>
      <div className="flex h-screen bg-background">
        <Sidebar className="w-64 flex-shrink-0" />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 overflow-auto">
            <div className="p-6">{children}</div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
