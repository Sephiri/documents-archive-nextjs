import { describe, expect, it } from "vitest"

import {
  filterDocuments,
  getSemesterOptions,
  getYearOptions,
} from "./document-filters"
import { type ListDocument } from "@/types/documents"

const documents: ListDocument[] = [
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
  {
    id: 2,
    doc_type: "protokoll",
    convent_type: "cc",
    is_extraordinary: true,
    convent_number: 2,
    version_date: "2027-01-10",
    uploaded_at: "2027-01-11",
    archive_path: "protokolle/cc-2.pdf",
    file_size_bytes: 2345,
    semester: "WS26/27",
  },
]

describe("document filter helpers", () => {
  it("returns sorted semester options", () => {
    expect(getSemesterOptions(documents)).toEqual(["SS26", "WS26/27"])
  })

  it("returns sorted year options", () => {
    expect(getYearOptions(documents)).toEqual(["2027", "2026"])
  })

  it("filters by semester", () => {
    expect(
      filterDocuments(documents, { kind: "semester", value: "SS26" }, "")
    ).toEqual([documents[0]])
  })

  it("filters by year", () => {
    expect(
      filterDocuments(documents, { kind: "year", value: "2027" }, "")
    ).toEqual([documents[1]])
  })

  it("searches by generated document title", () => {
    expect(filterDocuments(documents, null, "aocc")).toEqual([documents[1]])
  })
})
