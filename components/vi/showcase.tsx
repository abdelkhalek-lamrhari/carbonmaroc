"use client"

import { useEffect, useRef, useState } from "react"
import type * as THREE_NS from "three"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"
import { ROLLS } from "./rolls"

/* Keyed frames of the owner raising his hand, with the palm anchor in each
   (fractions of the figure box) so the car stays glued to the hand. */
const FRAMES = [
  { src: "/anim/owner-0.png", palm: { x: 0.635, y: 0.52 } },
  { src: "/anim/owner-1.png", palm: { x: 0.7, y: 0.5 } },
  { src: "/anim/owner-2.png", palm: { x: 0.715, y: 0.47 } },
  { src: "/anim/owner-3.png", palm: { x: 0.735, y: 0.425 } },
]
/* ping-pong so the hand rises and lowers without a jump back to the start */
const SEQ = [1, 2, 3, 2, 1, 0]
const FADE = 520
const STEP = 820

export function Showcase() {
  const { d } = useLanguage()
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imgRefs = useRef<(HTMLImageElement | null)[]>([])
  const colorRef = useRef<string>("#ff4fa3")
  const [on, setOn] = useState(false)
  const [pick, setPick] = useState(4) // Rose Néon

  useEffect(() => {
    colorRef.current = ROLLS[pick].c
  }, [pick])

  /* ── frame loop: each incoming frame fades in ON TOP of a fully opaque
       one, so the stack never goes transparent and never blinks ── */
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    let timer: ReturnType<typeof setInterval> | undefined

    let z = 10
    const show = (i: number, animate: boolean) => {
      const img = imgRefs.current[i]
      if (img) {
        img.style.zIndex = String(++z)
        img.style.transition = "none"
        if (animate) {
          img.style.opacity = "0"
          void img.offsetWidth // commit the 0 before transitioning
          img.style.transition = `opacity ${FADE}ms linear`
        }
        img.style.opacity = "1"
      }
      const c = canvasRef.current
      if (c) {
        c.style.transition = animate ? `left ${FADE}ms linear, top ${FADE}ms linear` : "none"
        c.style.left = `${FRAMES[i].palm.x * 100}%`
        c.style.top = `${FRAMES[i].palm.y * 100}%`
      }
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setOn(true)
        io.disconnect()
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return show(FRAMES.length - 1, false)
        show(0, false)
        let k = 0
        timer = setInterval(() => {
          show(SEQ[k % SEQ.length], true)
          k += 1
        }, STEP)
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (timer) clearInterval(timer)
    }
  }, [])

  /* three.js car */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let stop = false
    let dispose: (() => void) | undefined

    ;(async () => {
      const THREE = await import("three")
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js")
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js")
      const { RectAreaLightUniformsLib } = await import("three/examples/jsm/lights/RectAreaLightUniformsLib.js")
      RectAreaLightUniformsLib.init()
      if (stop) return

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.15

      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap

      const scene = new THREE.Scene()
      const pmrem = new THREE.PMREMGenerator(renderer)
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

      const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100)
      camera.position.set(0.5, 3.4, 8.2)
      camera.lookAt(0, 0.25, 0)

      /* ── light rig ─────────────────────────────────────── */
      scene.add(new THREE.AmbientLight(0xffffff, 0.75))

      const key = new THREE.DirectionalLight(0xfff6ec, 2.1)
      key.position.set(4.5, 7, 4)
      key.castShadow = true
      key.shadow.mapSize.set(512, 512)
      key.shadow.camera.near = 1
      key.shadow.camera.far = 24
      key.shadow.camera.left = -3.5
      key.shadow.camera.right = 3.5
      key.shadow.camera.top = 3.5
      key.shadow.camera.bottom = -3.5
      key.shadow.bias = -0.0012
      key.shadow.normalBias = 0.02
      key.shadow.radius = 4
      scene.add(key)

      // cool rim from behind-left, picks out the roofline
      const rim = new THREE.DirectionalLight(0x9fd0ff, 1.1)
      rim.position.set(-6, 3.5, -5)
      scene.add(rim)

      // warm bounce from the front, tinted to the chosen vinyl
      const accent = new THREE.PointLight(0xff8140, 9, 16, 2)
      accent.position.set(2.6, -1.2, 3.4)
      scene.add(accent)

      // soft top strip, like a showroom light bar
      const strip = new THREE.RectAreaLight(0xffffff, 2.2, 6, 1.2)
      strip.position.set(0, 4.2, 1.5)
      strip.lookAt(0, 0, 0)
      scene.add(strip)

      /* ── small contact shadow, so it reads as an object resting on the palm ── */
      const blobTex = (() => {
        const c = document.createElement("canvas")
        c.width = c.height = 128
        const g = c.getContext("2d")!
        const rad = g.createRadialGradient(64, 64, 4, 64, 64, 62)
        rad.addColorStop(0, "rgba(0,0,0,0.62)")
        rad.addColorStop(0.55, "rgba(0,0,0,0.28)")
        rad.addColorStop(1, "rgba(0,0,0,0)")
        g.fillStyle = rad
        g.fillRect(0, 0, 128, 128)
        return new THREE.CanvasTexture(c)
      })()
      const blob = new THREE.Mesh(
        new THREE.PlaneGeometry(4.6, 2.2),
        new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }),
      )
      blob.rotation.x = -Math.PI / 2
      blob.position.y = 0.002
      scene.add(blob)

      const car = new THREE.Group()
      scene.add(car)
      let paint: THREE_NS.MeshStandardMaterial | null = null

      new GLTFLoader().load("/models/c63.glb", (gltf) => {
        if (stop) return
        const model = gltf.scene

        model.traverse((o) => {
          const m = o as THREE_NS.Mesh
          if (!m.isMesh) return
          m.castShadow = true
          m.receiveShadow = true
          const mats = Array.isArray(m.material) ? m.material : [m.material]
          for (const raw of mats) {
            const mat = raw as THREE_NS.MeshStandardMaterial
            const n = (mat?.name || "").toLowerCase()
            if (n.includes("paint_material")) {
              paint = mat
              mat.metalness = 0.55
              mat.roughness = 0.22
              const phys = mat as unknown as THREE_NS.MeshPhysicalMaterial
              if ("clearcoat" in phys) {
                phys.clearcoat = 1
                phys.clearcoatRoughness = 0.06
              }
            } else if (n.includes("window")) {
              mat.transparent = true
              mat.opacity = 0.42
              mat.roughness = 0.05
              mat.metalness = 0.2
              mat.color = new THREE.Color(0x121826)
            } else if (n.includes("glass_light") || n.includes("lighta")) {
              mat.emissive = new THREE.Color(0xfff2cc)
              mat.emissiveIntensity = 1.6
              if (mat.map) mat.emissiveMap = mat.map
            } else if (n.includes("red_glass")) {
              mat.emissive = new THREE.Color(0xff2a4a)
              mat.emissiveIntensity = 2.2
            } else if (n.includes("carbon")) {
              mat.metalness = 0.6
              mat.roughness = 0.35
            } else if (n.includes("wheel") || n.includes("calliper")) {
              mat.metalness = 0.85
              mat.roughness = 0.3
            }
          }
        })

        // normalise: centre on origin, longest side = 4 units, wheels on y=0
        const box = new THREE.Box3().setFromObject(model)
        const size = new THREE.Vector3()
        const centre = new THREE.Vector3()
        box.getSize(size)
        box.getCenter(centre)
        const k = 4 / Math.max(size.x, size.y, size.z)
        model.scale.setScalar(k)
        model.position.set(-centre.x * k, -box.min.y * k, -centre.z * k)
        car.add(model)
      })

      const resize = () => {
        const r = canvas.getBoundingClientRect()
        if (!r.width) return
        renderer.setSize(r.width, r.height, false)
        camera.aspect = r.width / r.height
        camera.updateProjectionMatrix()
      }
      resize()
      const ro = new ResizeObserver(resize)
      ro.observe(canvas)

      let raf = 0
      const t0 = performance.now()
      const loop = (t: number) => {
        const s = (t - t0) / 1000
        car.rotation.y = s * 0.55
        car.position.y = Math.sin(s * 1.5) * 0.08
        car.rotation.z = Math.sin(s * 1.1) * 0.03
        car.rotation.x = 0.12
        if (paint) paint.color.lerp(new THREE.Color(colorRef.current), 0.08)
        renderer.render(scene, camera)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)

      dispose = () => {
        cancelAnimationFrame(raf)
        ro.disconnect()
        renderer.dispose()
        pmrem.dispose()
        scene.traverse((o) => {
          const m = o as THREE_NS.Mesh
          if (m.geometry) m.geometry.dispose()
        })
      }
    })()

    return () => {
      stop = true
      dispose?.()
    }
  }, [])

  return (
    <section ref={wrapRef} className={`showcase wrap ${on ? "in" : ""}`} id="showcase">
      <div className="section-head">
        <h4>{d.vi.showcase.title}</h4>
        <span className="rolls-hint">{d.vi.showcase.hint}</span>
      </div>

      <div className="sc-stage vi-card" style={{ ["--accent" as string]: ROLLS[pick].c }}>
        <div className="sc-glow" />

        <div className="sc-copy">
          <span className="eyebrow">{ROLLS[pick].n}</span>
          <h4 className="display">{d.vi.showcase.head}</h4>
          <p>{d.vi.showcase.text}</p>
          <div className="sc-swatches" role="group" aria-label={d.vi.rolls.title}>
            {ROLLS.map((r, i) => (
              <button
                key={r.id}
                className={pick === i ? "on" : ""}
                style={{ ["--c" as string]: r.c }}
                onClick={() => setPick(i)}
                aria-pressed={pick === i}
                aria-label={r.n}
              />
            ))}
          </div>
          <Link href={`/devis?color=${encodeURIComponent(ROLLS[pick].n)}`} className="btn pink">
            {d.vi.showcase.cta} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="sc-figure">
          <div className="sc-man">
            {FRAMES.map((f, i) => (
              <img
                key={f.src}
                ref={(el) => {
                  imgRefs.current[i] = el
                }}
                src={f.src}
                alt=""
                aria-hidden="true"
              />
            ))}
            <canvas ref={canvasRef} className="sc-canvas" />
          </div>
        </div>
      </div>
    </section>
  )
}
