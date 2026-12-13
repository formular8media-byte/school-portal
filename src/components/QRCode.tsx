import { useMemo } from 'react';

export function QRCode({ value, size = 84 }: { value: string; size?: number }) {
  const grid = useMemo(() => {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) {
      h ^= value.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const rand = (n: number) => {
      let x = Math.sin(h + n * 2654435761) * 10000;
      return x - Math.floor(x);
    };
    const n = 21;
    const cells: boolean[][] = [];
    for (let r = 0; r < n; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < n; c++) {
        const inFinder =
          (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
        if (inFinder) {
          const rr = r < 7 ? r : r - (n - 7);
          const cc = c < 7 ? c : c - (n - 7);
          const ring = Math.max(Math.abs(rr - 3), Math.abs(cc - 3));
          row.push(ring !== 2);
        } else {
          row.push(rand(r * n + c) > 0.52);
        }
      }
      cells.push(row);
    }
    return cells;
  }, [value]);

  const n = grid.length;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${n} ${n}`}
      shapeRendering="crispEdges"
      className="bg-white rounded-md p-1"
      aria-label="Receipt QR code"
    >
      {grid.flatMap((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#101d31" />
          ) : null
        )
      )}
    </svg>
  );
}
