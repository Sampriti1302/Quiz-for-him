import { useState } from "react";
import { checkAnswer } from "../utils/checkAnswer";
import { TYPE_LABELS } from "../data/content";

export function ChallengeScreen({ challenge, index, total, onCorrect, onWrong }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    setError("");
    const ok = checkAnswer(input, challenge.answers, {
      date: Boolean(challenge.dateAnswer),
    });
    if (!ok) {
      setError("Wrong answer—you have to play from the start again.");
      onWrong();
      return;
    }
    onCorrect();
  }

  const pct = Math.round(((index + 1) / total) * 100);

  return (
    <>
      <div className="progress">
        <div className="progress__meta">
          <span>
            Question {index + 1} of {total}
          </span>
          <span>{pct}%</span>
        </div>
        <div className="progress__bar">
          <div className="progress__fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div className="panel">
        <span className="badge">{TYPE_LABELS[challenge.type]}</span>
        <h2>{challenge.title}</h2>
        <p>{challenge.prompt}</p>
        <form className="answer-row" onSubmit={submit}>
          <input
            value={input}
            onChange={(ev) => setInput(ev.target.value)}
            placeholder="Type your answer…"
            autoFocus
          />
          {error ? <p className="feedback feedback--error">{error}</p> : null}
          <button type="submit" className="btn btn--primary">
            Submit
          </button>
        </form>
      </div>
    </>
  );
}
