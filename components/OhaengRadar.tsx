'use client';

import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import type { OhaengDistribution } from '@/lib/saju/ISajuEngine';
import { OHAENG_COLORS, OHAENG_HANJA } from '@/lib/saju/constants';

interface Props { ohaeng: OhaengDistribution; }

export default function OhaengRadar({ ohaeng }: Props) {
    const data = Object.entries(ohaeng).map(([key, value]) => ({
        subject: `${OHAENG_HANJA[key]} ${key}`,
        value,
        fullMark: 8,
        color: OHAENG_COLORS[key],
        key,
    }));

    return (
        <div className="w-full">
            <h2 className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4 text-center">五行 분포</h2>
            <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-full md:w-56 h-56">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={data}>
                            <PolarGrid stroke="var(--border)" />
                            <PolarAngleAxis
                                dataKey="subject"
                                tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                            />
                            <Radar
                                name="오행"
                                dataKey="value"
                                stroke="#2D6A4F"
                                fill="#2D6A4F"
                                fillOpacity={0.3}
                                dot={{ fill: '#2D6A4F', r: 3 }}
                            />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border)',
                                    borderRadius: 8,
                                    color: 'var(--text-primary)',
                                    fontSize: 12,
                                }}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>

                {/* Bar breakdown */}
                <div className="flex-1 w-full space-y-3">
                    {data.map(({ key, value, color }) => (
                        <div key={key} className="flex items-center gap-3">
                            <span
                                className="text-sm font-black w-10 shrink-0"
                                style={{ color, fontFamily: 'Noto Serif KR, serif' }}
                            >
                                {OHAENG_HANJA[key]}{key}
                            </span>
                            <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-1000"
                                    style={{
                                        width: `${Math.min(100, (value / 8) * 100)}%`,
                                        background: color,
                                        boxShadow: `0 0 8px ${color}`,
                                    }}
                                />
                            </div>
                            <span className="text-xs text-gray-400 w-4 text-right font-mono">{value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
