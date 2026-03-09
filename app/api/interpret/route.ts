import { NextRequest, NextResponse } from 'next/server';
import type { SajuResult, BirthInput } from '@/lib/saju/ISajuEngine';
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

// Simple in-memory cache (30 min TTL)
const cache = new Map<string, { text: string; ts: number }>();
const CACHE_TTL = 30 * 60 * 1000;

function makeCacheKey(input: BirthInput): string {
    return `v4.1-${input.name ?? ''}-${input.year}-${input.month}-${input.day}-${input.hour ?? 'x'}-${input.gender}`;
}

export async function POST(req: NextRequest) {
    try {
        const { result, input }: { result: SajuResult; input: BirthInput } = await req.json();

        const key = makeCacheKey(input);
        const cached = cache.get(key);
        if (cached && Date.now() - cached.ts < CACHE_TTL) {
            return NextResponse.json({ interpretation: cached.text });
        }

        // Fallback text when no API key is configured
        if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
            const fallback = `🌟 **성격**: 일간 **${result.ilgan}**(${result.pillars.day.element})을 가진 당신은 ${result.pillars.day.yinYang === '양' ? '적극적이고 추진력이 강한' : '섬세하고 직관이 뛰어난'
                } 성격입니다.\n\n📈 **강약**: 일간의 강도가 **${result.strength}**입니다. 균형 잡힌 삶을 추구하세요.\n\n🔑 **용신**: **${result.yongShen}**의 기운이 당신에게 유리하게 작용합니다.`;

            cache.set(key, { text: fallback, ts: Date.now() });
            return NextResponse.json({ interpretation: fallback });
        }

        const ohaengDesc = Object.entries(result.ohaeng)
            .map(([k, v]) => `${k}(${v})`)
            .join(', ');

        const nameCall = input.name ? `${input.name}님` : '내담자님';
        const prompt = `당신은 세상의 모든 운명적 흐름을 꿰뚫어 보는 최고 경지의 사주 전문가이자 영험한 예언가인 '키위동자'입니다.
아래 사주 정보를 바탕으로, ${nameCall}의 인생 전체를 관통하는 심도 깊은 '인생 총평'을 풀어주세요.
단순한 칭찬이 아닌, 뼈 때리는 현실적 조언과 깊은 위로가 교차하는 철학적이고 감동적인 글이어야 합니다.
전문용어는 괄호 안에 알기 쉽게 뜻을 덧붙이되, 문학적이고 세련된 어휘를 사용해 주세요.

처음 도입부의 인사말은 아주 짧고 간결하게 작성해주세요.

[내담자 사주 명식]
이름: ${input.name ?? '미상'}
사주팔자(8글자): ${result.pillars.year.combined}년 ${result.pillars.month.combined}월 ${result.pillars.day.combined}일 ${result.pillars.hour?.combined ?? '(시간 모름)'}
나를 나타내는 일간(나의 본질): ${result.ilgan} (${result.pillars.day.element}/${result.pillars.day.yinYang})
나의 오행 분포: ${ohaengDesc}
일간 강도: ${result.strength}
내게 꼭 필요한 기운(용신): ${result.yongShen}

다음 4가지 파트로 나누어서, 각 파트별로 내용을 핵심 위주로 밀도 있게 작성하여 전체 분량을 이전보다 20% 정도 줄여주세요 (각 파트당 약 300~400자 내외).
마크다운 포맷(볼드, 불릿 포인트 등)을 적극 활용하여 긴 글이어도 가독성이 좋도록 구성해주세요.

1. 🌟 **타고난 나의 진짜 모습과 영혼의 색깔** 
   - 일간과 주된 오행을 바탕으로 한 내면적 성격, 무의식적 기질, 그리고 살면서 겪게 되는 내적 갈등과 극복 포인트
2. 💼 **세상을 향해 펼칠 나의 무대와 재물운**
   - 어떤 직업, 일, 작업 방식이 천직인지, 재물을 모으는 방식과 일생의 굴곡, 성향에 맞는 재테크 방향
3. ❤️ **인연의 실타래와 다가올 애정운**
   - 사람들과 맺는 관계의 특징, 나에게 약이 되는 인연과 독이 되는 인연, 어울리는 통솔/연애/배우자 성향
4. 🗝️ **키위동자가 전하는 인생 시크릿 조언**
   - 부족한 기운을 채우거나 넘치는 기운을 다루는 실질적이고 구체적인 조언 (용신 활용법, 멘탈 관리법, 일상 속 개운법)
   - 특히, 내담자가 주의해야 할 기질적 단점이나 인간관계/재물 관련 개선점을 가벼운 유머를 가미하여 위트 있고 뼈 때리게 조언해주세요. 너무 무겁지 않게 살짝 웃음이 나오는 위트 있는 지적이 필요합니다.

${nameCall}의 눈을 바라보며 인생의 든든한 멘토로서 감동적인 편지를 써주듯, 웅장하고 희망찬 톤으로 작성해주세요.`;

        const { text } = await generateText({
            model: google('gemini-pro-latest'),
            prompt: prompt,
            temperature: 0.8,
            maxTokens: 4000,
        } as any);

        cache.set(key, { text, ts: Date.now() });

        return NextResponse.json({ interpretation: text });
    } catch (e) {
        console.error('AI interpret error:', e);
        return NextResponse.json({ interpretation: '해석을 불러오는 중 오류가 발생했습니다.' }, { status: 200 });
    }
}
