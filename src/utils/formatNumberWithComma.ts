export default function formatNumberWithComma(value: string) {
  const num = value.replace(/,/g, ""); // 기존 콤마 제거
  if (isNaN(Number(num))) return value;
  return Number(num).toLocaleString(); // 1000 → "1,000"
}
