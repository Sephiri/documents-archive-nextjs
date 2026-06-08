import { jsonError } from "@/lib/api/route-helpers"
import { toDateOnlyString } from "@/lib/format/document-labels"
import { getSingleDocumentByDocType } from "@/lib/server/documents"

export async function GET(
  request: Request,
  context: { params: Promise<{ type: string }> }
) {
  try {
    const { type } = await context.params

    if (!type) {
      return jsonError("Ungültiger Dokumenttyp", 400)
    }

    const document = await getSingleDocumentByDocType(type)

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
