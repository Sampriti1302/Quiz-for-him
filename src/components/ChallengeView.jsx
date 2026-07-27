import { useState } from "react";
import { checkMcqAnswer, checkTextAnswer } from "../data/content.js";

export default function ChallengeView({ challenge, index, total, onCorrect, onWrong }) {
  const [text, setText] = useState("");
  const [selected, setSelected] = useState("");
  const [orderPick, setOrderPick] = useState([]);

  const submitText = () => {
    if (checkTextAnswer(text, challenge.answers)) onCorrect();
    else onWrong();
  };

  const submitMcq = (choice) => {
    setSelected(choice);
    if (checkMcqAnswer(choice, challenge.answers)) onCorrect();
    else onWrong();
  };

  const toggleOrder = (item) => {
    if (orderPick.includes(item)) {
      setOrderPick(orderPick.filter((x) => x !== item));
      return;
    }
    if (orderPick.length >= challenge.correctOrder.length) return;
    setOrderPick([...orderPick, item]);
  };

  const submitOrder = () => {
    const ok =
      orderPick.length === challenge.correctOrder.length &&
      orderPick.every((v, i) => v === challenge.correctOrder[i]);
    if (ok) onCorrect();
    else onWrong();
  };

  return (
    <div className="challenge-card">
      <div className="challenge-meta">
        <span className="section-tag">{challenge.section}</span>
        <span className="progress-text">
          {index + 1} / {total}
        </span>
      </div>
      <h2 className="challenge-prompt">{challenge.prompt}</h2>
      {challenge.hint ? <p className="hint">{challenge.hint}</p> : null}

      {challenge.type === "text" && (
        <form
          className="answer-form"
          onSubmit={(e) => {
            e.preventDefault();
            submitText();
          }}
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your answer…"
            autoFocus
          />
          <button type="submit" className="btn primary">
            Check
          </button>
        </form>
      )}

      {challenge.type === "mcq" && (
        <div className="mcq-grid">
          {challenge.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`mcq-option ${selected === opt ? "picked" : ""}`}
              onClick={() => submitMcq(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {challenge.type === "reorder" && (
        <div className="reorder-block">
          <p className="reorder-hint">Selected order: {orderPick.length ? orderPick.join(" → ") : "—"}</p>
          <div className="reorder-options">
            {challenge.options.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`reorder-chip ${orderPick.includes(opt) ? "active" : ""}`}
                onClick={() => toggleOrder(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn primary"
            disabled={orderPick.length !== challenge.correctOrder.length}
            onClick={submitOrder}
          >
            Lock order
          </button>
        </div>
      )}
    </div>
  );
}
