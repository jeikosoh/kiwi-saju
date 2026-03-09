import InputForm from '@/components/InputForm';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">

      {/* Top bar */}
      <header style={{ padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '480px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a10 10 0 0 1 0 20 5 5 0 0 1 0-10 5 5 0 0 0 0-10" />
          </svg>
          <span style={{ fontFamily: 'Noto Serif KR, serif', fontWeight: 700, fontSize: '16px', color: 'var(--text-primary)', letterSpacing: '0.04em' }}>
            만세력 사주
          </span>
        </div>
        <span style={{ fontSize: '11px', letterSpacing: '0.2em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>四柱八字</span>
      </header>

      {/* Hero + Form */}
      <section style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px 24px 64px' }}>
        <div style={{ width: '100%', maxWidth: '440px' }}>

          {/* Headline */}
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h1 style={{
              fontFamily: 'Noto Serif KR, serif',
              fontSize: 'clamp(2.5rem, 8vw, 4rem)',
              fontWeight: 900,
              lineHeight: 1.15,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              marginBottom: '20px',
            }}>
              <span style={{ color: 'var(--purple)' }}>키위애기씨</span><br />
              점성술
            </h1>
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--text-muted)">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
          </div>

          {/* Form */}
          <InputForm />

          <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', marginTop: '20px', lineHeight: 1.6 }}>
            입력한 정보는 저장되지 않습니다 · 완전 무료
          </p>
        </div>
      </section>

      {/* Bottom accent */}
      <div style={{ height: '4px', background: 'linear-gradient(90deg, var(--purple), var(--gold))' }} />
    </main>
  );
}
