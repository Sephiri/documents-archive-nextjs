export function jsonError(error: string, status: number) {
  return Response.json({ ok: false, error }, { status })
}

export function textError(error: string, status: number) {
  return new Response(error, { status })
}
