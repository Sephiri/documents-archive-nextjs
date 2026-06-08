import { describe, expect, it } from "vitest"

import {
  filterDocuments,
  getSemesterOptions,
  getYearOptions,
  type ParsedListDocument,
} from "./document-filters"

const documents: ParsedListDocument[] = [
  {
    id: 1,
    doc_type: "protokoll",
    convent_type: "av",
    is_extraordinary: false,
    convent_number: 1,
    version_date: new Date(2026, 5, 6),
    semester: "SS26",
  },
  {
    id: 2,
    doc_type: "protokoll",
    convent_type: "cc",
    is_extraordinary: true,
    convent_number: 2,
    version_date: new Date(2027, 0, 10),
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
