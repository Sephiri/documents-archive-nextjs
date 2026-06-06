import { toDateOnlyString } from "@/lib/format/document-labels"
import { getDocumentById } from "@/lib/server/documents"

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const documentId = Number(id)

    if (!Number.isInteger(documentId)) {
      return Response.json(
        { ok: false, error: "Ungültige Dokument-ID" },
        { status: 400 }
      )
    }

    const document = await getDocumentById(documentId)

    if (!document) {
      return Response.json(
        { ok: false, error: "Dokument nicht gefunden" },
        { status: 404 }
      )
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

    return Response.json(
      { ok: false, error: "Dokument konnte nicht geladen werden" },
      { status: 500 }
    )
  }
}