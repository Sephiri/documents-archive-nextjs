import "server-only"
import fs from "fs/promises"
import path from "path"

export function getSafeArchivePath(archivePath: string): string {
  const archiveRoot = process.env.ARCHIVE_ROOT

  if (!archiveRoot) {
    throw new Error("ARCHIVE_ROOT is not set")
  }

  if (path.isAbsolute(archivePath)) {
    throw new Error("Absolute archive paths are not allowed")
  }

  const rootPath = path.resolve(archiveRoot)
  const fullPath = path.resolve(rootPath, archivePath)

  const relativePath = path.relative(rootPath, fullPath)

  const isOutsideArchive =
    relativePath.startsWith("..") || path.isAbsolute(relativePath)

  if (isOutsideArchive) {
    throw new Error("Archive path escapes ARCHIVE_ROOT")
  }

  return fullPath
}

export async function readArchiveFile(archivePath: string): Promise<Buffer> {
  const fullPath = getSafeArchivePath(archivePath)

  return fs.readFile(fullPath)
}
