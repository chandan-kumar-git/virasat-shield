// Rasterise a DOM node to PNG or an A4 PDF, and save files on web or in the Android app.
// Heavy libraries load only when used.
import { Capacitor } from '@capacitor/core'

/** True inside the Android app, where <a download> and window.print() are unavailable. */
export const isNativeApp = Capacitor.isNativePlatform()

async function renderCanvas(node: HTMLElement, scale = 2) {
  const { default: html2canvas } = await import('html2canvas-pro')
  await document.fonts.ready
  // Capture at the node's natural size, not its on-screen (scaled) preview size.
  const previous = node.style.transform
  node.style.transform = 'none'
  try {
    return await html2canvas(node, {
      scale,
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false,
      width: node.offsetWidth,
      height: node.offsetHeight,
    })
  } finally {
    node.style.transform = previous
  }
}

function blobToBase64(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '')
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

/** Web: a normal download. Android: write to the app cache, then open the share sheet to save or send it. */
export async function downloadBlob(blob: Blob, filename: string) {
  if (isNativeApp) {
    const [{ Filesystem, Directory }, { Share }] = await Promise.all([
      import('@capacitor/filesystem'),
      import('@capacitor/share'),
    ])
    const { uri } = await Filesystem.writeFile({ path: filename, data: await blobToBase64(blob), directory: Directory.Cache })
    await Share.share({ title: filename, files: [uri] })
    return
  }
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export async function downloadPng(node: HTMLElement, filename: string) {
  const canvas = await renderCanvas(node, 2.5)
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/png'),
  )
  await downloadBlob(blob, filename)
}

export async function downloadA4Pdf(node: HTMLElement, filename: string) {
  const [canvas, { jsPDF }] = await Promise.all([renderCanvas(node, 2.5), import('jspdf')])
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pageW = 210
  const pageH = 297
  const ratio = canvas.height / canvas.width
  // Fit inside A4, keeping the aspect ratio; the sheet is authored at A4 ratio so it fills the page.
  let w = pageW
  let h = w * ratio
  if (h > pageH) {
    h = pageH
    w = h / ratio
  }
  pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', (pageW - w) / 2, (pageH - h) / 2, w, h)
  await downloadBlob(pdf.output('blob'), filename)
}

/** Print a single node on its own page, independent of the app layout around it. */
export function printNode(node: HTMLElement) {
  const host = document.createElement('div')
  host.id = 'print-host'
  const clone = node.cloneNode(true) as HTMLElement
  clone.style.transform = 'none'
  host.appendChild(clone)
  document.body.appendChild(host)
  document.body.classList.add('printing')
  const cleanup = () => {
    document.body.classList.remove('printing')
    host.remove()
    window.removeEventListener('afterprint', cleanup)
  }
  window.addEventListener('afterprint', cleanup)
  window.print()
}
