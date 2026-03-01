import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, Briefcase, CheckCircle2 } from "lucide-react"

export const metadata = {
  title: "채용정보 | MAISON",
  description: "MAISON과 함께할 인재를 찾습니다. MD(머천다이저) 포지션 자격 요건을 확인하세요.",
}

const mdQualifications = [
  {
    title: "필수 자격 요건",
    items: [
      "패션·의류·텍스타일 관련 학과 졸업 또는 동일 업무 3년 이상 경력",
      "오피스 프로그램(Excel, PowerPoint) 및 데이터 분석 기본 활용 가능",
      "국내·해외 브랜드 MD 또는 바이어 경험 2년 이상",
      "상품 기획·선정·발주·재고 관리 업무 수행 경험",
    ],
  },
  {
    title: "우대 사항",
    items: [
      "럭셔리·프리미엄 패션 브랜드 근무 경험",
      "해외 원단·제조사 소싱 및 협상 경험",
      "영어 또는 이탈리아어 의사소통 가능",
      "트렌드 분석 및 시즌별 컬렉션 기획 경험",
    ],
  },
  {
    title: "담당 업무",
    items: [
      "시즌별 상품 기획 및 라인업 구성",
      "원단·제조사 선정 및 발주·납기 관리",
      "재고·회전율 분석 및 매장별 배분",
      "가격 설정 및 마진 관리",
      "트렌드 리서치 및 경쟁사 분석",
    ],
  },
]

export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground mb-10"
          >
            <ArrowLeft className="size-4" />
            메인으로
          </Link>

          {/* Page title */}
          <p className="text-sm tracking-[0.2em] uppercase text-accent mb-4">
            Careers
          </p>
          <h1 className="font-serif text-3xl tracking-tight text-foreground md:text-4xl text-balance">
            채용정보
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            MAISON과 함께할 인재를 찾습니다. 아래 포지션의 자격 요건을 확인하신 후
            문의하기를 통해 지원해 주세요.
          </p>

          {/* MD position card */}
          <article className="mt-14 border border-border rounded-lg overflow-hidden bg-card">
            <div className="px-6 py-5 border-b border-border bg-muted/50 flex items-center gap-3">
              <Briefcase className="size-5 text-muted-foreground" />
              <div>
                <h2 className="font-serif text-xl text-foreground">
                  MD (Merchandiser, 머천다이저)
                </h2>
                <p className="text-sm text-muted-foreground">
                  정규직 · 서울 본사
                </p>
              </div>
            </div>

            <div className="px-6 py-8 space-y-10">
              {mdQualifications.map((section) => (
                <section key={section.title}>
                  <h3 className="text-sm font-medium tracking-wide text-foreground mb-4">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <CheckCircle2 className="size-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-pretty">{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>

          {/* CTA */}
          <div className="mt-12 p-6 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm text-muted-foreground mb-4">
              지원을 원하시면 이력서와 자기소개서를 아래 이메일로 보내 주시거나,
              메인 페이지의 문의하기를 이용해 주세요.
            </p>
            <a
              href="/#contact"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground text-sm tracking-wide px-6 py-2.5 transition-opacity hover:opacity-90"
            >
              문의하기로 지원하기
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
