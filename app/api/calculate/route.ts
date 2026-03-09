import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { calculateSaju } from '@/lib/saju/engine';

const CURRENT_YEAR = new Date().getFullYear();

// ── 입력 검증 스키마 ─────────────────────────────────
const InputSchema = z.object({
    year: z.number().int().min(1900).max(CURRENT_YEAR + 1), // 시차 고려 현재년도+1 허용
    month: z.number().int().min(1).max(12),
    day: z.number().int().min(1).max(31),
    hour: z.number().int().min(0).max(23).optional(),
    minute: z.number().int().min(0).max(59).optional(),
    gender: z.enum(['male', 'female']),
    isLunar: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
    try {
        const raw = await req.json();
        const parsed = InputSchema.safeParse(raw);

        if (!parsed.success) {
            return NextResponse.json(
                { error: '입력값이 올바르지 않습니다.', details: parsed.error.flatten().fieldErrors },
                { status: 400 }
            );
        }

        const result = await calculateSaju(parsed.data);
        return NextResponse.json(result);
    } catch (e) {
        console.error('Saju calculate error:', e);
        return NextResponse.json({ error: '사주 계산 중 오류가 발생했습니다.' }, { status: 500 });
    }
}
