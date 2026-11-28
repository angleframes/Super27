#!/usr/bin/env node
/**
 * Shrinks oversized photos in public/assets/super27 so the page loads fast on phones.
 *
 *   npm run optimize            resize + recompress in place (originals backed up to ./media-originals)
 *   npm run optimize -- --dry   list what would change
 *
 * Rules: JPG/PNG/WebP larger than 2400px on the long side or 700 KB are resized to
 * 2400px and saved at quality 80 (same format, same filename, so media.ts needs no edits).
 * Videos are not touched — see README "Video" for an ffmpeg command.
 */
import { readdir, stat, mkdir, copyFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve('public/assets/super27')
const BACKUP = path.resolve('media-originals')
const MAX = 2400
const MAX_BYTES = 700 * 1024
const dry = process.argv.includes('--dry')

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) yield* walk(p)
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) yield p
  }
}

let changed = 0
for await (const file of walk(ROOT)) {
  const { size } = await stat(file)
  const meta = await sharp(file).metadata()
  const long = Math.max(meta.width ?? 0, meta.height ?? 0)
  if (long <= MAX && size <= MAX_BYTES) continue
  const rel = path.relative(ROOT, file)
  if (dry) {
    console.log(`would optimise ${rel}  (${meta.width}×${meta.height}, ${(size / 1024).toFixed(0)} KB)`)
    continue
  }
  const backup = path.join(BACKUP, rel)
  await mkdir(path.dirname(backup), { recursive: true })
  await copyFile(file, backup)
  const ext = path.extname(file).toLowerCase()
  let img = sharp(file).rotate().resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
  img = ext === '.png' ? img.png({ quality: 80, compressionLevel: 9 }) : ext === '.webp' ? img.webp({ quality: 80 }) : img.jpeg({ quality: 80, mozjpeg: true })
  const buf = await img.toBuffer()
  await writeFile(file, buf)
  changed++
  console.log(`optimised ${rel}: ${(size / 1024).toFixed(0)} KB → ${(buf.length / 1024).toFixed(0)} KB`)
}
console.log(dry ? 'Dry run complete.' : `Done. ${changed} file(s) optimised. Originals in ./media-originals`)
