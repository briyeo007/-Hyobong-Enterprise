import Link from 'next/link'
import type { Metadata } from 'next'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import BuildingHero from '@/components/BuildingHero/BuildingHero'
import ContactBanner from '@/components/ContactBanner/ContactBanner'
import PropertySection from '@/components/sections/PropertySection/PropertySection'
import LocationSection from '@/components/sections/LocationSection/LocationSection'
import { getSiteVacancies } from '@/lib/vacancies'
import { SITE_URL, PHONE_INTL, absUrl, breadcrumbJsonLd, jsonLdString } from '@/lib/seo'


// 관리자 페이지에서 저장하면 즉시 갱신되고, 그 외에는 1시간마다 다시 확인합니다.
export const revalidate = 3600

const FALLBACK_IMAGE = '/images/hyobong-enterprise/KakaoTalk_20260421_144826946.jpg'
const BASE_URL = SITE_URL

// 첫 번째 공실 값이 description·구조화 데이터에 자동 반영됩니다.
async function getSummary() {
  const { all } = (await getSiteVacancies())['hyobong-enterprise']
  const v = all[0]
  const summary = v
    ? `${v.floor} 사무실 임대 ${v.area.contract}평(실 ${v.area.actual}평), ${v.availability === 'now' ? '즉시 입주' : v.urgency.replace('✔ ', '')}, 무료주차 1대`
    : '사무실 임대 문의, 무료주차 1대'
  const image = v?.images[0] ?? FALLBACK_IMAGE
  return { VACANCY_SUMMARY: summary, image }
}

export async function generateMetadata(): Promise<Metadata> {
  const { VACANCY_SUMMARY, image } = await getSummary()
  return {
    title: '양재역 사무실 임대 | 서초동 효봉기업 빌딩 공실 안내',
    description: `서울 서초구 서운로 20 효봉기업 빌딩. 3호선·신분당선 양재역 도보 약 5분, 양재동 인근. ${VACANCY_SUMMARY}. 문의: 02-3473-6651`,
    keywords: ['양재역 사무실 임대', '양재 사무실 임대', '양재동 사무실 임대', '양재 상가 임대', '서초동 사무실 임대', '효봉기업 빌딩'],
    alternates: { canonical: '/hyobong-enterprise' },
    openGraph: {
      type: 'website',
      url: '/hyobong-enterprise',
      siteName: '효봉기업',
      locale: 'ko_KR',
      title: '양재역 사무실 임대 | 서초동 효봉기업 빌딩',
      description: `양재역 도보 5분. ${VACANCY_SUMMARY}. 문의: 02-3473-6651`,
      images: [{ url: image, alt: '양재역 효봉기업 빌딩 사무실 사진' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: '양재역 사무실 임대 | 서초동 효봉기업 빌딩',
      description: `양재역 도보 5분. ${VACANCY_SUMMARY}. 문의: 02-3473-6651`,
      images: [image],
    },
  }
}

function jsonLd(VACANCY_SUMMARY: string, image: string) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      '@id': `${BASE_URL}/hyobong-enterprise#building`,
      name: '효봉기업 빌딩',
      description: `서울 서초구 서초동, 3호선·신분당선 양재역 도보 약 5분. ${VACANCY_SUMMARY}`,
      url: `${BASE_URL}/hyobong-enterprise`,
      image: absUrl(image),
      telephone: PHONE_INTL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '서운로 20',
        addressLocality: '서초구',
        addressRegion: '서울특별시',
        addressCountry: 'KR',
      },
    },
    breadcrumbJsonLd('효봉기업 빌딩 (양재역 사무실 임대)', '/hyobong-enterprise'),
  ]
}

const BUILDING_IMAGES = [
  '/images/hyobong-enterprise/KakaoTalk_20260421_145928118.jpg',
]

export default async function HyobongEnterprisePage() {
  const { all: vacancies, current, upcoming } = (await getSiteVacancies())['hyobong-enterprise']
  const vacancyText = `현재 공실 ${current.length}개${upcoming.length > 0 ? ` · 공실 예정 ${upcoming.length}개` : ''}`
  const { VACANCY_SUMMARY, image } = await getSummary()
  const JSON_LD = jsonLd(VACANCY_SUMMARY, image)
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(JSON_LD) }} />
      <Header />
      <main>
        {/* 공실 수는 관리자 페이지(/admin)의 공실 데이터로 자동 반영됩니다 */}
        <BuildingHero
          kicker="양재역 사무실 임대"
          name="효봉기업 빌딩"
          address="서울 서초구 서운로 20 (서초2동 1364-1번지) · 양재역 도보 5분"
          vacancyText={vacancyText}
          note="지금 바로 안내 가능합니다"
          images={BUILDING_IMAGES}
          imageAlt="양재역 효봉기업 빌딩 외관"
          phoneLocation="hyobong_enterprise_hero"
        />

        <PropertySection
          label="공실 정보"
          title={vacancyText}
          description="지금 바로 입주 가능 · 조건 협의 환영"
          altPrefix="양재역 효봉기업 빌딩"
          properties={vacancies}
          cardLocation="hyobong_enterprise_card"
        />

        {/* ── Location ── */}
        <LocationSection
          naverMapUrl="https://naver.me/G58NvSJ2"
          googleMapsQuery="서울+서초구+서운로+20"
          address={'서울 서초구 서운로 20\n(서초2동 1364-1번지)'}
          title="양재역 도보 5분 입지"
          mapTitle="효봉기업 빌딩 위치 지도"
          description="3호선·신분당선 양재역 도보 5분, 서울 서초구 서초동(양재동 인근)에 위치합니다."
          accessPoints={[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                </svg>
              ),
              category: '지하철',
              items: ['3호선 · 신분당선 양재역 도보 약 5분'],
            },
          ]}
          showCta={false}
        />

        <ContactBanner
          title="고민하지 말고 지금 바로 전화하세요"
          desc="먼저 연락하시는 분께 우선 안내해 드립니다"
          location="hyobong_enterprise_bottom_cta"
        >
          같은 서초동의 <Link href="/hyobong8">남부터미널역 효봉8빌딩 사무실 공실</Link>도 확인해 보세요.
        </ContactBanner>
      </main>
      <Footer />
    </>
  )
}
