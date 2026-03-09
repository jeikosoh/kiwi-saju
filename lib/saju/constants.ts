export const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
export const HEAVENLY_STEMS_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];

export const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
export const EARTHLY_BRANCHES_KO = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];

export const STEM_ELEMENT: Record<string, string> = {
    甲: '목', 乙: '목', 丙: '화', 丁: '화', 戊: '토',
    己: '토', 庚: '금', 辛: '금', 壬: '수', 癸: '수',
};
export const STEM_YINYANG: Record<string, string> = {
    甲: '양', 乙: '음', 丙: '양', 丁: '음', 戊: '양',
    己: '음', 庚: '양', 辛: '음', 壬: '양', 癸: '음',
};
export const BRANCH_ELEMENT: Record<string, string> = {
    子: '수', 丑: '토', 寅: '목', 卯: '목', 辰: '토', 巳: '화',
    午: '화', 未: '토', 申: '금', 酉: '금', 戌: '토', 亥: '수',
};
export const BRANCH_HIDDEN_MAIN: Record<string, string> = {
    子: '癸', 丑: '己', 寅: '甲', 卯: '乙', 辰: '戊', 巳: '丙',
    午: '丁', 未: '己', 申: '庚', 酉: '辛', 戌: '戊', 亥: '壬',
};

export const OHAENG_COLORS: Record<string, string> = {
    목: '#2D6A4F',
    화: '#C0392B',
    토: '#C9A84C',
    금: '#6B7280',
    수: '#1D3557',
};

export const OHAENG_HANJA: Record<string, string> = {
    목: '木', 화: '火', 토: '土', 금: '金', 수: '水',
};

export const SIBSIN_NAMES: Record<string, { name: string; hanja: string; description: string }> = {
    '비겁': { name: '비겁', hanja: '比劫', description: '나와 같은 오행. 경쟁심, 자존심, 독립심을 상징합니다.' },
    '식상': { name: '식상', hanja: '食傷', description: '내가 생하는 오행. 표현력, 창의성, 자식을 상징합니다.' },
    '재성': { name: '재성', hanja: '財星', description: '내가 극하는 오행. 재물, 부, 아버지를 상징합니다.' },
    '관성': { name: '관성', hanja: '官星', description: '나를 극하는 오행. 명예, 직업, 남편(여성)을 상징합니다.' },
    '인성': { name: '인성', hanja: '印星', description: '나를 생하는 오행. 학문, 어머니, 귀인을 상징합니다.' },
};

export const STRENGTH_DESC: Record<string, { label: string; color: string }> = {
    'very-strong': { label: '매우 강함', color: '#C0392B' },
    'strong': { label: '강함', color: '#E67E22' },
    'slightly-strong': { label: '약간 강함', color: '#F39C12' },
    'neutral': { label: '중화', color: '#2D6A4F' },
    'slightly-weak': { label: '약간 약함', color: '#3498DB' },
    'weak': { label: '약함', color: '#2980B9' },
    'very-weak': { label: '매우 약함', color: '#1D3557' },
};
