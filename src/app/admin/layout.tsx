import type { Metadata, Viewport } from 'next'
import styles from './admin.module.scss'

export const metadata: Metadata = {
  title: '효봉기업 관리자',
  description: null,
  keywords: null,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  // 홈페이지용 canonical·공유 정보가 관리자 화면에 상속되지 않도록 비움
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className={styles.shell}>{children}</div>
}
