export function SingleDocumentView({params}:{
  params: {document: string}
}) {
  return (
    <main>
      {params.document}
      <h1>single</h1>
    </main>
  )
}
