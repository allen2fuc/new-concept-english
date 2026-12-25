import { test } from 'node:test';
import assert from 'node:assert/strict';
import { units, resolveUnit } from '../web/units.mjs';
import { grade, isCorrect, newProgress, retry, writingCheck } from '../web/practice.mjs';

test('Lesson 11 & 12：第 15–16 页，核对书后第 176 页的 25 题和写作范文', () => {
  assert.equal(resolveUnit('11-12','9-10'),'11-12');
  const {groups} = units['11-12'];
  assert.equal(groups.length,6);
  const exercises = groups.slice(0,-1);
  assert.deepEqual(exercises.map(g => g.items.map(q => q.answers.join(' '))),[
    ['A','C','D','D','A'], ['sister','brother','tie','Catch','Perhaps'],
    ['isn’t','is blue','Is this bag','Is that it is','Whose dress'],
    ['Whose is this shirt? It’s Tom’s. It’s his shirt.',
     'Whose is this pencil? It’s Sophie’s. It’s her pencil.',
     'Whose is this book? It’s Miss Green’s. It’s her book.',
     'Whose is this umbrella? It’s my father’s. It’s his umbrella.',
     'Whose is this bag? It’s her brother’s. It’s his bag.'],
    ['Yes, it is.','It’s white.','It’s Mr. Black’s.','Yes, it is.','It’s Mr. Black’s son’s.']
  ]);
  assert.deepEqual(groups[0].items.map(q => q.choices['ABCD'.indexOf(q.answers[0])]),
    ['mother','blue','coat','her','what']);
  for (const g of exercises) for (const q of g.items) {
    if (q.parts) assert.equal(q.parts.length-1,q.answers.length);
    assert.ok(q.hint && isCorrect(q,q.answers));
  }
  assert.equal(groups[4].dialogue.length,10);
  const writing = groups[5];
  assert.equal(writing.minSentences,6);
  assert.ok(writingCheck(writing.sample,writing.words).every(Boolean));
});

test('物主仿写允许分别展开两个 It’s，不能省略所有格或混用 his 和 her', () => {
  const items = units['11-12'].groups[3].items;
  assert.ok(isCorrect(items[0],["Whose is this shirt? It is Tom's. It's his shirt."]));
  assert.ok(isCorrect(items[1],["Whose is this pencil? It's Sophie's. It is her pencil."]));
  assert.ok(!isCorrect(items[0],["Whose is this shirt? It's Toms. It's his shirt."]));
  assert.ok(!isCorrect(items[4],["Whose is this bag? It's her brother's. It's her bag."]));
});

test('阅读区分父子的领带，答错只重练这一题', () => {
  const {groups} = units['11-12'];
  const state = newProgress(groups).sections[4];
  state.values = [['Yes, it is.'],['The handbag is white.'],["It is Mr. Black's suit."],['Yes, it is.'],["It's Mr. Black's."]];
  assert.deepEqual(grade(groups[4],state),{total:5,right:4});
  const next = retry(groups[4],state);
  assert.deepEqual(next.pending,[4]);
  next.values[4] = ["It is Mr. Black's son's tie."];
  assert.deepEqual(grade(groups[4],next),{total:5,right:5});
});
