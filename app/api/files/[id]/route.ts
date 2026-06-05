import { readArchiveFile } from "@/lib/server/files"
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

  try {
    const fileBuffer = await readArchiveFile(document.archive_path)

    const title = getDocumentListTitle(document)
    const filename = `${title}.pdf`

    return new Response(new Uint8Array(fileBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${filename}"`,
      },
    })
  } catch (error) {
    console.error("readArchiveFile failed:", error)

    return new Response("Datei konnte nicht geladen werden", { status: 500 })
  }
}