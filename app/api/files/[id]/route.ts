import { parseIntegerParam, textError } from "@/lib/api/route-helpers"
import { getDocumentListTitle } from "@/lib/format/document-labels"
import { getDocumentById } from "@/lib/server/documents"
import { readArchiveFile } from "@/lib/server/files"

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  const documentId = parseIntegerParam(id)

  if (documentId === null) {
    return textError("Ungültige Dokument-ID", 400)
  }

  const document = await getDocumentById(documentId)

  if (!document || !document.archive_path) {
    return textError("Datei nicht gefunden", 404)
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

    return textError("Datei konnte nicht geladen werden", 500)
  }
}
