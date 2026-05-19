"use client"

import { useMemo, useState } from "react"
import { SingleDocumentView } from "./single-document-view"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  protocolEntries,
  protocolTypeLabels,
  type ProtocolEntry,
  type ProtocolType,
} from "@/lib/protocols"
import { RiCalendarLine, RiFilterLine, RiSearchLine } from "@remixicon/react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSub,
  DropdownMenuTrigger,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { SearchForm } from "@/components/search-form"

type FilterKind = "semester" | "year"

function normalizeProtocolType(type: string): ProtocolType | null {
  const normalizedType = type.toLowerCase()

  if (normalizedType === "av" || normalizedType === "ac" || normalizedType === "dac" || normalizedType === "cc") {
    return normalizedType
  }

  return null
}

function getYear(dateString: string): string {
  return String(new Date(dateString).getFullYear())
}

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(dateString))
}

export function CollectionView({params}: {
  params: {
    type: string
  }
}) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilterKind, setSelectedFilterKind] = useState<FilterKind>("semester")
  const [selectedFilterValue, setSelectedFilterValue] = useState("")
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null)

  const currentType = normalizeProtocolType(params.type)

  const protocolsForType = useMemo(() => {
    if (!currentType) {
      return []
    }

    return protocolEntries
      .filter((entry) => entry.type === currentType)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [currentType])

  const semesterOptions = useMemo(() => {
    return [...new Set(protocolsForType.map((entry) => entry.semester))]
      .sort((a, b) => a.localeCompare(b, "de"))
  }, [protocolsForType])

  const yearOptions = useMemo(() => {
    return [...new Set(protocolsForType.map((entry) => getYear(entry.date)))]
      .sort((a, b) => Number(b) - Number(a))
  }, [protocolsForType])

  const activeFilterOptions = selectedFilterKind === "semester" ? semesterOptions : yearOptions
  const activeFilterKindLabel = selectedFilterKind === "semester" ? "Semester" : "Jahr"
  const activeFilterValue =
    activeFilterOptions.includes(selectedFilterValue) ? selectedFilterValue : activeFilterOptions[0] ?? ""

  const filteredProtocols = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    return protocolsForType.filter((entry: ProtocolEntry) => {
      const entryYear = getYear(entry.date)
      const matchesActiveFilter =
        selectedFilterKind === "semester"
          ? entry.semester === activeFilterValue
          : entryYear === activeFilterValue

      const matchesSearch =
        normalizedSearch.length === 0 ||
        entry.name.toLowerCase().includes(normalizedSearch) ||
        entry.semester.toLowerCase().includes(normalizedSearch) ||
        formatDate(entry.date).includes(normalizedSearch)

      return matchesActiveFilter && matchesSearch
    })
  }, [protocolsForType, searchTerm, selectedFilterKind, activeFilterValue])

  const pageTitle = currentType ? protocolTypeLabels[currentType] : "Protokolle"

  const selectedDocument =
    filteredProtocols.find((entry) => entry.id === selectedDocumentId) ??
    filteredProtocols[0] ??
    null
  const activeDocumentId = selectedDocument?.id ?? null

  return (
    <main className="grid h-full gap-4 xl:grid-cols-[minmax(360px,1fr)_minmax(0,1.3fr)]">
      <Card className="min-h-0">
        <CardHeader className="gap-2">
          <CardTitle>{pageTitle}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center md:col-span-2 gap-3">
            <SearchForm className="w-1/2 [&_[data-sidebar=group]]:p-0" placeholder="Durchsuchen..." />
            <div className="flex gap-3 items-center w-1/2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="outline" className="h-8 gap-1.5">
                    <RiFilterLine className="size-4" />
                    <span>Filter</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="min-w-52">
                  <DropdownMenuLabel>Filtern nach</DropdownMenuLabel>
                  <DropdownMenuGroup>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>Semester</DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        {semesterOptions.map((semester) => (
                          <DropdownMenuItem
                            key={semester}
                            onClick={() => {
                              setSelectedFilterKind("semester")
                              setSelectedFilterValue(semester)
                            }}
                          >
                            <span className="whitespace-nowrap">{semester}</span>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>

                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>Jahr</DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        {yearOptions.map((year) => (
                          <DropdownMenuItem
                            key={year}
                            onClick={() => {
                              setSelectedFilterKind("year")
                              setSelectedFilterValue(year)
                            }}
                          >
                            <span className="whitespace-nowrap">{year}</span>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              <span className="text-sm text-muted-foreground">
                {activeFilterKindLabel}: <span className="whitespace-nowrap">{activeFilterValue || "-"}</span>
              </span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            {filteredProtocols.length} Protokoll(e) gefunden
          </p>

          <div className="space-y-2">
            {filteredProtocols.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedDocumentId(entry.id)}
                className="w-full cursor-pointer rounded-lg border border-border bg-card px-4 py-3 text-left transition-colors hover:bg-muted/50"
                data-active={activeDocumentId === entry.id}
              >
                <h2 className="font-medium text-card-foreground">{entry.name}</h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span>Semester: {entry.semester}</span>
                  <span className="font-bold">·</span>
                  <span className="inline-flex items-center gap-1">
                    <RiCalendarLine className="size-4" />
                    {formatDate(entry.date)}
                  </span>
                </div>
              </button>
            ))}

            {filteredProtocols.length === 0 && (
              <div className="rounded-lg border border-dashed border-border px-4 py-6 text-sm text-muted-foreground">
                Keine Protokolle fuer diese Filter gefunden.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <SingleDocumentView document={selectedDocument} />

      {!currentType && (
        <div className="rounded-lg border border-dashed border-border px-4 py-6 text-sm text-muted-foreground">
          Unbekannter Protokoll-Typ in der URL.
        </div>
      )}
    </main>
  )
}
