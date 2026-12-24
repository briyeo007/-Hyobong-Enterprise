import Link from 'next/link'
import type { Metadata } from 'next'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import PropertySection from '@/components/sections/PropertySection/PropertySection'
import { getSiteVacancies } from '@/lib/vacancies'
import type { Property } from '@/lib/vacancy-types'
import { SITE_URL, PHONE_INTL, absUrl, breadcrumbJsonLd, jsonLdString } from '@/lib/seo'
import BuildingHero from '@/components/BuildingHero/BuildingHero'
import ContactBanner from '@/components/ContactBanner/ContactBanner'
import LocationSection from '@/components/sections/LocationSection/LocationSection'

// 관리자 페이지에서 저장하면 즉시 갱신되고, 그 외에는 1시간마다 다시 확인합니다.
export const revalidate = 3600

// 공실 목록에서 공실 수·평수 범위를 계산해 description에 자동 반영합니다.
const floorList = (list: Property[]) => list.map((p) => p.floor).join('·')
function vacancySummary(all: Property[], current: Property[], upcoming: Property[]) {
  const areas = all.map((p) => p.area.contract)
  const upcomingSummary = upcoming.length > 0
    ? `·공실 예정 ${upcoming.length}개(${floorList(upcoming)})`
    : ''
  const areaSummary = areas.length > 0 ? `, 임대 ${Math.min(...areas)}~${Math.max(...areas)}평` : ''
  return `사무실 공실 ${current.length}개(${floorList(current)})${upcomingSummary}${areaSummary}`
}

export async function generateMetadata(): Promise<Metadata> {
  const { all, current, upcoming } = (await getSiteVacancies()).hyobong8
  const VACANCY_SUMMARY = vacancySummary(all, current, upcoming)
  return {
    title: '남부터미널역 사무실 임대 | 서초동 효봉8빌딩 공실 안내',
    description: `서울 서초구 서초동 3호선 남부터미널역 도보 5분 효봉8빌딩. ${VACANCY_SUMMARY}, 주차 가능. 문의: 02-3473-6651`,
    keywords: ['남부터미널역 사무실 임대', '남부터미널 사무실 임대', '서초동 사무실 임대', '서초동 상가 임대', '서초구 사무실 임대', '남부터미널역 상가 임대', '효봉8빌딩'],
    alternates: { canonical: '/hyobong8' },
    openGraph: {
      type: 'website',
      url: '/hyobong8',
      siteName: '효봉기업',
      locale: 'ko_KR',
      title: '남부터미널역 사무실 임대 | 서초동 효봉8빌딩',
      description: '서초동 남부터미널역 도보 5분 사무실·상가 임대. 즉시 입주 가능. 문의: 02-3473-6651',
      images: [{ url: OG_IMAGE, alt: '서초동 효봉8빌딩 외관' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: '남부터미널역 사무실 임대 | 서초동 효봉8빌딩',
      description: '서초동 남부터미널역 도보 5분 사무실 임대. 즉시 입주 가능. 문의: 02-3473-6651',
      images: [OG_IMAGE],
    },
  }
}

const OG_IMAGE = '/images/building/KakaoTalk_20260417_164505696.jpg'

function jsonLd(VACANCY_SUMMARY: string) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      '@id': `${SITE_URL}/hyobong8#building`,
      name: '효봉8빌딩',
      description: `서울 서초구 서초동, 3호선 남부터미널역 4-1번 출구 도보 약 5분(374m). ${VACANCY_SUMMARY}`,
      url: `${SITE_URL}/hyobong8`,
      image: absUrl(OG_IMAGE),
      telephone: PHONE_INTL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '남부순환로333길 13',
        addressLocality: '서초구',
        addressRegion: '서울특별시',
        addressCountry: 'KR',
      },
    },
    breadcrumbJsonLd('효봉8빌딩 (남부터미널역 사무실 임대)', '/hyobong8'),
  ]
}

const BUILDING_IMAGES = [
  '/images/building/KakaoTalk_20260417_164505696_01.jpg',
  '/images/building/KakaoTalk_20260417_164505696.jpg',
]

const SUMMARY_ITEMS = [
  '남부터미널역 도보 5분 (역세권)',
  '입주자 전용 주차 완비',
  '전문 관리팀 상주',
  '엘리베이터 완비',
]

export default async function Hyobong8Page() {
  const { all, current, upcoming } = (await getSiteVacancies()).hyobong8
  const vacancyText = `현재 공실 ${current.length}개${upcoming.length > 0 ? ` · 공실 예정 ${upcoming.length}개` : ''}`
  const JSON_LD = jsonLd(vacancySummary(all, current, upcoming))
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(JSON_LD) }} />
      <Header />
      <main>
        {/* 공실 수는 관리자 페이지(/admin)의 공실 데이터로 자동 반영됩니다 */}
        <BuildingHero
          kicker="남부터미널역 사무실 임대"
          name="효봉8빌딩"
          address="서울 서초구 서초동 남부순환로333길 13 · 남부터미널역 도보 5분"
          vacancyText={vacancyText}
          note="가격·조건 협의 가능 · 빠른 안내"
          images={BUILDING_IMAGES}
          imageAlt="서초동 효봉8빌딩 건물 외관"
          phoneLocation="hyobong8_header"
          features={SUMMARY_ITEMS}
        />

        <PropertySection
          label="매물정보"
          title="효봉8빌딩 사무실 공실 현황"
          description="서초동 사무실 임대를 찾고 계신다면 3호선 남부터미널역 4-1번 출구에서 도보 약 5분 거리인 효봉8빌딩의 공실을 확인해 보세요. 입주자 전용 주차와 엘리베이터를 갖추고 있으며, 자세한 조건은 전화 문의를 통해 안내해 드립니다."
          altPrefix="서초동 효봉8빌딩"
          properties={all}
          cardLocation="property_section_card"
          noticeLocation="property_section_notice"
        />

        {/* ── Location ── */}
        <LocationSection title="남부터미널역 도보 5분 입지" mapTitle="효봉8빌딩 위치 지도" showCta={false} />

        <ContactBanner
          title="공실 확인 후 바로 문의하세요"
          desc="전화 한 통으로 모든 조건을 바로 안내해 드립니다"
          location="hyobong8_bottom_cta"
        >
          같은 서초동의 <Link href="/hyobong-enterprise">양재역 효봉기업 빌딩 사무실 공실</Link>도 확인해 보세요.
        </ContactBanner>
      </main>
      <Footer />
    </>
  )
}
