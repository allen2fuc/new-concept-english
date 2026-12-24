export function newProgress(groups) {
  return {
    current: 0,
    sections: groups.map(g => g.items
      ? { values: g.items.map(q => q.answers.map(() => '')), checked: false }
      : { draft: '', checked: false })
  };
}

export function normalize(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/[.,!?。—–，]/g, ' ').trim().replace(/\s+/g,' ');
}

export function isCorrect(question, values) {
  if (question.unordered) {
    const sorted = values.map(normalize).sort();
    return sorted.length === question.answers.length &&
      question.answers.map(normalize).sort().every((word,i) => word === sorted[i]);
  }
  return [question.answers, ...(question.alternatives ?? [])].some(variant =>
    variant.length === values.length && variant.every((answer,i) => normalize(answer) === normalize(values[i] ?? ''))
  );
}

export function grade(group, section) {
  let total = 0, right = 0;
  group.items.forEach((question,i) => {
    if (question.selfCheck) return;
    total++;
    if (isCorrect(question, section.values[i])) right++;
  });
  return { total, right };
}

export function retry(group, section) {
  const pending = [];
  const values = section.values.map((row, i) => {
    if (group.items[i].selfCheck || isCorrect(group.items[i], row)) return row;
    pending.push(i);
    return row.map(() => '');
  });
  return { values, pending, checked: false };
}

export function writingCheck(text, words) {
  const plain = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const tokens = plain(text).match(/[a-z]+/g) ?? [];
  const phrase = ` ${tokens.join(' ')} `;
  return words.map(word => phrase.includes(` ${plain(word)} `));
}
