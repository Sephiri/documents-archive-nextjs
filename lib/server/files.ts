import "server-only"
import fs from "fs/promises"
import path from "path"

//TODO: get upload_date 

export async function getFileSizeBytes(archivePath: string | null): Promise<number | null> {
  if (!archivePath || !process.env.ARCHIVE_ROOT) return null

  const fullPath = path.join(process.env.ARCHIVE_ROOT, archivePath)

  try {
    const stats = await fs.stat(fullPath)
    return stats.size
  } catch (error) {
    console.error("fs.stat failed:", { archivePath, fullPath, error })
    return null
  }
}