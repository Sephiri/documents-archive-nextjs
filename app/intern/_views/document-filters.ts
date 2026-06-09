import { getDocumentListTitle } from "@/lib/format/document-labels"
import { type ListDocument } from "@/types/documents"

export type ActiveFilter =
  | { kind: "semester"; value: string }
  | { kind: "year"; value: string }
  | null

export function getSemesterOptions(documents: ListDocument[]): string[] {
  return [...new Set(documents.map((document) => document.semester))].sort(
    (a, b) => a.localeCompare(b, "de")
  )
}

export function getYearOptions(documents: ListDocument[]): string[] {
  return [
    ...new Set(documents.map((document) => document.version_date.split("-")[0])),
  ].sort((a, b) => Number(b) - Number(a))
}

export function filterDocuments(
  documents: ListDocument[],
  activeFilter: ActiveFilter,
  searchTerm: string
): ListDocument[] {
  const normalizedSearch = searchTerm.trim().toLowerCase()

  return documents.filter((document) => {
    const matchesActiveFilter = !activeFilter
      ? true
      : activeFilter.kind === "semester"
        ? document.semester === activeFilter.value
        : document.version_date.startsWith(activeFilter.value)

    const matchesSearch = normalizedSearch.length === 0
      ? true
      : getDocumentListTitle(document).toLowerCase().includes(normalizedSearch)

    return matchesActiveFilter && matchesSearch
  })
}
