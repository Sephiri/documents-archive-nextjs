"use client"

// 1. React / Next
import { useEffect, useMemo, useState } from "react"

// 2. Externe Libraries
import { RiCalendarLine, RiFilterLine, RiFilterOffLine } from "@remixicon/react"

// 3. UI-Komponenten / shadcn
import { SearchForm } from "@/components/search-form"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// 4. Eigene App-Komponenten / Views
import { SingleDocumentView } from "./single-document-view"

// 5. Eigene lib/types/utils
import { getDocumentListTitle, parseDateOnly } from "@/lib/format/document-labels"
import { cn } from "@/lib/utils"
import { type ListDocument } from "@/types/documents"

type ParsedListDocument = Omit<ListDocument, "version_date"> & {
  version_date: Date
}

type ActiveFilter =
  | { kind: "semester"; value: string }
  | { kind: "year"; value: string }
  | null

export function CollectionView({
  docType,
  conventType,
  title,
}: {
  docType: string
  conventType: string
  title: string
}) {
  const [documents, setDocuments] = useState<ParsedListDocument[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedDocumentId, setSelectedDocumentId] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    async function loadDocuments() {
      try {
        setIsLoading(true)

        const searchParams = new URLSearchParams({
          doc_type: docType,
          convent_type: conventType,
        })

        const response = await fetch(`/api/documents?${searchParams.toString()}`)

        if (!response.ok) {
          setDocuments([])
          return
        }

        const data = await response.json()

        if (!data?.ok) {
          setDocuments([])
          return
        }

        setDocuments(
          data.documents.map((document: ListDocument) => ({
            ...document,
            version_date: parseDateOnly(document.version_date),
          }))
        )
      } catch (error) {
        console.error(error)
        setDocuments([])
      } finally {
        setIsLoading(false)
      }
    }

    loadDocuments()
  }, [docType, conventType])

  // FILTER
  // useMemo: berechne die Optionen nur neu, wenn sich die Dokumente ändern 
  // [...] spreade in Array, new Set keine Duplikate, filter(Boolean) entfernt undefined, sortiere alphabetisch
  const semesterOptions = useMemo(() => {
    return [
      ...new Set(
        documents
          .map((document) => document.semester)
          .filter((semester): semester is string => Boolean(semester))
      ),
    ].sort((a, b) => a.localeCompare(b, "de"))
  }, [documents])

  const yearOptions = useMemo(() => {
    return [...new Set(documents.map((document) => String(document.version_date.getFullYear())))]
      .sort((a, b) => Number(b) - Number(a))
  }, [documents])

  const filteredDocuments = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    return documents.filter((document) => {
      const matchesActiveFilter = !activeFilter
        ? true
        : activeFilter.kind === "semester"
          ? document.semester === activeFilter.value
          : String(document.version_date.getFullYear()) === activeFilter.value

      const matchesSearch = normalizedSearch.length === 0
        ? true
        : getDocumentListTitle(document)
          .toLowerCase()
          .includes(normalizedSearch)

      return matchesActiveFilter && matchesSearch
    })
  }, [documents, activeFilter, searchTerm])

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Lade Dokumente...</p>
  }

  return (
    <main className="grid h-full gap-4 xl:grid-cols-[minmax(360px,1fr)_minmax(0,1.3fr)]">
      <Card className="min-h-0">
        <CardHeader className="gap-2">
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center gap-3 md:col-span-2">
            <SearchForm className="w-2/3" value={searchTerm} onChange={setSearchTerm} />

            <div className="flex gap-3 items-center w-1/2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="outline" className="h-8">
                    <RiFilterLine data-icon="inline-start" />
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
                            onClick={() => setActiveFilter({ kind: "semester", value: semester })}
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
                            onClick={() => setActiveFilter({ kind: "year", value: year })}
                          >
                            <span className="whitespace-nowrap">{year}</span>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              {activeFilter && (
                <>
                  <span className="text-sm text-muted-foreground">
                    {activeFilter.kind === "semester" ? "Semester" : "Jahr"}:{" "}
                    <span className="whitespace-nowrap">{activeFilter.value}</span>
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    onClick={() => setActiveFilter(null)}
                    aria-label="Filter zurücksetzen"
                  >
                    <RiFilterOffLine data-icon="inline-start" />
                  </Button>
                </>
              )}
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            {filteredDocuments.length} Protokoll(e) gefunden
          </p>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Titel</TableHead>
                <TableHead className="w-[140px]">Semester</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((entry) => (
                <TableRow
                  key={entry.id}
                  onClick={() => setSelectedDocumentId(entry.id)}
                  aria-selected={selectedDocumentId === entry.id}
                  className={cn(
                    "cursor-pointer",
                    selectedDocumentId === entry.id && "bg-muted"
                  )}
                >
                  <TableCell className="font-medium">
                    {getDocumentListTitle(entry)}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="gap-1">
                      <RiCalendarLine data-icon="inline-start" />
                      {entry.semester ?? "-"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}

              {filteredDocuments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={2}>
                    <div className="rounded-lg border border-dashed border-border px-4 py-6 text-sm text-muted-foreground">
                      Keine Protokolle fuer diese Filter gefunden.
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <SingleDocumentView documentId={selectedDocumentId} />


      {!conventType && (
        <div className="rounded-lg border border-dashed border-border px-4 py-6 text-sm text-muted-foreground">
          Unbekannter Protokoll-Typ in der URL.
        </div>
      )}
    </main>
  )
}
