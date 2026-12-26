import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { Place } from '../engine/types'
const rnd = (s: number) => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x) }
function paint(w: number, h: number, fn: (g: CanvasRenderingContext2D) => void) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')!); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t }
function lime(g: CanvasRenderingContext2D, w: number, h: number, base: string) { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = rnd(i) > 0.5 ? 'rgba(255,255,255,.045)' : 'rgba(20,90,90,.025)'; g.beginPath(); g.ellipse(rnd(i + 3) * w, rnd(i + 7) * h, 8 + rnd(i + 1) * 46, 4 + rnd(i + 2) * 16, rnd(i) * 3, 0, 7); g.fill() } }
/** Limewashed wall with a plain painted border: bands, triangles and dots, borrowed from no particular community. */
const wallTex = (units: number) => paint(units * 160, 512, g => { const w = units * 160; lime(g, w, 512, '#9fdcd3'); g.fillStyle = '#8f1f3f'; g.fillRect(0, 430, w, 82); g.fillStyle = '#fff6ea'; g.fillRect(0, 418, w, 7); for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 418); g.lineTo(x + 16, 386); g.lineTo(x + 32, 418); g.fill(); g.beginPath(); g.arc(x + 16, 372, 4.5, 0, 7); g.fill() } g.fillStyle = '#f2a31b'; for (let x = 16; x < w; x += 32) { g.beginPath(); g.arc(x, 462, 6, 0, 7); g.fill() } })

export function makeHouse(box: HTMLElement, onPlace: (p: Place) => void) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.08; box.prepend(r.domElement); r.domElement.setAttribute('aria-hidden', 'true')
  const scene = new T.Scene(), pm = new T.PMREMGenerator(r), env = pm.fromScene(new RoomEnvironment(), 0.04); scene.environment = env.texture; scene.environmentIntensity = 0.42; pm.dispose()
  const cam = new T.PerspectiveCamera(27, 1, 0.1, 80), sun = new T.DirectionalLight('#ffe3b8', 3.5); sun.position.set(-6, 9, 6.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.normalBias = 0.03; Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, far: 28 }); scene.add(sun)
  const M = (color: string, o: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ color, roughness: 0.9, ...o })
  const teal = M('#0c6d70', { roughness: 0.55 }), wood = M('#7a3f1f', { roughness: 0.7 }), clay = M('#c05f2e'), dark = M('#2b1a18'), brass = M('#d99a2b', { metalness: 0.95, roughness: 0.28 }), iron = M('#35302f', { metalness: 0.8, roughness: 0.45 }), white = M('#fff3e4')
  const world = new T.Group(); scene.add(world)
  const add = (g: T.BufferGeometry, m: T.Material | T.Material[], x: number, y: number, z: number, to: T.Object3D = world) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o }
  // Ground the diorama stands on, invisible except for the shadow it catches.
  const floor = add(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: 0.24, color: '#40061c' }), 0, -0.36, 0); floor.rotation.x = -Math.PI / 2; floor.castShadow = false
  const yardTex = paint(1024, 1024, g => { g.fillStyle = '#d9975f'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 1500; i++) { g.strokeStyle = rnd(i) > 0.5 ? 'rgba(255,225,180,.12)' : 'rgba(110,50,20,.09)'; g.lineWidth = 3 + rnd(i + 4) * 7; g.beginPath(); g.arc(rnd(i + 1) * 1024, rnd(i + 2) * 1024, 30 + rnd(i + 3) * 80, rnd(i) * 6, rnd(i) * 6 + 0.9); g.stroke() } })
  add(new RoundedBoxGeometry(9.4, 0.36, 7.4, 4, 0.12), [M('#b56f3f'), M('#b56f3f'), new T.MeshStandardMaterial({ map: yardTex, roughness: 0.95 }), M('#b56f3f'), M('#b56f3f'), M('#b56f3f')], 0, -0.18, 0.2)
  const wall = (w: number, h: number, d: number, x: number, y: number, z: number) => { const f = new T.MeshStandardMaterial({ map: wallTex(w), roughness: 0.95 }), s = new T.MeshStandardMaterial({ map: wallTex(d), roughness: 0.95 }), top = M('#c9eee8'); return add(new T.BoxGeometry(w, h, d), [s, s, top, top, f, f], x, y, z) }
  // Back range: solid, a real doorway, solid.
  const H = 1.95, y0 = H / 2; wall(1.8, H, 0.22, -2.6, y0, -1.5); wall(3.9, H, 0.22, 1.55, y0, -1.5); { const l = wall(1.3, 0.33, 0.22, -1.05, H - 0.165, -1.5); (l.material as T.Material[]).fill(M('#a9dfd7')) }
  wall(7, H, 0.2, 0, y0, -3.3); wall(0.22, H, 2, -3.5, y0, -2.4); wall(0.22, H, 2, 3.5, y0, -2.4); wall(0.22, H, 2, -0.1, y0, -2.4)
  // Wings.
  wall(0.22, H, 3.1, -2.7, y0, 0); wall(1.5, H, 0.22, -3.5, y0, 1.55); wall(0.22, H, 3.1, -4.2, y0, 0); wall(0.22, H, 1.5, 3.5, y0, -0.8); add(new T.BoxGeometry(0.02, 0.7, 0.6), teal, -2.58, 1.02, 0.35)
  for (const z of [0.17, 0.35, 0.53]) add(new T.BoxGeometry(0.05, 0.7, 0.03), white, -2.56, 1.02, z)
  // Low yard wall with an opening at the front.
  for (const [w, x] of [[2.5, -3.2], [2.5, 3.2]]) { add(new RoundedBoxGeometry(w, 0.5, 0.24, 3, 0.07), M('#9fdcd3'), x, 0.25, 3.45); add(new RoundedBoxGeometry(w + 0.04, 0.1, 0.32, 3, 0.05), M('#8f1f3f'), x, 0.5, 3.45) }
  // Clay tile roofs, one half-round tile per instance.
  const tile = new T.CylinderGeometry(0.105, 0.125, 0.46, 9, 1, true, -Math.PI / 2, Math.PI), tileM = new T.MeshStandardMaterial({ roughness: 0.85, side: T.DoubleSide })
  const roof = (w: number, len: number, x: number, y: number, z: number, ry: number, tilt = 0.44) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; world.add(g); const s = new T.Group(); s.rotation.x = tilt; g.add(s); const under = add(new T.BoxGeometry(w, 0.05, len), wood, 0, -0.02, len / 2, s); under.receiveShadow = false; const cols = Math.floor(w / 0.215), n = Math.floor(len / 0.33), im = new T.InstancedMesh(tile, tileM, cols * n), o = new T.Object3D(), c = new T.Color(); for (let i = 0; i < cols; i++) for (let j = 0; j < n; j++) { const k = i * 97 + j * 13 + w * 7; o.position.set(-w / 2 + (i + 0.5) * (w / cols), 0.015 + rnd(k) * 0.012, 0.2 + j * 0.33 + rnd(k + 1) * 0.02); o.rotation.set(Math.PI / 2 - 0.07, 0, 0, 'XYZ'); o.rotation.y = (rnd(k + 2) - 0.5) * 0.05; o.updateMatrix(); im.setMatrixAt(j + i * n, o.matrix); im.setColorAt(j + i * n, c.set('#c65a2c').offsetHSL((rnd(k + 3) - 0.5) * 0.025, 0, (rnd(k + 4) - 0.5) * 0.13)) } im.castShadow = im.receiveShadow = true; s.add(im) }
  roof(7.5, 2.95, 0, 3.0, -3.5, 0, 0.36); roof(3.5, 1.2, -3.45, 2.5, 0.05, Math.PI / 2, 0.46); roof(3.5, 1.2, -3.45, 2.5, 0.05, -Math.PI / 2, 0.46)
  for (const x of [-2.1, 0.05, 1.7, 3.3]) { add(new T.CylinderGeometry(0.06, 0.075, 1.9, 12), teal, x, 0.95, -0.72); add(new T.CylinderGeometry(0.12, 0.14, 0.12, 12), white, x, 0.06, -0.72) }
  add(new RoundedBoxGeometry(6.1, 0.14, 0.95, 3, 0.04), M('#cf8a55'), 0.4, 0.07, -0.98)
  // Inner room: two leaves on hinges, and a shelf inside.
  const leaves = [-1, 1].map(s => { const p = new T.Group(); p.position.set(-1.05 + s * 0.65, 0.14, -1.46); world.add(p); add(new RoundedBoxGeometry(0.64, 1.47, 0.07, 3, 0.015), teal, -s * 0.325, 0.735, 0, p); for (const y of [0.38, 1.08]) { add(new RoundedBoxGeometry(0.42, 0.5, 0.03, 3, 0.02), M('#128487', { roughness: 0.5 }), -s * 0.325, y, 0.04, p); add(new T.SphereGeometry(0.035, 12, 8), brass, -s * 0.325, y, 0.06, p) } add(new T.TorusGeometry(0.055, 0.013, 8, 20), brass, -s * 0.56, 0.78, 0.065, p); return p })
  const roomLight = new T.PointLight('#ffbf66', 0, 4, 1.4); roomLight.position.set(-1.05, 1.5, -2.2); world.add(roomLight)
  const potG = new T.LatheGeometry([[0, 0], [0.07, 0], [0.13, 0.06], [0.145, 0.12], [0.11, 0.19], [0.065, 0.215], [0.085, 0.245]].map(([x, y]) => new T.Vector2(x, y)), 22)
  for (const y of [0.55, 1.05]) add(new T.BoxGeometry(1.7, 0.04, 0.3), wood, -1.1, y, -3.02)
  const pots = Array.from({ length: 12 }, (_, i) => add(potG, i % 3 === 1 ? brass : clay, -1.72 + (i % 5) * 0.31, i < 5 ? 0.57 : i < 10 ? 1.07 : 0.14, i < 10 ? -3.02 : -2.7))
  // Chest.
  const ch = new T.Group(); ch.position.set(2.5, 0.14, -0.98); world.add(ch); const cw = M('#8a4a22', { roughness: 0.6 }); add(new RoundedBoxGeometry(0.98, 0.42, 0.56, 3, 0.02), cw, 0, 0.27, 0, ch); add(new T.BoxGeometry(0.86, 0.02, 0.44), dark, 0, 0.485, 0, ch)
  const lid = new T.Group(); lid.position.set(0, 0.49, -0.28); ch.add(lid); const lg = new T.CylinderGeometry(0.29, 0.29, 0.98, 24, 1, false, 0, Math.PI); add(lg, cw, 0, 0, 0.28, lid).rotation.z = Math.PI / 2; const arc = lid.children[0] as T.Mesh; arc.scale.x = 0.72; add(new T.BoxGeometry(0.98, 0.03, 0.56), M('#5d2f15'), 0, 0.005, 0.28, lid)
  for (const x of [-0.36, 0.36]) { add(new T.BoxGeometry(0.07, 0.44, 0.585), iron, x, 0.27, 0, ch); const b = add(new T.CylinderGeometry(0.302, 0.302, 0.07, 24, 1, false, 0, Math.PI), iron, x, 0, 0.28, lid); b.rotation.z = Math.PI / 2; b.scale.x = 0.73 }
  add(new RoundedBoxGeometry(0.17, 0.19, 0.05, 3, 0.02), brass, 0, -0.05, 0.575, lid); add(new T.CylinderGeometry(0.018, 0.018, 0.03, 12), dark, 0, -0.05, 0.6, lid).rotation.x = Math.PI / 2; for (const x of [-0.4, 0.4]) add(new T.BoxGeometry(0.12, 0.09, 0.4), iron, x, 0.03, 0, ch)
  const chestLight = new T.PointLight('#ffc766', 0, 2.6, 1.5); chestLight.position.set(0, 0.62, 0.05); ch.add(chestLight)
  // Neem tree on its round platform.
  const tx = 1.35, tz = 1.45; add(new T.CylinderGeometry(0.86, 0.95, 0.3, 40), M('#9fdcd3'), tx, 0.15, tz); add(new T.CylinderGeometry(0.9, 0.9, 0.07, 40), M('#8f1f3f'), tx, 0.31, tz)
  const trunk = new T.CatmullRomCurve3([[0, 0.3, 0], [0.07, 0.9, 0.03], [-0.05, 1.5, 0], [0.06, 2.1, -0.04]].map(p => new T.Vector3(p[0] + tx, p[1], p[2] + tz))); add(new T.TubeGeometry(trunk, 24, 0.105, 10), M('#6d4128'), 0, 0, 0); for (const [x, y, z] of [[0.55, 2.35, 0.2], [-0.6, 2.3, 0.1], [0.1, 2.5, -0.55]]) add(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(tx, 1.6, tz), new T.Vector3(tx + x * 0.4, 1.9, tz + z * 0.4), new T.Vector3(tx + x, y, tz + z)), 10, 0.05, 8), M('#6d4128'), 0, 0, 0)
  const leafG = new T.SphereGeometry(0.07, 6, 4); leafG.scale(1, 0.22, 0.42); const N = 3400, leaf = new T.InstancedMesh(leafG, M('#ffffff', { roughness: 0.65 }), N), lo = new T.Object3D(), lc = new T.Color(), blobs = [[0, 2.6, 0, 0.72], [0.62, 2.45, 0.2, 0.5], [-0.62, 2.42, 0.12, 0.52], [0.1, 2.5, -0.6, 0.5], [0, 2.35, 0.5, 0.46]]
  for (let i = 0; i < N; i++) { const b = blobs[i % 5], a = rnd(i) * 6.283, u = rnd(i + 0.5) * 2 - 1, q = Math.sqrt(1 - u * u), d = b[3] * (0.62 + rnd(i + 0.2) * 0.42); lo.position.set(tx + b[0] + Math.cos(a) * q * d, b[1] + u * d * 0.72, tz + b[2] + Math.sin(a) * q * d); lo.rotation.set(rnd(i + 1) * 3, rnd(i + 2) * 6, rnd(i + 3) * 3); lo.scale.setScalar(0.75 + rnd(i + 4) * 0.6); lo.updateMatrix(); leaf.setMatrixAt(i, lo.matrix); leaf.setColorAt(i, lc.set('#4f9a3a').offsetHSL((rnd(i + 5) - 0.5) * 0.05, 0, (u * 0.09) + (rnd(i + 6) - 0.5) * 0.08)) } leaf.castShadow = leaf.receiveShadow = true; world.add(leaf)
  // One lamp on the platform and yard for each public item.
  const dish = new T.LatheGeometry([[0, 0], [0.05, 0], [0.095, 0.035], [0.11, 0.06], [0.095, 0.055], [0.05, 0.02], [0, 0.018]].map(([x, y]) => new T.Vector2(x, y)), 20), flameG = new T.SphereGeometry(0.03, 10, 8); flameG.scale(1, 2, 1); const flameM = new T.MeshBasicMaterial({ color: '#ffd25a', toneMapped: false })
  const lamps = Array.from({ length: 16 }, (_, i) => { const g = new T.Group(), a = i < 8 ? 0.35 + i * 0.42 : 0, on = i < 8; g.position.set(on ? tx + Math.cos(a) * 0.74 : -1.9 + (i - 8) * 0.34, on ? 0.345 : 0.005, on ? tz + Math.sin(a) * 0.74 : 2.35 + Math.sin(i) * 0.12); world.add(g); add(dish, clay, 0, 0, 0, g); const f = new T.Mesh(flameG, flameM); f.position.y = 0.105; g.add(f); return { g, f } })
  // A string cot and water pots.
  for (const [x, z] of [[-1.95, 0.4], [-1.95, 1.55], [-1.25, 0.4], [-1.25, 1.55]]) add(new T.CylinderGeometry(0.035, 0.04, 0.4, 10), wood, x, 0.2, z); add(new RoundedBoxGeometry(0.78, 0.05, 1.24, 3, 0.02), new T.MeshStandardMaterial({ roughness: 1, map: paint(256, 256, g => { g.fillStyle = '#f7ead0'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#c21f56'; g.lineWidth = 7; for (let i = -256; i < 512; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.moveTo(i + 256, 0); g.lineTo(i, 256); g.stroke() } }) }), -1.6, 0.37, 0.975)
  for (const [x, z, s] of [[3.75, 1.2, 2], [3.95, 1.85, 1.5], [3.45, 1.75, 1.2]]) add(potG, clay, x, 0, z).scale.setScalar(s)
  // Pick areas.
  const picks: [T.Mesh, Place][] = ([[[1.5, 1.6, 0.8], [-1.05, 0.85, -1.5], 'room'], [[1.2, 1.1, 0.9], [2.5, 0.6, -0.95], 'chest'], [[9, 0.3, 5], [0, 0, 1.6], 'yard']] as const).map(([s, p, n]) => { const m = new T.Mesh(new T.BoxGeometry(s[0], s[1], s[2]), new T.MeshBasicMaterial({ visible: false })); m.position.set(p[0], p[1], p[2]); world.add(m); return [m, n] })
  const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z), views: Record<Place, { p: T.Vector3; t: T.Vector3; w: number }> = { yard: { p: V(5.4, 6.6, 13.2), t: V(0.1, 0.9, 0.2), w: 11.6 }, room: { p: V(0.1, 2.0, 4.2), t: V(-1.05, 1.0, -1.6), w: 4.3 }, chest: { p: V(3.3, 2.3, 2.9), t: V(2.42, 0.68, -0.9), w: 3.1 } }
  let want: Place = 'yard', open = { room: false, chest: false }, W = 1, Hh = 1, raf = 0, seen = true, dx = 0, dy = 0, hover = false
  const at = views.yard.p.clone(), look = views.yard.t.clone(), goal = V(0, 0, 0)
  const size = () => { W = box.clientWidth; Hh = box.clientHeight; r.setSize(W, Hh, false); cam.aspect = W / Hh; const wide = innerWidth > 980; cam.setViewOffset(W, Hh, wide ? -W * 0.2 : 0, wide ? 0 : 0, W, Hh); cam.updateProjectionMatrix() }
  const fit = () => { const v = views[want], share = innerWidth > 980 ? 0.6 : 1, tan = Math.tan((cam.fov * Math.PI) / 360), need = Math.max((v.w / 2) / (tan * cam.aspect * share), (v.w * 0.68) / 2 / tan); return goal.copy(v.p).sub(v.t).setLength(need).add(v.t) }
  const ro = new ResizeObserver(size); ro.observe(box); size(); at.copy(fit())
  const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(draw) }); io.observe(box)
  const ray = new T.Raycaster(), hit = (e: PointerEvent) => { const b = r.domElement.getBoundingClientRect(); ray.setFromCamera(new T.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), cam); const h = ray.intersectObjects(picks.map(p => p[0]))[0]; return h && picks.find(p => p[0] === h.object)![1] }
  const mv = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; dx = (e.clientX / innerWidth - 0.5) * 0.5; dy = (e.clientY / innerHeight - 0.5) * 0.25; const h = !!hit(e); if (h !== hover) r.domElement.style.cursor = (hover = h) ? 'pointer' : '' }, cl = (e: MouseEvent) => { const p = hit(e as PointerEvent); if (p) onPlace(p) }
  box.addEventListener('pointermove', mv); r.domElement.addEventListener('click', cl)
  const clock = new T.Clock()
  function draw() {
    raf = 0; if (!seen) return; const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime, k = still ? 1 : 1 - Math.exp(-dt * 3.4), v = views[want]
    at.lerp(fit(), k); look.lerp(v.t, k); cam.position.set(at.x + (still ? 0 : dx), at.y - (still ? 0 : dy), at.z); cam.lookAt(look)
    const a = open.room ? 1.95 : 0; leaves[0].rotation.y += (a - leaves[0].rotation.y) * k; leaves[1].rotation.y += (-a - leaves[1].rotation.y) * k; lid.rotation.x += ((open.chest ? -1.25 : 0) - lid.rotation.x) * k; roomLight.intensity += ((open.room ? 9 : 0) - roomLight.intensity) * k; chestLight.intensity += ((open.chest ? 5 : 0) - chestLight.intensity) * k
    if (!still) lamps.forEach(({ f }, i) => { f.scale.set(1, 1 + Math.sin(t * 9 + i * 2) * 0.12 + Math.sin(t * 23 + i) * 0.06, 1); f.rotation.z = Math.sin(t * 3 + i) * 0.08 })
    r.render(scene, cam); raf = requestAnimationFrame(draw)
  }
  raf = requestAnimationFrame(draw)
  return {
    set(place: Place, isOpen: { room: boolean; chest: boolean }, yard: number, room: number) { want = place; open = isOpen; lamps.forEach((l, i) => { l.g.visible = i < yard }); pots.forEach((p, i) => { p.visible = isOpen.room && i < room }) },
    stop() { cancelAnimationFrame(raf); seen = false; ro.disconnect(); io.disconnect(); box.removeEventListener('pointermove', mv); scene.traverse(o => { const m = o as T.Mesh; m.geometry?.dispose(); [m.material].flat().forEach(x => { const q = x as T.MeshStandardMaterial; q?.map?.dispose(); q?.dispose?.() }) }); env.dispose(); r.dispose(); r.domElement.remove() },
  }
}
