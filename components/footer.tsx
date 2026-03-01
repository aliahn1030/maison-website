import Link from "next/link"

const footerLinks = {
  navigation: [
    { label: "브랜드 소개", href: "#about" },
    { label: "핵심 가치", href: "#values" },
    { label: "컬렉션", href: "#collection" },
    { label: "문의하기", href: "#contact" },
  ],
  info: [
    { label: "개인정보처리방침", href: "#" },
    { label: "이용약관", href: "#" },
    { label: "채용정보", href: "/careers" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="font-serif text-2xl tracking-widest">
              MAISON
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/60">
              감각적인 스타일과 최상의 품질을 추구하는
              프리미엄 패션 브랜드
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-primary-foreground/40 mb-4">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-primary-foreground/40 mb-4">
              Information
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.info.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("/") ? (
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-primary-foreground/40 mb-4">
              Social
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-primary-foreground/10 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-primary-foreground/40">
            {"© 2025 MAISON. All rights reserved."}
          </p>
          <p className="text-xs text-primary-foreground/40">
            contact@maison.co.kr
          </p>
        </div>
      </div>
    </footer>
  )
}
