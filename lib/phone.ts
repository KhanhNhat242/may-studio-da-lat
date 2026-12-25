/** Số di động Việt Nam: 0xxxxxxxxx hoặc +84xxxxxxxxx, cho phép dấu cách, chấm, gạch. */
export function isVnPhone(value: string): boolean {
  return /^(0|\+?84)[35789]\d{8}$/.test(value.replace(/[\s.-]/g, ""));
}
