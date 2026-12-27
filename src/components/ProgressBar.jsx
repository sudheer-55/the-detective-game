export default function ProgressBar({ current, total }) {
  return (
    <div className="story-progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current + 1} aria-label="Story progress">
      {Array.from({ length: total }).map((_, i) => <span key={i} className={i <= current ? 'done' : ''} />)}
    </div>
  )
}
