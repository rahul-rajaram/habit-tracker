// Dates are stored as "YYYY-MM-DD" in the user's local time
export function toKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function dayBefore(key) {
  const [y, m, d] = key.split('-').map(Number);
  return toKey(new Date(y, m - 1, d - 1));
}

// Days in a row ending today (or yesterday, if today is not done yet)
export function currentStreak(dates, today) {
  let day = dates.includes(today) ? today : dayBefore(today);
  let count = 0;
  while (dates.includes(day)) {
    count++;
    day = dayBefore(day);
  }
  return count;
}

export function longestStreak(dates) {
  const sorted = [...dates].sort();
  let best = 0;
  let run = 0;
  sorted.forEach((date, i) => {
    run = i > 0 && dayBefore(date) === sorted[i - 1] ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}
