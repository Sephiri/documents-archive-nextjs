import "server-only"

import { unstable_cache } from "next/cache"

import { calcSemester } from "@/lib/format/document-labels"
import { db } from "@/lib/server/db"
import {
  type DocumentFilters,
  type ListDocument,
  type SingleDocumentData,
} from "@/types/documents"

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
      version_date::date::text AS version_date,
      uploaded_at::date::text AS uploaded_at,
      archive_path,
      file_size_bytes
    FROM documents
    ${whereClause}
    ORDER BY version_date DESC, convent_number DESC NULLS LAST
    LIMIT 200
    `,
    values
  )

  return result.rows.map((row) => ({
    ...row,
    semester: calcSemester(row.version_date),
  }))
}

// Detailansicht in SingleDocumentView
export async function getDocumentById(id: number): Promise<SingleDocumentData | null> {
  const result = await db.query<SingleDocumentData>(
    `
    SELECT
      id,
      doc_type,
      convent_type,
      version_date::date::text AS version_date,
      uploaded_at::date::text AS uploaded_at,
      archive_path,
      convent_number,
      is_extraordinary,
      file_size_bytes
    FROM documents
    WHERE id = $1
    LIMIT 1
    `,
    [id]
  )

  return result.rows[0] ?? null
}

// single-document-view für Statuten
export async function getSingleDocumentByDocType(docType: string): Promise<SingleDocumentData | null> {
  const result = await db.query<SingleDocumentData>(
    `
    SELECT
      id,
      doc_type,
      convent_type,
      version_date::date::text AS version_date,
      uploaded_at::date::text AS uploaded_at,
      archive_path,
      convent_number,
      is_extraordinary,
      file_size_bytes
    FROM documents
    WHERE doc_type = $1
    LIMIT 1
    `,
    [docType]
  )

  return result.rows[0] ?? null
}

export const getCachedSingleDocumentByDocType = unstable_cache(
  async (docType: string) => getSingleDocumentByDocType(docType),
  ["single-document-by-doc-type-date-only"],
  {
    revalidate: 86400,
    tags: ["statuten-documents"],
  }
)
