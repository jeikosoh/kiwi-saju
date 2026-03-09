'use client';

import type { OhaengDistribution } from '@/lib/saju/ISajuEngine';

const OHAENG = [
    { key: '목', hanja: '木', clr: 'var(--clr-wood)', desc: '나무 — 성장, 창의, 따뜻한 에너지' },
    { key: '화', hanja: '火', clr: 'var(--clr-fire)', desc: '불 — 열정, 활력, 사교적 매력' },
    { key: '토', hanja: '土', clr: 'var(--clr-earth)', desc: '흙 — 안정, 신뢰, 중립적 균형' },
    { key: '금', hanja: '金', clr: 'var(--clr-metal)', desc: '쇠 — 의지, 결단, 날카로운 직관' },
    { key: '수', hanja: '水', clr: 'var(--clr-water)', desc: '물 — 지혜, 유연, 풍부한 감수성' },
];

interface Props { ohaeng: OhaengDistribution; }

export default function OhaengChart({ ohaeng }: Props) {
    const total = Object.values(ohaeng).reduce((a, b) => a + b, 0) || 1;
    const max = Math.max(...Object.values(ohaeng));
    type OhaengKey = keyof typeof ohaeng;

    const sorted = [...OHAENG].sort((a, b) => (ohaeng[b.key as OhaengKey] ?? 0) - (ohaeng[a.key as OhaengKey] ?? 0));
    const dominant = sorted[0];
    const lacking = sorted[sorted.length - 1];

    return (
        <div>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <h2 className="section-title">오행 분포</h2>
                <p className="section-subtitle">나무·불·흙·쇠·물 — 다섯 기운이 내 사주에 얼마나 담겼는지</p>
            </div>

            {/* Summary chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginBottom: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '99px', background: `${dominant.clr}18`, border: `1px solid ${dominant.clr}40` }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: dominant.clr, flexShrink: 0, display: 'block' }} />
                    <span style={{ fontSize: '13px', fontWeight: 600, color: dominant.clr }}>{dominant.key}({dominant.hanja}) 기운이 강해요</span>
                </div>
                {(ohaeng[lacking.key as OhaengKey] ?? 0) < 2 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '99px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--text-muted)', flexShrink: 0, display: 'block' }} />
                        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>{lacking.key}({lacking.hanja}) 기운이 부족해요</span>
                    </div>
                )}
            </div>

            {/* Bar chart */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {OHAENG.map(({ key, hanja, clr, desc }) => {
                    const val = ohaeng[key as OhaengKey] ?? 0;
                    const pct = max > 0 ? (val / max) * 100 : 0;
                    return (
                        <div key={key}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                                    <span style={{ fontFamily: 'Noto Serif KR, serif', fontSize: '18px', fontWeight: 700, color: clr }}>{hanja}</span>
                                    <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{key}</span>
                                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{desc}</span>
                                </div>
                                <span style={{ fontSize: '14px', fontWeight: 700, color: clr, fontFamily: 'monospace' }}>{val}개</span>
                            </div>
                            {/* Track */}
                            <div className="progress-track">
                                <div
                                    className="progress-fill"
                                    role="progressbar"
                                    aria-valuenow={val}
                                    aria-valuemin={0}
                                    aria-valuemax={max}
                                    aria-label={`${hanja} 기운 비중`}
                                    style={{ width: `${pct}%`, background: clr, boxShadow: val > 0 ? `0 0 8px ${clr}` : 'none', minWidth: val > 0 ? '8px' : '0' }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
