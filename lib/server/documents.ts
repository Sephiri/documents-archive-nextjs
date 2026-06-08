import "server-only"

import { calcSemester, parseDateOnly } from "@/lib/format/document-labels"
import { db } from "@/lib/server/db"
import { getFileSizeBytes } from "@/lib/server/files"
import {
  type DetailedDocument,
  type Document,
  type DocumentFilters,
  type ListDocument,
} from "@/types/documents"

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

// gefilterte Dokumente für CollectionView
export async function getFilteredDocuments(
  filters: DocumentFilters
): Promise<ListDocument[]> {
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

  const result = await db.query<Omit<ListDocument, "semester">>(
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

  return result.rows.map((row) => ({
    ...row,
    semester: calcSemester(parseDateOnly(row.version_date)),
  }))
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
      uploaded_at,
      archive_path,
      convent_number,
      is_extraordinary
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

// single-document-view für Statuten
export async function getSingleDocumentByDocType(docType: string): Promise<DetailedDocument | null> {
  const result = await db.query<Omit<DetailedDocument, "file_size_bytes">>(
    `
    SELECT
      id,
      doc_type,
      convent_type,
      version_date,
      uploaded_at,
      archive_path,
      convent_number,
      is_extraordinary
    FROM documents
    WHERE doc_type = $1
    LIMIT 1
    `,
    [docType]
  )

  const document = result.rows[0]

  if (!document) return null

  const file_size_bytes = await getFileSizeBytes(document.archive_path)

  return {
    ...document,
    file_size_bytes,
  }
}
