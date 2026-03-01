"use client"

import { useEffect, useState, useRef } from "react"

const stats = [
  { label: "설립 연도", value: 2015, suffix: "" },
  { label: "글로벌 매장", value: 48, suffix: "+" },
  { label: "전문 디자이너", value: 120, suffix: "+" },
  { label: "연간 고객 수", value: 350, suffix: "K+" },
]

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 1500
          const steps = 40
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="font-serif text-4xl text-primary-foreground md:text-5xl lg:text-6xl">
      {count.toLocaleString()}
      <span className="text-primary-foreground/60">{suffix}</span>
    </div>
  )
}

export function StatsSection() {
  return (
    <section id="stats" className="bg-primary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-primary-foreground/60 mb-4">
            By The Numbers
          </p>
          <h2 className="font-serif text-3xl tracking-tight text-primary-foreground md:text-5xl text-balance">
            {"숫자로 보는 MAISON"}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-primary-foreground">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-3 text-sm tracking-wide text-primary-foreground/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
