import { SingleDocumentView } from "../../_views/single-document-view";

export default async function Page({
  params,
}: {
  params: Promise<{ document: string }>
}) {
  const resolvedParams = await params
  const documentId = 1
  return (
    <SingleDocumentView documentId={documentId} />
  )
}