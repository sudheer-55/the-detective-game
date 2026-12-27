export default function Portrait({ suspect, index = 0 }) {
  const c = suspect.color
  const hair = index % 3
  return (
    <svg className="portrait" viewBox="0 0 200 240" role="img" aria-label={`Portrait of ${suspect.name}`}>
      <defs><linearGradient id={`p-${suspect.id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2236" /><stop offset="1" stopColor="#0a0d16" /></linearGradient></defs>
      <rect width="200" height="240" fill={`url(#p-${suspect.id})`} />
      <circle cx="100" cy="100" r="85" fill="#c9a45c" opacity="0.08" />
      <path d="M20 240c0-56 36-86 80-86s80 30 80 86z" fill={c} />
      <path d="M82 154l18 26 18-26" fill="#efe6d2" opacity="0.9" />
      <rect x="86" y="130" width="28" height="30" rx="10" fill="#d9b99a" />
      <ellipse cx="100" cy="98" rx="38" ry="46" fill="#e1c3a4" />
      {hair === 0 && <path d="M60 96c-4-44 26-58 44-56 28 2 40 22 36 56-8-22-22-30-40-30s-32 10-40 30z" fill="#1a1411" />}
      {hair === 1 && <path d="M58 100c-10-60 30-70 46-68 34 2 46 30 38 68-4-30-18-46-42-46s-36 16-42 46z" fill="#2c2320" />}
      {hair === 2 && <path d="M62 84c4-30 20-42 40-42 22 0 38 14 38 42-14-12-26-16-40-16s-26 4-38 16z" fill="#8c8c92" />}
      <circle cx="86" cy="100" r="3.4" fill="#1a1411" /><circle cx="114" cy="100" r="3.4" fill="#1a1411" />
      <path d="M88 122c8 5 16 5 24 0" stroke="#7a5037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}
