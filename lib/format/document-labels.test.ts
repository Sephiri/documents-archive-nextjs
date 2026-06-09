import { describe, expect, it } from "vitest"

import {
  calcSemester,
  getDocumentListTitle,
  parseDateOnly,
} from "./document-labels"

describe("date-only helpers", () => {
  it("parses a date-only string as a local calendar date", () => {
    const date = parseDateOnly("2026-06-06")

    expect(date.getFullYear()).toBe(2026)
    expect(date.getMonth()).toBe(5)
    expect(date.getDate()).toBe(6)
  })
})

describe("calcSemester", () => {
  it("returns the summer semester for April through September", () => {
    expect(calcSemester("2026-04-01")).toBe("SS26")
    expect(calcSemester("2026-09-30")).toBe("SS26")
  })

  it("returns the winter semester for October through March", () => {
    expect(calcSemester("2026-10-01")).toBe("WS26/27")
    expect(calcSemester("2027-03-31")).toBe("WS26/27")
  })
})

describe("getDocumentListTitle", () => {
  it("combines convent number, convent type and version date for protocols", () => {
    expect(
      getDocumentListTitle({
        doc_type: "protokoll",
        convent_number: 1,
        convent_type: "av",
        is_extraordinary: false,
        version_date: "2026-06-06",
      })
    ).toBe("1. AV 06.06.2026")
  })

  it("marks extraordinary protocol convents with the ao prefix", () => {
    expect(
      getDocumentListTitle({
        doc_type: "protokoll",
        convent_number: 2,
        convent_type: "cc",
        is_extraordinary: true,
        version_date: "2026-06-06",
      })
    ).toBe("2. aoCC 06.06.2026")
  })

  it("omits missing protocol convent fields and keeps the date", () => {
    expect(
      getDocumentListTitle({
        doc_type: "protokoll",
        convent_number: null,
        convent_type: null,
        is_extraordinary: null,
        version_date: "2026-06-06",
      })
    ).toBe("06.06.2026")
  })

  it("uses the document type label for non-protocol documents", () => {
    expect(
      getDocumentListTitle({
        doc_type: "satzung",
        convent_number: null,
        convent_type: null,
        is_extraordinary: null,
        version_date: "2026-06-06",
      })
    ).toBe("Satzung")
  })
})
