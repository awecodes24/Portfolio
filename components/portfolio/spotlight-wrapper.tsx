"use client"

import { useEffect, useRef } from "react"

export function SpotlightWrapper({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      if (ref.current) {
        ref.current.style.setProperty("--spotlight-x", `${e.clientX}px`)
        ref.current.style.setProperty("--spotlight-y", `${e.clientY}px`)
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div
      ref={ref}
      className="relative"
      style={
        {
          "--spotlight-x": "50%",
          "--spotlight-y": "50%",
        } as React.CSSProperties
      }
    >
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(600px at var(--spotlight-x) var(--spotlight-y), oklch(0.7 0.12 175 / 0.06), transparent 80%)",
        }}
      />
      {children}
    </div>
  )
}
