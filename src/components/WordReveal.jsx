// Reveals text one word after another.
export default function WordReveal({ text, step = 0.22, start = 0.3 }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i}><span className="word" style={{ animationDelay: `${start + i * step}s` }}>{w}</span>{' '}</span>
      ))}
    </>
  )
}
