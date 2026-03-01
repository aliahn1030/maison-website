"use client"

import { useState } from "react"
import { Mail, MapPin, Phone } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic here
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-accent mb-4">
            Contact
          </p>
          <h2 className="font-serif text-3xl tracking-tight text-foreground md:text-5xl text-balance">
            {"문의하기"}
          </h2>
          <p className="mt-4 text-base text-muted-foreground max-w-md mx-auto text-pretty">
            MAISON에 대해 궁금한 점이 있으시면 언제든 연락주세요.
            친절하게 안내해 드리겠습니다.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center size-12 bg-card border border-border shrink-0">
                <MapPin className="size-5 text-foreground" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-base font-medium text-foreground mb-1">주소</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  서울특별시 강남구 압구정로 123
                  <br />
                  MAISON 빌딩 1-3층
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center size-12 bg-card border border-border shrink-0">
                <Phone className="size-5 text-foreground" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-base font-medium text-foreground mb-1">전화</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  02-1234-5678
                  <br />
                  {"평일 10:00 - 19:00"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center size-12 bg-card border border-border shrink-0">
                <Mail className="size-5 text-foreground" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-base font-medium text-foreground mb-1">이메일</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  contact@maison.co.kr
                  <br />
                  press@maison.co.kr
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                이름
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                placeholder="홍길동"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                이메일
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                placeholder="hello@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                메시지
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="w-full border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent resize-none"
                placeholder="문의 내용을 입력해 주세요"
              />
            </div>
            <button
              type="submit"
              className="self-start bg-primary text-primary-foreground text-sm tracking-wide px-8 py-3 transition-opacity hover:opacity-90"
            >
              보내기
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
