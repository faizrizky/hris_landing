import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { CalculatorForm } from '@/features/tools/calculator-form'
import { CALCULATORS, getCalculatorBySlug } from '@/features/tools/registry'
import { siteConfig } from '@/lib/site-config'

export function generateStaticParams() {
  return CALCULATORS.map((calc) => ({ slug: calc.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const calc = getCalculatorBySlug(slug)
  if (!calc) return {}
  return {
    title: calc.title,
    description: calc.summary,
    alternates: { canonical: `/tools/${calc.slug}` },
  }
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const calc = getCalculatorBySlug(slug)
  if (!calc) notFound()

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calc.title,
    url: `${siteConfig.url}/tools/${calc.slug}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    inLanguage: 'id',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
    description: calc.summary,
  }

  return (
    <div className="bg-gradient-to-b from-tint-lavender/55 via-paper to-paper py-12 lg:py-16">
      <JsonLd data={webAppSchema} />
      <div className="container-page">
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Semua kalkulator HR
        </Link>

        <div className="mt-5 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">Kalkulator HR Gratis</p>
          <h1 className="t-head mt-2 text-ink">{calc.title}</h1>
          <p className="t-body mt-3 text-ink-soft">{calc.summary}</p>
        </div>

        <div className="mt-10" data-reveal>
          <CalculatorForm slug={calc.slug} />
        </div>

        <div className="mt-14 rounded-3xl bg-tint-sky p-7 sm:flex sm:items-center sm:justify-between" data-reveal>
          <div>
            <h2 className="text-lg font-extrabold text-ink">Ingin proses ini berjalan otomatis untuk tim Anda?</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Coba seluruh ekosistem SigiHR: Sigi ATS, Sigi HR, dan Sigi Mobile.
            </p>
          </div>
          <Link href="/demo?interest=suite-enterprise" className="btn mt-4 shrink-0 sm:mt-0">
            Coba Ekosistem SigiHR
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
