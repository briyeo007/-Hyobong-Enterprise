'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import PhoneLink from '@/components/PhoneLink/PhoneLink'
import PhoneIcon from '@/components/PhoneIcon'
import styles from './Header.module.scss'

const PHONE = '02-3473-6651'

const NAV_ITEMS = [
  { label: '효봉8빌딩', href: '/hyobong8' },
  { label: '비산효봉', href: '/bisan' },
  { label: '효봉기업', href: '/hyobong-enterprise' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link className={styles.logo} href="/">
            <Image src="/logo.png" alt="효봉기업 로고" width={997} height={252} className={styles.logoImg} priority />
          </Link>

          {/* 데스크탑 nav */}
          <nav className={styles.desktopNav} aria-label="주 메뉴">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
              >
                {item.label}
              </Link>
            ))}
            <PhoneLink className={styles.navCta} location="header_nav" phone={PHONE}>
              <PhoneIcon size={16} />
              전화 문의
            </PhoneLink>
          </nav>

          {/* 햄버거 */}
          <button
            className={`${styles.hamburger} ${mobileOpen ? styles.open : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* 모바일 메뉴 드로어 */}
      {mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}
      <div className={`${styles.drawer} ${mobileOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.drawerHeader}>
          <span className={styles.drawerTitle}>효봉기업 임대</span>
          <button className={styles.closeBtn} onClick={() => setMobileOpen(false)} aria-label="닫기">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <nav className={styles.drawerNav}>
          <Link
            href="/"
            className={`${styles.drawerLink} ${pathname === '/' ? styles.drawerLinkActive : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            건물 선택 (홈)
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </Link>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.drawerLink} ${pathname === item.href ? styles.drawerLinkActive : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>
          ))}
        </nav>

        <PhoneLink className={styles.drawerCta} location="header_drawer" phone={PHONE}>
          <PhoneIcon size={16} />
          {PHONE} 전화 문의
        </PhoneLink>
      </div>
    </>
  )
}
