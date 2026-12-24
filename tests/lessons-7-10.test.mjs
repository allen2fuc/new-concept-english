import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { units } from '../web/units.mjs';
import { grade, isCorrect, newProgress, retry, writingCheck } from '../web/practice.mjs';

function checkUnit(id, keys, minSentences) {
  const {groups} = units[id];
  assert.equal(groups.length,keys.length+1);
  assert.deepEqual(groups.slice(0,-1).map(g => g.items.map(q => q.answers.join(' '))),keys);
  for (const group of groups.slice(0,-1)) {
    for (const q of group.items) {
      assert.ok(isCorrect(q,q.answers));
      assert.ok(!isCorrect(q,[]));
      if (q.parts) assert.equal(q.parts.length-1,q.answers.length);
      assert.ok(q.hint);
    }
    for (const image of [...(group.pictures ?? []),...(group.paragraphs ?? []).map(p=>p.image)]) {
      assert.ok(existsSync(new URL(`../web/${image}`,import.meta.url)));
    }
  }
  const writing = groups.at(-1);
  assert.equal(writing.minSentences,minSentences);
  assert.ok(writingCheck(writing.sample,writing.words).every(Boolean));
  if (writing.image) assert.ok(existsSync(new URL(`../web/${writing.image}`,import.meta.url)));
}

test('Lesson 7 & 8：第 9–11 页，44 道自动批改题及 6 句对话自评', () => {
  checkUnit('7-8',[
    ['French Chinese Italian','milkman postman mechanic','dress skirt shirt','bus taxi car'],
    ['c','d','e','a','b'], ['a e','o','u e','eer','ou i','o ess','o ce','era','a a i','ey'],
    ['What’s your','Are you','What nationality is','What job','he isn’t'],
    ['am','are','is','is','is','are','is','Is','are','is'], ['He','his','her','She','Her'],
    ['Yes, she is.','Yes, he is.','He is American.','He is an engineer.','She is a nurse.']
  ],6);
  const groups = units['7-8'].groups;
  assert.equal(groups[1].pictures.length,5);
  assert.equal(groups[6].dialogue.length,14);
  assert.ok(writingCheck('Beyoncé is an American singer.',groups[7].words).every(Boolean));
  assert.ok(writingCheck('Beyonce is an American singer.',groups[7].words).every(Boolean));
});

test('分类题按组评分，词序不限，不允许重复；交换错词后仅重练两组', () => {
  const group = units['7-8'].groups[0];
  assert.deepEqual([...group.bank].sort(),group.items.flatMap(q=>q.answers).sort());
  const values = group.items.map(q=>[...q.answers].reverse());
  assert.deepEqual(grade(group,{values}),{total:4,right:4});
  assert.ok(!isCorrect(group.items[0],['French','French','Italian']));
  [values[1][0],values[2][0]] = [values[2][0],values[1][0]];
  const state = retry(group,{values});
  assert.deepEqual(state.pending,[1,2]);
  assert.deepEqual(state.values[0],values[0]);
  assert.deepEqual(state.values[2],['','','']);
});

test('拼写题补全 10 个单词；问答兼容缩写但不接受错误职业或词序', () => {
  const groups = units['7-8'].groups;
  assert.deepEqual(groups[2].items.map(q=>q.parts.map((p,i)=>p+(q.answers[i]??'')).join('')),
    ['name','job','student','engineer','housewife','air hostess','policewoman','operator','nationality','keyboard']);
  assert.ok(!isCorrect(groups[2].items[0],['e','a']));
  assert.ok(isCorrect(groups[3].items[0],["What's",'your']));
  assert.ok(isCorrect(groups[6].items[3],["He's an engineer."]));
  assert.ok(!isCorrect(groups[6].items[3],['He is a nurse.']));
});

test('Lesson 9 & 10：第 12–14 页，30 道自动批改题及 8 句对话自评', () => {
  checkUnit('9-10',[
    ['How','well','Fine','see','Thanks'], ['woman','thin','short','cold','young'],
    ['Look at Emma. She’s very well.','Look at Mr. Bond. He’s very tall.','Look at my father. He’s very busy.',
     'Look at Helen. She’s very lazy.','Look at that car. It’s very clean.'],
    ['B','B','B','B','B'], ['She’s','It’s','He’s','She’s','She’s'], ['T','F','T','F','F']
  ],8);
  const groups = units['9-10'].groups;
  assert.equal(groups[5].paragraphs.length,3);
  assert.ok(isCorrect(groups[2].items[4],['Look at that car. It is very clean.']));
  assert.ok(!isCorrect(groups[2].items[4],['Look that car. It is very clean.']));
  assert.ok(!isCorrect(groups[4].items[1],['Its']));
  const state = newProgress(groups).sections[5];
  state.values = [['T'],['T'],['T'],['F'],['F']];
  assert.deepEqual(grade(groups[5],state),{total:5,right:4});
  assert.deepEqual(retry(groups[5],state).pending,[1]);
});
