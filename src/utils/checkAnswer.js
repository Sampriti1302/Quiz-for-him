function normalize(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.,!/\\-]/g, (c) => (c === "-" || c === "/" ? "-" : ""));
}

function normalizeDate(value) {
  const n = normalize(value).replace(/\s/g, "");
  const patterns = [
    /^(\d{1,2})-(\d{1,2})-(\d{4})$/,
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/,
    /^(\d{4})-(\d{1,2})-(\d{1,2})$/,
  ];
  for (const re of patterns) {
    const m = n.match(re);
    if (!m) continue;
    if (m[0].length === 10 && m[1].length === 4) {
      return `${m[3].padStart(2, "0")}-${m[2].padStart(2, "0")}-${m[1]}`;
    }
    return `${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}-${m[3]}`;
  }
  return n;
}

export function checkAnswer(userAnswer, acceptableAnswers, options = {}) {
  const { date = false } = options;
  const user = date ? normalizeDate(userAnswer) : normalize(userAnswer);

  return acceptableAnswers.some((raw) => {
    const expected = date ? normalizeDate(raw) : normalize(raw);
    return user === expected || user.includes(expected) || expected.includes(user);
  });
}
