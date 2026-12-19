import type { VietnamZone } from '../types/heritage';

export const MAP_WIDTH = 540;
export const MAP_HEIGHT = 748;

export const MAP_BOUNDS = {
  minLat: 7.8,
  maxLat: 23.8,
  minLng: 101.8,
  maxLng: 113.8,
} as const;

export interface MapPoint {
  x: number;
  y: number;
}

export interface MapViewBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const ZONE_VIEWBOXES: Record<VietnamZone, MapViewBox> = {
  all: { x: 0, y: 0, width: MAP_WIDTH, height: MAP_HEIGHT },
  north: { x: 0, y: 0, width: 310, height: 429 },
  central: { x: 112, y: 175, width: 316, height: 438 },
  south: { x: 48, y: 342, width: 292, height: 404 },
};

export function projectVietnamCoord(lat: number, lng: number): MapPoint {
  const x =
    ((lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) *
    MAP_WIDTH;
  const y =
    ((MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) *
    MAP_HEIGHT;

  return {
    x: Number(x.toFixed(1)),
    y: Number(y.toFixed(1)),
  };
}

export function getPercentInViewBox(
  point: MapPoint,
  viewBox: MapViewBox
): { leftPercent: number; topPercent: number } {
  return {
    leftPercent: ((point.x - viewBox.x) / viewBox.width) * 100,
    topPercent: ((point.y - viewBox.y) / viewBox.height) * 100,
  };
}

export function getCustomMapViewBox(
  zone: VietnamZone,
  zoomFactor = 1,
  focusPoint?: MapPoint | null
): MapViewBox {
  const base = ZONE_VIEWBOXES[zone];
  const clampedZoom = Math.min(Math.max(zoomFactor, 1), 2.4);
  if (clampedZoom <= 1.01) {
    return base;
  }

  const width = Number((base.width / clampedZoom).toFixed(1));
  const height = Number((base.height / clampedZoom).toFixed(1));

  const center = focusPoint ?? {
    x: base.x + base.width / 2,
    y: base.y + base.height / 2,
  };

  let x = center.x - width / 2;
  let y = center.y - height / 2;

  x = Math.max(0, Math.min(x, MAP_WIDTH - width));
  y = Math.max(0, Math.min(y, MAP_HEIGHT - height));

  return {
    x: Number(x.toFixed(1)),
    y: Number(y.toFixed(1)),
    width,
    height,
  };
}

export function formatVietnamCoordinates(lat: number, lng: number): string {
  return `${lat.toFixed(2)}°B · ${lng.toFixed(2)}°Đ`;
}

export function toSmoothSvgPath(
  coords: [number, number][],
  closed = true,
  tension = 0.22
): string {
  if (coords.length < 2) {
    return '';
  }

  const pts = coords.map(([lat, lng]) => projectVietnamCoord(lat, lng));
  if (pts.length === 2) {
    return `M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y}`;
  }

  const commands: string[] = [`M ${pts[0].x} ${pts[0].y}`];
  const count = closed ? pts.length : pts.length - 1;

  for (let i = 0; i < count; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    const p3 = pts[(i + 2) % pts.length];

    const prev = !closed && i === 0 ? p1 : p0;
    const next = !closed && i + 2 >= pts.length ? p2 : p3;

    const cp1x = Number((p1.x + (p2.x - prev.x) * tension).toFixed(1));
    const cp1y = Number((p1.y + (p2.y - prev.y) * tension).toFixed(1));
    const cp2x = Number((p2.x - (next.x - p1.x) * tension).toFixed(1));
    const cp2y = Number((p2.y - (next.y - p1.y) * tension).toFixed(1));

    commands.push(`C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`);
  }

  if (closed) {
    commands.push('Z');
  }

  return commands.join(' ');
}

// Detailed ~108-point geographic outline of Vietnam mainland
const MAINLAND_LAT_LNG: [number, number][] = [
  // Far Northwest & Northern Border (Dien Bien -> Lao Cai -> Ha Giang -> Cao Bang -> Lang Son -> Quang Ninh)
  [22.4, 102.15],
  [22.62, 102.45],
  [22.74, 102.88],
  [22.78, 103.32],
  [22.52, 103.97],
  [22.84, 104.45],
  [23.16, 104.92],
  [23.38, 105.32],
  [23.14, 105.58],
  [22.96, 105.84],
  [22.98, 106.28],
  [22.85, 106.72],
  [22.44, 106.62],
  [22.02, 106.68],
  [21.74, 107.02],
  [21.62, 107.52],
  [21.53, 107.98],
  // Northeast & Red River Delta Coastline
  [21.34, 107.84],
  [21.12, 107.48],
  [20.96, 107.18],
  [20.82, 106.84],
  [20.68, 106.78],
  [20.48, 106.62],
  [20.28, 106.56],
  [20.04, 106.31],
  [19.92, 106.11],
  // North-Central Coastline (Thanh Hoa -> Nghe An -> Ha Tinh -> Quang Binh -> Quang Tri -> Hue)
  [19.74, 105.92],
  [19.44, 105.82],
  [19.12, 105.71],
  [18.81, 105.73],
  [18.54, 105.88],
  [18.28, 106.18],
  [18.08, 106.45],
  [17.78, 106.52],
  [17.47, 106.64],
  [17.24, 106.86],
  [17.07, 107.13],
  [16.88, 107.22],
  [16.66, 107.46],
  [16.56, 107.65],
  [16.34, 107.98],
  [16.18, 108.12],
  [16.12, 108.32],
  [16.01, 108.28],
  // South-Central Coastline (Da Nang -> Quang Nam -> Quang Ngai -> Binh Dinh -> Phu Yen -> Khanh Hoa -> Ninh Thuan -> Binh Thuan)
  [15.84, 108.42],
  [15.56, 108.62],
  [15.38, 108.79],
  [15.18, 108.92],
  [14.92, 108.96],
  [14.66, 109.08],
  [14.28, 109.16],
  [13.88, 109.25],
  [13.76, 109.24],
  [13.45, 109.25],
  [13.12, 109.33],
  [12.89, 109.46],
  [12.64, 109.36],
  [12.44, 109.25],
  [12.24, 109.21],
  [11.92, 109.21],
  [11.72, 109.16],
  [11.54, 109.04],
  [11.33, 108.88],
  [11.12, 108.58],
  [10.93, 108.30],
  [10.89, 108.08],
  [10.66, 107.77],
  [10.48, 107.48],
  [10.34, 107.08],
  // Mekong Delta & Gulf of Thailand Coastline
  [10.41, 106.92],
  [10.22, 106.78],
  [9.96, 106.66],
  [9.66, 106.56],
  [9.48, 106.22],
  [9.25, 105.84],
  [9.02, 105.42],
  [8.78, 105.14],
  [8.59, 104.73],
  [8.82, 104.78],
  [9.12, 104.84],
  [9.56, 104.86],
  [10.01, 105.08],
  [10.18, 104.84],
  [10.38, 104.48],
  // Western Border along Cambodia & Laos
  [10.56, 104.92],
  [10.74, 105.08],
  [10.86, 105.24],
  [10.82, 105.58],
  [10.78, 105.94],
  [11.14, 105.84],
  [11.58, 105.88],
  [11.86, 106.52],
  [12.04, 106.86],
  [12.26, 107.38],
  [12.88, 107.54],
  [13.38, 107.52],
  [13.84, 107.46],
  [14.38, 107.52],
  [14.68, 107.55],
  [15.22, 107.42],
  [15.84, 107.31],
  [16.24, 107.22],
  [16.62, 106.59],
  [17.14, 106.22],
  [17.72, 105.78],
  [18.42, 105.16],
  [18.92, 104.78],
  [19.44, 104.12],
  [19.72, 104.78],
  [20.28, 104.62],
  [20.84, 104.38],
  [20.92, 103.98],
  [21.08, 103.52],
  [21.22, 102.88],
  [21.82, 102.48],
];

const PHU_QUOC_LAT_LNG: [number, number][] = [
  [10.45, 103.86],
  [10.44, 104.04],
  [10.26, 104.06],
  [10.04, 104.03],
  [10.01, 103.98],
  [10.16, 103.94],
  [10.31, 103.84],
];

const CAT_BA_LAT_LNG: [number, number][] = [
  [20.83, 106.95],
  [20.82, 107.09],
  [20.72, 107.08],
  [20.73, 106.96],
];

const CON_SON_LAT_LNG: [number, number][] = [
  [8.72, 106.56],
  [8.73, 106.66],
  [8.64, 106.64],
  [8.65, 106.56],
];

// Subtle western/northern mainland backdrop (China, Laos, Cambodia borders) for true map context
const NEIGHBOR_WEST_LAT_LNG: [number, number][] = [
  [23.8, 101.8],
  [23.8, 108.8],
  [21.53, 107.98],
  [21.62, 107.52],
  [22.02, 106.68],
  [22.85, 106.72],
  [23.38, 105.32],
  [22.52, 103.97],
  [22.78, 103.32],
  [22.4, 102.15],
  [21.22, 102.88],
  [20.84, 104.38],
  [19.72, 104.78],
  [19.44, 104.12],
  [18.42, 105.16],
  [17.72, 105.78],
  [16.62, 106.59],
  [15.84, 107.31],
  [14.68, 107.55],
  [13.84, 107.46],
  [12.88, 107.54],
  [12.04, 106.86],
  [11.58, 105.88],
  [10.78, 105.94],
  [10.86, 105.24],
  [10.56, 104.92],
  [10.38, 104.48],
  [10.65, 103.5],
  [11.2, 102.5],
  [12.5, 101.8],
];

export const VIETNAM_MAINLAND_PATH = toSmoothSvgPath(MAINLAND_LAT_LNG, true, 0.2);
export const PHU_QUOC_PATH = toSmoothSvgPath(PHU_QUOC_LAT_LNG, true, 0.22);
export const CAT_BA_PATH = toSmoothSvgPath(CAT_BA_LAT_LNG, true, 0.22);
export const CON_SON_PATH = toSmoothSvgPath(CON_SON_LAT_LNG, true, 0.22);
export const NEIGHBOR_CONTEXT_PATH = toSmoothSvgPath(NEIGHBOR_WEST_LAT_LNG, true, 0.14);

export const CON_DAO_CENTER = projectVietnamCoord(8.6856, 106.6075);

export const COASTAL_ISLETS = [
  { name: 'Cô Tô', ...projectVietnamCoord(20.98, 107.77), r: 1.9 },
  { name: 'Bạch Long Vĩ', ...projectVietnamCoord(20.13, 107.73), r: 1.6 },
  { name: 'Cồn Cỏ', ...projectVietnamCoord(17.16, 107.34), r: 1.5 },
  { name: 'Cù Lao Chàm', ...projectVietnamCoord(15.96, 108.51), r: 1.7 },
  { name: 'Lý Sơn', ...projectVietnamCoord(15.38, 109.12), r: 1.8 },
  { name: 'Phú Quý', ...projectVietnamCoord(10.53, 108.94), r: 1.9 },
  { name: 'Nam Du', ...projectVietnamCoord(9.68, 104.35), r: 1.5 },
  { name: 'Thổ Chu', ...projectVietnamCoord(9.30, 103.47), r: 1.6 },
];

export const VIETNAM_RIVERS = [
  {
    name: 'Sông Hồng',
    path: toSmoothSvgPath(
      [
        [22.5, 103.98],
        [21.72, 104.9],
        [21.32, 105.42],
        [21.03, 105.86],
        [20.66, 106.08],
        [20.28, 106.55],
      ],
      false,
      0.24
    ),
  },
  {
    name: 'Sông Đà',
    path: toSmoothSvgPath(
      [
        [22.36, 102.78],
        [21.9, 103.16],
        [21.48, 103.75],
        [21.14, 104.4],
        [20.82, 105.32],
        [21.25, 105.36],
      ],
      false,
      0.24
    ),
  },
  {
    name: 'Sông Cả',
    path: toSmoothSvgPath(
      [
        [19.4, 104.3],
        [19.12, 104.88],
        [18.88, 105.35],
        [18.75, 105.75],
      ],
      false,
      0.24
    ),
  },
  {
    name: 'Sông Thạch Hãn',
    path: toSmoothSvgPath(
      [
        [16.64, 106.78],
        [16.75, 107.18],
        [16.9, 107.19],
      ],
      false,
      0.24
    ),
  },
  {
    name: 'Sông Đồng Nai',
    path: toSmoothSvgPath(
      [
        [11.72, 108.1],
        [11.35, 107.45],
        [10.94, 106.88],
        [10.74, 106.76],
        [10.42, 106.92],
      ],
      false,
      0.24
    ),
  },
  {
    name: 'Sông Tiền',
    path: toSmoothSvgPath(
      [
        [10.86, 105.22],
        [10.46, 105.62],
        [10.25, 105.98],
        [10.22, 106.42],
        [10.02, 106.64],
      ],
      false,
      0.24
    ),
  },
  {
    name: 'Sông Hậu',
    path: toSmoothSvgPath(
      [
        [10.72, 105.08],
        [10.38, 105.42],
        [10.04, 105.78],
        [9.72, 106.06],
        [9.48, 106.22],
      ],
      false,
      0.24
    ),
  },
];

export const REFERENCE_CITIES = [
  { name: 'Hải Phòng', ...projectVietnamCoord(20.8449, 106.6881), anchor: 'start' as const, dx: 4.5, dy: 2 },
  { name: 'Huế', ...projectVietnamCoord(16.4637, 107.5909), anchor: 'end' as const, dx: -4.5, dy: 1.5 },
  { name: 'Đà Nẵng', ...projectVietnamCoord(16.0544, 108.2022), anchor: 'end' as const, dx: -4.5, dy: 2.5 },
  { name: 'Cần Thơ', ...projectVietnamCoord(10.0452, 105.7469), anchor: 'end' as const, dx: -4.5, dy: 2 },
];

export const ARCHIPELAGO_MARKERS = [
  {
    name: 'QĐ. Hoàng Sa',
    sublabel: '(Đà Nẵng · Việt Nam)',
    ...projectVietnamCoord(16.55, 111.75),
  },
  {
    name: 'QĐ. Trường Sa',
    sublabel: '(Khánh Hòa · Việt Nam)',
    ...projectVietnamCoord(10.15, 112.65),
  },
];

export const LAT_GRID_LINES = [22, 18, 14, 10].map((lat) => ({
  label: `${lat}°B`,
  y: projectVietnamCoord(lat, 105).y,
}));

export const LNG_GRID_LINES = [104, 108, 112].map((lng) => ({
  label: `${lng}°Đ`,
  x: projectVietnamCoord(15, lng).x,
}));

export const ZONE_DIVIDER_LINES = [
  {
    label: 'Bắc Bộ',
    y: projectVietnamCoord(20.0, 105.0).y,
  },
  {
    label: 'Trung Bộ & Tây Nguyên',
    y: projectVietnamCoord(11.7, 107.0).y,
  },
];
