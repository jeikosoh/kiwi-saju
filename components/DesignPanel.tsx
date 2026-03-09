'use client';

import { useState, useEffect } from 'react';

// ─── 수정 가능한 디자인 변수 정의 ─────────────────────
interface DesignVars {
    bgPage: string;
    bgCard: string;
    purple: string;
    gold: string;
    clrWood: string;
    clrFire: string;
    clrEarth: string;
    clrMetal: string;
    clrWater: string;
    textPrimary: string;
    textSecondary: string;
    borderRadius: number;
    cardPadding: number;
    fontSize: number;
}

const DEFAULT: DesignVars = {
    bgPage: '#0A0A0F',
    bgCard: '#13131A',
    purple: '#84CC16',
    gold: '#CA8A04',
    clrWood: '#22C55E',
    clrFire: '#EF4444',
    clrEarth: '#F59E0B',
    clrMetal: '#94A3B8',
    clrWater: '#3B82F6',
    textPrimary: '#F1F5F9',
    textSecondary: '#94A3B8',
    borderRadius: 20,
    cardPadding: 28,
    fontSize: 15,
};

// CSS 변수 주입 함수
function applyCssVars(vars: DesignVars) {
    const root = document.documentElement;
    root.style.setProperty('--bg-page', vars.bgPage);
    root.style.setProperty('--bg-card', vars.bgCard);
    root.style.setProperty('--purple', vars.purple);
    root.style.setProperty('--gold', vars.gold);
    root.style.setProperty('--clr-wood', vars.clrWood);
    root.style.setProperty('--clr-fire', vars.clrFire);
    root.style.setProperty('--clr-earth', vars.clrEarth);
    root.style.setProperty('--clr-metal', vars.clrMetal);
    root.style.setProperty('--clr-water', vars.clrWater);
    root.style.setProperty('--text-primary', vars.textPrimary);
    root.style.setProperty('--text-secondary', vars.textSecondary);
    // card 전체에 border-radius 반영
    const style = document.getElementById('design-panel-inject') || document.createElement('style');
    style.id = 'design-panel-inject';
    style.textContent = `
    .card, .card-kiwi, .card-gold, .card-elevated { border-radius: ${vars.borderRadius}px !important; }
    body { font-size: ${vars.fontSize}px !important; }
  `;
    if (!style.parentNode) document.head.appendChild(style);
}

// ─── 컨트롤 렌더 헬퍼 ─────────────────────────────────
function ColorControl({
    label, value, onChange,
}: { label: string; value: string; onChange: (v: string) => void }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <label style={{ fontSize: '12px', color: '#94A3B8', fontWeight: 500, flex: 1 }}>{label}</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                    type="color"
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    style={{ width: 32, height: 32, borderRadius: '6px', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', background: 'none', padding: 0 }}
                />
                <span style={{ fontSize: '11px', color: '#475569', fontFamily: 'monospace', width: '72px' }}>{value}</span>
            </div>
        </div>
    );
}

function SliderControl({
    label, value, min, max, unit, onChange,
}: { label: string; value: number; min: number; max: number; unit: string; onChange: (v: number) => void }) {
    return (
        <div style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '12px', color: '#94A3B8', fontWeight: 500 }}>{label}</label>
                <span style={{ fontSize: '12px', color: '#84CC16', fontFamily: 'monospace', fontWeight: 700 }}>{value}{unit}</span>
            </div>
            <input
                type="range"
                min={min} max={max}
                value={value}
                onChange={e => onChange(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#84CC16', cursor: 'pointer' }}
            />
        </div>
    );
}

// ─── 메인 컴포넌트 ─────────────────────────────────────
export default function DesignPanel() {
    const [isOpen, setIsOpen] = useState(false);
    const [vars, setVars] = useState<DesignVars>(DEFAULT);
    const [section, setSection] = useState<'colors' | 'typography' | 'layout'>('colors');

    // 변수 변경 시 즉시 CSS 반영
    useEffect(() => { applyCssVars(vars); }, [vars]);

    const update = <K extends keyof DesignVars>(key: K, value: DesignVars[K]) =>
        setVars(prev => ({ ...prev, [key]: value }));

    const reset = () => setVars(DEFAULT);

    const copyCSS = () => {
        const css = `
:root {
  --bg-page: ${vars.bgPage};
  --bg-card: ${vars.bgCard};
  --purple: ${vars.purple};
  --gold: ${vars.gold};
  --clr-wood: ${vars.clrWood};
  --clr-fire: ${vars.clrFire};
  --clr-earth: ${vars.clrEarth};
  --clr-metal: ${vars.clrMetal};
  --clr-water: ${vars.clrWater};
  --text-primary: ${vars.textPrimary};
  --text-secondary: ${vars.textSecondary};
}`.trim();
        navigator.clipboard.writeText(css).then(() => alert('CSS 변수가 복사됐어요!'));
    };

    const panelW = 'min(260px, 80vw)';

    return (
        <>
            {/* ── 토글 버튼 ─────────────────────────────── */}
            <button
                onClick={() => setIsOpen(p => !p)}
                title="디자인 편집 패널"
                style={{
                    position: 'fixed',
                    bottom: '24px',
                    right: isOpen ? `calc(${panelW} + 16px)` : '16px',
                    zIndex: 9990,
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: '#84CC16',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 20px rgba(124,58,237,0.4)',
                    transition: 'right 300ms ease',
                    color: '#fff',
                }}
            >
                {/* palette icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="13.5" cy="6.5" r="1.5" /><circle cx="17.5" cy="10.5" r="1.5" />
                    <circle cx="8.5" cy="7.5" r="1.5" /><circle cx="6.5" cy="12.5" r="1.5" />
                    <path d="M12 2C6.5 2 2 6.5 2 12a10 10 0 0 0 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
                </svg>
            </button>

            {/* ── 사이드 패널 ───────────────────────────── */}
            <div
                style={{
                    position: 'fixed',
                    top: 0,
                    right: isOpen ? 0 : `calc(-1 * (${panelW}) - 4px)`,
                    width: panelW,
                    height: '100dvh',
                    background: '#0D0D16',
                    borderLeft: '1px solid rgba(124,58,237,0.25)',
                    zIndex: 9980,
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'right 300ms ease',
                    fontFamily: 'Noto Sans KR, sans-serif',
                    overflow: 'hidden',
                }}
            >
                {/* 헤더 */}
                <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: '#F1F5F9' }}>디자인 편집</div>
                        <div style={{ fontSize: '10px', color: '#475569', marginTop: '2px' }}>실시간으로 스타일이 반영돼요</div>
                    </div>
                    <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B', padding: '4px', borderRadius: '6px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                </div>

                {/* 탭 */}
                <div style={{ display: 'flex', gap: '4px', padding: '10px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    {(['colors', 'typography', 'layout'] as const).map(t => (
                        <button key={t} onClick={() => setSection(t)} style={{
                            flex: 1, padding: '6px 2px', borderRadius: '6px', fontSize: '10px', fontWeight: 700,
                            border: 'none', cursor: 'pointer',
                            background: section === t ? 'rgba(124,58,237,0.25)' : 'transparent',
                            color: section === t ? '#BEF264' : '#475569',
                            transition: '200ms',
                            fontFamily: 'Noto Sans KR, sans-serif',
                        }}>
                            {t === 'colors' ? '색상' : t === 'typography' ? '폰트' : '레이아웃'}
                        </button>
                    ))}
                </div>

                {/* 콘텐츠 */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px' }}>

                    {section === 'colors' && (
                        <>
                            <div style={{ fontSize: '10px', color: '#475569', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>배경</div>
                            <ColorControl label="페이지 배경" value={vars.bgPage} onChange={v => update('bgPage', v)} />
                            <ColorControl label="카드 배경" value={vars.bgCard} onChange={v => update('bgCard', v)} />

                            <div style={{ fontSize: '10px', color: '#475569', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px', marginTop: '16px' }}>브랜드 색상</div>
                            <ColorControl label="퍼플 (포인트)" value={vars.purple} onChange={v => update('purple', v)} />
                            <ColorControl label="골드 (강조)" value={vars.gold} onChange={v => update('gold', v)} />

                            <div style={{ fontSize: '10px', color: '#475569', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px', marginTop: '16px' }}>텍스트</div>
                            <ColorControl label="기본 텍스트" value={vars.textPrimary} onChange={v => update('textPrimary', v)} />
                            <ColorControl label="보조 텍스트" value={vars.textSecondary} onChange={v => update('textSecondary', v)} />

                            <div style={{ fontSize: '10px', color: '#475569', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px', marginTop: '16px' }}>오행 색상</div>
                            <ColorControl label="목 (나무)" value={vars.clrWood} onChange={v => update('clrWood', v)} />
                            <ColorControl label="화 (불)" value={vars.clrFire} onChange={v => update('clrFire', v)} />
                            <ColorControl label="토 (흙)" value={vars.clrEarth} onChange={v => update('clrEarth', v)} />
                            <ColorControl label="금 (쇠)" value={vars.clrMetal} onChange={v => update('clrMetal', v)} />
                            <ColorControl label="수 (물)" value={vars.clrWater} onChange={v => update('clrWater', v)} />
                        </>
                    )}

                    {section === 'typography' && (
                        <>
                            <div style={{ fontSize: '10px', color: '#475569', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>폰트 크기</div>
                            <SliderControl label="기본 폰트 크기" value={vars.fontSize} min={12} max={20} unit="px" onChange={v => update('fontSize', v)} />

                            <div style={{ marginTop: '20px', padding: '14px', borderRadius: '10px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)' }}>
                                <div style={{ fontSize: '11px', color: '#BEF264', fontWeight: 700, marginBottom: '8px' }}>현재 폰트</div>
                                <div style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.7 }}>
                                    제목: Noto Serif KR<br />
                                    본문: Noto Sans KR
                                </div>
                            </div>
                        </>
                    )}

                    {section === 'layout' && (
                        <>
                            <div style={{ fontSize: '10px', color: '#475569', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>카드 설정</div>
                            <SliderControl label="모서리 둥글기" value={vars.borderRadius} min={4} max={32} unit="px" onChange={v => update('borderRadius', v)} />
                            <SliderControl label="카드 내부 여백" value={vars.cardPadding} min={12} max={48} unit="px" onChange={v => update('cardPadding', v)} />
                        </>
                    )}

                </div>

                {/* 하단 버튼 */}
                <div style={{ padding: '12px 14px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '8px' }}>
                    <button onClick={reset} style={{ flex: 1, padding: '9px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#94A3B8', fontFamily: 'Noto Sans KR, sans-serif' }}>
                        초기화
                    </button>
                    <button onClick={copyCSS} style={{ flex: 1, padding: '9px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', background: '#84CC16', border: 'none', color: '#fff', fontFamily: 'Noto Sans KR, sans-serif' }}>
                        CSS 복사
                    </button>
                </div>
            </div>
        </>
    );
}
