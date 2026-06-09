export type DateOnlyString = `${number}-${number}-${number}`

export type Document = {
  id: number
  hash: string
  doc_type: string
  convent_type: string | null
  is_extraordinary: boolean | null
  convent_number: number | null
  version_date: Date
  uploaded_at: Date
  archive_path: string | null
  file_size_bytes: number | null
  //content_md: string | null
  metadata: Record<string, unknown>
}

export type ListDocument = {
  id: number
  doc_type: string
  convent_type: string | null
  is_extraordinary: boolean | null
  convent_number: number | null
  version_date: DateOnlyString
  uploaded_at: DateOnlyString
  archive_path: string | null
  file_size_bytes: number | null
  semester: string
}

export type DocumentFilters = {
  docType?: string
  conventType?: string
  year?: number
}

export type SingleDocumentData = {
  id: number
  doc_type: string
  convent_type: string | null
  is_extraordinary: boolean | null
  convent_number: number | null
  version_date: DateOnlyString
  uploaded_at: DateOnlyString
  archive_path: string | null
  file_size_bytes: number | null
}
