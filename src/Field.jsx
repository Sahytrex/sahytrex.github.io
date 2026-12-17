import { useEffect, useRef, useState } from "react"
import { range, timer, scaleLinear, randomLcg } from "d3"
import { Pause, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

const tau = 2 * Math.PI
const { sin, cos } = Math
const color = scaleLinear([-1, -.3, .28, 1], ["#444cff", "#388aff", "#04e8ce", "#bcffea"])
const palette = range(101).map(i => color(i / 50 - 1))
const random = randomLcg(42)
const stars = range(430).map(() => [random(), random(), random()])
const rings = range(210).map(i => tau * i / 210)
const samples = range(74).map(i => [cos(tau*i/74), sin(tau*i/74)])

function draw(ctx, time) {
  ctx.clearRect(0, 0, 640, 640)
  ctx.fillStyle = "#88eaff"
  for (const [x,y,r] of stars) {
    ctx.globalAlpha = .25 + .22 * sin(time*3 + x*600)
    ctx.fillRect(x*640, y*640, 1.8*r, 1.8*r)
  }
  // Project the rippling tube onto a tilted plane. Depth controls brightness.
  for (const u of rings) {
    const wave = u*3 + time
    const radius = 171 + 24*cos(wave)
    const height = 85*sin(wave)
    const width = 70 + 17*sin(2*u - time)
    const x = cos(u + .45), y = sin(u + .45)
    for (const [a,b] of samples) {
      const r = radius + width*a
      const z = height + width*b
      const depth = (z*.76 - r*y*.65)/240
      const dx = x*r, dy = y*r*.76 + z*.65
      const size = 1.55 + depth*.75 + .45*b
      ctx.fillStyle = palette[Math.round(50 + 48*(.6*x - .5*y + .25*b))]
      ctx.globalAlpha = .5 + depth*.24 + .2*b
      ctx.fillRect(320 + dx*.92 + dy*.39, 320 - dx*.39 + dy*.92, size, size)
    }
  }
}

export function Field() {
  const canvas = useRef(null)
  const phase = useRef(.6)
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches)
  useEffect(() => {
    const ctx = canvas.current.getContext("2d")
    ctx.scale(2,2)
    draw(ctx, phase.current)
    let previous = 0
    let visible = true
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    observer.observe(canvas.current)
    const clock = paused ? null : timer(elapsed => {
      if (!visible) { previous = elapsed; return }
      if (elapsed - previous < 33) return
      phase.current += (elapsed - previous)*.00036
      previous = elapsed
      draw(ctx, phase.current)
    })
    return () => { observer.disconnect(); clock?.stop(); ctx.resetTransform() }
  }, [paused])
  return <div className="field">
    <canvas width="1280" height="1280" ref={canvas} aria-hidden="true" />
    <Button variant="icon" onClick={() => setPaused(!paused)} aria-label={paused ? "Play animation" : "Pause animation"}>
      {paused ? <Play /> : <Pause />}
    </Button>
  </div>
}
