import { useMemo, useState } from "react";
import { checkAnswer } from "../utils/checkAnswer";

export function HeartRiddleFlow({ riddles, onSuccess, onClose }) {
  const [step, setStep] = useState(0);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const current = riddles[step];
  const isLast = step >= riddles.length - 1;

  const title = useMemo(() => {
    if (step === 0) return "You found my hidden heart";
    return "One more secret…";
  }, [step]);

  function submit(e) {
    e.preventDefault();
    setError("");
    const ok = checkAnswer(input, current.answers, {
      date: Boolean(current.dateAnswer),
    });
    if (!ok) {
      setError("Not quite, Pookie. Try again.");
      return;
    }
    if (isLast) {
      onSuccess();
      return;
    }
    setStep((s) => s + 1);
    setInput("");
  }

  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="overlay__card">
        <h2>{title}</h2>
        <p>{current.prompt}</p>
        <form className="answer-row" onSubmit={submit}>
          <input
            value={input}
            onChange={(ev) => setInput(ev.target.value)}
            placeholder="Your answer…"
            autoFocus
          />
          {error ? <p className="feedback feedback--error">{error}</p> : null}
          <div className="actions">
            <button type="submit" className="btn btn--primary">
              {isLast ? "Unlock message" : "Next"}
            </button>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
