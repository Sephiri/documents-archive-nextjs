import { SingleDocumentView } from "../../_views/single-document-view"

export default async function Page({
  params,
}: {
  params: Promise<{ document: string }>
}) {
  const { document } = await params
  const documentApiPath = `/api/documents/by_type/${encodeURIComponent(document)}`

  return <SingleDocumentView documentApiPath={documentApiPath} />
}
