import { type DateOnlyString } from "@/types/documents"

export type ProtocolType = "av" | "ac" | "dac" | "cc"

export const protocolTypeLabels: Record<ProtocolType, string> = { // Record Object nach dem Muster { key: value }
  av: "AV-Protokolle",
  ac: "AC-Protokolle",
  dac: "DaC-Protokolle",
  cc: "CC-Protokolle",
}

export function isProtocolType(value: string): value is ProtocolType {
  return value in protocolTypeLabels
}

export function getDocTypeLabel(docType: string): string {
  const labels: Record<string, string> = {
    protokoll: "Protokoll",
    satzung: "Satzung",
    vereinsordnung: "Vereinsordnung",
    beschlussbuch: "Beschlussbuch",
    fuxenfibel: "Fuxenfibel",
  }

  return labels[docType] ?? docType
}

export function calcSemester(date: Date): string {
  if (Number.isNaN(date.getTime())) {
    return "UNKNOWN"
  }

  const year = date.getFullYear()
  const month = date.getMonth() + 1 //fängt bei 0 an zu zählen
  const yShort = year % 100
  const formatTwoDigits = (value: number): string => String(value).padStart(2, "0") //verwandelt Zahl in einen String mit mindestens 2 digits

  if (month >= 4 && month <= 9) {
    return `SS${formatTwoDigits(yShort)}`
  }

  if (month <= 3) {
    const prevYear = (year - 1) % 100
    return `WS${formatTwoDigits(prevYear)}/${formatTwoDigits(yShort)}`
  }

  const nextYear = (year + 1) % 100
  return `WS${formatTwoDigits(yShort)}/${formatTwoDigits(nextYear)}`
}

export function parseDateOnly(value: string): Date {
  const [year, month, day] = value.split("-").map(Number)
  return new Date(year, month - 1, day)
}

export function toDateOnlyString(date: Date): DateOnlyString {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}` as DateOnlyString
}

function getConventTypeLabel(
  conventType: string | null,
  isExtraordinary: boolean | null = false
): string | null {
  if (!conventType) return null

  const labels: Record<string, string> = {
    ac: "AC",
    cc: "CC",
    dac: "DaC",
    dc: "DC",
    av: "AV",
  }

  const baseLabel = labels[conventType] ?? conventType

  return isExtraordinary ? `ao${baseLabel}` : baseLabel
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date)
}

export function getDocumentListTitle(entry: {
  doc_type: string
  convent_number: number | null
  convent_type: string | null
  is_extraordinary: boolean | null
  version_date: Date
}): string {
  if (entry.doc_type !== "protokoll") {
    return getDocTypeLabel(entry.doc_type)
  }

  return [
    entry.convent_number ? `${entry.convent_number}.` : null,
    getConventTypeLabel(entry.convent_type, entry.is_extraordinary),
    formatDate(entry.version_date),
  ]
    .filter(Boolean)
    .join(" ")
}

