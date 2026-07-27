import { useState } from "react";

const WISH_KEY = "for-him-wishes-v1";

export function WishesScreen({ onDone }) {
  const [wishes, setWishes] = useState(Array(7).fill(""));
  const [saved, setSaved] = useState(false);

  function update(index, value) {
    setWishes((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  }

  function submit(e) {
    e.preventDefault();
    const trimmed = wishes.map((w) => w.trim());
    if (trimmed.some((w) => !w)) return;
    localStorage.setItem(WISH_KEY, JSON.stringify(trimmed));
    setSaved(true);
    onDone?.(trimmed);
  }

  return (
    <div className="panel">
      <span className="badge">7 wishes</span>
      <h2>Seven things you want to do with me</h2>
      <p>
        You made it through every challenge. Tell me seven wishes—we will make
        them real one day.
      </p>
      <form onSubmit={submit}>
        <div className="wishes-grid">
          {wishes.map((wish, i) => (
            <label key={i}>
              Wish {i + 1}
              <input
                value={wish}
                onChange={(ev) => update(i, ev.target.value)}
                placeholder="Something we will do together…"
                maxLength={200}
              />
            </label>
          ))}
        </div>
        {saved ? (
          <p className="feedback feedback--ok">
            Saved on this device. I cannot wait to read them with you. ❤️
          </p>
        ) : null}
        <div className="actions">
          <button type="submit" className="btn btn--primary">
            Save my seven wishes
          </button>
        </div>
      </form>
    </div>
  );
}

export function getSavedWishes() {
  try {
    const raw = localStorage.getItem(WISH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
