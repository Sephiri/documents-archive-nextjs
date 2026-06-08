import { getDocumentListTitle } from "@/lib/format/document-labels"
import { type ListDocument } from "@/types/documents"

export type ParsedListDocument = Omit<ListDocument, "version_date"> & {
  version_date: Date
}

export type ActiveFilter =
  | { kind: "semester"; value: string }
  | { kind: "year"; value: string }
  | null

export function getSemesterOptions(documents: ParsedListDocument[]): string[] {
  return [...new Set(documents.map((document) => document.semester))].sort(
    (a, b) => a.localeCompare(b, "de")
  )
}

export function getYearOptions(documents: ParsedListDocument[]): string[] {
  return [
    ...new Set(
      documents.map((document) => String(document.version_date.getFullYear()))
    ),
  ].sort((a, b) => Number(b) - Number(a))
}

export function filterDocuments(
  documents: ParsedListDocument[],
  activeFilter: ActiveFilter,
  searchTerm: string
): ParsedListDocument[] {
  const normalizedSearch = searchTerm.trim().toLowerCase()

  return documents.filter((document) => {
    const matchesActiveFilter = !activeFilter
      ? true
      : activeFilter.kind === "semester"
        ? document.semester === activeFilter.value
        : String(document.version_date.getFullYear()) === activeFilter.value

    const matchesSearch = normalizedSearch.length === 0
      ? true
      : getDocumentListTitle(document).toLowerCase().includes(normalizedSearch)

    return matchesActiveFilter && matchesSearch
  })
}
