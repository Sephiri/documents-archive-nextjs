"use client"

import type { ProtocolEntry } from "@/lib/protocols"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { RiFilePdf2Line } from "@remixicon/react"

const PDF_PATH = "/dummy.pdf"
const DEFAULT_DOCUMENT_NAME = "dummy Name.pdf"
const DEFAULT_ACCESS_RIGHT = "Alle Mitglieder"
const DEFAULT_SIZE = "1.2 MB"
const DEFAULT_VERSION_NAME = "Fassung 1.0"
const DEFAULT_VERSION_DATE = "16.05.2026"
const DEFAULT_UPLOAD_DATE = "16.05.2026"

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(dateString))
}

export function SingleDocumentView({ document }: { document: ProtocolEntry | null }) {
  const documentName = document?.name ?? DEFAULT_DOCUMENT_NAME
  const versionName = document ? "Protokolldatum" : DEFAULT_VERSION_NAME
  const versionDate = document ? formatDate(document.date) : DEFAULT_VERSION_DATE
  const uploadDate = document ? formatDate(document.date) : DEFAULT_UPLOAD_DATE

  return (
    <div className="flex min-h-0 flex-col gap-4">
      <Card className="flex min-h-0 flex-1 flex-col gap-0">
        <CardHeader className="gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-muted/40 text-muted-foreground">
              <RiFilePdf2Line />
            </div>
            <div className="min-w-0 flex-1">
              <CardTitle className="mb-0.5 truncate">{documentName}</CardTitle>
              <div className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                <span>Zugriffsstatus: {DEFAULT_ACCESS_RIGHT}</span>
                <span className="mx-1 font-bold">·</span>
                <span>
                  {versionName}: {versionDate}
                </span>
                <span className="mx-1 font-bold">·</span>
                <span>Hochgeladen: {uploadDate}</span>
                <span className="mx-1 font-bold">·</span>
                <span>Größe: {DEFAULT_SIZE}</span>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex min-h-0 flex-1 flex-col gap-6 pb-0">
          <Separator />

          <div className="flex flex-1 overflow-hidden rounded-xl border">
            <iframe src={PDF_PATH} className="h-full w-full flex-1" title={documentName} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
