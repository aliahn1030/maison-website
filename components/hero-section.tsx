import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="MAISON 패션 브랜드 히어로 이미지"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-foreground/50" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm tracking-[0.3em] uppercase text-primary-foreground/80">
          Since 2015
        </p>
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-primary-foreground md:text-6xl lg:text-7xl text-balance">
          {"감각적인 스타일,"}
          <br />
          {"최상의 품질"}
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-primary-foreground/80 md:text-lg text-pretty">
          MAISON은 일상에 특별함을 더하는 프리미엄 패션 브랜드입니다.
          시대를 초월하는 디자인과 엄선된 소재로 당신만의 스타일을 완성합니다.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#collection"
            className="inline-flex items-center justify-center bg-primary-foreground text-foreground text-sm tracking-wide px-8 py-3 transition-opacity hover:opacity-90"
          >
            컬렉션 보기
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center border border-primary-foreground/40 text-primary-foreground text-sm tracking-wide px-8 py-3 transition-colors hover:bg-primary-foreground/10"
          >
            브랜드 스토리
          </a>
        </div>
      </div>
    </section>
  )
}
