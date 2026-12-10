'use client'

import { track } from '@vercel/analytics'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { getBuildingName, trackKakaoClick } from '@/lib/analytics'
import { KAKAO_CHAT_LINK } from '@/config/contact'

interface KakaoChatLinkProps {
  className?: string
  location: string
  building?: string
  children: ReactNode
}

/** 카카오톡 채널 1:1 상담 링크. 상담 URL이 설정되지 않았으면 아무것도 렌더링하지 않습니다. */
export default function KakaoChatLink({ className, location, building, children }: KakaoChatLinkProps) {
  const pathname = usePathname()
  if (!KAKAO_CHAT_LINK) return null

  const handleClick = () => {
    track('카카오톡 상담 클릭', { 위치: location })
    trackKakaoClick({
      pagePath: pathname,
      clickLocation: location,
      buildingName: building ?? getBuildingName(pathname),
    })
  }

  return (
    <a
      href={KAKAO_CHAT_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={handleClick}
    >
      {children}
    </a>
  )
}

/** 카카오톡 말풍선 아이콘 */
export function KakaoIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3C6.48 3 2 6.58 2 11c0 2.83 1.88 5.32 4.71 6.73-.2.74-.75 2.73-.86 3.15-.13.52.19.51.4.37.17-.11 2.62-1.78 3.68-2.5.67.1 1.36.15 2.07.15 5.52 0 10-3.58 10-8S17.52 3 12 3z" />
    </svg>
  )
}
