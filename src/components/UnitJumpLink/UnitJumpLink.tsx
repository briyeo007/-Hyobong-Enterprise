'use client'

import type { ReactNode } from 'react'

/** 공실 표에서 해당 호실 카드로 이동. URL(해시)을 바꾸지 않아 GA4 페이지뷰에 영향이 없습니다. */
export default function UnitJumpLink({ targetId, className, children }: { targetId: string; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => document.getElementById(targetId)?.scrollIntoView({ block: 'start' })}
    >
      {children}
    </button>
  )
}
