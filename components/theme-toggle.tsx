"use client"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import type { MouseEvent } from "react"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> }
}

export default function ThemeToggle() {
  const { setTheme } = useTheme()

  // Cambia el tema con la View Transition API: el nuevo tema se revela en un círculo desde el clic.
  const changeTheme = (theme: string, event?: MouseEvent) => {
    const doc = document as ViewTransitionDocument
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!doc.startViewTransition || reduce) {
      setTheme(theme)
      return
    }
    const x = event?.clientX ?? window.innerWidth / 2
    const y = event?.clientY ?? 24
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = doc.startViewTransition(() => setTheme(theme))
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
      )
    })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={(e) => changeTheme("light", e)}>Light</DropdownMenuItem>
        <DropdownMenuItem onClick={(e) => changeTheme("dark", e)}>Dark</DropdownMenuItem>
        <DropdownMenuItem onClick={(e) => changeTheme("system", e)}>System</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
