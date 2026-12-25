/**
 * Mảng ảnh cắt theo đường chéo 45 độ, 7 ảnh một dải.
 * Đường "/" là x + y = s, đường "\" là x - y = d. Mỗi ô nằm giữa hai đường "/"
 * và hai đường "\"; ô không có đường chặn thì kéo tới mép dải.
 */
type Point = [number, number];

type Slot = {
  s: [number?, number?];
  d: [number?, number?];
  /** Điểm đặt khuôn mặt trong ô, tính theo tọa độ của dải */
  face: Point;
};

type Layout = { width: number; height: number; gap: number; slots: Slot[] };

export type Tile = {
  /** Vị trí ô trong dải và ảnh trong ô, đều là % */
  box: { left: string; top: string; width: string; height: string };
  image: { left: string; top: string; width: string; height: string };
  clipPath: string;
  /** Các đỉnh theo hệ 0-100, dùng để vẽ viền focus */
  points: string;
  /** Bề ngang ảnh so với màn hình, dùng cho sizes */
  vw: number;
};

export const wide: Layout = {
  width: 743,
  height: 262,
  gap: 12,
  slots: [
    { s: [undefined, 385], d: [-90], face: [165, 78] },
    { s: [undefined, 385], d: [undefined, -90], face: [48, 192] },
    { s: [385, 610], d: [130, 345], face: [367, 122] },
    { s: [385, 610], d: [undefined, 130], face: [257, 206] },
    { s: [385, 610], d: [345], face: [478, 48] },
    { s: [610], d: [undefined, 560], face: [588, 150] },
    { s: [610], d: [560], face: [694, 52] },
  ],
};

export const tall: Layout = {
  width: 390,
  height: 760,
  gap: 9,
  slots: [
    { s: [260, 520], d: [-20], face: [262, 112] },
    { s: [780], d: [-250], face: [348, 512] },
    { s: [260, 520], d: [undefined, -20], face: [112, 270] },
    { s: [undefined, 260], d: [], face: [84, 84] },
    { s: [520, 780], d: [-160], face: [298, 300] },
    { s: [780], d: [undefined, -250], face: [262, 655] },
    { s: [520, 780], d: [undefined, -160], face: [125, 520] },
  ],
};

/** Giữ phần đa giác có ax + by <= c */
function clip(polygon: Point[], a: number, b: number, c: number): Point[] {
  const side = ([x, y]: Point) => a * x + b * y - c;
  return polygon.flatMap((from, i) => {
    const to = polygon[(i + 1) % polygon.length];
    const [p, q] = [side(from), side(to)];
    const kept: Point[] = p <= 0 ? [from] : [];
    if (p * q < 0) {
      const t = p / (p - q);
      kept.push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
    }
    return kept;
  });
}

const percent = (value: number) => `${(value * 100).toFixed(2)}%`;

export function placeTile(
  layout: Layout,
  index: number,
  mirrored: boolean,
  photo: { ratio: number; focus: [number, number]; zoom?: number },
): Tile {
  const { width: W, height: H, gap } = layout;
  const { s, d, face } = layout.slots[index];
  const inset = gap * Math.SQRT1_2;

  let polygon: Point[] = [[0, 0], [W, 0], [W, H], [0, H]];
  if (s[0] !== undefined) polygon = clip(polygon, -1, -1, -(s[0] + inset));
  if (s[1] !== undefined) polygon = clip(polygon, 1, 1, s[1] - inset);
  if (d[0] !== undefined) polygon = clip(polygon, -1, 1, -(d[0] + inset));
  if (d[1] !== undefined) polygon = clip(polygon, 1, -1, d[1] - inset);
  const flip = ([x, y]: Point): Point => (mirrored ? [W - x, y] : [x, y]);
  polygon = polygon.map(flip);

  const xs = polygon.map(([x]) => x);
  const ys = polygon.map(([, y]) => y);
  const [left, top] = [Math.min(...xs), Math.min(...ys)];
  const [w, h] = [Math.max(...xs) - left, Math.max(...ys) - top];

  // Phủ kín ô, rồi dời ảnh cho khuôn mặt rơi vào điểm `face`
  const imageW = Math.max(w, h * photo.ratio) * (photo.zoom ?? 1);
  const imageH = imageW / photo.ratio;
  const [faceX, faceY] = flip(face);
  const shift = (offset: number, size: number, box: number) =>
    Math.min(0, Math.max(box - size, offset));
  const imageX = shift(faceX - left - photo.focus[0] * imageW, imageW, w);
  const imageY = shift(faceY - top - photo.focus[1] * imageH, imageH, h);

  const corners = polygon.map(([x, y]) => [(x - left) / w, (y - top) / h]);
  return {
    box: {
      left: percent(left / W),
      top: percent(top / H),
      width: percent(w / W),
      height: percent(h / H),
    },
    image: {
      left: percent(imageX / w),
      top: percent(imageY / h),
      width: percent(imageW / w),
      height: percent(imageH / h),
    },
    clipPath: `polygon(${corners.map(([x, y]) => `${percent(x)} ${percent(y)}`).join(", ")})`,
    points: corners.map(([x, y]) => `${(x * 100).toFixed(2)},${(y * 100).toFixed(2)}`).join(" "),
    vw: Math.ceil((imageW / W) * 100),
  };
}
