import { CollectionView } from "../../_views/collection-view"

export default async function Page({
  params,
}: {
  params: Promise<{ type: string }>
}) {
  const resolvedParams = await params

  return (
    <CollectionView params={resolvedParams} />
  )
}