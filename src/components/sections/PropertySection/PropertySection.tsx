import PropertyImageCarousel from './PropertyImageCarousel'
import TodayDate from '@/components/TodayDate'
import PhoneLink from '@/components/PhoneLink/PhoneLink'
import PhoneIcon from '@/components/PhoneIcon'
import UnitJumpLink from '@/components/UnitJumpLink/UnitJumpLink'
import { CONTACT_PHONE } from '@/config/contact'
import type { Property } from '@/lib/vacancy-types'
import styles from './PropertySection.module.scss'

export type { Property }

interface Props {
  label: string
  title: string
  description: string
  /** 사진 대체 텍스트 앞부분 (예: '서초동 효봉8빌딩') */
  altPrefix: string
  properties: Property[]
  /** GA4 click_location: 호실 카드 문의 버튼 */
  cardLocation: string
  /** GA4 click_location: 목록 위 전화 안내 (없으면 표시 안 함) */
  noticeLocation?: string
}

const statusText = (p: Property) => p.urgency.replace('✔ ', '') || '즉시 입주 가능'

const Status = ({ p }: { p: Property }) => (
  <span className={`${styles.status} ${p.upcoming ? styles.statusUpcoming : ''}`}>{statusText(p)}</span>
)

// 공실 데이터는 관리자 페이지(/admin)에서 수정하며, 건물 페이지가 조회해 properties로 전달합니다.
export default function PropertySection({
  label, title, description, altPrefix, properties, cardLocation, noticeLocation,
}: Props) {
  return (
    <section id="property" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.label}>{label}</span>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.desc}>{description}</p>
          </div>
          <div className={styles.notice}>
            <p>가격 및 조건은 협의 가능합니다.</p>
            <p><TodayDate /></p>
            {noticeLocation && (
              <PhoneLink className={styles.noticePhone} location={noticeLocation}>
                공실 문의 {CONTACT_PHONE}
              </PhoneLink>
            )}
          </div>
        </div>

        {/* 호실이 여러 개일 때 조건을 한눈에 비교하는 표 */}
        {properties.length > 1 && (
          <table className={styles.compare}>
            <caption className={styles.srOnly}>호실별 임대 조건 비교</caption>
            <thead>
              <tr>
                <th scope="col">호실</th>
                <th scope="col">임대 / 실 평수</th>
                <th scope="col" className={styles.wide}>보증금</th>
                <th scope="col">월 임대료</th>
                <th scope="col" className={styles.wide}>관리비</th>
                <th scope="col" className={styles.wide}>입주</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((p) => (
                <tr key={p.id}>
                  <th scope="row">
                    <UnitJumpLink targetId={`unit-${p.id}`} className={styles.jump}>{p.floor}</UnitJumpLink>
                  </th>
                  <td>{p.area.contract}평 / {p.area.actual}평</td>
                  <td className={styles.wide}>{p.deposit}</td>
                  <td>{p.rent}</td>
                  <td className={styles.wide}>{p.maintenance}</td>
                  <td className={styles.wide}><Status p={p} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {properties.length === 0 && (
          <p className={styles.empty}>현재 안내 중인 공실이 없습니다. 공실 예정 일정은 전화로 문의해 주세요.</p>
        )}

        <div className={styles.list}>
          {properties.map((p) => (
            <article key={p.id} id={`unit-${p.id}`} className={styles.card}>
              <div className={styles.media}>
                <PropertyImageCarousel images={p.images} alt={`${altPrefix} ${p.floor} 사무실 사진`} />
              </div>

              <div className={styles.body}>
                <div className={styles.cardHead}>
                  <h3 className={styles.floor}>{p.floor}</h3>
                  <Status p={p} />
                </div>
                <p className={styles.summary}>{p.summary}</p>

                <dl className={styles.price}>
                  <div className={styles.rent}>
                    <dt>월 임대료</dt>
                    <dd>{p.rent}</dd>
                  </div>
                  <div>
                    <dt>보증금</dt>
                    <dd>{p.deposit}</dd>
                  </div>
                  <div>
                    <dt>관리비</dt>
                    <dd>{p.maintenance}</dd>
                  </div>
                </dl>

                <dl className={styles.specs}>
                  <div>
                    <dt>임대 평수</dt>
                    <dd>{p.area.contract}평</dd>
                  </div>
                  <div>
                    <dt>실 평수</dt>
                    <dd>{p.area.actual}평</dd>
                  </div>
                  {p.detailSpecs.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                {p.tags.length > 0 && (
                  <ul className={styles.tags}>
                    {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                )}

                <PhoneLink className={styles.cta} location={cardLocation} phone={CONTACT_PHONE} unit={p.floor}>
                  <PhoneIcon />
                  문의하기 · {CONTACT_PHONE}
                </PhoneLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
