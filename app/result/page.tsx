'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DOMPurify from 'isomorphic-dompurify';
import { useSajuStore } from '@/stores/saju-store';
import SajuCard from '@/components/SajuCard';
import OhaengChart from '@/components/OhaengChart';
import DaeunTimeline from '@/components/DaeunTimeline';
import SeunTimeline from '@/components/SeunTimeline';
import SibsinCards from '@/components/SibsinCards';
import SajuChatBox from '@/components/SajuChatBox';

const ILGAN_STORY: Record<string, { title: string; story: string; keyword: string }> = {
    甲: { title: '갑목 — 곧게 자라는 큰 나무', story: '하늘을 향해 굳건히 자라는 소나무처럼, 당당한 리더십과 추진력이 넘쳐요. 한 번 결정하면 밀어붙이는 뚝심이 강점이에요.', keyword: '리더십 · 추진력 · 정직' },
    乙: { title: '을목 — 유연한 풀과 덩굴', story: '바람에 흔들려도 부러지지 않는 풀처럼, 뛰어난 적응력과 섬세한 공감 능력을 가졌어요. 상황에 맞게 유연하게 처신해요.', keyword: '유연함 · 공감 · 섬세함' },
    丙: { title: '병화 — 세상을 밝히는 태양', story: '환하게 빛나는 태양처럼 주변을 따뜻하게 밝혀요. 밝고 사교적인 에너지로 사람들을 자연스럽게 끌어당기는 매력이 있어요.', keyword: '밝음 · 사교성 · 열정' },
    丁: { title: '정화 — 은은히 타오르는 촛불', story: '작지만 꺼지지 않는 촛불처럼, 깊은 집중력과 섬세한 감성이 특기예요. 예술적 감각과 세밀한 직관이 뛰어나요.', keyword: '집중력 · 감성 · 예술성' },
    戊: { title: '무토 — 든든한 산', story: '산처럼 묵직하고 안정된 존재예요. 주변 사람에게 든든한 버팀목이 되며, 신뢰와 포용력으로 사람들을 품어요.', keyword: '안정 · 신뢰 · 포용' },
    己: { title: '기토 — 부드러운 전답', story: '만물을 품는 밭흙처럼, 포용력이 크고 현실적이에요. 묵묵히 노력하며 주변을 편안하게 만드는 능력이 있어요.', keyword: '포용 · 현실감 · 성실' },
    庚: { title: '경금 — 단단한 바위와 광석', story: '광산의 원석처럼 단단한 의지와 불굴의 정신을 갖고 있어요. 원칙과 소신이 뚜렷하고 완성도 높은 결과물을 만들어요.', keyword: '의지 · 원칙 · 완벽주의' },
    辛: { title: '신금 — 날카로운 보석과 칼날', story: '보석처럼 날카롭고 아름다운 존재예요. 심미적 감각이 뛰어나고 완벽주의 기질로 어떤 일도 세밀하게 마무리해요.', keyword: '심미안 · 예리함 · 완벽' },
    壬: { title: '임수 — 넓고 깊은 강과 바다', story: '큰 강처럼 넓은 시야와 깊은 지혜를 가졌어요. 유연하게 흐르면서 큰 그림을 보는 능력과 넓은 포용력이 있어요.', keyword: '지혜 · 포용 · 큰 그림' },
    癸: { title: '계수 — 이슬과 빗물', story: '이슬처럼 맑고 섬세한 감수성을 가졌어요. 예리한 직관과 풍부한 감성으로 창의적인 영역에서 두각을 나타내요.', keyword: '직관 · 감수성 · 창의' },
};

// ── 나이 정확 계산 (생일 전/후 고려) ─────────────────
function calcAge(birthYear: number, birthMonth: number, birthDay: number): number {
    const today = new Date();
    let age = today.getFullYear() - birthYear;
    const hasBirthdayPassed =
        today.getMonth() + 1 > birthMonth ||
        (today.getMonth() + 1 === birthMonth && today.getDate() >= birthDay);
    if (!hasBirthdayPassed) age--;
    return age;
}

export default function ResultPage() {
    const router = useRouter();
    const { result, input, aiInterpretation, isCalculating, isInterpreting, error } = useSajuStore();

    useEffect(() => {
        if (!result && !isCalculating) router.push('/');
    }, [result, isCalculating, router]);

    // ── 공유 핸들러 고도화 ─────────────────────────────
    const handleShare = async () => {
        if (!input || !result) return;

        const shareData = {
            title: '만세력 사주 - 나의 운명을 읽다',
            text: `${input.name || '나'}의 사주 명식: ${pillarsStr}\n키위동자가 풀이한 사주 결과를 확인해보세요! 🥝`,
            url: window.location.href,
        };

        // 1. Web Share API 시도 (모바일 등 지원 브라우저)
        if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
            try {
                await navigator.share(shareData);
                return;
            } catch (err) {
                // 사용자가 취소한 경우는 무시
                if (err instanceof Error && err.name === 'AbortError') return;
                console.error('Web Share failed:', err);
            }
        }

        // 2. 클립보드 복사 폴백 (데스크톱 등)
        try {
            await navigator.clipboard.writeText(window.location.href);
            alert('공유 링크가 클립보드에 복사되었습니다! 🥝');
        } catch (err) {
            console.error('Clipboard fallback failed:', err);
            alert('공유에 실패했습니다. 주소창의 링크를 직접 복사해 주세요.');
        }
    };

    if (error) {
        return (
            <main style={{ minHeight: '100dvh', background: 'var(--bg-page)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', padding: '24px', maxWidth: '400px' }}>
                    <div style={{ fontSize: '40px', marginBottom: '16px' }}>⚠️</div>
                    <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>오류가 발생했어요</p>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.6 }}>{error}</p>
                    <button
                        onClick={() => router.push('/')}
                        style={{ padding: '12px 28px', borderRadius: '10px', background: '#84CC16', color: '#fff', border: 'none', fontSize: '15px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Noto Sans KR, sans-serif' }}
                    >
                        처음으로 돌아가기
                    </button>
                </div>
            </main>
        );
    }

    if (isCalculating || !result || !input) {
        return (
            <main style={{ minHeight: '100dvh', background: 'var(--bg-page)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: 48, height: 48, border: '3px solid rgba(132,204,22,0.2)', borderTop: '3px solid #84CC16', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 20px' }} />
                    <p style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>사주를 계산하고 있어요</p>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>만세력 기준으로 정확히 분석 중...</p>
                </div>
            </main>
        );
    }

    // 정확한 나이 계산 (음력인 경우 변환된 양력 날짜 사용)
    const solarDate = result.solarDate ?? { year: input.year, month: input.month, day: input.day };
    const currentAge = calcAge(solarDate.year, solarDate.month, solarDate.day);
    const currentYear = new Date().getFullYear();
    const ilganStory = ILGAN_STORY[result.ilgan];
    const isLunar = input.isLunar && result.solarDate;

    const pillarsStr = [
        result.pillars.year.combined,
        result.pillars.month.combined,
        result.pillars.day.combined,
        result.pillars.hour?.combined ?? '',
    ].join('');

    // ── DOMPurify로 AI 텍스트 XSS 방어 ──────────────────
    function renderAI(raw: string) {
        const html = raw
            .replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary); font-weight: 700;">$1</strong>')
            .replace(/\n\n/g, '</p><p style="margin-top: 16px;">')
            .replace(/\n/g, '<br />');
        const clean = DOMPurify.sanitize(html, {
            ALLOWED_TAGS: ['p', 'strong', 'br', 'em'],
            ALLOWED_ATTR: ['style'],
        });
        return clean;
    }

    return (
        <main style={{ minHeight: '100dvh', background: 'var(--bg-page)', color: 'var(--text-primary)' }}>

            {/* ── Sticky Header ── */}
            <header style={{
                position: 'sticky', top: 0, zIndex: 50,
                padding: '16px 24px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                background: 'rgba(10,10,15,0.85)',
                backdropFilter: 'blur(16px)',
                borderBottom: '1px solid var(--border)',
            }}>
                <button className="btn-ghost" onClick={() => router.push('/')} style={{ cursor: 'pointer' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
                    다시 입력
                </button>
                <span style={{ fontFamily: 'Noto Serif KR, serif', fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)' }}>
                    만세력 사주
                </span>
                <button
                    className="btn-ghost"
                    aria-label="링크 공유"
                    style={{ cursor: 'pointer' }}
                    onClick={handleShare}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><polyline points="16 6 12 2 8 6" /><line x1="12" y1="2" x2="12" y2="15" /></svg>
                    공유
                </button>
            </header>

            {/* ── Hero ── */}
            <section style={{ maxWidth: '680px', margin: '0 auto', padding: '48px 24px 32px', textAlign: 'center' }}>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', letterSpacing: '0.06em', marginBottom: '8px' }}>
                    {input.year}년 {input.month}월 {input.day}일
                    {input.hour !== undefined ? ` · ${input.hour}시` : ''} ·{' '}
                    {input.gender === 'female' ? '여성' : '남성'}
                </p>
                {/* 음력으로 입력됐을 떄 변환 안내 */}
                {isLunar && result.solarDate && (
                    <p style={{ fontSize: '12px', color: 'var(--gold)', marginBottom: '16px' }}>
                        🌙 음력 → 양력 {result.solarDate.year}.{result.solarDate.month}.{result.solarDate.day} 으로 계산됐어요
                    </p>
                )}

                {/* Big 4 pillars */}
                <h1 style={{
                    fontFamily: 'Noto Serif KR, serif',
                    fontSize: 'clamp(2.8rem, 8vw, 4.5rem)',
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    lineHeight: 1,
                    marginBottom: '16px',
                    background: 'linear-gradient(135deg, #F1F5F9, #BEF264)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                }}>
                    {pillarsStr}
                </h1>

                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '32px', padding: '0 12px' }}>
                    ☝️ 오른쪽부터 차례대로 당신이 태어난 <strong>연도(연주), 달(월주), 날(일주), 시간(시주)</strong>을 나타내는 8개의 고유한 글자(사주팔자)입니다.
                </p>

                {/* Ilgan Story + AI 통합 해석 Card */}
                {ilganStory && (
                    <div style={{ textAlign: 'left', borderRadius: '18px', padding: '28px', background: 'var(--purple-08)', border: '1px solid rgba(132,204,22,0.2)', marginBottom: '24px' }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#BEF264', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px' }}>
                            나의 일간 — 나의 본질
                        </div>
                        <div style={{ fontFamily: 'Noto Serif KR, serif', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
                            {result.ilgan} — {ilganStory.title}
                        </div>
                        <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '16px' }}>
                            {ilganStory.story}
                        </p>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '24px' }}>
                            {ilganStory.keyword.split(' · ').map(k => (
                                <span key={k} className="badge badge-kiwi">{k}</span>
                            ))}
                        </div>

                        {/* 구분선 */}
                        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '20px 0' }} />

                        {/* AI 종합 풀이 */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#BEF264', boxShadow: '0 0 8px #BEF264' }} />
                            <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Noto Serif KR, serif' }}>
                                {input.name ? `${input.name}님의 인생총평` : '나의 인생총평'}
                            </h3>
                        </div>

                        {isInterpreting ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0' }}>
                                <div style={{ width: 16, height: 16, border: '2px solid rgba(132,204,22,0.2)', borderTop: '2px solid #BEF264', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>키위동자가 사주를 자세히 풀이하고 있어요...</p>
                            </div>
                        ) : aiInterpretation ? (
                            <div
                                style={{ fontSize: '15px', color: 'var(--text-primary)', lineHeight: 1.9, letterSpacing: '-0.01em' }}
                                dangerouslySetInnerHTML={{ __html: renderAI(aiInterpretation) }}
                            />
                        ) : (
                            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                                통신 오류로 해설을 불러오지 못했어요.
                            </p>
                        )}
                    </div>
                )}

                {/* Quick info row */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span className="badge badge-muted">강도 <strong style={{ color: 'var(--text-primary)', marginLeft: '4px' }}>{result.strength}</strong></span>
                    {result.yongShen && (
                        <span className="badge badge-gold">행운의 기운 <strong style={{ marginLeft: '4px' }}>{result.yongShen}</strong></span>
                    )}
                </div>
            </section>

            {/* ── Content ── */}
            <div style={{ maxWidth: '680px', margin: '0 auto', padding: '0 20px 80px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

                {/* SajuChatBox 마운트 (기존 AI 해석란 대체) */}
                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <SajuChatBox sajuData={result} userName={input.name} />
                </div>

                {/* Saju Pillars */}
                <div className="card" style={{ padding: '28px' }}>
                    <SajuCard pillars={result.pillars} />
                </div>

                {/* Ohaeng */}
                <div className="card" style={{ padding: '28px' }}>
                    <OhaengChart ohaeng={result.ohaeng} />
                </div>

                {/* Sibsin */}
                <div className="card" style={{ padding: '28px' }}>
                    <SibsinCards sibsin={result.sibsin} ilgan={result.ilgan} />
                </div>

                {/* Daeun */}
                {result.daeun.length > 0 && (
                    <div className="card" style={{ padding: '28px' }}>
                        <DaeunTimeline daeun={result.daeun} />
                    </div>
                )}

                {/* Seun */}
                {result.seun.length > 0 && (
                    <div className="card" style={{ padding: '28px' }}>
                        <SeunTimeline seun={result.seun} currentYear={currentYear} />
                    </div>
                )}
            </div>

            {/* Footer */}
            <footer style={{ textAlign: 'center', padding: '24px', borderTop: '1px solid var(--border)', fontSize: '12px', color: 'var(--text-muted)' }}>
                만세력 사주 — 친구들과 함께 즐겨봐요
            </footer>

            {/* Gradient bottom */}
            <div style={{ height: '3px', background: 'linear-gradient(90deg, #84CC16, #CA8A04)' }} />
        </main>
    );
}
