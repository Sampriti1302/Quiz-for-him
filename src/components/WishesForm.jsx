import { useState } from "react";

const WISH_KEY = "for_him_wishes_v1";

export default function WishesForm({ onDone }) {
  const [wishes, setWishes] = useState(Array(7).fill(""));
  const [saved, setSaved] = useState(false);

  const update = (i, value) => {
    const next = [...wishes];
    next[i] = value;
    setWishes(next);
  };

  const submit = (e) => {
    e.preventDefault();
    const trimmed = wishes.map((w) => w.trim());
    if (trimmed.some((w) => !w)) return;
    localStorage.setItem(WISH_KEY, JSON.stringify(trimmed));
    setSaved(true);
    onDone(trimmed);
  };

  if (saved) {
    return (
      <div className="challenge-card wishes-card">
        <h2>Your 7 wishes are saved, babe</h2>
        <p className="sub">I’ll read every one. Thank you for playing with all your heart.</p>
        <ul className="wish-list">
          {wishes.map((w, i) => (
            <li key={i}>
              <span>{i + 1}.</span> {w.trim()}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="challenge-card wishes-card">
      <h2>Seven wishes with me</h2>
      <p className="sub">Tell me 7 things you want us to do together. Be honest—I’m listening.</p>
      <form onSubmit={submit} className="wishes-form">
        {wishes.map((w, i) => (
          <label key={i} className="wish-field">
            <span>Wish {i + 1}</span>
            <input
              type="text"
              value={w}
              onChange={(e) => update(i, e.target.value)}
              placeholder="Something we’ll make happen…"
              maxLength={200}
            />
          </label>
        ))}
        <button type="submit" className="btn primary">
          Send wishes to her heart
        </button>
      </form>
    </div>
  );
}

export function loadSavedWishes() {
  try {
    const raw = localStorage.getItem(WISH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
