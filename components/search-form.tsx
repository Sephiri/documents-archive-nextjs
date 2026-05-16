"use client"

import { Label } from "@/components/ui/label"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarInput,
} from "@/components/ui/sidebar"
import { RiSearchLine } from "@remixicon/react"

export function SearchForm({ inputId = "search", placeholder = "Search the docs...", ...props }: any) {
  return (
    <form {...props}>
      <SidebarGroup className="py-0">
        <SidebarGroupContent className="relative">
          <Label htmlFor={inputId} className="sr-only">
            Search
          </Label>
          <SidebarInput
            id={inputId}
            placeholder={placeholder}
            className="pl-8"
          />
          <RiSearchLine className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  )
}
