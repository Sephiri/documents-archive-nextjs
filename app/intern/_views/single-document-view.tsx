"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { RiFilePdf2Line } from "@remixicon/react"

import { calcSemester, formatDate, getDocumentListTitle, parseDateOnly } from "@/lib/format/document-labels"
import { formatFileSize } from "@/lib/format/file-format"
import { type DetailedDocument, type SingleDocumentData } from "@/types/documents"

const DEFAULT_ACCESS_RIGHT = "Alle Mitglieder"

export function SingleDocumentEmptyState({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <div className="flex min-h-0 h-full flex-col gap-4">
      <Card className="flex min-h-0 flex-1 flex-col gap-0">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        {description && (
          <CardContent className="text-sm text-muted-foreground">
            {description}
          </CardContent>
        )}
      </Card>
    </div>
  )
}

export function SingleDocumentPanel({ document }: { document: SingleDocumentData }) {
  const versionDateValue = parseDateOnly(document.version_date)
  const uploadDateValue = parseDateOnly(document.uploaded_at)
  const documentWithDates: DetailedDocument = {
    ...document,
    version_date: versionDateValue,
    uploaded_at: uploadDateValue,
  }

  const fileSize = formatFileSize(document.file_size_bytes)
  const documentTitle = getDocumentListTitle(documentWithDates)
  const uploadDate = formatDate(uploadDateValue)
  const pdfPath = `/api/files/${document.id}`

  const versionInfo = document.doc_type !== "protokoll"
    ? (() => {
        const label = document.doc_type === "fuxenfibel" ? "Letzte Änderung" : "Beschlossen am"
        const semester = calcSemester(versionDateValue)
        return `${label}: ${formatDate(versionDateValue)} im ${semester} · `
      })()
    : ""

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <Card className="flex min-h-0 flex-1 flex-col gap-0">
        <CardHeader className="gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-muted/40 text-muted-foreground">
              <RiFilePdf2Line />
            </div>
            <div className="min-w-0 flex-1">
              <CardTitle className="mb-0.5 truncate">{documentTitle}</CardTitle>
              <div className="text-sm text-muted-foreground">
                {`Zugriffsstatus: ${DEFAULT_ACCESS_RIGHT} · ${versionInfo}Hochgeladen: ${uploadDate} · Größe: ${fileSize}`}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex min-h-0 flex-1 flex-col gap-6 pb-0">
          <Separator />

          <div className="flex flex-1 overflow-hidden rounded-xl border">
            <iframe src={pdfPath} className="h-full w-full flex-1" title={documentTitle} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function SingleDocumentView({ document }: { document: SingleDocumentData | null }) {
  if (!document) {
    return (
      <SingleDocumentEmptyState
        title="Kein Dokument ausgewählt"
        description="Wähle links ein Dokument aus, um Details zu sehen."
      />
    )
  }

  return <SingleDocumentPanel document={document} />
}
