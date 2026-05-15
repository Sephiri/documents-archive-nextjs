"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RiSearchLine, RiDownloadLine } from "@remixicon/react"

const PDF_PATH = "/dummy.pdf"

export function SingleDocumentView({params}:{
  params: {document: string}
}) {
  const [searchQuery, setSearchQuery] = useState("")

  const pdfSrc = searchQuery
    ? `${PDF_PATH}#search=${encodeURIComponent(searchQuery)}`
    : PDF_PATH

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <RiSearchLine className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
          <Input
            placeholder="Im Dokument suchen…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
        <Button variant="outline" asChild>
          <a href={PDF_PATH} download={`${params.document}.pdf`}>
            <RiDownloadLine />
            Herunterladen
          </a>
        </Button>
      </div>
      <iframe
        key={pdfSrc}
        src={pdfSrc}
        className="w-full flex-1 min-h-[70vh] rounded-lg border"
        title={params.document}
      />
    </div>
  )
}
