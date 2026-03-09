'use client';

import type { SajuPillars } from '@/lib/saju/ISajuEngine';

const OHAENG_COLORS: Record<string, string> = {
    목: 'var(--clr-wood)',
    화: 'var(--clr-fire)',
    토: 'var(--clr-earth)',
    금: 'var(--clr-metal)',
    수: 'var(--clr-water)',
};

const STEM_KO: Record<string, { short: string; element: string; desc: string }> = {
    甲: { short: '갑', element: '목', desc: '큰 나무' },
    乙: { short: '을', element: '목', desc: '풀, 덩굴' },
    丙: { short: '병', element: '화', desc: '태양' },
    丁: { short: '정', element: '화', desc: '촛불' },
    戊: { short: '무', element: '토', desc: '큰 산' },
    己: { short: '기', element: '토', desc: '전답' },
    庚: { short: '경', element: '금', desc: '바위/광석' },
    辛: { short: '신', element: '금', desc: '보석/칼' },
    壬: { short: '임', element: '수', desc: '큰 강' },
    癸: { short: '계', element: '수', desc: '빗물/이슬' },
};

const BRANCH_KO: Record<string, { short: string; zodiac: string }> = {
    子: { short: '자', zodiac: '쥐' },
    丑: { short: '축', zodiac: '소' },
    寅: { short: '인', zodiac: '호랑이' },
    卯: { short: '묘', zodiac: '토끼' },
    辰: { short: '진', zodiac: '용' },
    巳: { short: '사', zodiac: '뱀' },
    午: { short: '오', zodiac: '말' },
    未: { short: '미', zodiac: '양' },
    申: { short: '신', zodiac: '원숭이' },
    酉: { short: '유', zodiac: '닭' },
    戌: { short: '술', zodiac: '개' },
    亥: { short: '해', zodiac: '돼지' },
};

const PILLAR_INFO = [
    { key: 'year', label: '년주', desc: '조상 · 사회성' },
    { key: 'month', label: '월주', desc: '부모 · 직업' },
    { key: 'day', label: '일주', desc: '나 · 배우자', isDay: true },
    { key: 'hour', label: '시주', desc: '자녀 · 미래' },
];

interface Props { pillars: SajuPillars; }

export default function SajuCard({ pillars }: Props) {
    const pillarData = [pillars.year, pillars.month, pillars.day, pillars.hour];

    return (
        <div>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <h2 className="section-title">나의 사주팔자</h2>
                <p className="section-subtitle">생년월일시에서 뽑아낸 여덟 글자 — 나의 운명 코드</p>
            </div>

            {/* Pillars grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                {PILLAR_INFO.map(({ key, label, desc, isDay }, i) => {
                    const pillar = pillarData[i];
                    const stemInfo = pillar ? STEM_KO[pillar.heavenlyStem] : null;
                    const branchInfo = pillar ? BRANCH_KO[pillar.earthlyBranch] : null;
                    const color = pillar ? (OHAENG_COLORS[pillar.element] ?? '#888') : '#334155';

                    return (
                        <div key={key}>
                            {/* Column label */}
                            <div style={{ textAlign: 'center', marginBottom: '8px' }}>
                                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
                                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{desc}</div>
                            </div>

                            {pillar ? (
                                <>
                                    {/* Heavenly Stem 천간 */}
                                    <div style={{
                                        borderRadius: '14px',
                                        padding: '16px 8px',
                                        textAlign: 'center',
                                        background: `${color}14`,
                                        border: `2px solid ${color}40`,
                                        boxShadow: isDay ? `0 0 20px ${color}30` : 'none',
                                        marginBottom: '8px',
                                        position: 'relative',
                                    }}>
                                        {isDay && (
                                            <div style={{
                                                position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)',
                                                fontSize: '10px', fontWeight: 700, background: 'var(--purple)', color: '#fff',
                                                padding: '2px 10px', borderRadius: '99px',
                                            }}>나</div>
                                        )}
                                        <div style={{ fontFamily: 'Noto Serif KR, serif', fontSize: 'clamp(24px, 6vw, 36px)', fontWeight: 900, color, lineHeight: 1, marginBottom: '6px', whiteSpace: 'nowrap' }}>
                                            {pillar.heavenlyStem}
                                        </div>
                                        <div style={{ fontSize: '12px', fontWeight: 600, color }}>
                                            {stemInfo?.short}
                                        </div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '3px' }}>
                                            {stemInfo?.desc}
                                        </div>
                                    </div>

                                    {/* Earthly Branch 지지 */}
                                    <div style={{
                                        borderRadius: '14px',
                                        padding: '14px 8px',
                                        textAlign: 'center',
                                        background: 'rgba(255,255,255,0.04)',
                                        border: '1px solid var(--border)',
                                        marginBottom: '8px',
                                    }}>
                                        <div style={{ fontFamily: 'Noto Serif KR, serif', fontSize: 'clamp(20px, 5vw, 30px)', fontWeight: 900, color: 'var(--text-primary)', lineHeight: 1, marginBottom: '6px', whiteSpace: 'nowrap' }}>
                                            {pillar.earthlyBranch}
                                        </div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                                            {branchInfo?.short}
                                        </div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>
                                            {branchInfo?.zodiac}띠
                                        </div>
                                    </div>

                                    {/* Element badge */}
                                    <div style={{ textAlign: 'center' }}>
                                        <span style={{ fontSize: '11px', color, fontWeight: 600 }}>
                                            {pillar.element} / {pillar.yinYang}
                                        </span>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div style={{ borderRadius: '14px', padding: '16px 8px', textAlign: 'center', background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--border)', marginBottom: '8px' }}>
                                        <div style={{ fontSize: '28px', color: 'var(--text-muted)', lineHeight: 1, marginBottom: '6px' }}>?</div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>미상</div>
                                    </div>
                                    <div style={{ borderRadius: '14px', padding: '14px 8px', textAlign: 'center', background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--border)', marginBottom: '8px' }}>
                                        <div style={{ fontSize: '24px', color: 'var(--text-muted)', lineHeight: 1 }}>?</div>
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Tip */}
            {!pillars.hour && (
                <div style={{ marginTop: '20px', padding: '12px 16px', borderRadius: '10px', background: 'rgba(202,138,4,0.08)', border: '1px solid rgba(202,138,4,0.2)', textAlign: 'center' }}>
                    <p style={{ fontSize: '13px', color: '#FDE68A', lineHeight: 1.6 }}>
                        태어난 시각을 알면 시주까지 포함한 완전한 사주를 볼 수 있어요
                    </p>
                </div>
            )}
        </div>
    );
}
