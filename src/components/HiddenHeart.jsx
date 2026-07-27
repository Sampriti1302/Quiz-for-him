import "./HiddenHeart.css";

export default function HiddenHeart({ onDiscover }) {
  return (
    <button
      type="button"
      className="hidden-heart"
      aria-label="Hidden heart"
      title=""
      onClick={onDiscover}
    >
      ♥
    </button>
  );
}

export function HeartFlow({ step, riddle, answer, setAnswer, onSubmit, onClose, error }) {
  if (step === null || riddle === null) return null;

  return (
    <div className="overlay">
      <div className="modal heart-modal">
        <span className="heart-badge">Secret ♥</span>
        <h2>{riddle.prompt}</h2>
        {riddle.hint ? <p className="hint">{riddle.hint}</p> : null}
        {error ? <p className="heart-error">{error}</p> : null}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Your answer…"
            autoFocus
          />
          <div className="modal-actions">
            <button type="submit" className="btn primary">
              Submit
            </button>
            <button type="button" className="btn ghost" onClick={onClose}>
              Not yet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
