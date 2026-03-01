import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-sm tracking-[0.2em] uppercase text-accent mb-4">
              About Us
            </p>
            <h2 className="font-serif text-3xl tracking-tight text-foreground md:text-5xl text-balance">
              {"혁신과 전통이"}
              <br />
              {"만나는 곳"}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
              MAISON은 2015년 서울에서 시작된 프리미엄 패션 브랜드입니다.
              우리는 유행을 좇기보다 시간이 지나도 변하지 않는 가치를 추구합니다.
              숙련된 장인의 정교한 손길과 현대적인 디자인 감각이 만나
              당신만의 특별한 스타일을 완성합니다.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
              최고급 이탈리아 원단과 친환경 소재를 엄선하여 사용하며,
              모든 제품은 지속 가능한 방식으로 제작됩니다.
              패션을 통해 더 나은 세상을 만들어가는 것이 우리의 약속입니다.
            </p>
            <a
              href="#values"
              className="mt-8 inline-flex items-center justify-center border border-foreground text-foreground text-sm tracking-wide px-8 py-3 transition-colors hover:bg-foreground hover:text-primary-foreground"
            >
              핵심 가치 알아보기
            </a>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/about.jpg"
              alt="MAISON 아틀리에에서 작업하는 디자이너"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
