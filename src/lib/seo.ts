// SEO 공통 상수·구조화 데이터(JSON-LD) 헬퍼

export const SITE_URL = 'https://www.hyobongkiup.com'
export const SITE_NAME = '효봉기업'
export const PHONE_DISPLAY = '02-3473-6651'
export const PHONE_INTL = '+82-2-3473-6651'

export const absUrl = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`)

/** 홈 > 건물 페이지 이동 경로 (검색 결과 경로 표시용) */
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: absUrl(path) },
    ],
  }
}

/** JSON-LD를 <script>로 안전하게 출력하기 위한 문자열 ('<' 이스케이프) */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, '\u003c')
