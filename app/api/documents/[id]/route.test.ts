<<<<<<< HEAD
<<<<<<< HEAD
import { beforeEach, describe, expect, it, vi } from "vitest"

import { getDocumentById } from "@/lib/server/documents"
import { type DetailedDocument } from "@/types/documents"
import { GET } from "./route"

vi.mock("@/lib/server/documents", () => ({
  getDocumentById: vi.fn(),
}))

const mockedGetDocumentById = vi.mocked(getDocumentById)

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

describe("GET /api/documents/[id]", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns the document with date-only strings and a pdf url", async () => {
    mockedGetDocumentById.mockResolvedValue(document)

    const response = await GET(
      new Request("http://localhost/api/documents/1"),
      createContext("1")
    )

    expect(mockedGetDocumentById).toHaveBeenCalledWith(1)
    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({
      ok: true,
      document: {
        ...document,
        version_date: "2026-06-06",
        uploaded_at: "2026-06-07",
        pdf_url: "/api/files/1",
      },
    })
  })

  it("returns 400 for invalid ids", async () => {
    const response = await GET(
      new Request("http://localhost/api/documents/nope"),
      createContext("nope")
    )

    expect(mockedGetDocumentById).not.toHaveBeenCalled()
    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "Ungültige Dokument-ID",
    })
  })

  it("returns 404 when the document does not exist", async () => {
    mockedGetDocumentById.mockResolvedValue(null)

    const response = await GET(
      new Request("http://localhost/api/documents/999"),
      createContext("999")
    )

    expect(mockedGetDocumentById).toHaveBeenCalledWith(999)
    expect(response.status).toBe(404)
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "Dokument nicht gefunden",
    })
  })

  it("returns 500 when loading the document fails", async () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined)

    mockedGetDocumentById.mockRejectedValue(new Error("database failed"))

    const response = await GET(
      new Request("http://localhost/api/documents/1"),
      createContext("1")
    )

    expect(response.status).toBe(500)
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "Dokument konnte nicht geladen werden",
    })
    expect(consoleErrorSpy).toHaveBeenCalled()

    consoleErrorSpy.mockRestore()
  })
})
=======
/*
import { describe, expect, it, vi } from "vitest"
=======
import { beforeEach, describe, expect, it, vi } from "vitest"

import { getDocumentById } from "@/lib/server/documents"
import { DetailedDocument } from "@/types/documents"
>>>>>>> ca2d3ef (Add document detail route tests)
import { GET } from "./route"

vi.mock("@/lib/server/documents", () => ({
  getDocumentById: vi.fn(),
}))

const mockedGetDocumentById = vi.mocked(getDocumentById)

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

describe("GET /api/documents/[id]", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns the document with date-only strings and a pdf url", async () => {
    mockedGetDocumentById.mockResolvedValue(document)

    const response = await GET(
      new Request("http://localhost/api/documents/1"),
      createContext("1")
    )

    expect(mockedGetDocumentById).toHaveBeenCalledWith(1)
    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({
      ok: true,
      document: {
        ...document,
        version_date: "2026-06-06",
        uploaded_at: "2026-06-07",
        pdf_url: "/api/files/1",
      },
    })
  })

  it("returns 400 for invalid ids", async () => {
    const response = await GET(
      new Request("http://localhost/api/documents/nope"),
      createContext("nope")
    )

    expect(mockedGetDocumentById).not.toHaveBeenCalled()
    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "Ungültige Dokument-ID",
    })
  })

  it("returns 404 when the document does not exist", async () => {
    mockedGetDocumentById.mockResolvedValue(null)

    const response = await GET(
      new Request("http://localhost/api/documents/999"),
      createContext("999")
    )

    expect(mockedGetDocumentById).toHaveBeenCalledWith(999)
    expect(response.status).toBe(404)
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "Dokument nicht gefunden",
    })
  })

  it("returns 500 when loading the document fails", async () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined)

    mockedGetDocumentById.mockRejectedValue(new Error("database failed"))

    const response = await GET(
      new Request("http://localhost/api/documents/1"),
      createContext("1")
    )

    expect(response.status).toBe(500)
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "Dokument konnte nicht geladen werden",
    })
    expect(consoleErrorSpy).toHaveBeenCalled()

    consoleErrorSpy.mockRestore()
  })
})
<<<<<<< HEAD

*/
>>>>>>> 3678709 (first test suites)
=======
>>>>>>> ca2d3ef (Add document detail route tests)
