import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import TodayDate from '@/components/TodayDate'
import PhoneLink from '@/components/PhoneLink/PhoneLink'
import PhoneIcon from '@/components/PhoneIcon'
import ContactBanner from '@/components/ContactBanner/ContactBanner'
import { getSiteVacancies } from '@/lib/vacancies'
import { absUrl, jsonLdString } from '@/lib/seo'
import styles from './page.module.scss'

const PHONE = '02-3473-6651'

// 관리자 페이지에서 저장하면 즉시 갱신되고, 그 외에는 1시간마다 다시 확인합니다.
export const revalidate = 3600

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
)

// 건물별 공실 수(vacancyCount·upcomingCount)는 관리자 페이지(/admin)의 공실 데이터로 자동 계산됩니다.
// 메인 상단 공실 합계(heroSub)는 아래 vacancyCount·upcomingCount 합계로 자동 계산됩니다.
const BUILDING_INFO = [
  {
    id: 'hyobong8',
    name: '효봉8빌딩',
    location: '서초동 · 남부터미널역 도보 5분',
    status: '즉시 입주 가능',
    href: '/hyobong8',
    image: '/images/building/KakaoTalk_20260417_164505696_01_hero.jpg',
    tags: ['역세권', '넓은 주차', '사무실·상가 가능'],
  },
  {
    id: 'bisan',
    name: '비산효봉',
    location: '안양 비산동',
    status: '빠른 계약 가능',
    href: '/bisan',
    image: '/images/bisan/KakaoTalk_20260421_150637700_01.jpg',
    tags: ['즉시 입주', '조건 협의 가능'],
  },
  {
    id: 'hyobong-enterprise',
    name: '효봉기업',
    location: '서초동 · 양재역 도보 5분',
    status: '즉시 입주 가능',
    href: '/hyobong-enterprise',
    image: '/images/hyobong-enterprise/KakaoTalk_20260421_145928118.jpg',
    tags: ['즉시 입주', '무료주차 1대', '사무실 가능'],
  },
] as const

const INFO_ITEMS = [
  { label: '위치', value: '남부터미널 / 안양 비산동 / 양재역' },
  { label: '용도', value: '사무실·상가 가능' },
  { label: '입주', value: '즉시 입주 가능' },
]

export default async function MainPage() {
  const vacancies = await getSiteVacancies()
  const BUILDINGS = BUILDING_INFO.map((b) => ({
    ...b,
    vacancyCount: vacancies[b.id].current.length,
    upcomingCount: vacancies[b.id].upcoming.length,
  }))
  const TOTAL_VACANCIES = BUILDINGS.reduce((sum, b) => sum + b.vacancyCount, 0)
  const TOTAL_UPCOMING = BUILDINGS.reduce((sum, b) => sum + b.upcomingCount, 0)

  // 홈 구조화 데이터: 임대 건물 3곳 목록
  const JSON_LD = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '효봉기업 임대 건물',
    itemListElement: BUILDINGS.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${b.name} (${b.location})`,
      url: absUrl(b.href),
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(JSON_LD) }} />
      <Header />
      <main>
        {/* ── Hero ── */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroText}>
              <p className={styles.heroKicker}>서초동 남부터미널역 · 양재역 · 안양 비산동 사무실 임대</p>
              <h1 className={styles.heroTitle}><span>지금 바로 입주 가능한</span> <span>사무실·상가</span></h1>
              <p className={styles.heroSub}>
                공실 {TOTAL_VACANCIES}개 보유
                {TOTAL_UPCOMING > 0 && ` · 공실 예정 ${TOTAL_UPCOMING}개`} / 빠른 계약 가능
              </p>
              <PhoneLink className={styles.heroPhone} location="home_hero" phone={PHONE}>
                <PhoneIcon />
                {PHONE} 바로 전화
              </PhoneLink>
            </div>

            <div className={styles.heroPhotos}>
              {BUILDINGS.map((b, i) => (
                <Link key={b.id} href={b.href} className={styles.heroPhoto}>
                  <Image
                    src={b.image}
                    alt={`${b.name} 건물 외관 (${b.location})`}
                    fill
                    priority={i === 0}
                    quality={85}
                    sizes={i === 0 ? '(max-width: 768px) 100vw, 640px' : '(max-width: 768px) 50vw, 320px'}
                  />
                  <span className={styles.heroCaption}>{b.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <dl className={styles.infoBar}>
            {INFO_ITEMS.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Buildings ── */}
        <section className={styles.buildings}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <div>
                <span className={styles.sectionLabel}>건물 선택</span>
                <h2 className={styles.sectionTitle}>임대 건물을 선택하세요</h2>
              </div>
              <div className={styles.sectionDesc}>
                <p>세 건물 모두 즉시 입주 가능 · 조건 협의 환영</p>
                <p><TodayDate /></p>
              </div>
            </div>

            <div className={styles.grid}>
              {BUILDINGS.map((b) => (
                <Link key={b.id} href={b.href} className={styles.card}>
                  <div className={styles.cardImage}>
                    <Image
                      src={b.image}
                      alt={`${b.name} 건물 사진 (${b.location})`}
                      fill
                      quality={85}
                      sizes="(max-width: 576px) 100vw, 420px"
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardName}>{b.name}</h3>
                    <p className={styles.cardLocation}>{b.location}</p>
                    <p className={styles.cardVacancy}>
                      <strong>
                        현재 공실 {b.vacancyCount}개
                        {b.upcomingCount > 0 && ` · 공실 예정 ${b.upcomingCount}개`}
                      </strong>
                      {b.vacancyCount > 0 && <span>{b.status}</span>}
                    </p>
                    <p className={styles.cardTags}>{b.tags.join(' · ')}</p>
                    <span className={styles.cardCta}>
                      공실 상세 보기
                      <ArrowIcon />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactBanner
          title="어떤 건물이든 바로 문의하세요"
          desc="전화 한 통으로 모든 조건을 바로 안내해 드립니다"
          location="home_bottom_cta"
        />
      </main>
      <Footer />
    </>
  )
}
