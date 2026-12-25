import { groups as first } from './lesson.mjs';
import { groups as second } from './lesson-3-4.mjs';
import { groups as third } from './lesson-5-6.mjs';
import { groups as fourth } from './lesson-7-8.mjs';
import { groups as fifth } from './lesson-9-10.mjs';
import { groups as sixth } from './lesson-11-12.mjs';
import { titles } from './titles.mjs';
import { normalize } from './practice.mjs';

const exercises = { '1-2': first, '3-4': second, '5-6': third, '7-8': fourth, '9-10': fifth, '11-12': sixth };
export const catalog = titles.map((pair,i) => ({ id:`${2*i+1}-${2*i+2}`, titles:pair }));
export const units = Object.fromEntries(catalog.filter(({id}) => exercises[id]).map(({id,titles}) =>
  [id, { titles, groups:exercises[id] }]
));

export function resolveUnit(requested, remembered) {
  return [requested, remembered].find(id => Object.hasOwn(units,id)) ?? '1-2';
}

export function matchesUnit(unit, query) {
  const text = normalize(query);
  if (!text) return true;
  const numbers = text.match(/^(?:lesson\s*|第\s*)?0*(\d+)(?:\s*[-& ]\s*(\d+))?\s*课?$/);
  if (numbers) return numbers[2] ? unit.id === `${numbers[1]}-${numbers[2]}` : unit.id.split('-').includes(numbers[1]);
  return unit.titles.some(title => normalize(title).includes(text));
}

export function unitStatus(progress) {
  const { sections } = progress;
  if (sections.every(s => s.checked)) return '已完成';
  const started = sections.some(s => s.checked || s.pending || s.draft?.trim() || s.values?.some(row => row.some(v => v.trim())));
  return started ? '学习中' : '未开始';
}
