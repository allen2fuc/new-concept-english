import { units } from '../web/units.mjs';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groups } from '../web/lesson.mjs';
import { grade, isCorrect, retry, writingCheck, newProgress } from '../web/practice.mjs';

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
  const group = groups[0], state = newProgress(groups).sections[0];
  state.values = [['This'], ['my'], ['handbag'], ['dress'], ['cat']];
  state.checked = true;
  const next = retry(group,state);
  assert.deepEqual(next.values, [['This'], [''], ['handbag'], ['dress'], ['']]);
  assert.deepEqual(next.pending, [1,4]);
  assert.equal(next.checked,false);
});
test('写作按完整提示词检测，不把单词片段算进来', () => {
  assert.deepEqual(writingCheck('EXCUSE me! Yes? skirts thankfulness Pardon?',groups[5].words),[true,true,false,true,false]);
  assert.ok(writingCheck(groups[5].sample,groups[5].words).every(Boolean));
});


const next = units['3-4'].groups;
test('Lesson 3 & 4 原书第 3–5 页：六组练习、配图与参考答案', () => {
  assert.equal(next.length,6);
  assert.deepEqual(next.slice(0,5).map(g => g.items.map(q => q.answers.join(' '))), [
    ['c','d','b','e','a'], ['please','number','school','here','daughter'],
    ['This is','Here’s','It’s not','Is this it isn’t','Sorry'],
    ['Is this your pencil?', 'This is my son.', 'Yes, it is.', 'No, it isn’t.', 'This is not my book.'],
    ['umbrella','five','It’s red.','请让我看看你（寄存东西）的牌子。']
  ]);
  for (const g of next.slice(0,5)) for (const q of g.items) {
    if (q.parts) assert.equal(q.parts.length - 1, q.answers.length);
    if (!q.selfCheck) assert.ok(isCorrect(q,q.answers));
  }
  for (const img of [...next[0].pictures, next[5].image]) assert.ok(existsSync(new URL(`../web/${img}`, import.meta.url)));
});
test('缩写、不同正确表达以及多空答案不混配', () => {
  const fill = next[2].items;
  assert.ok(isCorrect(fill[1],["Here's"]));
  assert.ok(isCorrect(fill[2],['It',"isn't"]));
  assert.ok(isCorrect(fill[2],["It's",'not']));
  assert.ok(!isCorrect(fill[2],["It's","isn't"]));
  assert.ok(!isCorrect(fill[2],["It's not",'']));
  assert.ok(isCorrect(next[3].items[4],["This isn't my book."]));
  assert.ok(isCorrect(next[4].items[2],['Her umbrella is red.']));
  assert.ok(!isCorrect(next[4].items[2],['It is black.']));
});
test('翻译保留自评原文，不参与自动计分或错题重练', () => {
  const state = newProgress(next).sections[4];
  assert.equal(state.values.length,4);
  state.values = [['umbrella'],['three'],['Red'],['请出示你的票。']];
  assert.deepEqual(grade(next[4],state),{total:3, right:2});
  const second = retry(next[4],state);
  assert.deepEqual(second.pending,[1]);
  assert.equal(second.values[3][0],'请出示你的票。');
  assert.equal(newProgress(groups).sections[4].values.length,3);
});
test('对话写作按单元识别完整短语，并检测参考范文', () => {
  const writing = next[5];
  assert.deepEqual(writingCheck('Excuse her, thank you very much. Flowers.',writing.words),[false,false,true,true]);
  assert.deepEqual(writingCheck('Excuse   ME, Lily. Flower!',writing.words),[true,true,false,false]);
  assert.ok(writingCheck(writing.sample,writing.words).every(Boolean));
});

test('Lesson 5 & 6 第 6–8 页：8 组，45 道自动批改题和 1 道写作题', () => {
  const lesson = units['5-6'].groups;
  assert.deepEqual(lesson.map(g => g.items?.length ?? 1),[10,5,5,5,5,5,10,1]);
  const keys = i => lesson[i].items.map(q => q.answers.join(' '));
  assert.deepEqual(keys(0),['morning','new','meet','Chinese','English','American','too','student','Miss','make']);
  assert.deepEqual(keys(1),['日本人 日语 日本的','法国人 法语 法国的','韩国人 韩语 韩国的','意大利人 意大利语 意大利的','瑞典人 瑞典语 瑞典的']);
  assert.equal(keys(2).join(''),'CBAED');
  assert.deepEqual(keys(3),['Nice to meet you, too.', 'This is Mr. Bond.', 'He is a Chinese student.', 'Is it an American car?', 'She is Mr. Wang’s daughter.']);
  assert.deepEqual(keys(4),['She','He','She','it','It']);
  assert.equal(keys(6).join(''),'DIBCJFEAHG');
  for (const group of lesson.slice(0,7)) {
    for (const q of group.items) {
      assert.ok(isCorrect(q,q.answers));
      assert.ok(!isCorrect(q,[]));
      if(q.parts) assert.equal(q.parts.length-1,q.answers.length);
      if(group.fields) assert.equal(group.fields.length,q.answers.length);
      if(group.options) assert.ok(group.options[q.answers[0]]);
    }
  }
  for (const img of [...lesson[2].items.map(q => q.image),lesson[7].image]) assert.ok(existsSync(new URL(`../web/${img}`,import.meta.url)));
  assert.ok(writingCheck(lesson[7].sample,lesson[7].words).every(Boolean));
});
test('选择疑问句：问答均正确才计分，兼容缩写，冠词与否定不能漏', () => {
  const group = units['5-6'].groups[5];
  const q = group.items[2];
  const ask = 'Is it an English car or an American car?';
  assert.ok(isCorrect(q,[ask,"It isn't an English car. It's an American car."]));
  assert.ok(isCorrect(q,[ask,'It is not an English car. It is an American car.']));
  assert.ok(!isCorrect(q,[ask,'It is an English car. It is an American car.']));
  assert.ok(!isCorrect(q,['Is it an English car or American car?',q.answers[1]]));
  assert.ok(!isCorrect(q,[ask,'']));
  assert.ok(isCorrect(group.items[0],['Is she Lily or Susan?',"She's not Lily. She is Susan."]));
  const values = group.items.map(item => item.answers.slice());
  values[2][0] = 'Is he American?';
  assert.deepEqual(grade(group,{values}),{total:5,right:4});
  assert.deepEqual(retry(group,{values}).values[2],['','']);
});
test('连词成句：题面词块可以拼出答案，不能重复用词或漏词', () => {
  const order = units['5-6'].groups[3];
  const tokens = s => s.replace(/[.,?]/g,'').toLowerCase().split(' ').sort();
  for (const q of order.items) assert.deepEqual(tokens(q.tokens.join(' ')),tokens(q.answers[0]));
  assert.ok(isCorrect(order.items[4],["She is Mr. Wang's daughter."]));
  assert.ok(!isCorrect(order.items[0],['Nice to meet you you too.']));
  assert.ok(!isCorrect(order.items[1],['This is Bond']));
});
