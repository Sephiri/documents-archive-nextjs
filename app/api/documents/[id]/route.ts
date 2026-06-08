import { jsonError, parseIntegerParam } from "@/lib/api/route-helpers"
import { toDateOnlyString } from "@/lib/format/document-labels"
import { getDocumentById } from "@/lib/server/documents"

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const documentId = parseIntegerParam(id)

    if (documentId === null) {
      return jsonError("Ungültige Dokument-ID", 400)
    }

    const document = await getDocumentById(documentId)

    if (!document) {
      return jsonError("Dokument nicht gefunden", 404)
    }

    return Response.json({
      ok: true,
      document: {
        ...document,
        version_date: toDateOnlyString(document.version_date),
        uploaded_at: toDateOnlyString(document.uploaded_at),
        pdf_url: `/api/files/${document.id}`,
      },
    })
  } catch (error) {
    console.error("Failed to load document detail:", error)

    return jsonError("Dokument konnte nicht geladen werden", 500)
  }
}
