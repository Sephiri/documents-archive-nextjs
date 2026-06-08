import { getCachedSingleDocumentByDocType } from "@/lib/server/documents"
import {
  SingleDocumentEmptyState,
  SingleDocumentPanel,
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

  return <SingleDocumentPanel document={detailedDocument} />
}
