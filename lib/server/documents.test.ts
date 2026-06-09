import { beforeEach, describe, expect, it, vi } from "vitest"

vi.mock("server-only", () => ({}))

vi.mock("next/cache", () => ({
  unstable_cache: (callback: unknown) => callback,
}))

vi.mock("@/lib/server/db", () => ({
  db: {
    query: vi.fn(),
  },
}))

import { db } from "@/lib/server/db"
import {
  getDocumentById,
  getFilteredDocuments,
  getSingleDocumentByDocType,
} from "./documents"

const mockedQuery = vi.mocked(db.query)

describe("document server queries", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("getFilteredDocuments", () => {
    it("loads documents without filters and adds the computed semester", async () => {
      mockedQuery.mockResolvedValueOnce({
        rows: [
          {
            id: 1,
            doc_type: "protokoll",
            convent_type: "av",
            is_extraordinary: false,
            convent_number: 1,
            version_date: "2026-06-06",
            uploaded_at: "2026-06-07",
            archive_path: "protokolle/av-1.pdf",
            file_size_bytes: 1234,
          },
        ],
      })

      const documents = await getFilteredDocuments({})

      expect(mockedQuery).toHaveBeenCalledWith(expect.any(String), [])
      expect(mockedQuery.mock.calls[0][0]).not.toContain("WHERE")
      expect(documents).toEqual([
        {
          id: 1,
          doc_type: "protokoll",
          convent_type: "av",
          is_extraordinary: false,
          convent_number: 1,
          version_date: "2026-06-06",
          uploaded_at: "2026-06-07",
          archive_path: "protokolle/av-1.pdf",
          file_size_bytes: 1234,
          semester: "SS26",
        },
      ])
    })

    it("filters by document type", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [] })

      await getFilteredDocuments({ docType: "Protokoll" })

      const [sql, values] = mockedQuery.mock.calls[0]
      expect(sql).toContain("doc_type = $1")
      expect(values).toEqual(["protokoll"])
    })

    it("filters extraordinary convents with is_extraordinary", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [] })

      await getFilteredDocuments({ docType: "protokoll", conventType: "ao" })

      const [sql, values] = mockedQuery.mock.calls[0]
      expect(sql).toContain("doc_type = $1")
      expect(sql).toContain("is_extraordinary = true")
      expect(sql).not.toContain("convent_type =")
      expect(values).toEqual(["protokoll"])
    })

    it("filters normal convent types with convent_type", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [] })

      await getFilteredDocuments({ docType: "protokoll", conventType: "AV" })

      const [sql, values] = mockedQuery.mock.calls[0]
      expect(sql).toContain("doc_type = $1")
      expect(sql).toContain("convent_type = $2")
      expect(values).toEqual(["protokoll", "av"])
    })

    it("filters by year", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [] })

      await getFilteredDocuments({ docType: "protokoll", year: 2026 })

      const [sql, values] = mockedQuery.mock.calls[0]
      expect(sql).toContain("doc_type = $1")
      expect(sql).toContain("EXTRACT(YEAR FROM version_date) = $2")
      expect(values).toEqual(["protokoll", 2026])
    })
  })

  describe("getDocumentById", () => {
    it("returns the first matching document with date-only strings", async () => {
      const document = {
        id: 1,
        doc_type: "protokoll",
        convent_type: "av",
        version_date: "2026-06-06",
        uploaded_at: "2026-06-07",
        archive_path: "protokolle/av-1.pdf",
        convent_number: 1,
        is_extraordinary: false,
        file_size_bytes: 1234,
      }

      mockedQuery.mockResolvedValueOnce({ rows: [document] })

      await expect(getDocumentById(1)).resolves.toEqual(document)
      expect(mockedQuery).toHaveBeenCalledWith(expect.stringContaining("WHERE id = $1"), [1])
      expect(mockedQuery.mock.calls[0][0]).toContain(
        "version_date::date::text AS version_date"
      )
      expect(mockedQuery.mock.calls[0][0]).toContain(
        "uploaded_at::date::text AS uploaded_at"
      )
    })

    it("returns null when no document exists", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [] })

      await expect(getDocumentById(999)).resolves.toBeNull()
    })
  })

  describe("getSingleDocumentByDocType", () => {
    it("returns the first matching document type with date-only strings", async () => {
      const document = {
        id: 2,
        doc_type: "satzung",
        convent_type: null,
        version_date: "2026-01-06",
        uploaded_at: "2026-01-07",
        archive_path: "statuten/satzung.pdf",
        convent_number: null,
        is_extraordinary: null,
        file_size_bytes: 2345,
      }

      mockedQuery.mockResolvedValueOnce({ rows: [document] })

      await expect(getSingleDocumentByDocType("satzung")).resolves.toEqual(document)
      expect(mockedQuery).toHaveBeenCalledWith(
        expect.stringContaining("WHERE doc_type = $1"),
        ["satzung"]
      )
      expect(mockedQuery.mock.calls[0][0]).toContain(
        "version_date::date::text AS version_date"
      )
      expect(mockedQuery.mock.calls[0][0]).toContain(
        "uploaded_at::date::text AS uploaded_at"
      )
    })

    it("returns null when no document type exists", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [] })

      await expect(getSingleDocumentByDocType("satzung")).resolves.toBeNull()
    })
  })
})
