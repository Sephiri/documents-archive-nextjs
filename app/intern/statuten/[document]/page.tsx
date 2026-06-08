import { getSingleDocumentByDocType } from "@/lib/server/documents"
import { SingleDocumentView } from "../../_views/single-document-view"

export default async function Page({
  params,
}: {
  params: Promise<{ document: string }>
}) {
  const { document } = await params
  const doc = await getSingleDocumentByDocType(document)

  return (
    <SingleDocumentView documentId={doc?.id ?? null} docType={document} />
  )
}