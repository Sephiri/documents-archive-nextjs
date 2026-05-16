"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { RiFilePdf2Line } from "@remixicon/react"

const PDF_PATH = "/dummy.pdf"
let document_name = "dummy Name.pdf"
let access_right = "Alle Mitglieder"
let size = "1.2 MB" 
let version_name = "Fassung 1.0" //oder "Letzte Änderung", Protokolldatum etc., abhängig von Dateityp anderer Name
let version_date = "16.05.2026" 
let upload_date = "16.05.2026" 

export function SingleDocumentView({ params }: {
  params: { document: string }
}) {
  return (
    <div className="flex h-full flex-col gap-4">
      <Card className="flex flex-1 flex-col gap-0">
        <CardHeader className="gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-muted/40 text-muted-foreground">
              <RiFilePdf2Line />
            </div>
            <div className="min-w-0 flex-1">
              <CardTitle className="truncate mb-0.5">{document_name}</CardTitle>
              <div className="text-sm text-muted-foreground flex flex-wrap items-center gap-x-2">
                <span>Zugriffsstatus: {access_right}</span>
                <span className="mx-1 font-bold">·</span>
                <span>{version_name}: {version_date}</span>
                <span className="mx-1 font-bold">·</span>
                <span>Hochgeladen: {upload_date}</span>
                <span className="mx-1 font-bold">·</span>
                <span>Größe: {size}</span>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-6 pb-0">
          <Separator />

          <div className="flex flex-1 overflow-hidden rounded-xl border bg-background">
            <iframe
              src={PDF_PATH}
              className="w-full h-full min-h-0 flex-1"
              title={params.document}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
