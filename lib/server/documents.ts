import "server-only"
import { db } from "@/lib/server/db"
import { calcSemester, parseDateOnly } from "../format/document-labels"
import { ApiListDocument, ListDocument, DetailedDocument, Document, DocumentFilters } from "@/types/documents"
import { getFileSizeBytes } from "@/lib/server/files"


//Bisher noch kein usecase
export async function getAllDocuments(): Promise<Document[]> {
  const result = await db.query<Document>(`
    SELECT
      id,
      doc_type,
      convent_type,
      version_date,
      convent_number,
      is_extraordinary,
      archive_path,
      content_md, 
      metadata
    FROM documents
    ORDER BY id DESC
  `)

  return result.rows
}

// Listenansicht in CollectionView
export async function getAllListDocuments(): Promise<ListDocument[]> {
  const result = await db.query<Omit<ListDocument, "semester">>(`
    SELECT
      id,
      doc_type,
      convent_type,
      is_extraordinary,
      convent_number,
      version_date::date::text AS version_date
    FROM documents
    ORDER BY version_date DESC
  `)

  return result.rows.map((row) => ({
    ...row,
    semester: calcSemester(parseDateOnly(row.version_date)),
  }))
}

// gefilterte Dokumente für CollectionView
export async function getFilteredDocuments(
  filters: DocumentFilters
): Promise<ApiListDocument[]> {
  const conditions: string[] = []
  const values: Array<string | number> = []

  if (filters.docType) {
    values.push(filters.docType.toLowerCase())
    conditions.push(`doc_type = $${values.length}`)
  }

  if (filters.conventType) {
    const conventType = filters.conventType.toLowerCase()

    if (conventType === "ao") {
      conditions.push(`is_extraordinary = true`)
    } else {
      values.push(conventType)
      conditions.push(`convent_type = $${values.length}`)
    }
  }

  if (filters.year) {
    values.push(filters.year)
    conditions.push(`EXTRACT(YEAR FROM version_date) = $${values.length}`)
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : ""

  const semesterFilter = filters.semester?.trim().toUpperCase()

  const result = await db.query<Omit<ApiListDocument, "semester">>(
    `
    SELECT
      id,
      doc_type,
      convent_type,
      is_extraordinary,
      convent_number,
      version_date::date::text AS version_date
    FROM documents
    ${whereClause}
    ORDER BY version_date DESC, convent_number DESC NULLS LAST
    LIMIT 200
    `,
    values
  )

  const mapped = result.rows.map((row) => ({
    ...row,
    semester: calcSemester(parseDateOnly(row.version_date)),
  }))

  if (!semesterFilter) {
    return mapped
  }

  return mapped.filter((row) => row.semester.toUpperCase() === semesterFilter)
}

// Detailansicht in SingleDocumentView
export async function getDocumentById(id: number): Promise<DetailedDocument | null> {
  const result = await db.query<Omit<DetailedDocument, "file_size_bytes">>(
    `
    SELECT
      id,
      doc_type,
      convent_type,
      version_date,
      archive_path,
      convent_number,
      is_extraordinary,
      metadata
    FROM documents
    WHERE id = $1
    LIMIT 1
    `,
    [id]
  )

  const document = result.rows[0]

  if (!document) return null

  const file_size_bytes = await getFileSizeBytes(document.archive_path)

  return {
    ...document,
    file_size_bytes,
  }
}
