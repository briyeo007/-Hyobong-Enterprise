import type { MetadataRoute } from 'next'
import { listForSite } from '@/lib/vacancy-store'
import { BUILDINGS, type VacancyRow } from '@/lib/vacancy-types'
import { SITE_URL } from '@/lib/seo'

// 공실 데이터가 바뀌면 1시간 안에 lastmod에 반영됩니다.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fallback = new Date()
  let rows: VacancyRow[] = []
  try {
    rows = await listForSite()
  } catch {
    // 데이터 조회 실패 시에도 sitemap은 항상 정상 응답
  }

  // 건물별 마지막 공실 수정 시각 (없으면 생성 시각)
  const lastMod = (building?: string) => {
    const times = rows
      .filter((r) => !building || r.building === building)
      .map((r) => (r.updated_at ? Date.parse(r.updated_at) : NaN))
      .filter((t) => !Number.isNaN(t))
    return times.length > 0 ? new Date(Math.max(...times)) : fallback
  }

  return [
    {
      url: SITE_URL,
      lastModified: lastMod(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...BUILDINGS.map((b) => ({
      url: `${SITE_URL}${b.path}`,
      lastModified: lastMod(b.id),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ]
}
