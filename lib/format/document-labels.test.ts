import { describe, expect, it } from "vitest"
import { parseDateOnly, toDateOnlyString } from "./document-labels"

describe("date-only helpers", () => {
    it("parses a date-only string as a local calendar date", () => {
        const date = parseDateOnly("2026-06-06")

        expect(date.getFullYear()).toBe(2026)
        expect(date.getMonth()).toBe(5)
        expect(date.getDate()).toBe(6)
    })

    it("formats a Date as YYYY-MM-DD", () => {
        const date = new Date(2026, 5, 6)

        expect(toDateOnlyString(date)).toBe("2026-06-06")
    })
})
