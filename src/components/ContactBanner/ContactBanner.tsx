import type { ReactNode } from 'react'
import PhoneLink from '@/components/PhoneLink/PhoneLink'
import PhoneIcon from '@/components/PhoneIcon'
import { CONTACT_PHONE } from '@/config/contact'
import styles from './ContactBanner.module.scss'

interface Props {
  title: string
  desc: string
  /** GA4 click_location */
  location: string
  /** 하단 관련 건물 링크 */
  children?: ReactNode
}

/** 페이지 하단 전화 문의 영역 (전체 페이지 공통) */
export default function ContactBanner({ title, desc, location, children }: Props) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.desc}>{desc}</p>
          {children && <p className={styles.related}>{children}</p>}
        </div>
        <PhoneLink className={styles.btn} location={location} phone={CONTACT_PHONE}>
          <PhoneIcon />
          {CONTACT_PHONE} 전화 문의
        </PhoneLink>
      </div>
    </section>
  )
}
