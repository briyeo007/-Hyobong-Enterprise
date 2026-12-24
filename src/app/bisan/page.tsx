import type { Metadata } from 'next'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import BuildingHero from '@/components/BuildingHero/BuildingHero'
import ContactBanner from '@/components/ContactBanner/ContactBanner'
import PropertySection from '@/components/sections/PropertySection/PropertySection'
import LocationSection from '@/components/sections/LocationSection/LocationSection'
import { getSiteVacancies } from '@/lib/vacancies'
import type { Property } from '@/lib/vacancy-types'
import { SITE_URL, PHONE_INTL, absUrl, breadcrumbJsonLd, jsonLdString } from '@/lib/seo'

// 관리자 페이지에서 저장하면 즉시 갱신되고, 그 외에는 1시간마다 다시 확인합니다.
export const revalidate = 3600

const BUILDING_IMAGE = '/images/bisan/KakaoTalk_20260421_150637700.jpg'
const ADDRESS = '경기도 안양시 동안구 비산동 422-12'

// 공실 목록에서 공실 수·평수 범위를 계산해 description·구조화 데이터에 자동 반영합니다.
function vacancySummary(all: Property[], current: Property[]) {
  if (all.length === 0) return '사무실 임대 문의'
  const areas = all.map((p) => p.area.contract)
  const min = Math.min(...areas)
  const max = Math.max(...areas)
  return `사무실 공실 ${current.length}개, 임대 ${min === max ? min : `${min}~${max}`}평`
}

export async function generateMetadata(): Promise<Metadata> {
  const { all, current } = (await getSiteVacancies()).bisan
  const VACANCY_SUMMARY = vacancySummary(all, current)
  return {
    title: '안양 사무실 임대 | 비산동 비산효봉 공실 안내',
    description: `${ADDRESS} 비산효봉. ${VACANCY_SUMMARY}, 조건 협의·빠른 계약 가능. 문의: 02-3473-6651`,
    keywords: ['안양 사무실 임대', '비산동 사무실 임대', '안양 비산동 사무실', '동안구 사무실 임대', '비산동 상가 임대', '비산효봉'],
    alternates: { canonical: '/bisan' },
    openGraph: {
      type: 'website',
      url: '/bisan',
      siteName: '효봉기업',
      locale: 'ko_KR',
      title: '안양 사무실 임대 | 비산동 비산효봉',
      description: `안양 비산동 비산효봉. ${VACANCY_SUMMARY}, 빠른 계약 가능. 문의: 02-3473-6651`,
      images: [{ url: BUILDING_IMAGE, alt: '안양 비산효봉 건물 사진' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: '안양 사무실 임대 | 비산동 비산효봉',
      description: `안양 비산동 비산효봉. ${VACANCY_SUMMARY}, 빠른 계약 가능. 문의: 02-3473-6651`,
      images: [BUILDING_IMAGE],
    },
  }
}

function jsonLd(VACANCY_SUMMARY: string) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      '@id': `${SITE_URL}/bisan#building`,
      name: '비산효봉',
      description: `${ADDRESS}. ${VACANCY_SUMMARY}`,
      url: `${SITE_URL}/bisan`,
      image: absUrl(BUILDING_IMAGE),
      telephone: PHONE_INTL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '비산동 422-12',
        addressLocality: '안양시 동안구',
        addressRegion: '경기도',
        addressCountry: 'KR',
      },
    },
    breadcrumbJsonLd('비산효봉 (안양 사무실 임대)', '/bisan'),
  ]
}

const BUILDING_IMAGES = [
  '/images/bisan/KakaoTalk_20260421_150637700.jpg',
  '/images/bisan/KakaoTalk_20260421_150637700_01.jpg',
  '/images/bisan/KakaoTalk_20260421_150637700_02.jpg',
  '/images/bisan/KakaoTalk_20260421_150637700_03.jpg',
]

export default async function BisanPage() {
  const { all: vacancies, current, upcoming } = (await getSiteVacancies())['bisan']
  const vacancyText = `현재 공실 ${current.length}개${upcoming.length > 0 ? ` · 공실 예정 ${upcoming.length}개` : ''}`
  const JSON_LD = jsonLd(vacancySummary(vacancies, current))
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(JSON_LD) }} />
      <Header />
      <main>
        {/* 공실 수는 관리자 페이지(/admin)의 공실 데이터로 자동 반영됩니다 */}
        <BuildingHero
          kicker="안양 비산동 사무실 임대"
          name="비산효봉"
          address={ADDRESS}
          vacancyText={vacancyText}
          note="지금 바로 안내 가능합니다"
          images={BUILDING_IMAGES}
          imageAlt="안양 비산효봉 건물 외관"
          phoneLocation="bisan_hero"
        />

        <PropertySection
          label="공실 정보"
          title={vacancyText}
          description="지금 바로 입주 가능 · 조건 협의 환영"
          altPrefix="안양 비산효봉"
          properties={vacancies}
          cardLocation="bisan_card"
        />

        {/* ── Location ── */}
        <LocationSection
          naverMapUrl="https://naver.me/GxrpBs47"
          googleMapsQuery="경기도+안양시+동안구+비산동+422-12"
          address={'경기도 안양시 동안구 비산동 422-12\n비산효봉'}
          title="안양 비산동 입지"
          mapTitle="비산효봉 위치 지도"
          description="경기도 안양시 동안구 비산동에 위치한 사무실 임대 건물입니다."
          accessPoints={[]}
          showCta={false}
        />

        <ContactBanner
          title="고민하지 말고 지금 바로 전화하세요"
          desc="먼저 연락하시는 분께 우선 안내해 드립니다"
          location="bisan_bottom_cta"
        />
      </main>
      <Footer />
    </>
  )
}
