import path from "node:path"

import { afterEach, describe, expect, it, vi } from "vitest"

vi.mock("server-only", () => ({}))

import { getSafeArchivePath } from "./files"

const originalArchiveRoot = process.env.ARCHIVE_ROOT

afterEach(() => {
  if (originalArchiveRoot === undefined) {
    delete process.env.ARCHIVE_ROOT
  } else {
    process.env.ARCHIVE_ROOT = originalArchiveRoot
  }
})

describe("getSafeArchivePath", () => {
  it("requires ARCHIVE_ROOT", () => {
    delete process.env.ARCHIVE_ROOT

    expect(() => getSafeArchivePath("demo.pdf")).toThrow(
      "ARCHIVE_ROOT is not set"
    )
  })

  it("resolves relative archive paths inside ARCHIVE_ROOT", () => {
    const archiveRoot = path.join(process.cwd(), "archive")
    process.env.ARCHIVE_ROOT = archiveRoot

    expect(getSafeArchivePath(path.join("protocols", "demo.pdf"))).toBe(
      path.resolve(archiveRoot, "protocols", "demo.pdf")
    )
  })

  it("rejects absolute archive paths", () => {
    process.env.ARCHIVE_ROOT = path.join(process.cwd(), "archive")

    expect(() => getSafeArchivePath(path.resolve("outside.pdf"))).toThrow(
      "Absolute archive paths are not allowed"
    )
  })

  it("rejects archive paths that escape ARCHIVE_ROOT", () => {
    process.env.ARCHIVE_ROOT = path.join(process.cwd(), "archive")

    expect(() => getSafeArchivePath(path.join("..", "outside.pdf"))).toThrow(
      "Archive path escapes ARCHIVE_ROOT"
    )
  })
})
