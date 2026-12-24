import Link from 'next/link'
import PhoneLink from '@/components/PhoneLink/PhoneLink'
import PhoneIcon from '@/components/PhoneIcon'
import PropertyImageCarousel from '@/components/sections/PropertySection/PropertyImageCarousel'
import { CONTACT_PHONE } from '@/config/contact'
import styles from './BuildingHero.module.scss'

interface Props {
  kicker: string
  name: string
  address: string
  /** 공실 수 문구 (관리자 페이지의 공실 데이터로 자동 계산된 값) */
  vacancyText: string
  note: string
  images: string[]
  imageAlt: string
  /** GA4 click_location */
  phoneLocation: string
  features?: string[]
}

/** 건물 상세 페이지 상단 (3개 건물 공통) */
export default function BuildingHero({
  kicker, name, address, vacancyText, note, images, imageAlt, phoneLocation, features,
}: Props) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <Link href="/" className={styles.back}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            건물 선택으로 돌아가기
          </Link>

          <h1 className={styles.title}>
            <span className={styles.kicker}>{kicker}</span>{' '}
            {name}
          </h1>
          <p className={styles.address}>{address}</p>
          <p className={styles.vacancy}>{vacancyText}</p>

          <PhoneLink className={styles.btn} location={phoneLocation} phone={CONTACT_PHONE}>
            <PhoneIcon />
            {CONTACT_PHONE} 전화 문의
          </PhoneLink>
          <p className={styles.note}>{note}</p>
        </div>

        <div className={styles.photo}>
          <PropertyImageCarousel images={images} alt={imageAlt} priority />
        </div>
      </div>

      {features && (
        <ul className={styles.features}>
          {features.map((f) => <li key={f}>{f}</li>)}
        </ul>
      )}
    </section>
  )
}
