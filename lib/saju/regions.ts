export interface RegionInfo {
    id: string;
    name: string;
    longitudeDeg: number;
    tzOffsetHours: number;
}

export const DOMESTIC_REGIONS: RegionInfo[] = [
    { id: 'seoul', name: '서울/경기', longitudeDeg: 126.98, tzOffsetHours: 9 },
    { id: 'busan', name: '부산/경남', longitudeDeg: 129.08, tzOffsetHours: 9 },
    { id: 'daegu', name: '대구/경북', longitudeDeg: 128.60, tzOffsetHours: 9 },
    { id: 'incheon', name: '인천', longitudeDeg: 126.70, tzOffsetHours: 9 },
    { id: 'gwangju', name: '광주/전남', longitudeDeg: 126.85, tzOffsetHours: 9 },
    { id: 'daejeon', name: '대전/충청', longitudeDeg: 127.38, tzOffsetHours: 9 },
    { id: 'gangwon', name: '강원', longitudeDeg: 128.88, tzOffsetHours: 9 },
    { id: 'jeju', name: '제주', longitudeDeg: 126.52, tzOffsetHours: 9 },
];

export const OVERSEAS_REGIONS: RegionInfo[] = [
    { id: 'tokyo', name: '일본(도쿄)', longitudeDeg: 139.69, tzOffsetHours: 9 },
    { id: 'beijing', name: '중국(베이징)', longitudeDeg: 116.40, tzOffsetHours: 8 },
    { id: 'newyork', name: '미국 동부(뉴욕)', longitudeDeg: -74.00, tzOffsetHours: -5 }, // EST
    { id: 'losangeles', name: '미국 서부(LA)', longitudeDeg: -118.24, tzOffsetHours: -8 }, // PST
    { id: 'london', name: '영국(런던)', longitudeDeg: -0.12, tzOffsetHours: 0 },
    { id: 'paris', name: '프랑스(파리)', longitudeDeg: 2.35, tzOffsetHours: 1 },
    { id: 'berlin', name: '독일(베를린)', longitudeDeg: 13.40, tzOffsetHours: 1 },
    { id: 'sydney', name: '호주(시드니)', longitudeDeg: 151.20, tzOffsetHours: 10 },
];

export const DEFAULT_REGION = DOMESTIC_REGIONS[0]; // 서울
