export default function ResultModal({ title, text, confirmLabel, onConfirm, onCancel }) {
  return (
    <div className="modal-back" role="dialog" aria-modal="true" aria-labelledby="m-title">
      <div className="modal"><h3 id="m-title">{title}</h3><p>{text}</p>
        <div className="row"><button className="btn ghost" onClick={onCancel}>Cancel</button><button className="btn danger" onClick={onConfirm}>{confirmLabel}</button></div></div>
    </div>
  )
}
