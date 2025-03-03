"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface GameHeaderProps {
  title: string
  children?: React.ReactNode
}

export default function GameHeader({ title, children }: GameHeaderProps) {
  const router = useRouter()

  return (
    <header className="flex items-center justify-between mb-4 p-4">
      <Button variant="ghost" size="icon" onClick={() => router.push("/")}>
        <ArrowLeft className="h-6 w-6" />
      </Button>
      <h1 className="text-xl font-bold">{title}</h1>
      <div className="w-10">{children}</div>
    </header>
  )
}

