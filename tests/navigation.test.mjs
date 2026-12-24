import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, units, resolveUnit, matchesUnit, unitStatus } from '../web/units.mjs';
import { newProgress } from '../web/practice.mjs';

test('第一册按课号顺序覆盖 72 个单元，已开放的单元均有题库', () => {
  assert.equal(catalog.length,72);
  catalog.forEach(({id,titles},i) => {
    assert.equal(id,`${2*i+1}-${2*i+2}`);
    assert.equal(titles.length,2);
    assert.ok(titles.every(t => t.trim()));
  });
  for (const [id,unit] of Object.entries(units)) {
    assert.ok(unit.groups.length);
    assert.deepEqual(unit.titles,catalog.find(c => c.id === id).titles);
  }
});

test('直达链接优先，其次恢复上次单元，不加载不存在或待开放的题库', () => {
  assert.equal(resolveUnit('3-4','5-6'),'3-4');
  assert.equal(resolveUnit(null,'5-6'),'5-6');
  assert.equal(resolveUnit('143-144','3-4'),'3-4');
  assert.equal(resolveUnit('constructor','invalid'),'1-2');
});

test('课号精确匹配，支持两课组合、英文标题、缩写和待开放单元', () => {
  const find = query => catalog.filter(unit => matchesUnit(unit,query)).map(unit => unit.id);
  assert.deepEqual(find('1'),['1-2']);
  assert.deepEqual(find('第 6 课'),['5-6']);
  assert.deepEqual(find('Lesson 5 & 6'),['5-6']);
  assert.deepEqual(find('5-6'),['5-6']);
  assert.deepEqual(find('nice TO meet'),['5-6']);
  assert.deepEqual(find("what's your job"),['7-8']);
  assert.deepEqual(find('144'),['143-144']);
  assert.deepEqual(find('walk through'),['143-144']);
  assert.deepEqual(find('999'),[]);
});

test('浏览不算开练；作答、草稿、重练和全部批改对应不同进度', () => {
  const p = newProgress(units['5-6'].groups);
  p.current = 3;
  assert.equal(unitStatus(p),'未开始');
  p.sections[0].values[0][0] = 'morning';
  assert.equal(unitStatus(p),'学习中');
  p.sections[0].values[0][0] = '';
  p.sections.at(-1).draft = 'Hi';
  assert.equal(unitStatus(p),'学习中');
  p.sections.forEach(s => s.checked = true);
  assert.equal(unitStatus(p),'已完成');
  p.sections[0].checked = false;
  p.sections[0].pending = [0];
  assert.equal(unitStatus(p),'学习中');
});
