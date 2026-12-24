import { groups } from './lesson.mjs';

export function newProgress() {
  return {
    current: 0,
    sections: groups.map(g => g.items
      ? { values: g.items.map(q => q.answers.map(() => '')), checked: false }
      : { draft: '', checked: false })
  };
}

function normalize(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[.,!?。—–，]/g, ' ').trim().replace(/\s+/g,' ');
}

export function isCorrect(question, values) {
  if (question.alternative && normalize(values[0] ?? '') === normalize(question.alternative)) return true;
  return question.answers.every((answer,i) => normalize(answer) === normalize(values[i] ?? ''));
}

export function retry(group, section) {
  const pending = [];
  const values = section.values.map((row, i) => {
    if (isCorrect(group.items[i], row)) return row;
    pending.push(i);
    return row.map(() => '');
  });
  return { values, pending, checked: false };
}

export function writingCheck(text) {
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  return groups.at(-1).words.map(word => words.includes(word));
}
