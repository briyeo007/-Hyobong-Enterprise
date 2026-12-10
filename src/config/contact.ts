// ───────── 상담 버튼 설정 (화면 하단 고정 전화·카카오톡 버튼) ─────────
//
// [카카오톡 상담 켜기]
//   1) 카카오톡 채널 개설 후 '1:1 채팅' 사용 설정
//   2) 채팅 URL(예: https://pf.kakao.com/_xxxxxx/chat)을 아래 KAKAO_CHAT_URL에 입력
//      또는 Vercel 환경변수 NEXT_PUBLIC_KAKAO_CHAT_URL 에 입력 (환경변수가 우선)
//   3) 다시 배포하면 버튼이 나타납니다.
//
// [잠시 끄기]   KAKAO_ENABLED = false  (URL은 그대로 두어도 됨)
// [완전히 삭제] src/components/KakaoChatLink 폴더 삭제 후
//               src/components/FloatingButtons/FloatingButtons.tsx 에서 Kakao 관련 줄 삭제
//
// URL이 비어 있거나 카카오 주소(https://*.kakao.com)가 아니면 버튼은 표시되지 않습니다.

export const CONTACT_PHONE = '02-3473-6651'

export const KAKAO_ENABLED = true
const KAKAO_CHAT_URL = 'https://pf.kakao.com/_xmxhxaxmX/chat' // 효봉기업 공식 카카오톡 채널 1:1 채팅

function validKakaoUrl(raw: string | undefined): string | null {
  const url = raw?.trim()
  if (!url) return null
  try {
    const u = new URL(url)
    const okHost = u.hostname === 'kakao.com' || u.hostname.endsWith('.kakao.com')
    return u.protocol === 'https:' && okHost ? u.toString() : null
  } catch {
    return null
  }
}

/** 표시할 카카오톡 상담 URL. null 이면 버튼을 완전히 숨김 */
export const KAKAO_CHAT_LINK: string | null = KAKAO_ENABLED
  ? validKakaoUrl(process.env.NEXT_PUBLIC_KAKAO_CHAT_URL || KAKAO_CHAT_URL)
  : null
