import { type DateOnlyString } from "@/types/documents"

export type ProtocolType = "av" | "ac" | "dac" | "cc"

export const protocolTypeLabels: Record<ProtocolType, string> = {
  av: "AV-Protokolle",
  ac: "AC-Protokolle",
  dac: "DaC-Protokolle",
  cc: "CC-Protokolle",
}

export function isProtocolType(value: string): value is ProtocolType {
  return value in protocolTypeLabels
}

export type StatuteType = "satzung" | "vereinsordnung" | "beschlussbuch" | "fuxenfibel"

export const statuteTypeLabels: Record<StatuteType, string> = {
  satzung: "Satzung",
  vereinsordnung: "Vereinsordnung (VO)",
  beschlussbuch: "Beschlussbuch",
  fuxenfibel: "Fuxenfibel",
}

export function isStatuteType(value: string): value is StatuteType {
  return value in statuteTypeLabels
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

export function calcSemester(value: DateOnlyString): string {
  const [yearStr, monthStr] = value.split("-")
  const year = Number(yearStr)
  const month = Number(monthStr)
  const yShort = year % 100
  const fmt = (v: number): string => String(v).padStart(2, "0")

  if (month >= 4 && month <= 9) return `SS${fmt(yShort)}`
  if (month <= 3) return `WS${fmt((year - 1) % 100)}/${fmt(yShort)}`
  return `WS${fmt(yShort)}/${fmt((year + 1) % 100)}`
}

export function parseDateOnly(value: string): Date {
  const [year, month, day] = value.split("-").map(Number)
  return new Date(year, month - 1, day)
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

export function formatDate(value: DateOnlyString): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(parseDateOnly(value))
}

export function getDocumentListTitle(entry: {
  doc_type: string
  convent_number: number | null
  convent_type: string | null
  is_extraordinary: boolean | null
  version_date: DateOnlyString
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

