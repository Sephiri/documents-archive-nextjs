import { notFound } from "next/navigation"

import { isProtocolType, protocolTypeLabels } from "@/lib/format/document-labels"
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

  return (
    <CollectionView
      docType="protokoll"
      conventType={type}
      title={protocolTypeLabels[type]}
    />
  )
}