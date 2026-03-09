import { create } from 'zustand';
import type { SajuResult, BirthInput } from '@/lib/saju/ISajuEngine';

interface SajuState {
    input: BirthInput | null;
    result: SajuResult | null;
    aiInterpretation: string | null;
    isCalculating: boolean;
    isInterpreting: boolean;
    error: string | null;
    setInput: (input: BirthInput) => void;
    calculate: () => Promise<void>;
    reset: () => void;
}

export const useSajuStore = create<SajuState>((set, get) => ({
    input: null,
    result: null,
    aiInterpretation: null,
    isCalculating: false,
    isInterpreting: false,
    error: null,

    setInput: (input) => set({ input }),

    calculate: async () => {
        const { input } = get();
        if (!input) return;

        set({ isCalculating: true, error: null, result: null, aiInterpretation: null });

        try {
            const res = await fetch('/api/calculate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(input),
            });
            if (!res.ok) throw new Error('계산 중 오류가 발생했습니다.');
            const data = await res.json();
            set({ result: data, isCalculating: false });

            // Request AI interpretation as a detached background promise
            set({ isInterpreting: true });
            fetch('/api/interpret', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ result: data, input }),
            }).then(async (aiRes) => {
                if (aiRes.ok) {
                    const aiData = await aiRes.json();
                    set({ aiInterpretation: aiData.interpretation });
                } else {
                    set({ aiInterpretation: '해석을 불러오는 중 오류가 발생했습니다.' });
                }
            }).catch(e => {
                console.error('AI Interpretation Failed:', e);
                set({ aiInterpretation: '해석 서버와 통신할 수 없습니다.' });
            }).finally(() => {
                set({ isInterpreting: false });
            });
        } catch (e) {
            set({ error: (e as Error).message, isCalculating: false, isInterpreting: false });
        }
    },

    reset: () => set({ input: null, result: null, aiInterpretation: null, error: null }),
}));
