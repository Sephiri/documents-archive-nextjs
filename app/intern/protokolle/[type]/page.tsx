import { notFound } from "next/navigation"

import { isProtocolType, protocolTypeLabels } from "@/lib/format/document-labels"
import { getFilteredDocuments } from "@/lib/server/documents"
import { CollectionView } from "../../_views/collection-view"

// Next-Page bekommt params Object, eigene Views und Components müssen der convention nicht folgen
export default async function Page({
  params,
}: {
  params: Promise<{ type: string }>
}) {
  const { type } = await params

  if (!isProtocolType(type)) {
    notFound()
  }

  const documents = await getFilteredDocuments({
    docType: "protokoll",
    conventType: type,
  })

  return (
    <CollectionView
      initialDocuments={documents}
      title={protocolTypeLabels[type]}
    />
  )
}
