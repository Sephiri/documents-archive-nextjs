import { beforeEach, describe, expect, it, vi } from "vitest"

import { getFilteredDocuments } from "@/lib/server/documents"
import { type ListDocument } from "@/types/documents"
import { GET } from "./route"

vi.mock("@/lib/server/documents", () => ({
    getFilteredDocuments: vi.fn(),
}))

const mockedGetFilteredDocuments = vi.mocked(getFilteredDocuments)

describe("GET /api/documents", () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it("returns filtered documents from query parameters", async () => {
        const documents: ListDocument[] = [
            {
                id: 1,
                doc_type: "protokoll",
                convent_type: "av",
                is_extraordinary: false,
                convent_number: 1,
                version_date: "2026-06-06",
                semester: "SS26",
            },
        ]

        mockedGetFilteredDocuments.mockResolvedValue(documents)

        const response = await GET(
            new Request(
                "http://localhost/api/documents?doc_type=protokoll&convent_type=av&year=2026"
            )
        )

        expect(mockedGetFilteredDocuments).toHaveBeenCalledWith({
            docType: "protokoll",
            conventType: "av",
            year: 2026,
        })

        expect(response.status).toBe(200)
        await expect(response.json()).resolves.toEqual({
            ok: true,
            documents,
        })
    })

    it("passes undefined filters when query parameters are missing", async () => {
        mockedGetFilteredDocuments.mockResolvedValue([])

        const response = await GET(new Request("http://localhost/api/documents"))

        expect(mockedGetFilteredDocuments).toHaveBeenCalledWith({
            docType: undefined,
            conventType: undefined,
            year: undefined,
        })

        expect(response.status).toBe(200)
        await expect(response.json()).resolves.toEqual({
            ok: true,
            documents: [],
        })
    })

    const response = await GET(new Request("http://localhost/api/documents"))

    expect(mockedGetFilteredDocuments).not.toHaveBeenCalled()
    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toEqual({
        ok: false,
        error: "Ungültiges Jahr",
    })
})

it("returns 500 when loading documents fails", async () => {
    const consoleErrorSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => undefined)

    mockedGetFilteredDocuments.mockRejectedValue(new Error("database failed"))

    const response = await GET(
        new Request("http://localhost/api/documents?doc_type=protokoll")
    )

    expect(response.status).toBe(500)
    await expect(response.json()).resolves.toEqual({
        ok: false,
        error: "Dokumente konnten nicht geladen werden",
    })

    it("returns 400 for invalid year filters", async () => {
        const response = await GET(
            new Request("http://localhost/api/documents?year=abc")
        )

        expect(mockedGetFilteredDocuments).not.toHaveBeenCalled()
        expect(response.status).toBe(400)
        await expect(response.json()).resolves.toEqual({
            ok: false,
            error: "Ungültiges Jahr",
        })
    })

    it("returns 500 when loading documents fails", async () => {
        const consoleErrorSpy = vi
            .spyOn(console, "error")
            .mockImplementation(() => undefined)

        mockedGetFilteredDocuments.mockRejectedValue(new Error("database failed"))

        const response = await GET(
            new Request("http://localhost/api/documents?doc_type=protokoll")
        )

        expect(response.status).toBe(500)
        await expect(response.json()).resolves.toEqual({
            ok: false,
            error: "Dokumente konnten nicht geladen werden",
        })

        expect(consoleErrorSpy).toHaveBeenCalled()

        consoleErrorSpy.mockRestore()
    })
})
