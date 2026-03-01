import Image from "next/image"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    title: "Women",
    subtitle: "우아함과 세련미",
    image: "/images/collection-women.jpg",
  },
  {
    title: "Men",
    subtitle: "모던한 클래식",
    image: "/images/collection-men.jpg",
  },
  {
    title: "Accessories",
    subtitle: "완벽한 마무리",
    image: "/images/collection-accessories.jpg",
  },
]

export function CollectionSection() {
  return (
    <section id="collection" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-accent mb-4">
            Collections
          </p>
          <h2 className="font-serif text-3xl tracking-tight text-foreground md:text-5xl text-balance">
            {"새로운 시즌,"}
            <br />
            {"새로운 영감"}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {collections.map((col) => (
            <div key={col.title} className="group relative cursor-pointer overflow-hidden">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={col.image}
                  alt={`${col.title} 컬렉션`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/30 transition-opacity group-hover:bg-foreground/40" />
              </div>

              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/70 mb-2">
                  {col.subtitle}
                </p>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-primary-foreground md:text-3xl">
                    {col.title}
                  </h3>
                  <ArrowRight className="size-5 text-primary-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
