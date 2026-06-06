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
    //content_md: string | null
    metadata: Record<string, unknown>
}

export type DBListDocument = Omit<Document, "hash" | "uploaded_at" | "archive_path" | "content_md" | "metadata"> & {
    semester: string
}

export type ListDocument = Omit<DBListDocument, "version_date"> & {
    version_date: DateOnlyString
    semester: string
}

export type ApiListDocument = Omit<DBListDocument, "version_date"> & {
    version_date: DateOnlyString
}

export type DocumentFilters = {
  docType?: string
  conventType?: string
  year?: number
  semester?: string
}

export type DetailedDocument = Omit<Document, "hash" | "metadata" | "uploaded_at"> & {
  file_size_bytes: number | null
}

export type ApiDetailedDocument = Omit<DetailedDocument, "version_date"> & {
  version_date: DateOnlyString
  pdf_url: string
}
