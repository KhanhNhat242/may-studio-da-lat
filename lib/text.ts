/** Nối 2 tiếng cuối (và các tên riêng) bằng dấu cách không ngắt, để dòng cuối không bị rớt một chữ. */
export function keep(text: string): string {
  return text
    .replace(/Đà Lạt|Mây Studio/g, (name) => name.replace(" ", "\u00a0"))
    .replace(/ (\S+)$/, "\u00a0$1");
}
