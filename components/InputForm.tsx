'use client';

import { useState, useRef, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSajuStore } from '@/stores/saju-store';
import { DOMESTIC_REGIONS, OVERSEAS_REGIONS, DEFAULT_REGION, type RegionInfo } from '@/lib/saju/regions';

// ─── 데이터 상수 ─────────────────────────────────────
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: CURRENT_YEAR - 1899 }, (_, i) => CURRENT_YEAR - i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
// DAYS는 InputForm 내부에서 useMemo로 동적 계산

const HOURS = [
    { value: '', label: '시간 선택 (선택사항)' },
    { value: '0', label: '자시 (밤 11시 – 새벽 1시)' },
    { value: '2', label: '축시 (새벽 1시 – 3시)' },
    { value: '4', label: '인시 (새벽 3시 – 5시)' },
    { value: '6', label: '묘시 (새벽 5시 – 7시)' },
    { value: '8', label: '진시 (오전 7시 – 9시)' },
    { value: '10', label: '사시 (오전 9시 – 11시)' },
    { value: '12', label: '오시 (오전 11시 – 오후 1시)' },
    { value: '14', label: '미시 (오후 1시 – 3시)' },
    { value: '16', label: '신시 (오후 3시 – 5시)' },
    { value: '18', label: '유시 (오후 5시 – 7시)' },
    { value: '20', label: '술시 (저녁 7시 – 9시)' },
    { value: '22', label: '해시 (밤 9시 – 11시)' },
];

// ─── 공통 select 스타일 ─────────────────────────────
const selectStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '10px',
    fontSize: '15px',
    color: 'var(--text-primary)',
    backgroundColor: 'var(--bg-card)',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: 'var(--border)',          // 명확한 outline 토큰화
    outline: 'none',
    cursor: 'pointer',
    appearance: 'none',
    WebkitAppearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
    paddingRight: '36px',
    fontFamily: 'Noto Sans KR, sans-serif',
    transition: 'border-color 200ms ease, box-shadow 200ms ease',
};

const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 700,
    color: 'var(--text-secondary)',
    marginBottom: '6px',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
};

export default function InputForm() {
    const router = useRouter();
    const { calculate, setInput } = useSajuStore();
    const overlayRef = useRef<HTMLDivElement>(null);

    const [name, setName] = useState('');
    const [gender, setGender] = useState<'female' | 'male'>('female');
    const [calType, setCalType] = useState<'solar' | 'lunar'>('solar');
    const [year, setYear] = useState('1990');
    const [month, setMonth] = useState('1');
    const [day, setDay] = useState('1');
    const [hour, setHour] = useState('');

    // ── 출생 지역 상태 ──
    const [regionType, setRegionType] = useState<'domestic' | 'overseas'>('domestic');
    const [selectedRegionId, setSelectedRegionId] = useState<string>(DEFAULT_REGION.id);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [focused, setFocused] = useState<string>('');

    // 지역 목록 (국내/해외)
    const currentRegions = useMemo(() => regionType === 'domestic' ? DOMESTIC_REGIONS : OVERSEAS_REGIONS, [regionType]);
    // 현재 선택된 지역 객체
    const regionObj = useMemo(() => currentRegions.find(r => r.id === selectedRegionId) || currentRegions[0], [currentRegions, selectedRegionId]);

    // 타입 변경 시 첫 번째 항목으로 리셋
    useEffect(() => {
        setSelectedRegionId(regionType === 'domestic' ? DOMESTIC_REGIONS[0].id : OVERSEAS_REGIONS[0].id);
    }, [regionType]);

    // ── 동적 일 목록 (월/년에 따라 최대 일수 변동) ──────
    const maxDay = useMemo(() =>
        new Date(parseInt(year) || 2000, parseInt(month) || 1, 0).getDate()
        , [year, month]);
    const DAYS = useMemo(() => Array.from({ length: maxDay }, (_, i) => i + 1), [maxDay]);

    // 월/년 변경 시 day가 maxDay 초과하면 자동 보정
    useEffect(() => {
        if (parseInt(day) > maxDay) setDay(String(maxDay));
    }, [maxDay, day]);

    const getFocusStyle = (id: string): React.CSSProperties =>
        focused === id
            ? { borderColor: '#84CC16', boxShadow: '0 0 0 3px rgba(132,204,22,0.12)' }
            : {};

    const handleSubmit = async () => {
        const y = parseInt(year), m = parseInt(month), d = parseInt(day);
        if (!y || y < 1900 || y > 2100) return setError('연도를 올바르게 선택해주세요');
        if (!m || m < 1 || m > 12) return setError('월을 선택해주세요');
        if (!d || d < 1 || d > 31) return setError('일을 선택해주세요');
        setError('');
        setLoading(true);
        if (overlayRef.current) overlayRef.current.classList.add('active');
        setInput({
            name: name.trim(),
            year: y, month: m, day: d,
            hour: hour ? parseInt(hour) : undefined,
            gender,
            isLunar: calType === 'lunar',
            longitudeDeg: regionObj.longitudeDeg,
            tzOffsetHours: regionObj.tzOffsetHours,
        });
        await calculate();
        setTimeout(() => router.push('/result'), 300);
    };

    return (
        <>
            <div ref={overlayRef} className="ink-overlay" />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>

                {/* ── 이름 ── */}
                <div>
                    <span style={labelStyle}>이름</span>
                    <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="이름을 입력하세요 (선택)"
                        style={{
                            width: '100%',
                            padding: '14px 16px',
                            borderRadius: '10px',
                            background: 'var(--bg-card)',
                            borderWidth: '2px',
                            borderStyle: 'solid',
                            borderColor: focused === 'name' ? '#84CC16' : 'var(--border)',
                            color: 'var(--text-primary)',
                            fontSize: '15px',
                            outline: 'none',
                            fontFamily: 'Noto Sans KR, sans-serif',
                            transition: 'border-color 200ms ease, box-shadow 200ms ease',
                            boxShadow: focused === 'name' ? '0 0 0 3px rgba(132,204,22,0.12)' : 'none'
                        }}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused('')}
                    />
                </div>

                {/* ── 성별 ── */}
                <div>
                    <span style={labelStyle}>성별</span>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        {(['female', 'male'] as const).map((g) => (
                            <button
                                key={g}
                                onClick={() => setGender(g)}
                                style={{
                                    padding: '13px',
                                    borderRadius: '10px',
                                    fontSize: '15px',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    border: `2px solid ${gender === g ? 'rgba(132,204,22,0.4)' : 'var(--border)'}`,
                                    background: gender === g ? 'rgba(132,204,22,0.15)' : 'var(--bg-card-2)',
                                    color: gender === g ? '#84CC16' : 'var(--text-secondary)',
                                    transition: 'all 200ms ease',
                                    fontFamily: 'Noto Sans KR, sans-serif',
                                }}
                            >
                                {g === 'female' ? '여성' : '남성'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── 양력/음력 토글 ── */}
                <div>
                    <span style={labelStyle}>달력 기준</span>
                    <div style={{
                        display: 'flex',
                        background: 'var(--bg-input)',
                        borderRadius: '10px',
                        padding: '4px',
                        border: '2px solid var(--border)',
                        gap: '4px',
                    }}>
                        {(['solar', 'lunar'] as const).map((t) => (
                            <button
                                key={t}
                                onClick={() => setCalType(t)}
                                style={{
                                    flex: 1,
                                    padding: '10px',
                                    borderRadius: '7px',
                                    fontSize: '14px',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    border: 'none',
                                    background: calType === t ? 'rgba(132,204,22,0.15)' : 'transparent',
                                    color: calType === t ? '#84CC16' : 'var(--text-secondary)',
                                    transition: 'all 200ms ease',
                                    fontFamily: 'Noto Sans KR, sans-serif',
                                }}
                            >
                                {t === 'solar' ? '☀ 양력' : '🌙 음력'}
                            </button>
                        ))}
                    </div>
                    {calType === 'lunar' && (
                        <p style={{ fontSize: '12px', color: '#F59E0B', marginTop: '6px', paddingLeft: '4px' }}>
                            ※ 음력 날짜를 입력해주세요. 내부적으로 양력으로 변환합니다.
                        </p>
                    )}
                </div>

                {/* ── 출생 지역 ── */}
                <div>
                    <span style={labelStyle}>출생 지역</span>

                    {/* 국내/해외 탭 */}
                    <div style={{
                        display: 'flex', background: 'var(--bg-input)', borderRadius: '10px',
                        padding: '4px', border: '2px solid var(--border)', gap: '4px', marginBottom: '8px'
                    }}>
                        {(['domestic', 'overseas'] as const).map((t) => (
                            <button
                                key={t}
                                onClick={() => setRegionType(t)}
                                style={{
                                    flex: 1, padding: '8px', borderRadius: '7px', fontSize: '14px', fontWeight: 600,
                                    cursor: 'pointer', border: 'none',
                                    background: regionType === t ? 'rgba(132,204,22,0.15)' : 'transparent',
                                    color: regionType === t ? '#84CC16' : 'var(--text-secondary)',
                                    transition: 'all 200ms ease', fontFamily: 'Noto Sans KR, sans-serif',
                                }}
                            >
                                {t === 'domestic' ? '🇰🇷 국내' : '✈️ 해외'}
                            </button>
                        ))}
                    </div>

                    {/* 도시 선택 드롭다운 */}
                    <div style={{ position: 'relative' }}>
                        <select
                            id="region-select"
                            value={selectedRegionId}
                            onChange={e => setSelectedRegionId(e.target.value)}
                            onFocus={() => setFocused('region')}
                            onBlur={() => setFocused('')}
                            style={{ ...selectStyle, ...getFocusStyle('region') }}
                        >
                            {currentRegions.map(r => (
                                <option key={r.id} value={r.id}>{r.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* ── 생년월일 드롭다운 ── */}
                <div>
                    <span style={labelStyle}>생년월일</span>
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '10px' }}>

                        {/* 년 */}
                        <div style={{ position: 'relative' }}>
                            <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '4px' }}>년</div>
                            <select
                                id="year-select"
                                value={year}
                                onChange={e => setYear(e.target.value)}
                                onFocus={() => setFocused('year')}
                                onBlur={() => setFocused('')}
                                style={{ ...selectStyle, ...getFocusStyle('year') }}
                            >
                                {YEARS.map(y => (
                                    <option key={y} value={y}>{y}년</option>
                                ))}
                            </select>
                        </div>

                        {/* 월 */}
                        <div>
                            <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '4px' }}>월</div>
                            <select
                                id="month-select"
                                value={month}
                                onChange={e => setMonth(e.target.value)}
                                onFocus={() => setFocused('month')}
                                onBlur={() => setFocused('')}
                                style={{ ...selectStyle, ...getFocusStyle('month') }}
                            >
                                {MONTHS.map(m => (
                                    <option key={m} value={m}>{m}월</option>
                                ))}
                            </select>
                        </div>

                        {/* 일 */}
                        <div>
                            <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '4px' }}>일</div>
                            <select
                                id="day-select"
                                value={day}
                                onChange={e => setDay(e.target.value)}
                                onFocus={() => setFocused('day')}
                                onBlur={() => setFocused('')}
                                style={{ ...selectStyle, ...getFocusStyle('day') }}
                            >
                                {DAYS.map(d => (
                                    <option key={d} value={d}>{d}일</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* ── 출생 시각 ── */}
                <div>
                    <span style={labelStyle}>출생 시각 (선택)</span>
                    <select
                        id="hour-select"
                        value={hour}
                        onChange={e => setHour(e.target.value)}
                        onFocus={() => setFocused('hour')}
                        onBlur={() => setFocused('')}
                        style={{ ...selectStyle, ...getFocusStyle('hour') }}
                    >
                        {HOURS.map(h => (
                            <option key={h.value} value={h.value}>{h.label}</option>
                        ))}
                    </select>
                    <p style={{ fontSize: '12px', color: '#94A3B8', marginTop: '6px', paddingLeft: '4px', lineHeight: 1.5 }}>
                        태어난 시각을 알면 시주까지 포함한 완전한 사주를 볼 수 있어요
                    </p>
                </div>

                {/* ── 오류 ── */}
                {error && (
                    <div style={{ padding: '12px 16px', borderRadius: '10px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', fontSize: '14px', color: '#EF4444' }}>
                        {error}
                    </div>
                )}

                {/* ── 제출 버튼 ── */}
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    style={{
                        width: '100%',
                        padding: '16px',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: 700,
                        cursor: loading ? 'not-allowed' : 'pointer',
                        border: 'none',
                        background: loading ? '#BEF264' : '#84CC16',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 200ms ease',
                        fontFamily: 'Noto Sans KR, sans-serif',
                        letterSpacing: '0.02em',
                        boxShadow: loading ? 'none' : '0 4px 20px rgba(132,204,22,0.3)',
                    }}
                    onMouseEnter={e => { if (!loading) (e.target as HTMLButtonElement).style.background = '#65A30D'; }}
                    onMouseLeave={e => { if (!loading) (e.target as HTMLButtonElement).style.background = '#84CC16'; }}
                >
                    {loading ? (
                        <>
                            <svg style={{ width: 18, height: 18, animation: 'spin 1s linear infinite' }} fill="none" viewBox="0 0 24 24">
                                <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            분석 중...
                        </>
                    ) : '사주팔자 보기 →'}
                </button>

            </div>
        </>
    );
}
