"use client"

import { useId } from "react"

import { RiSearchLine } from "@remixicon/react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type SearchFormProps = {
  className?: string
  placeholder?: string
  value?: string
  showButton?: boolean
  onChange?: (value: string) => void
  onSubmit?: (value: string) => void
}

export function SearchForm({
  className,
  placeholder = "Durchsuchen...",
  value,
  showButton = true,
  onChange,
  onSubmit,
}: SearchFormProps) {
  const inputId = useId()

  const inputProps = value === undefined ? {} : { value }

  return (
    <form
      className={cn("w-full", className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (!onSubmit) return
        const formData = new FormData(event.currentTarget)
        const query = String(formData.get("query") ?? "")
        onSubmit(query)
      }}
    >
      <Field className="w-full">
        <FieldLabel htmlFor={inputId} className="sr-only">
          Suche
        </FieldLabel>

        {showButton ? (
          <ButtonGroup className="w-full">
            <Input
              id={inputId}
              name="query"
              type="search"
              placeholder={placeholder}
              className="w-full"
              onChange={(event) => onChange?.(event.target.value)}
              {...inputProps}
            />
            <Button
              type="submit"
              variant="outline"
              size="icon"
              aria-label="Suche"
            >
              <RiSearchLine />
            </Button>
          </ButtonGroup>
        ) : (
          <Input
            id={inputId}
            name="query"
            type="search"
            placeholder={placeholder}
            className="w-full"
            onChange={(event) => onChange?.(event.target.value)}
            {...inputProps}
          />
        )}
      </Field>
    </form>
  )
}
