import { DateTime } from 'luxon';
import { createLuxonAdapter } from '@gracefullight/saju/adapters/luxon';
import { getSaju, getTenGodKey } from '@gracefullight/saju';
import { lunarToSolar } from 'manseryeok';
import type { BirthInput, SajuResult, Pillar, DaeunItem, SeunItem, OhaengDistribution } from './ISajuEngine';
import { STEM_ELEMENT, STEM_YINYANG, BRANCH_ELEMENT, SIBSIN_NAMES, BRANCH_HIDDEN_MAIN } from './constants';

// The library returns pillar strings like '甲子' (stem+branch, 2 chars)
function parsePillarString(p: string): { stem: string; branch: string } {
    return { stem: p[0] ?? '甲', branch: p[1] ?? '子' };
}

function makePillar(s: string, b: string): Pillar {
    return {
        heavenlyStem: s,
        earthlyBranch: b,
        combined: `${s}${b}`,
        element: STEM_ELEMENT[s] ?? '토',
        yinYang: STEM_YINYANG[s] ?? '양',
    };
}

function countOhaeng(pillars: Pillar[]): OhaengDistribution {
    const dist: OhaengDistribution = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
    for (const p of pillars) {
        const se = STEM_ELEMENT[p.heavenlyStem];
        const be = BRANCH_ELEMENT[p.earthlyBranch];
        if (se && se in dist) dist[se as keyof OhaengDistribution]++;
        if (be && be in dist) dist[be as keyof OhaengDistribution]++;
    }
    return dist;
}

const TEN_GOD_TO_SIBSIN: Record<string, string> = {
    companion: '비겁', robWealth: '비겁',
    eatingGod: '식상', hurtingOfficer: '식상',
    indirectWealth: '재성', directWealth: '재성',
    sevenKillings: '관성', directOfficer: '관성',
    indirectSeal: '인성', directSeal: '인성',
};

const STRENGTH_LABELS: Record<string, string> = {
    extremelyWeak: '극약', veryWeak: '매우 약함', weak: '약함',
    neutralWeak: '약간 약함', neutral: '중화', neutralStrong: '약간 강함',
    strong: '강함', veryStrong: '매우 강함', extremelyStrong: '극강',
};

// ── 음력 → 양력 변환 ─────────────────────────────────────
function resolveToSolar(input: BirthInput): { year: number; month: number; day: number } {
    if (!input.isLunar) return { year: input.year, month: input.month, day: input.day };

    try {
        const solar = lunarToSolar(input.year, input.month, input.day, false);
        // manseryeok returns { year, month, day }
        if (solar && solar.year && solar.month && solar.day) {
            return { year: solar.year, month: solar.month, day: solar.day };
        }
    } catch (err) {
        console.warn('음력→양력 변환 실패, 양력으로 처리:', err);
    }
    return { year: input.year, month: input.month, day: input.day };
}

export async function calculateSaju(input: BirthInput): Promise<SajuResult> {
    const adapter = await createLuxonAdapter();

    // ── 음력 변환 ───────────────────────────────────────
    const solarDate = resolveToSolar(input);

    const birthDt = DateTime.fromObject(
        {
            year: solarDate.year,
            month: solarDate.month,
            day: solarDate.day,
            hour: input.hour ?? 12,
            minute: input.minute ?? 0,
        },
        { zone: 'Asia/Seoul' }
    );

    const currentYear = new Date().getFullYear();
    const result = getSaju(birthDt, {
        adapter,
        gender: input.gender,
        longitudeDeg: input.longitudeDeg,
        tzOffsetHours: input.tzOffsetHours,
        yearlyLuckRange: { from: currentYear - 1, to: currentYear + 3 },
    });

    // Parse string pillars
    const yearParsed = parsePillarString(result.pillars.year);
    const monthParsed = parsePillarString(result.pillars.month);
    const dayParsed = parsePillarString(result.pillars.day);
    const hourParsed = parsePillarString(result.pillars.hour);

    const yearPillar = makePillar(yearParsed.stem, yearParsed.branch);
    const monthPillar = makePillar(monthParsed.stem, monthParsed.branch);
    const dayPillar = makePillar(dayParsed.stem, dayParsed.branch);
    const hourPillar = input.hour !== undefined
        ? makePillar(hourParsed.stem, hourParsed.branch)
        : null;

    const activePillars = [yearPillar, monthPillar, dayPillar, ...(hourPillar ? [hourPillar] : [])];
    const ohaeng = countOhaeng(activePillars);

    // ── 십신 계산 (4천간 + 4지지 모두) ──────────────────
    const sibsinMap: Record<string, number> = { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
    const dayMaster = dayParsed.stem;

    const tenGodsData = result.tenGods;
    if (tenGodsData) {
        // 년주 천간
        const yearStemKey = getTenGodKey(dayMaster, tenGodsData.year.stem.char);
        const yearStem = TEN_GOD_TO_SIBSIN[yearStemKey];
        if (yearStem) sibsinMap[yearStem]++;

        // 월주 천간
        const monthStemKey = getTenGodKey(dayMaster, tenGodsData.month.stem.char);
        const monthStem = TEN_GOD_TO_SIBSIN[monthStemKey];
        if (monthStem) sibsinMap[monthStem]++;

        // 시주 천간 (있을 경우)
        if (tenGodsData.hour) {
            const hourStemKey = getTenGodKey(dayMaster, (tenGodsData.hour as { stem: { char: string } }).stem.char);
            const hourStem = TEN_GOD_TO_SIBSIN[hourStemKey];
            if (hourStem) sibsinMap[hourStem]++;
        }

        // 지지 십신 — 년·월·시 지지의 대표 천간(장간 첫 번째 본기)과 비교
        const branchStems: string[] = [
            tenGodsData.year.branch?.hiddenStems?.[0]?.stem ?? '',
            tenGodsData.month.branch?.hiddenStems?.[0]?.stem ?? '',
        ];
        if (tenGodsData.hour) {
            const hb = (tenGodsData.hour as { branch?: { hiddenStems?: { stem: string }[] } }).branch;
            if (hb?.hiddenStems?.[0]) branchStems.push(hb.hiddenStems[0].stem);
        }
        for (const hiddenStem of branchStems) {
            if (!hiddenStem) continue;
            const brKey = getTenGodKey(dayMaster, hiddenStem);
            const brSib = TEN_GOD_TO_SIBSIN[brKey];
            if (brSib) sibsinMap[brSib]++;
        }
    }

    const sibsin = Object.entries(sibsinMap).map(([key, count]) => ({
        name: SIBSIN_NAMES[key]?.name ?? key,
        hanja: SIBSIN_NAMES[key]?.hanja ?? '',
        count,
        description: SIBSIN_NAMES[key]?.description ?? '',
    }));

    // ── 대운 ─────────────────────────────────────────────
    const birthAge = currentYear - solarDate.year;
    const daeun: DaeunItem[] = (result.majorLuck?.pillars ?? []).slice(0, 8).map((lp) => {
        const stemSibKey = getTenGodKey(dayMaster, lp.stem);
        const branchHidden = BRANCH_HIDDEN_MAIN[lp.branch] ?? lp.stem; // fallback
        const branchSibKey = getTenGodKey(dayMaster, branchHidden);

        return {
            startAge: lp.startAge,
            endAge: lp.endAge,
            heavenlyStem: lp.stem,
            earthlyBranch: lp.branch,
            combined: lp.pillar,
            isCurrent: birthAge >= lp.startAge && birthAge <= lp.endAge,
            stemOhaeng: STEM_ELEMENT[lp.stem] ?? '',
            branchOhaeng: BRANCH_ELEMENT[lp.branch] ?? '',
            stemSibsin: TEN_GOD_TO_SIBSIN[stemSibKey] ?? '',
            branchSibsin: TEN_GOD_TO_SIBSIN[branchSibKey] ?? '',
        };
    });

    // ── 세운 ─────────────────────────────────────────────
    const seun: SeunItem[] = (result.yearlyLuck ?? []).map((y) => {
        const stemSibKey = getTenGodKey(dayMaster, y.stem);
        const branchHidden = BRANCH_HIDDEN_MAIN[y.branch] ?? y.stem; // fallback
        const branchSibKey = getTenGodKey(dayMaster, branchHidden);

        return {
            year: y.year,
            heavenlyStem: y.stem,
            earthlyBranch: y.branch,
            combined: y.pillar,
            stemOhaeng: STEM_ELEMENT[y.stem] ?? '',
            branchOhaeng: BRANCH_ELEMENT[y.branch] ?? '',
            stemSibsin: TEN_GOD_TO_SIBSIN[stemSibKey] ?? '',
            branchSibsin: TEN_GOD_TO_SIBSIN[branchSibKey] ?? '',
        };
    });

    const strengthKey = result.strength?.level?.key ?? 'neutral';
    const strengthLabel = STRENGTH_LABELS[strengthKey] ?? '중화';
    const yongShenLabel = result.yongShen?.primary?.korean ?? '';

    return {
        pillars: { year: yearPillar, month: monthPillar, day: dayPillar, hour: hourPillar },
        ohaeng,
        sibsin,
        daeun,
        seun,
        ilgan: dayPillar.heavenlyStem,
        strength: strengthLabel,
        yongShen: yongShenLabel,
        solarDate,   // 음력→양력 변환 결과를 반환에 포함
    };
}
