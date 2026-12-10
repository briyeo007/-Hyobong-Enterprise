'use client'

import { usePathname } from 'next/navigation'
import PhoneLink from '@/components/PhoneLink/PhoneLink'
import KakaoChatLink, { KakaoIcon } from '@/components/KakaoChatLink/KakaoChatLink'
import { CONTACT_PHONE, KAKAO_CHAT_LINK } from '@/config/contact'
import styles from './FloatingButtons.module.scss'

/**
 * 화면 하단 고정 상담 버튼 (루트 레이아웃에서 모든 공개 페이지에 공통 적용)
 * - PC: 오른쪽 하단에 세로로 배치
 * - 모바일: 하단 바에 전화·카카오톡 버튼 나란히 배치 (카카오 URL 미설정 시 전화 버튼만 전체 폭)
 * - 관리자 페이지(/admin)에서는 표시하지 않음
 */
export default function FloatingButtons() {
  const pathname = usePathname()
  if (pathname?.startsWith('/admin')) return null

  const hasKakao = !!KAKAO_CHAT_LINK

  return (
    <>
      {/* 모바일 하단 바 높이만큼 여백을 확보해 푸터 등 기존 콘텐츠를 가리지 않도록 함 */}
      <div className={styles.spacer} aria-hidden="true" />

      <div className={`${styles.wrap} ${hasKakao ? styles.withKakao : ''}`} role="group" aria-label="상담 문의">
        {hasKakao && (
          <KakaoChatLink className={`${styles.btn} ${styles.kakaoBtn}`} location="floating_button">
            <KakaoIcon />
            <span className={styles.label}>카카오톡 상담</span>
          </KakaoChatLink>
        )}
        <PhoneLink className={`${styles.btn} ${styles.phoneBtn}`} location="floating_button" phone={CONTACT_PHONE}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
          </svg>
          <span className={styles.mobileLabel}>전화 문의</span>
          <span className={styles.label}>{CONTACT_PHONE}</span>
        </PhoneLink>
      </div>
    </>
  )
}
