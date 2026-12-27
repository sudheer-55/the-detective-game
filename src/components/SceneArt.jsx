// Generated, animated cinematic backdrops (no image files). Swap for <img> to use real art.
const T = {
  manor: ['#060a18', '#2b3358', 'building', 'moon', 'rain'], study: ['#150f0a', '#4f3822', 'shelves', 'lamp'], hall: ['#120e1c', '#42314d', 'columns', 'lamp'],
  corridor: ['#0a0d14', '#2f3d4a', 'columns', 'lamp'], tower: ['#04071a', '#22366a', 'skyline', 'moon'], office: ['#080d1a', '#2a3b58', 'shelves', 'lamp'],
  boardroom: ['#0b0f1b', '#3a4262', 'columns', 'lamp'], night: ['#03060f', '#1f2a4c', 'skyline', 'moon', 'rain'], lift: ['#07080c', '#3c3c48', 'columns', 'lamp'],
  hotel: ['#070c1e', '#3a2c66', 'building', 'moon', 'rain'], stairs: ['#10080f', '#55303f', 'columns', 'lamp'], ballroom: ['#160b10', '#643720', 'columns', 'lamp'],
  kitchen: ['#150d08', '#5a3a1e', 'shelves', 'lamp'], gallery: ['#0c0c12', '#3b3b52', 'columns', 'lamp'], pitch: ['#07111a', '#2b4a52', 'skyline', 'moon', 'rain'], garden: ['#060c14', '#27463f', 'building', 'moon'],
  lobby: ['#0e0c0a', '#4e3d29', 'shelves', 'lamp'], terrace: ['#03060f', '#2a3a6c', 'skyline', 'moon'],
}
const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x) }

export default function SceneArt({ theme = 'manor' }) {
  const [top, glow, motif, light, weather] = T[theme] || T.manor
  const id = `g-${theme}`
  const outdoor = light === 'moon'
  return (
    <svg className="scene-art" viewBox="40 0 720 450" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="-250" x2="0" y2="450"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={glow} /></linearGradient>
        <radialGradient id={`${id}-l`}><stop offset="0" stopColor="#f0d28a" stopOpacity="0.55" /><stop offset="1" stopColor="#f0d28a" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-v`} gradientUnits="userSpaceOnUse" cx="400" cy="225" r="520"><stop offset="0.45" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.85" /></radialGradient>
        <filter id={`${id}-b`}><feGaussianBlur stdDeviation="22" /></filter>
      </defs>
      <rect x="-2500" y="-2500" width="5800" height="2950" fill={`url(#${id})`} />
      {outdoor && Array.from({ length: 140 }).map((_, i) => (
        <circle key={i} className="star" cx={rnd(i, 1) * 2400 - 800} cy={rnd(i, 2) * 1000 - 740} r={0.5 + rnd(i, 3) * 1.4} fill="#f6ecd0" style={{ animationDelay: `${rnd(i, 4) * 4}s`, animationDuration: `${2 + rnd(i, 5) * 3}s` }} />
      ))}
      {outdoor && <g className="moon"><circle cx="620" cy="95" r="170" fill={`url(#${id}-l)`} /><circle cx="620" cy="95" r="34" fill="#f6ecd0" /><circle cx="632" cy="88" r="30" fill={top} opacity="0.35" /></g>}
      {!outdoor && <ellipse className="lamp" cx="400" cy="190" rx="330" ry="230" fill={`url(#${id}-l)`} />}
      {motif === 'building' && (<g fill="#05070f"><rect x="150" y="170" width="500" height="280" /><polygon points="130,170 400,70 670,170" /><rect x="380" y="40" width="40" height="60" />
        {[210, 290, 370, 450, 530].map((x, i) => <rect key={x} className="win" x={x} y="220" width="36" height="56" fill="#f0d28a" style={{ animationDelay: `${i * 0.9}s` }} />)}
        {[210, 290, 450, 530].map((x, i) => <rect key={`b${x}`} className="win" x={x} y="310" width="36" height="56" fill="#f0d28a" style={{ animationDelay: `${i * 1.3 + 0.4}s` }} />)}
        <rect x="372" y="340" width="56" height="110" fill="#f0d28a" opacity="0.4" /></g>)}
      {motif === 'shelves' && (<g fill="#05060a" opacity="0.92"><rect x="40" y="50" width="220" height="400" /><rect x="540" y="50" width="220" height="400" />
        {[100, 160, 220, 280, 340].map((y) => <g key={y}><rect x="50" y={y} width="200" height="5" fill="#c9a45c" opacity="0.45" /><rect x="550" y={y} width="200" height="5" fill="#c9a45c" opacity="0.45" />
          {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={58 + k * 30 + rnd(y, k) * 6} y={y - 36 + rnd(k, y) * 10} width={14 + rnd(y, k + 3) * 8} height={36 - rnd(k, y) * 10} fill="#7a4a3a" opacity="0.5" />)}</g>)}
        <rect x="320" y="310" width="160" height="140" /><rect x="372" y="270" width="56" height="8" fill="#f0d28a" /></g>)}
      {motif === 'columns' && (<g fill="#05060a" opacity="0.94">{[50, 220, 536, 706].map((x) => <rect key={x} x={x} y="30" width="46" height="420" />)}
        <rect x="320" y="140" width="160" height="310" fill="#0a0c15" /><rect className="win" x="340" y="160" width="120" height="290" fill="#f0d28a" opacity="0.3" /></g>)}
      {motif === 'skyline' && (<g fill="#04060e">{[20, 110, 200, 290, 410, 510, 600, 700].map((x, i) => <rect key={x} x={x} y={170 - ((i * 37) % 90)} width="84" height="320" />)}
        {Array.from({ length: 32 }).map((_, i) => <rect key={i} className="win" x={34 + (i % 8) * 90} y={220 + Math.floor(i / 8) * 46} width="9" height="14" fill="#f0d28a" opacity="0.85" style={{ animationDelay: `${rnd(i, 7) * 6}s`, animationDuration: `${4 + rnd(i, 8) * 6}s` }} />)}</g>)}
      <g filter={`url(#${id}-b)`} opacity="0.5"><ellipse className="fog f1" cx="200" cy="380" rx="320" ry="40" fill="#cfd6ea" /><ellipse className="fog f2" cx="620" cy="410" rx="360" ry="44" fill="#cfd6ea" /></g>
      {!outdoor && Array.from({ length: 26 }).map((_, i) => <circle key={i} className="dust" cx={rnd(i, 9) * 800} cy={rnd(i, 10) * 450} r={0.8 + rnd(i, 11) * 1.6} fill="#f0d28a" style={{ animationDelay: `${rnd(i, 12) * 8}s`, animationDuration: `${8 + rnd(i, 13) * 8}s` }} />)}
      {weather === 'rain' && Array.from({ length: 55 }).map((_, i) => <line key={i} className="rain" x1={rnd(i, 14) * 860} y1="-40" x2={rnd(i, 14) * 860 - 10} y2="-14" stroke="#b7c4e6" strokeWidth="1" style={{ animationDelay: `${rnd(i, 15)}s`, animationDuration: `${0.7 + rnd(i, 16) * 0.5}s` }} />)}
      <rect x="-2500" y="-2500" width="5800" height="2950" fill={`url(#${id}-v)`} />
    </svg>
  )
}
