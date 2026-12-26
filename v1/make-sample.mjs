// Generates public/samples/village-festival.jpg: a synthetic illustrated photo with
// real EXIF + GPS tags, so the Metadata Scanner demo works without a personal photo.
// The coordinates point near Khunti, Jharkhand; camera and date are invented.
import { writeFileSync, mkdirSync } from 'node:fs'
import jpeg from 'jpeg-js'
import piexif from 'piexifjs'

const W = 960
const H = 640
const data = Buffer.alloc(W * H * 4)

const mix = (a, b, t) => a + (b - a) * t
const sky = [[255, 196, 140], [214, 160, 230]]
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4
    const t = y / H
    let r = mix(sky[1][0], sky[0][0], t)
    let g = mix(sky[1][1], sky[0][1], t)
    let b = mix(sky[1][2], sky[0][2], t)
    // sun
    const dx = x - 700, dy = y - 210
    if (dx * dx + dy * dy < 70 * 70) { r = 255; g = 226; b = 150 }
    // far hills
    const h1 = 400 + Math.sin(x / 90) * 30 + Math.sin(x / 37) * 10
    if (y > h1) { r = 150; g = 110; b = 170 }
    // near hills
    const h2 = 470 + Math.sin(x / 140 + 1) * 40
    if (y > h2) { r = 92; g = 140; b = 86 }
    // ground
    if (y > 560) { r = 184; g = 120; b = 74 }
    // simple figures (dancers) as dark silhouettes
    for (let k = 0; k < 7; k++) {
      const cx = 160 + k * 105
      const head = (x - cx) ** 2 + (y - 470) ** 2 < 14 * 14
      const body = Math.abs(x - cx) < 16 - (y - 490) * 0.12 && y > 486 && y < 562
      if (head || body) { r = 60; g = 36; b = 44 }
    }
    data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255
  }
}

const encoded = jpeg.encode({ data, width: W, height: H }, 88).data
const toDms = (deg) => {
  const d = Math.floor(deg)
  const mFloat = (deg - d) * 60
  const m = Math.floor(mFloat)
  const s = Math.round((mFloat - m) * 60 * 100)
  return [[d, 1], [m, 1], [s, 100]]
}
const lat = 23.0711
const lon = 85.2789
const exif = {
  '0th': {
    [piexif.ImageIFD.Make]: 'Redmi',
    [piexif.ImageIFD.Model]: 'Note 12 Pro',
    [piexif.ImageIFD.Software]: 'MIUI Camera',
    [piexif.ImageIFD.Artist]: 'Sukhram Munda',
    [piexif.ImageIFD.DateTime]: '2026:03:14 17:42:09',
  },
  Exif: {
    [piexif.ExifIFD.DateTimeOriginal]: '2026:03:14 17:42:09',
    [piexif.ExifIFD.FocalLength]: [554, 100],
    [piexif.ExifIFD.FNumber]: [188, 100],
    [piexif.ExifIFD.ISOSpeedRatings]: 125,
  },
  GPS: {
    [piexif.GPSIFD.GPSLatitudeRef]: 'N',
    [piexif.GPSIFD.GPSLatitude]: toDms(lat),
    [piexif.GPSIFD.GPSLongitudeRef]: 'E',
    [piexif.GPSIFD.GPSLongitude]: toDms(lon),
    [piexif.GPSIFD.GPSAltitudeRef]: 0,
    [piexif.GPSIFD.GPSAltitude]: [61200, 100],
  },
}
const binary = encoded.toString('binary')
const withExif = piexif.insert(piexif.dump(exif), binary)
mkdirSync('public/samples', { recursive: true })
writeFileSync('public/samples/village-festival.jpg', Buffer.from(withExif, 'binary'))
console.log('wrote public/samples/village-festival.jpg')
