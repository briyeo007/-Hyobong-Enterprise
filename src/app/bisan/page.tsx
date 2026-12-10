import Link from 'next/link'
import type { Metadata } from 'next'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import PropertyImageCarousel from '@/components/sections/PropertySection/PropertyImageCarousel'
import LocationSection from '@/components/sections/LocationSection/LocationSection'
import AnimateIn from '@/components/AnimateIn'
import TodayDate from '@/components/TodayDate'
import PhoneLink from '@/components/PhoneLink/PhoneLink'
import { getSiteVacancies } from '@/lib/vacancies'
import type { Property } from '@/lib/vacancy-types'
import { SITE_URL, PHONE_INTL, absUrl, breadcrumbJsonLd, jsonLdString } from '@/lib/seo'
import styles from './page.module.scss'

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

const PHONE = '02-3473-6651'

const PhoneIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
  </svg>
)

export default async function BisanPage() {
  const { all: vacancies, current, upcoming } = (await getSiteVacancies())['bisan']
  const vacancyText = `현재 공실 ${current.length}개${upcoming.length > 0 ? ` · 공실 예정 ${upcoming.length}개` : ''}`
  const JSON_LD = jsonLd(vacancySummary(vacancies, current))
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(JSON_LD) }} />
      <Header />
      <main>
        {/* ── Hero ── */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <Link href="/" className={styles.backLink}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
              건물 선택으로 돌아가기
            </Link>

            <div className={styles.urgencyBanner}>
              <span className={styles.urgencyDot} />
              {/* 공실 수는 관리자 페이지(/admin)의 공실 데이터로 자동 반영됩니다 */}
              {vacancyText} · 빠른 계약 가능
            </div>

            <h1 className={styles.heroTitle}>
              <span className={styles.heroTitleKicker}>안양 비산동 사무실 임대</span>{' '}
              비산효봉
            </h1>
            <p className={styles.heroLocation}>{ADDRESS}</p>

            <div className={styles.heroPhoneRow}>
              <PhoneLink className={styles.heroPhoneBtn} location="bisan_hero" phone={PHONE}>
                <PhoneIcon size={22} />
                {PHONE} 바로 전화
              </PhoneLink>
              <span className={styles.heroPhoneNote}>지금 바로 안내 가능합니다</span>
            </div>
          </div>
        </section>

        {/* ── Vacancy ── */}
        <section className={styles.vacancySection}>
          <div className={styles.vacancyContainer}>
            <AnimateIn className="reveal" activeClassName="inView">
              <div className={styles.sectionHead}>
                <span className={styles.sectionLabel}>공실 정보</span>
                <h2 className={styles.sectionTitle}>{vacancyText}</h2>
                <p className={styles.sectionDesc}>지금 바로 입주 가능 · 조건 협의 환영</p>
                <p className={styles.updateDate}><TodayDate /></p>
              </div>
            </AnimateIn>

            {vacancies.map((VACANCY) => (
            <AnimateIn key={VACANCY.id} className="revealScale" activeClassName="inView" threshold={0.05}>
            <div className={styles.vacancyCard}>
              {VACANCY.images.length > 0 && (
                <PropertyImageCarousel images={VACANCY.images} alt={`안양 비산효봉 ${VACANCY.floor} 사무실 사진`} />
              )}

              <div className={styles.cardHeader}>
                <div className={styles.statusBadge}>
                  <span className={styles.statusDot} />
                  {VACANCY.urgency.replace('✔ ', '')}
                </div>
                <span className={styles.cardFloor}>{VACANCY.floor}</span>
              </div>

              <p className={styles.cardSummary}>{VACANCY.summary}</p>

              <div className={styles.areaRow}>
                <div className={styles.areaItem}>
                  <span className={styles.areaLabel}>임대 평수</span>
                  <span className={styles.areaValue}>{VACANCY.area.contract}평</span>
                </div>
                <div className={styles.areaDivider} />
                <div className={styles.areaItem}>
                  <span className={styles.areaLabel}>실 평수</span>
                  <span className={styles.areaValue}>{VACANCY.area.actual}평</span>
                </div>
              </div>

              <div className={styles.specGrid}>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>보증금</span>
                  <span className={styles.specValue}>{VACANCY.deposit}</span>
                </div>
                <div className={styles.specDivider} />
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>월 임대료</span>
                  <span className={styles.specValue}>{VACANCY.rent}</span>
                </div>
                <div className={styles.specDivider} />
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>관리비</span>
                  <span className={styles.specValue}>{VACANCY.maintenance}</span>
                </div>
              </div>

              <div className={styles.detailTable}>
                <p className={styles.detailTableTitle}>상세 정보</p>
                <table className={styles.table}>
                  <tbody>
                    {VACANCY.detailSpecs.map((row) => (
                      <tr key={row.label} className={styles.tableRow}>
                        <th className={styles.tableTh}>{row.label}</th>
                        <td className={styles.tableTd}>{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={styles.tags}>
                {VACANCY.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>

              <PhoneLink className={styles.cardCta} location="bisan_card" phone={PHONE} unit={VACANCY.floor}>
                <PhoneIcon size={20} />
                문의하기 · {PHONE}
              </PhoneLink>
            </div>
            </AnimateIn>
            ))}

          </div>
        </section>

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

        {/* ── Bottom CTA ── */}
        <section className={styles.bottomCtaSection}>
          <div className={styles.vacancyContainer}>
            <AnimateIn className="revealScale" activeClassName="inView">
              <div className={styles.bottomCta}>
                <p className={styles.bottomCtaTitle}>고민하지 말고 지금 바로 전화하세요</p>
                <p className={styles.bottomCtaSub}>먼저 연락하시는 분께 우선 안내해 드립니다</p>
                <PhoneLink className={styles.bottomPhoneBtn} location="bisan_bottom_cta" phone={PHONE}>
                  <PhoneIcon size={26} />
                  {PHONE}
                </PhoneLink>
              </div>
            </AnimateIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
