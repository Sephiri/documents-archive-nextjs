import fs from "fs/promises"
import path from "path"

import { getDocumentById } from "@/lib/server/documents"
import { getDocumentListTitle } from "@/lib/format/document-labels"

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  const documentId = Number(id)

  if (!Number.isInteger(documentId)) {
    return new Response("Ungültige Dokument-ID", { status: 400 })
  }

  const document = await getDocumentById(documentId)

  if (!document || !document.archive_path) {
    return new Response("Datei nicht gefunden", { status: 404 })
  }

  if (!process.env.ARCHIVE_ROOT) {
    return new Response("ARCHIVE_ROOT ist nicht gesetzt", { status: 500 })
  }

  const fullPath = path.join(process.env.ARCHIVE_ROOT, document.archive_path)

  try {
    const fileBuffer = await fs.readFile(fullPath)

    const title = getDocumentListTitle(document)
    const filename = `${title}.pdf`

    return new Response(fileBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${filename}"`,
      },
    })
  } catch (error) {
    console.error(error)
    return new Response("Datei konnte nicht geladen werden", { status: 500 })
  }
}