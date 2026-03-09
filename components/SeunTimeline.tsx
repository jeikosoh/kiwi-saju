'use client';

import { useState } from 'react';
import type { SeunItem } from '@/lib/saju/ISajuEngine';
import { OHAENG_COLORS } from '@/lib/saju/constants';

interface Props {
    seun: SeunItem[];
    currentYear: number;
}

export default function SeunTimeline({ seun, currentYear }: Props) {
    // 올해 연도를 기본 선택값으로 지정 (없으면 0번째)
    const initialIndex = seun.findIndex(s => s.year === currentYear);
    const [selectedIndex, setSelectedIndex] = useState(initialIndex >= 0 ? initialIndex : 0);

    const ss = seun[selectedIndex];

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <h2 className="section-title">연도별 운세</h2>
                <p className="section-subtitle">해마다 어떤 기운이 흐르는지 살펴봐요</p>
            </div>

            {/* 타임라인 가로 스크롤 */}
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '16px', marginBottom: '16px' }}>
                {seun.map((s, i) => {
                    const isSelected = i === selectedIndex;
                    const isCurrent = s.year === currentYear;

                    return (
                        <div
                            key={s.year}
                            onClick={() => setSelectedIndex(i)}
                            style={{
                                flexShrink: 0,
                                minWidth: '80px',
                                borderRadius: '12px',
                                padding: '12px 8px',
                                textAlign: 'center',
                                background: isSelected ? 'var(--purple-12)' : (isCurrent ? 'rgba(124,58,237,0.08)' : 'var(--white-03)'),
                                border: `2px solid ${isSelected ? 'rgba(124,58,237,0.5)' : (isCurrent ? 'rgba(124,58,237,0.3)' : 'var(--border)')}`,
                                boxShadow: isSelected ? '0 0 15px rgba(124,58,237,0.2)' : 'none',
                                cursor: 'pointer',
                                transition: 'all 200ms ease',
                            }}
                        >
                            <div style={{ fontSize: '10px', color: (isSelected || isCurrent) ? '#BEF264' : 'var(--text-muted)', fontFamily: 'monospace', marginBottom: '6px' }}>
                                {s.year}년
                            </div>
                            <div style={{
                                fontFamily: 'Noto Serif KR, serif', fontSize: '22px', fontWeight: 900,
                                color: (isSelected || isCurrent) ? '#BEF264' : 'var(--text-primary)', lineHeight: 1
                            }}>
                                {s.combined}
                            </div>
                            {isCurrent && (
                                <div style={{ fontSize: '10px', color: '#BEF264', fontWeight: 700, marginTop: '6px' }}>올해</div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* 선택된 세운 해설 패널 */}
            {ss && (
                <div style={{
                    padding: '20px',
                    borderRadius: '16px',
                    background: 'var(--bg-card-2)',
                    border: '1px solid var(--border)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#BEF264' }}>
                            {ss.year}년 ({ss.combined}년) 운세 풀이
                        </h3>
                        {ss.year === currentYear && <span className="badge badge-kiwi">올해 진행 중</span>}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {/* 천간 */}
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '10px',
                                background: 'rgba(255,255,255,0.05)', border: `1px solid ${OHAENG_COLORS[ss.stemOhaeng || ''] || 'var(--border)'}`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: 'Noto Serif KR, serif', fontSize: '20px', fontWeight: 900,
                                color: OHAENG_COLORS[ss.stemOhaeng || ''] || 'var(--text-primary)', flexShrink: 0
                            }}>
                                {ss.heavenlyStem}
                            </div>
                            <div>
                                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                                    <strong style={{ color: 'var(--text-primary)' }}>올해의 외적 기운</strong>
                                </div>
                                <div style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                                    {ss.stemSibsin}의 해로, {ss.stemSibsin === '비겁' ? '자신감이 상승하고 사람들과의 관계, 경쟁과 협력이 화두가 되는 해입니다.' :
                                        ss.stemSibsin === '식상' ? '새로운 시도, 창작, 자기표현이 활발해지고 바빠지는 해입니다.' :
                                            ss.stemSibsin === '재성' ? '금전, 일거리, 목표 달성에 대한 관심이 높아지고 결실을 추구하는 해입니다.' :
                                                ss.stemSibsin === '관성' ? '조직 내 변화, 승진, 명예, 또는 피할 수 없는 책임과 규율이 두드러지는 해입니다.' :
                                                    ss.stemSibsin === '인성' ? '학업, 문서, 계약, 윗사람의 혜택이나 내면을 채우는 사색의 시간이 되는 해입니다.' :
                                                        '새로운 한 해의 기운이 맴도는 해입니다.'}
                                </div>
                            </div>
                        </div>

                        {/* 지지 */}
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '10px',
                                background: 'rgba(255,255,255,0.05)', border: `1px solid ${OHAENG_COLORS[ss.branchOhaeng || ''] || 'var(--border)'}`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: 'Noto Serif KR, serif', fontSize: '20px', fontWeight: 900,
                                color: OHAENG_COLORS[ss.branchOhaeng || ''] || 'var(--text-primary)', flexShrink: 0
                            }}>
                                {ss.earthlyBranch}
                            </div>
                            <div>
                                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                                    <strong style={{ color: 'var(--text-primary)' }}>올해의 내적 결실</strong>
                                </div>
                                <div style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                                    {ss.branchSibsin}의 환경이 현실로 나타나, {ss.branchSibsin === '비겁' ? '도움을 받거나 무리에서 독립적인 스탠스를 취해야 하는 상황이 빈번해집니다.' :
                                        ss.branchSibsin === '식상' ? '의식주의 풍요로움이나 활동 반경의 확대, 개인적인 즐거움을 찾는 일들이 생겨납니다.' :
                                            ss.branchSibsin === '재성' ? '실제 주머니 사정이 변동되거나 투자, 이권 등의 경제적 테마 중심의 사건이 잦습니다.' :
                                                ss.branchSibsin === '관성' ? '규칙, 자격, 직장의 변동사항이 생기거나 감투를 쓰는 등 사회적 프레임이 정리됩니다.' :
                                                    ss.branchSibsin === '인성' ? '권역권 획득, 문서 관련 계약이나 주변 귀인의 실질적 원조 등으로 내실을 다지게 됩니다.' :
                                                        '현실적 변화가 이루어지는 한 해가 될 것입니다.'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
