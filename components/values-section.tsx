import { Gem, Leaf, Sparkles, Heart } from "lucide-react"

const values = [
  {
    icon: Gem,
    number: "01",
    title: "최고의 품질",
    description:
      "이탈리아와 프랑스에서 엄선한 최고급 원단만을 사용합니다. 모든 제품은 숙련된 장인의 손을 거쳐 완성됩니다.",
  },
  {
    icon: Leaf,
    number: "02",
    title: "지속 가능성",
    description:
      "친환경 소재와 윤리적 생산 방식을 통해 환경에 미치는 영향을 최소화합니다. 패션의 미래를 책임집니다.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "독창적 디자인",
    description:
      "시대를 초월하는 미니멀한 디자인에 현대적 감각을 더해, 어떤 순간에도 빛나는 스타일을 제안합니다.",
  },
  {
    icon: Heart,
    number: "04",
    title: "고객 중심",
    description:
      "개인 맞춤 스타일링 서비스와 프리미엄 고객 경험을 제공합니다. 당신의 만족이 우리의 가장 큰 보람입니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-accent mb-4">
            Our Values
          </p>
          <h2 className="font-serif text-3xl tracking-tight text-foreground md:text-5xl text-balance">
            {"우리가 추구하는 가치"}
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.number}
              className="group bg-card border border-border p-8 transition-all hover:border-accent/40 hover:shadow-sm"
            >
              <span className="font-serif text-3xl text-accent/30 block mb-6">
                {value.number}
              </span>
              <value.icon className="size-6 text-foreground mb-4" strokeWidth={1.5} />
              <h3 className="text-lg font-medium tracking-tight text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
