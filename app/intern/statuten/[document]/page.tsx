import { toDateOnlyString } from "@/lib/format/document-labels"
import { getCachedSingleDocumentByDocType } from "@/lib/server/documents"
import {
  SingleDocumentEmptyState,
  SingleDocumentPanel,
  type SingleDocumentData,
} from "../../_views/single-document-view"

export default async function Page({
  params,
}: {
  params: Promise<{ document: string }>
}) {
  const { document } = await params
  const detailedDocument = await getCachedSingleDocumentByDocType(document)

  if (!detailedDocument) {
    return (
      <SingleDocumentEmptyState
        title="Die Datei wurde nicht gefunden!"
        description="Die Datei liegt nicht in der Datenbank. Lade das Dokument hoch."
      />
    )
  }

  const documentData: SingleDocumentData = {
    ...detailedDocument,
    version_date: toDateOnlyString(detailedDocument.version_date),
    uploaded_at: toDateOnlyString(detailedDocument.uploaded_at),
  }

  return <SingleDocumentPanel document={documentData} />
}
