export function HiddenMessage({ text, onClose }) {
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="message-card" style={{ width: "min(560px, 100%)" }}>
        <div className="message-card__bg" aria-hidden />
        <div className="message-card__body">
          {text}
          <div className="actions" style={{ marginTop: "1.25rem" }}>
            <button type="button" className="btn btn--primary" onClick={onClose}>
              Keep this close to your heart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
