import fsp from 'fs/promises'
import { distDir } from '@lib-env/path'

export async function clearDist(): Promise<void> {
  await fsp.rm(distDir, {
    recursive: true,
    force: true,
  })
}
