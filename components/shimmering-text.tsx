import type { CSSProperties } from "react";

/**
 * Từng chữ cái sáng lên, nhấc nhẹ rồi hạ xuống, lần lượt và lặp lại.
 * Theo ShimmeringText của PrequelUI Animate (MIT), viết lại bằng CSS (.shimmer)
 * nên không cần thư viện motion. Mỗi phần tử của `lines` là một dòng.
 */
export function ShimmeringText({ lines, duration = 1.4 }: { lines: string[]; duration?: number }) {
  const rows = lines.map((line) => Array.from(line.normalize("NFC")));
  const total = rows.flat().length;

  return (
    <>
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden>
        {rows.map((chars, row) => {
          const offset = rows.slice(0, row).flat().length;
          return (
            <span key={row} className="block whitespace-nowrap">
              {chars.map((char, i) => (
                <span
                  key={i}
                  className="shimmer"
                  style={
                    {
                      "--shimmer-delay": `${(((offset + i) * duration) / total).toFixed(3)}s`,
                      "--shimmer-cycle": `${(duration + total * 0.045).toFixed(3)}s`,
                    } as CSSProperties
                  }
                >
                  {char}
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </>
  );
}
