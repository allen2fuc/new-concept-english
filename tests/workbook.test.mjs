import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groups } from '../web/lesson.mjs';
import { isCorrect, retry, writingCheck, newProgress } from '../web/practice.mjs';

test('书后答案：23 道题，写作另计', () => {
  assert.equal(groups.length, 6);
  assert.deepEqual(groups.slice(0,5).map(g => g.items.map(q => q.answers.join(' '))), [
    ['this','me','handbag','dress','coat'], ['pen','pencil','watch','shirt','car'],
    ['Excuse me Is this','Thank you','your pardon','Is this your','it is'],
    ['I beg your pardon.', 'Thank you very much.', 'Is this your book?', 'This is my watch.', 'Yes, it is.'],
    ['A','C','B']
  ]);
  for (const g of groups.slice(0,5)) for (const q of g.items) {
    if (q.parts) assert.equal(q.parts.length - 1, q.answers.length);
    assert.ok(isCorrect(q, q.answers));
    assert.ok(!isCorrect(q, []));
  }
});
test('兼容大小写、全角标点与句尾空白，保留词序与拼写要求', () => {
  const check = (i, text) => isCorrect(groups[3].items[i],[text]);
  assert.ok(check(0,' I BEG   your pardon。'));
  assert.ok(check(4,'— Is this your house? — Yes， it is.'));
  assert.ok(!check(0, 'I beg you pardon.'));
  assert.ok(!check(3, 'This’s my watch.'));
  assert.ok(!check(4,'Yes, this is.'));
  assert.ok(!isCorrect(groups[2].items[0], ['Excuse','me','Is','']));
});
test('仅重练错题时保留答对题，重新提交按全组评分', () => {
  const group = groups[0], state = newProgress().sections[0];
  state.values = [['This'], ['my'], ['handbag'], ['dress'], ['cat']];
  state.checked = true;
  const next = retry(group,state);
  assert.deepEqual(next.values, [['This'], [''], ['handbag'], ['dress'], ['']]);
  assert.deepEqual(next.pending, [1,4]);
  assert.equal(next.checked,false);
});
test('写作按完整提示词检测，不把单词片段算进来', () => {
  assert.deepEqual(writingCheck('EXCUSE me! Yes? skirts thankfulness Pardon?'),[true,true,false,true,false]);
  assert.ok(writingCheck(groups[5].sample).every(Boolean));
});
