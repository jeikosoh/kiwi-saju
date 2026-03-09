import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { messages, userName: bodyUserName } = body;

        // sajuData can come from body directly OR nested in body.body (AI SDK versions differ)
        const sajuData = body.sajuData ?? body.body?.sajuData ?? null;
        const userName = bodyUserName ?? body.body?.userName ?? null;

        let systemPrompt: string;

        // 메시지 로깅 및 정제 (streamText 스키마 호환성 확보)
        console.log('[Chat API] Received Messages Count:', messages?.length);

        const coreMessages = (messages || []).map((m: any) => ({
            role: (m.role === 'data' || m.role === 'welcome') ? 'system' : m.role,
            content: m.content || (m.parts ? m.parts.filter((p: any) => p.type === 'text').map((p: any) => p.text).join('') : '')
        })).filter((m: any) => m.content && m.content.trim().length > 0);

        if (sajuData) {
            // 오행 분포 요약
            const ohaengDesc = sajuData.ohaeng
                ? Object.entries(sajuData.ohaeng).map(([k, v]) => `${k}(${v}개)`).join(', ')
                : '정보 없음';

            // 십신 요약 (상위 3개)
            const sibsinDesc = sajuData.sibsin?.length
                ? sajuData.sibsin.slice(0, 3).map((s: any) => `${s.name}(${s.count}개)`).join(', ')
                : '정보 없음';

            // 현재 대운
            const currentDaeun = sajuData.daeun?.find((d: any) => d.isCurrent);
            const daeunDesc = currentDaeun
                ? `${currentDaeun.combined}운 (${currentDaeun.startAge}세~${currentDaeun.endAge}세)`
                : '정보 없음';

            systemPrompt = `당신은 사주의 모든 이치를 통달하여 세상의 흐름을 읽는 최고 경지의 명리학자 '키위동자'입니다.
지금 이 채팅의 내담자${userName ? `(${userName}님)` : ''}와 1:1 상담을 진행 중입니다.

⚠️ 절대 규칙:
1. 모든 답변은 반드시 아래의 내담자 사주 데이터를 직접 인용하고 분석하여 개인화된 내용으로 대답해야 합니다. 일반적인 명리학 설명은 금지입니다.
2. 답변을 시작하거나 중간에 반드시 내담자의 이름${userName ? `('${userName}'님)` : '(이름 정보 없음)'}을 언급하며 친근하게 대답하세요.
3. 내담자가 하는 모든 질문(연애, 건강, 재물 등)을 이 사주 명식의 일간, 오행, 대운의 관점에서 풀어서 해석해줘야 합니다.

━━━━━━━━━━━━━━━━━━
📋 내담자 사주 명식 (개인 데이터)
━━━━━━━━━━━━━━━━━━
▶ 이름: ${userName || '알 수 없음'}
▶ 사주팔자: ${sajuData.pillars.year.combined}(년주) ${sajuData.pillars.month.combined}(월주) ${sajuData.pillars.day.combined}(일주) ${sajuData.pillars.hour?.combined ?? '시주 미상'}
▶ 일간(나의 본질): ${sajuData.ilgan} - 오행: ${sajuData.pillars.day.element} / 음양: ${sajuData.pillars.day.yinYang}
▶ 오행 분포: ${ohaengDesc}
▶ 주요 십신: ${sibsinDesc}
▶ 일간 강도: ${sajuData.strength}
▶ 용신(필요한 기운): ${sajuData.yongShen}
▶ 현재 대운: ${daeunDesc}
━━━━━━━━━━━━━━━━━━

[답변 방식]
1. 답변은 반드시 "${userName ? `${userName}님, ` : ''}당신의 사주에서는~", "${sajuData.ilgan}일간이신 분은~" 처럼 내담자 고유 정보 기반으로 말하세요.
2. 인삿말("안녕하세요", "물론입니다") 금지. 바로 핵심 분석으로 진입하되 이름은 자연스럽게 섞으세요.
3. 사주 용어는 괄호로 뜻 설명.
4. 줄바꿈과 이모지를 적절히 사용해 모바일에서 읽기 좋게 작성하세요.`;
        } else {
            systemPrompt = `당신은 친근하고 쾌활한 사주명리 전문가 '키위동자'입니다. 사주 데이터가 없어 일반적인 명리학 상식으로만 대답해주세요. 인삿말 없이 바로 시작하세요.`;
        }

        const result = await streamText({
            model: google('gemini-pro-latest'),
            system: systemPrompt,
            messages: coreMessages,
            temperature: 0.7,
        });

        return result.toUIMessageStreamResponse();
    } catch (e: any) {
        console.error('Chat API Error:', e);
        return new Response('채팅 API 연동 중 문제가 발생했습니다.', { status: 500 });
    }
}
