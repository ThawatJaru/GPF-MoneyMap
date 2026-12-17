export function Donut({ parts, size = 130 }) {
  const total = parts.reduce((s, x) => s + Math.max(0, x.value), 0) || 1;
  const r = 50, c = 2 * Math.PI * r;
  let off = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 130 130">
      {parts.map((x) => {
        const len = (Math.max(0, x.value) / total) * c;
        const el = (
          <circle key={x.label} r={r} cx="65" cy="65" fill="none" stroke={x.color} strokeWidth="22"
            strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-off} transform="rotate(-90 65 65)" />
        );
        off += len;
        return el;
      })}
    </svg>
  );
}

export function LineChart({ series }) {
  const W = 320, H = 140, pad = 24;
  const max = Math.max(...series.map((s) => s.bal)) || 1;
  const n = series.length - 1 || 1;
  const pts = series.map((s, i) => [pad + (i / n) * (W - pad * 2), H - pad - (s.bal / max) * (H - pad * 2)]);
  const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = `${d} L ${pts[pts.length - 1][0]} ${H - pad} L ${pts[0][0]} ${H - pad} Z`;
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="กราฟยอดเงิน กบข.">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f7cf0" stopOpacity=".35" />
          <stop offset="1" stopColor="#2f7cf0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="#dde6f3" />
      <path d={area} fill="url(#g)" />
      <path d={d} fill="none" stroke="#1257c7" strokeWidth="3" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="5" fill="#ffc21a" stroke="#1257c7" strokeWidth="2" />
      <text x={pad} y={H - 6} fontSize="11" fill="#5b6b86">อายุ {series[0].age}</text>
      <text x={W - pad} y={H - 6} fontSize="11" fill="#5b6b86" textAnchor="end">อายุ {series[series.length - 1].age}</text>
    </svg>
  );
}
