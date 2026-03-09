'use client';

import { useState } from 'react';
import type { DaeunItem } from '@/lib/saju/ISajuEngine';
import { OHAENG_COLORS } from '@/lib/saju/constants';

interface Props { daeun: DaeunItem[]; }

export default function DaeunTimeline({ daeun }: Props) {
    // 현재 진행 중인 대운을 초기 선택값으로 지정 (없으면 0번째)
    const initialIndex = daeun.findIndex(d => d.isCurrent);
    const [selectedIndex, setSelectedIndex] = useState(initialIndex >= 0 ? initialIndex : 0);

    const sd = daeun[selectedIndex];

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <h2 className="section-title">대운 흐름</h2>
                <p className="section-subtitle">
                    10년마다 바뀌는 큰 운세의 주기예요. 지금 나는 몇 번째 대운에 있을까요?
                </p>
            </div>

            {/* 타임라인 가로 스크롤 */}
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '16px', marginBottom: '16px' }}>
                {daeun.map((d, i) => {
                    const isSelected = i === selectedIndex;
                    const isCurrent = d.isCurrent;

                    return (
                        <div
                            key={i}
                            onClick={() => setSelectedIndex(i)}
                            style={{
                                flexShrink: 0,
                                width: '88px',
                                borderRadius: '14px',
                                padding: '16px 8px',
                                textAlign: 'center',
                                background: isSelected ? 'rgba(124,58,237,0.15)' : 'rgba(255,255,255,0.04)',
                                border: `2px solid ${isSelected ? 'rgba(124,58,237,0.5)' : 'var(--border)'}`,
                                boxShadow: isSelected ? '0 0 20px rgba(124,58,237,0.25)' : 'none',
                                cursor: 'pointer',
                                transition: 'all 200ms',
                            }}
                        >
                            <div style={{ fontSize: '10px', color: isSelected ? '#BEF264' : 'var(--text-muted)', fontWeight: 600, marginBottom: '8px', fontFamily: 'monospace' }}>
                                {d.startAge}–{d.startAge + 9}세
                            </div>
                            <div style={{
                                fontFamily: 'Noto Serif KR, serif', fontSize: '26px', fontWeight: 900,
                                color: OHAENG_COLORS[d.stemOhaeng || ''] || 'var(--text-primary)',
                                lineHeight: 1, marginBottom: '6px'
                            }}>
                                {d.heavenlyStem}
                            </div>
                            <div style={{
                                fontFamily: 'Noto Serif KR, serif', fontSize: '22px', fontWeight: 700,
                                color: OHAENG_COLORS[d.branchOhaeng || ''] || 'var(--text-secondary)',
                                lineHeight: 1, marginBottom: '8px'
                            }}>
                                {d.earthlyBranch}
                            </div>
                            {isCurrent && (
                                <div style={{
                                    fontSize: '10px', fontWeight: 700, color: '#BEF264',
                                    padding: '3px 6px', borderRadius: '6px', background: 'rgba(124,58,237,0.2)'
                                }}>지금</div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* 선택된 대운 해설 패널 */}
            {sd && (
                <div style={{
                    padding: '20px',
                    borderRadius: '16px',
                    background: 'var(--bg-card-2)',
                    border: '1px solid var(--border)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#BEF264' }}>
                            {sd.startAge}세 ~ {sd.startAge + 9}세 대운 풀이
                        </h3>
                        {sd.isCurrent && <span className="badge badge-kiwi">현재 진행 중</span>}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {/* 천간 (겉으로 드러나는 환경/심리) */}
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '10px',
                                background: 'rgba(255,255,255,0.05)', border: `1px solid ${OHAENG_COLORS[sd.stemOhaeng || ''] || 'var(--border)'}`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: 'Noto Serif KR, serif', fontSize: '20px', fontWeight: 900,
                                color: OHAENG_COLORS[sd.stemOhaeng || ''] || 'var(--text-primary)', flexShrink: 0
                            }}>
                                {sd.heavenlyStem}
                            </div>
                            <div>
                                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                                    <strong style={{ color: 'var(--text-primary)' }}>천간의 기운</strong> (사회적 환경 및 심리)
                                </div>
                                <div style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                                    {sd.stemSibsin}의 시기로, {sd.stemSibsin === '비겁' ? '주체성과 독립심이 강해지는 때입니다.' :
                                        sd.stemSibsin === '식상' ? '창의력과 표현력이 왕성해지고 새로운 활동을 시작하기 좋습니다.' :
                                            sd.stemSibsin === '재성' ? '금전적 기회나 결실(결과물)을 맺는 데 관심이 집중되는 시기입니다.' :
                                                sd.stemSibsin === '관성' ? '책임, 규칙, 명예를 중요하게 여기게 되며 새로운 직위/역할이 주어집니다.' :
                                                    sd.stemSibsin === '인성' ? '생각과 학문, 준비와 수용의 시기입니다. 귀인의 도움을 받을 수 있습니다.' :
                                                        '새로운 기운이 들어오는 시기입니다.'}
                                </div>
                            </div>
                        </div>

                        {/* 지지 (실질적 환경/결과) */}
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '10px',
                                background: 'rgba(255,255,255,0.05)', border: `1px solid ${OHAENG_COLORS[sd.branchOhaeng || ''] || 'var(--border)'}`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: 'Noto Serif KR, serif', fontSize: '20px', fontWeight: 900,
                                color: OHAENG_COLORS[sd.branchOhaeng || ''] || 'var(--text-primary)', flexShrink: 0
                            }}>
                                {sd.earthlyBranch}
                            </div>
                            <div>
                                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                                    <strong style={{ color: 'var(--text-primary)' }}>지지의 기운</strong> (실질적 상황 및 결과)
                                </div>
                                <div style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                                    {sd.branchSibsin}의 환경이 조성되어, {sd.branchSibsin === '비겁' ? '주위 사람들과 협력하거나 치열한 경쟁 구도가 형성됩니다.' :
                                        sd.branchSibsin === '식상' ? '의식주가 활발해지고 바쁘게 움직이며 실력을 발휘하게 됩니다.' :
                                            sd.branchSibsin === '재성' ? '실질적인 이익이나 재물이 들어오고 나가는 현장의 흐름을 겪게 됩니다.' :
                                                sd.branchSibsin === '관성' ? '조직 내에서의 자리매김이나 실질적 책임감이 따르는 환경에 놓입니다.' :
                                                    sd.branchSibsin === '인성' ? '내실을 다지고 권리/자격을 취득하며 문서상의 이익이 생기는 든든한 기반이 마련됩니다.' :
                                                        '현실적인 변화와 성장이 따르는 시기입니다.'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
