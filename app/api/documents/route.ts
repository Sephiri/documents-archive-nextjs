import { getFilteredDocuments } from "@/lib/server/documents"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const docType = searchParams.get("doc_type") ?? undefined
    const conventType = searchParams.get("convent_type") ?? undefined

    const yearParam = searchParams.get("year")
    const year = yearParam ? Number(yearParam) : undefined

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

    return Response.json(
      {
        ok: false,
        error: "Dokumente konnten nicht geladen werden",
      },
      { status: 500 }
    )
  }
}