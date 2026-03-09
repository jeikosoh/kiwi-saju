'use client';

import type { SibsinItem } from '@/lib/saju/ISajuEngine';

const SIBSIN_DATA: Record<string, {
    color: string;
    name: string;
    easyName: string;
    personality: string;
    relationship: string;
    career: string;
}> = {
    비겁: {
        color: '#6366F1',
        name: '比劫',
        easyName: '나와 같은 편',
        personality: '경쟁심과 독립심이 강해요. 내 방식대로 일을 처리하고 싶어하며 자존심이 세요.',
        relationship: '친구·형제처럼 동등한 관계를 선호해요. 팀보다 개인 역량이 더 중요해요.',
        career: '자영업, 스포츠, 프리랜서처럼 독립적으로 활동하는 직업에 잘 맞아요.',
    },
    식상: {
        color: '#10B981',
        name: '食傷',
        easyName: '나를 표현하는 힘',
        personality: '창의력과 표현 욕구가 넘쳐요. 말재주가 좋고 새로운 것을 만드는 데 재능이 있어요.',
        relationship: '자식·후배처럼 내가 가르치고 이끄는 존재를 상징해요.',
        career: '예술, 교육, 기획, 방송처럼 창작하거나 가르치는 분야에서 빛나요.',
    },
    재성: {
        color: '#F59E0B',
        name: '財星',
        easyName: '내가 통제하는 것',
        personality: '현실 감각과 재물운이 뛰어나요. 실용적이고 경제적 판단이 빠른 편이에요.',
        relationship: '남성에겐 아내를, 여성에겐 아버지를 상징해요. 재물 전반을 나타내요.',
        career: '사업, 금융, 영업, 투자처럼 돈과 성과를 다루는 분야에 강해요.',
    },
    관성: {
        color: '#EF4444',
        name: '官星',
        easyName: '나를 이끄는 규율',
        personality: '원칙과 책임감이 강해요. 명예를 중시하고 전문성을 쌓으려는 욕구가 커요.',
        relationship: '여성에겐 남편·남자친구를 상징해요. 직업·명예·사회적 지위도 함께요.',
        career: '공무원, 의사, 법률가, 관리직처럼 책임과 권위가 필요한 직업에 잘 맞아요.',
    },
    인성: {
        color: '#84CC16',
        name: '印星',
        easyName: '나를 키우는 지혜',
        personality: '학습 능력이 뛰어나고 사고가 깊어요. 지식 탐구를 좋아하고 직관력이 강해요.',
        relationship: '어머니·스승·귀인처럼 나를 도와주는 존재를 상징해요.',
        career: '연구, 철학, 상담, 교육처럼 깊은 지식을 나누는 분야에 재능이 있어요.',
    },
};

interface Props { sibsin: SibsinItem[]; ilgan: string; }

export default function SibsinCards({ sibsin, ilgan }: Props) {
    const active = sibsin.filter(s => s.count > 0);

    return (
        <div>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <h2 className="section-title">십신 분석</h2>
                <p className="section-subtitle">
                    일간 <strong style={{ color: 'var(--text-primary)' }}>{ilgan}</strong>을 기준으로 나머지 글자들이 내게 어떤 역할인지 풀어봐요
                </p>
            </div>

            {active.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px', padding: '32px 0' }}>분석 데이터가 없습니다.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {active.map(item => {
                        const d = SIBSIN_DATA[item.name];
                        if (!d) return null;
                        return (
                            <div key={item.name} style={{ borderRadius: '16px', padding: '24px', background: `${d.color}0C`, border: `1px solid ${d.color}30` }}>
                                {/* Card header */}
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                                            <span style={{ fontFamily: 'Noto Serif KR, serif', fontSize: '20px', fontWeight: 700, color: d.color }}>{item.name}</span>
                                            <span style={{ fontSize: '12px', padding: '2px 8px', borderRadius: '6px', background: `${d.color}20`, color: d.color, fontWeight: 600 }}>{d.name}</span>
                                        </div>
                                        <p style={{ fontSize: '12px', color: d.color, fontWeight: 600 }}>{d.easyName}</p>
                                    </div>
                                    {/* Dot indicator */}
                                    <div style={{ display: 'flex', gap: '5px', paddingTop: '4px' }}>
                                        {Array.from({ length: Math.max(4, item.count) }).map((_, i) => (
                                            <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: i < item.count ? d.color : 'rgba(255,255,255,0.1)' }} />
                                        ))}
                                    </div>
                                </div>

                                {/* Details */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {[
                                        { label: '성격', text: d.personality },
                                        { label: '관계', text: d.relationship },
                                        { label: '직업', text: d.career },
                                    ].map(({ label, text }) => (
                                        <div key={label} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                            <span style={{ fontSize: '11px', fontWeight: 700, color: d.color, padding: '2px 8px', borderRadius: '6px', background: `${d.color}18`, whiteSpace: 'nowrap', marginTop: '1px' }}>
                                                {label}
                                            </span>
                                            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
