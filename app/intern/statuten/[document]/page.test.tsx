import { beforeEach, describe, expect, it, vi } from "vitest"

import { type SingleDocumentData } from "@/types/documents"

const mocks = vi.hoisted(() => ({
  getCachedSingleDocumentByDocType: vi.fn(),
  SingleDocumentEmptyState: vi.fn(),
  SingleDocumentPanel: vi.fn(),
}))

vi.mock("@/lib/server/documents", () => ({
  getCachedSingleDocumentByDocType: mocks.getCachedSingleDocumentByDocType,
}))

vi.mock("../../_views/single-document-view", () => ({
  SingleDocumentEmptyState: mocks.SingleDocumentEmptyState,
  SingleDocumentPanel: mocks.SingleDocumentPanel,
}))

import Page from "./page"

function createProps(document: string) {
  return {
    params: Promise.resolve({ document }),
  }
}

describe("statuten document page", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("passes cached date-only document data directly to the panel", async () => {
    const document: SingleDocumentData = {
      id: 1,
      doc_type: "satzung",
      convent_type: null,
      version_date: "2026-01-06",
      uploaded_at: "2026-01-07",
      archive_path: "statuten/satzung.pdf",
      convent_number: null,
      is_extraordinary: null,
      file_size_bytes: 1234,
    }

    mocks.getCachedSingleDocumentByDocType.mockResolvedValue(document)

    const element = await Page(createProps("satzung"))

    expect(mocks.getCachedSingleDocumentByDocType).toHaveBeenCalledWith("satzung")
    expect(element.type).toBe(mocks.SingleDocumentPanel)
    expect(element.props.document).toEqual(document)
  })

  it("renders the empty state when no document exists", async () => {
    mocks.getCachedSingleDocumentByDocType.mockResolvedValue(null)

    const element = await Page(createProps("satzung"))

    expect(element.type).toBe(mocks.SingleDocumentEmptyState)
    expect(element.props).toEqual({
      title: "Die Datei wurde nicht gefunden!",
      description: "Die Datei liegt nicht in der Datenbank. Lade das Dokument hoch.",
    })
  })
})
