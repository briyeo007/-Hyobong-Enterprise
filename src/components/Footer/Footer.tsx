import Image from 'next/image'
import Link from 'next/link'
import PhoneLink from '@/components/PhoneLink/PhoneLink'
import { CONTACT_PHONE } from '@/config/contact'
import { BUILDINGS } from '@/lib/vacancy-types'
import styles from './Footer.module.scss'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Image src="/logo.png" alt="효봉기업 로고" width={997} height={252} className={styles.logoImg} />

        <nav aria-label="임대 건물">
          <p className={styles.heading}>임대 건물</p>
          <ul>
            {BUILDINGS.map((b) => (
              <li key={b.id}><Link href={b.path} className={styles.link}>{b.name}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={styles.heading}>임대 문의</p>
          <PhoneLink className={styles.phone} location="footer">{CONTACT_PHONE}</PhoneLink>
          <address className={styles.address}>
            효봉기업 빌딩(양재역): 서울 서초구 서운로 20 (서초2동 1364-1번지)
          </address>
        </div>

        <p className={styles.copyright}>© {year} 효봉기업. All rights reserved.</p>
      </div>
    </footer>
  )
}
