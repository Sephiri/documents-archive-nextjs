import { SingleDocumentView } from "./single-document-view"


export function CollectionView({params}: {
  params: {
    type: string
  }
}) {
  const document = {
    document: "Test-Protokoll"
  }

  return (
    <main>
      {params.type}
      <h1>collection</h1>
      <SingleDocumentView params={document}/>
    </main>
  )
}
