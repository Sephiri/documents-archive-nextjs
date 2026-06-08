import { beforeEach, describe, expect, it, vi } from "vitest"

import { getDocumentById } from "@/lib/server/documents"
import { readArchiveFile } from "@/lib/server/files"
import { type DetailedDocument } from "@/types/documents"
import { GET } from "./route"

vi.mock("@/lib/server/documents", () => ({
    getDocumentById: vi.fn(),
}))

vi.mock("@/lib/server/files", () => ({
    readArchiveFile: vi.fn(),
}))

const mockedGetDocumentById = vi.mocked(getDocumentById)
const mockedReadArchiveFile = vi.mocked(readArchiveFile)

function createContext(id: string) {
    return { params: Promise.resolve({ id }) }
}

const document: DetailedDocument = {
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

describe("GET /api/files/[id]", () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it("returns 400 for invalid ids", async () => {
        const response = await GET(
            new Request("http://localhost/api/files/nope"),
            createContext("nope")
        )

        expect(mockedGetDocumentById).not.toHaveBeenCalled()
        expect(mockedReadArchiveFile).not.toHaveBeenCalled()
        expect(response.status).toBe(400)
        await expect(response.text()).resolves.toBe("Ungültige Dokument-ID")
    })

    it("returns 404 when the document does not exist", async () => {
        mockedGetDocumentById.mockResolvedValue(null)

        const response = await GET(
            new Request("http://localhost/api/files/999"),
            createContext("999")
        )

        expect(mockedGetDocumentById).toHaveBeenCalledWith(999)
        expect(mockedReadArchiveFile).not.toHaveBeenCalled()
        expect(response.status).toBe(404)
        await expect(response.text()).resolves.toBe("Datei nicht gefunden")
    })

    it("returns 404 when the document has no archive path", async () => {
        mockedGetDocumentById.mockResolvedValue({
            ...document,
            archive_path: null,
        })

        const response = await GET(
            new Request("http://localhost/api/files/1"),
            createContext("1")
        )

        expect(mockedReadArchiveFile).not.toHaveBeenCalled()
        expect(response.status).toBe(404)
        await expect(response.text()).resolves.toBe("Datei nicht gefunden")
    })

    it("returns the pdf file with inline headers", async () => {
        const fileBuffer = Buffer.from("%PDF demo")

        mockedGetDocumentById.mockResolvedValue(document)
        mockedReadArchiveFile.mockResolvedValue(fileBuffer)

        const response = await GET(
            new Request("http://localhost/api/files/1"),
            createContext("1")
        )

        expect(mockedGetDocumentById).toHaveBeenCalledWith(1)
        expect(mockedReadArchiveFile).toHaveBeenCalledWith("demo.pdf")
        expect(response.status).toBe(200)
        expect(response.headers.get("Content-Type")).toBe("application/pdf")
        expect(response.headers.get("Content-Disposition")).toBe(
            'inline; filename="1. AV 06.06.2026.pdf"'
        )
        expect(new Uint8Array(await response.arrayBuffer())).toEqual(
            new Uint8Array(fileBuffer)
        )
    })

    it("returns 500 when reading the file fails", async () => {
        const consoleErrorSpy = vi
            .spyOn(console, "error")
            .mockImplementation(() => undefined)

        mockedGetDocumentById.mockResolvedValue(document)
        mockedReadArchiveFile.mockRejectedValue(new Error("file missing"))

        const response = await GET(
            new Request("http://localhost/api/files/1"),
            createContext("1")
        )

        expect(response.status).toBe(500)
        await expect(response.text()).resolves.toBe(
            "Datei konnte nicht geladen werden"
        )
        expect(consoleErrorSpy).toHaveBeenCalled()

        consoleErrorSpy.mockRestore()
    })
})
