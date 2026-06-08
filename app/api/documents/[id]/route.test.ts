/*
import { describe, expect, it, vi } from "vitest"
import { GET } from "./route"

vi.mock("@/lib/server/documents", () => ({
    getDocumentById: vi.fn(async (id: number) => {
        if (id === 1) {
            return {
                id: 1,
                doc_type: "protokoll",
                convent_type: "av",
                version_date: new Date(2026, 5, 6),
                uploaded_at: new Date(2026, 5, 7),
                archive_path: "demo.pdf",
                convent_number: 1,
                is_extraordinary: false,
                file_size_bytes: 1234,
            }
        }

        return null
    }),
}))

describe("GET /api/documents/[id]", () => {
    it("returns document dates as date-only strings", async () => {
        const response = await GET(
            new Request("http://localhost/api/documents/1"),
            { params: Promise.resolve({ id: "1" }) }
        )

        const data = await response.json()

        expect(response.status).toBe(200)
        expect(data.ok).toBe(true)
        expect(data.document.version_date).toBe("2026-06-06")
        expect(data.document.uploaded_at).toBe("2026-06-07")
    })

    it("returns 400 for invalid ids", async () => {
        const response = await GET(
            new Request("http://localhost/api/documents/nope"),
            { params: Promise.resolve({ id: "nope" }) }
        )

        expect(response.status).toBe(400)
    })

    it("returns 404 when the document does not exist", async () => {
        const response = await GET(
            new Request("http://localhost/api/documents/999"),
            { params: Promise.resolve({ id: "999" }) }
        )

        expect(response.status).toBe(404)
    })
})

*/