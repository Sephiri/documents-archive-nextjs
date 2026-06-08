import { jsonError, parseIntegerParam } from "@/lib/api/route-helpers"
import { getFilteredDocuments } from "@/lib/server/documents"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const docType = searchParams.get("doc_type") ?? undefined
    const conventType = searchParams.get("convent_type") ?? undefined

    const yearParam = searchParams.get("year")
    const year = yearParam ? parseIntegerParam(yearParam) : undefined

    if (year === null) {
      return jsonError("Ungültiges Jahr", 400)
    }

    const documents = await getFilteredDocuments({
      docType,
      conventType,
      year,
    })

    return Response.json({
      ok: true,
      documents,
    })
  } catch (error) {
    console.error("Failed to load documents:", error)

    return jsonError("Dokumente konnten nicht geladen werden", 500)
  }
}
