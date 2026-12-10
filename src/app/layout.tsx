import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { GA_MEASUREMENT_ID } from '@/lib/analytics'
import FloatingButtons from '@/components/FloatingButtons/FloatingButtons'
import { SITE_URL as BASE_URL, SITE_NAME, PHONE_INTL, jsonLdString } from '@/lib/seo'
import './globals.scss'

const OG_IMAGE = '/images/building/KakaoTalk_20260417_164505696.jpg'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: '효봉기업 | 서초동·양재역·안양 사무실 임대 공실 안내',
  description: '효봉기업이 직접 임대하는 건물 3곳의 공실 안내. 서초동 남부터미널역 효봉8빌딩, 양재역 효봉기업 빌딩, 안양 비산동 비산효봉 사무실 임대. 문의: 02-3473-6651',
  keywords: ['효봉기업', '서초동 사무실 임대', '양재역 사무실 임대', '안양 사무실 임대', '효봉8빌딩', '효봉기업 빌딩', '비산효봉'],
  applicationName: SITE_NAME,
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: BASE_URL,
    siteName: SITE_NAME,
    title: '효봉기업 | 서초동·양재역·안양 사무실 임대',
    description: '남부터미널역 효봉8빌딩, 양재역 효봉기업 빌딩, 안양 비산효봉 공실 안내. 문의: 02-3473-6651',
    locale: 'ko_KR',
    images: [{ url: OG_IMAGE, alt: '효봉8빌딩 외관' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '효봉기업 | 서초동·양재역·안양 사무실 임대',
    description: '남부터미널역 효봉8빌딩, 양재역 효봉기업 빌딩, 안양 비산효봉 공실 안내. 문의: 02-3473-6651',
    images: [OG_IMAGE],
  },
}

// 사이트 전체 공통 구조화 데이터: 임대인(효봉기업) 정보 + 사이트 이름
const SITE_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: SITE_NAME,
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    telephone: PHONE_INTL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '서운로 20',
      addressLocality: '서초구',
      addressRegion: '서울특별시',
      addressCountry: 'KR',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    name: SITE_NAME,
    url: BASE_URL,
    inLanguage: 'ko-KR',
    publisher: { '@id': `${BASE_URL}/#organization` },
  },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <meta name="naver-site-verification" content="2bd22d4d4301aa66ef7b753371cd34a9cef9e3e4" />
        <meta name="google-site-verification" content="k2vUG4wByx1PSBDuv18F3WGc6AjxQsmpeFThcC15wCw" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css"
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(SITE_JSON_LD) }} />
        {children}
        {/* 하단 고정 전화·카카오톡 상담 버튼 (관리자 페이지에서는 자동으로 숨김) */}
        <FloatingButtons />
        <Analytics />
        <SpeedInsights />
      </body>
      {GA_MEASUREMENT_ID && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
    </html>
  )
}
