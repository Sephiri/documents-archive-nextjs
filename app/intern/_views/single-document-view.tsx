"use client"

import { useEffect, useState } from "react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { RiFilePdf2Line } from "@remixicon/react"

import { formatDate, getDocumentListTitle, parseDateOnly } from "@/lib/format/document-labels"
import { formatFileSize } from "@/lib/format/file-format"
import { type DateOnlyString, type DetailedDocument } from "@/types/documents"

type FetchedDetailedDocument = Omit<DetailedDocument, "version_date" | "uploaded_at"> & {
  version_date: DateOnlyString
  uploaded_at: DateOnlyString
}

const DEFAULT_ACCESS_RIGHT = "Alle Mitglieder"

export function SingleDocumentView({ documentId, docType }: { documentId: number | null; docType?: string }) {
  const [detailedDocument, setDetailedDocument] = useState<DetailedDocument | null>(null)
  const [isLoadingDetail, setIsLoadingDetail] = useState(false)

  useEffect(() => {
    async function loadDocumentDetail() {
      if (!documentId) {
        setDetailedDocument(null)
        return
      }

      try {
        setIsLoadingDetail(true)

        const response = await fetch(`/api/documents/${documentId}`)

        if (!response.ok) {
          setDetailedDocument(null)
          return
        }

        const data = await response.json()

        if (!data?.ok) {
          setDetailedDocument(null)
          return
        }

        const document = data.document as FetchedDetailedDocument

        setDetailedDocument({
          ...document,
          version_date: parseDateOnly(document.version_date),
          uploaded_at: parseDateOnly(document.uploaded_at),
        })
      } finally {
        setIsLoadingDetail(false)
      }
    }

    loadDocumentDetail()
  }, [documentId])

  if (!documentId) {
    return (
      <div className="flex min-h-0 h-full flex-col gap-4">
        <Card className="flex min-h-0 flex-1 flex-col gap-0">
          <CardHeader>
            <CardTitle>
              {docType && docType !== "protokoll"
                ? "Die Datei wurde nicht gefunden!"
                : "Kein Dokument ausgewählt"}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {docType && docType !== "protokoll"
              ? "Die Datei liegt nicht in der Datenbank. Lade das Dokument hoch."
              : "Wähle links ein Dokument aus, um Details zu sehen."}
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!detailedDocument) {
    return (
      <div className="flex min-h-0 h-full flex-col gap-4">
        <Card className="flex min-h-0 flex-1 flex-col gap-0">
          <CardHeader>
            <CardTitle>{isLoadingDetail ? "Lade Dokument..." : "Dokument nicht gefunden"}</CardTitle>
          </CardHeader>
        </Card>
      </div>
    )
  }


  const fileSize = detailedDocument
    ? formatFileSize(detailedDocument.file_size_bytes)
    : isLoadingDetail
      ? "Lädt..."
      : "Unbekannt"


  const documentTitle = getDocumentListTitle(detailedDocument)
  const versionName =
    detailedDocument.doc_type === "protokoll"
      ? "Protokolldatum"
      : detailedDocument.doc_type === "fuxenfibel"
        ? "Letzte Änderung"
        : "Beschlossen am"
  const versionDate = formatDate(detailedDocument.version_date)
  const uploadDate = formatDate(detailedDocument.uploaded_at)
  const pdfPath = `/api/files/${documentId}`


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
                {`Zugriffsstatus: ${DEFAULT_ACCESS_RIGHT} · ${versionName}: ${versionDate} · Hochgeladen: ${uploadDate} · Größe: ${fileSize}`}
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
