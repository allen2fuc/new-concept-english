import { catalog, matchesUnit, resolveUnit, units, unitStatus } from './units.mjs';
import { grade, isCorrect, newProgress, normalize, retry, writingCheck } from './practice.mjs';

const $ = selector => document.querySelector(selector);
const requested = new URLSearchParams(location.search).get('lesson');
const lastUnitKey = 'nce:book1:lastUnit';
function readStorage(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
const unitId = resolveUnit(requested,readStorage(lastUnitKey));
// Keep the lesson stable when returning to the home-page entry in browser history.
if (requested !== unitId) {
  const url = new URL(location.href);
  url.searchParams.set('lesson',unitId);
  history.replaceState(history.state,'',url);
}
const { groups, titles } = units[unitId];
const storageKey = id => `nce:book1:${id}:v1`;
const [first, last] = unitId.split('-');
$('h1').replaceChildren(`Lesson ${first} `, el('i','','&'), ` ${last}`);
// Keep the full drills in the searchable directory; the banner needs only the first question.
const subtitle = titles[1].replace(/\? .+$/, '?');
const caption = $('.hero p');
caption.replaceChildren(titles[0], el('span','',' / '), subtitle);
if (subtitle !== titles[1]) caption.title = titles.join(' / ');
document.title = `Lesson ${first} & ${last} · 新概念英语第一册同步练习册`;
const questions = $('#questions');
const nav = $('#groups');
const directory = $('#directory');
const progress = load(unitId);
const unitIndex = catalog.findIndex(unit => unit.id === unitId);
const nextUnit = catalog[unitIndex+1];
setupNavigation();

function load(id) {
  const { groups } = units[id];
  try {
    const data = JSON.parse(readStorage(storageKey(id)));
    if (groups[data?.current] && data.sections?.length === groups.length) return data;
  } catch { /* Storage may be disabled. */ }
  return newProgress(groups);
}
function save() {
  try {
    localStorage.setItem(storageKey(unitId), JSON.stringify(progress));
    localStorage.setItem(lastUnitKey,unitId);
    $('#saved').textContent = '进度已自动保存';
  } catch {
    $('#saved').textContent = '无法保存，请勿刷新';
  }
}
function el(tag, cls = '', text = '') {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  node.textContent = text;
  return node;
}
function icon(id) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  const use = document.createElementNS(svg.namespaceURI,'use');
  use.setAttribute('href',`#${id}`);
  svg.append(use);
  return svg;
}
function setupNavigation() {
  $('#position').textContent = `${String(unitIndex+1).padStart(2,'0')} / ${catalog.length}`;
  for (const [link,unit] of [[$('#previous-unit'),catalog[unitIndex-1]],[$('#next-unit'),nextUnit]]) {
    if (unit && units[unit.id]) link.href = `?lesson=${unit.id}`;
    else link.setAttribute('aria-disabled','true');
    if (unit) link.title = `Lesson ${unit.id.replace('-', ' & ')}${units[unit.id] ? '' : ' · 待开放'}`;
  }

  const picker = $('#unit-picker');
  const query = $('#unit-query');
  const list = $('#unit-list');
  const filters = document.querySelectorAll('.unit-filters button');
  let cards = [];
  function filter(selected) {
    if (selected) filters.forEach(b => b.setAttribute('aria-pressed',String(b === selected)));
    const active = $('.unit-filters [aria-pressed=true]').textContent;
    const results = cards.filter(({unit,status}) =>
      (active === '全部' || active === status) && matchesUnit(unit,query.value));
    $('#unit-count').textContent = `${results.length} 个单元`;
    list.classList.toggle('searching',Boolean(query.value.trim()));
    list.replaceChildren(...results.map(row => row.card));
    if (!results.length) list.append(el('p','empty','没有匹配的单元，请换个关键词或筛选条件。'));
    list.scrollTop = 0;
  }
  query.oninput = () => filter();
  filters.forEach(b => { b.onclick = () => filter(b); });
  $('#all-units').onclick = () => {
    query.value = '';
    cards = catalog.map(unit => {
      const {id,titles} = unit;
      const enabled = Boolean(units[id]);
      const status = enabled ? unitStatus(id === unitId ? progress : load(id)) : '待开放';
      const card = el(enabled ? 'a' : 'div','unit-card');
      card.title = titles.join(' / ');
      if (enabled) card.href = `?lesson=${id}`;
      else card.setAttribute('aria-disabled','true');
      const heading = el('strong','',`Lesson ${id.replace('-', ' & ')}`);
      if (id === unitId) {
        card.setAttribute('aria-current','page');
        heading.append(el('span','','当前'));
        card.onclick = e => { e.preventDefault(); picker.close(); };
      }
      const label = el('span','unit-state',status);
      label.dataset.state = status;
      if (status === '已完成') label.prepend(icon('check'));
      card.append(heading,...titles.map(title => el('span','unit-title',title)),label);
      return { unit, status, card };
    });
    filter(filters[0]);
    picker.showModal();
    if (!matchMedia('(max-width:600px)').matches) query.focus();
    list.querySelector('[aria-current]').scrollIntoView({block:'nearest'});
  };
  $('#close-picker').onclick = () => picker.close();
  picker.onclick = e => {
    if (e.target !== picker) return;
    const rect = picker.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) picker.close();
  };
  window.addEventListener('pagehide', () => picker.close());
  window.addEventListener('pageshow', e => {
    if (e.persisted) {
      try { localStorage.setItem(lastUnitKey,unitId); } catch { /* Storage may be disabled. */ }
    }
  });
}
function button(text, action, cls='primary', symbol) {
  const b = el('button',cls,text);
  b.type = action ? 'button' : 'submit';
  if (action) b.onclick = action;
  if (symbol) b.append(icon(symbol));
  $('#actions').append(b);
}
function show(index) {
  progress.current = index;
  nav.classList.remove('open');
  syncDirectory();
  render();
  $('#title').focus({preventScroll:true});
  if ($('article').getBoundingClientRect().top < 0) $('article').scrollIntoView();
}
function mistakesIn(group, section) {
  if (!section.checked || !group.items) return 0;
  const { total, right } = grade(group, section);
  return total - right;
}
function renderNav() {
  const done = progress.sections.filter(s => s.checked).length;
  $('#progress').textContent = `${done} / ${groups.length} 组`;
  $('.track div').style.width = `${done/groups.length*100}%`;
  nav.replaceChildren();
  groups.forEach((g,i) => {
    const b = el('button');
    if (i === progress.current) b.setAttribute('aria-current','step');
    const number = el('span','number',String(i+1).padStart(2,'0'));
    const section = progress.sections[i];
    const mistakes = mistakesIn(g,section);
    if (section.checked) {
      number.classList.add(mistakes ? 'review' : 'completed');
      number.replaceChildren(icon('check'));
      b.setAttribute('aria-label',`${g.title}，已完成${mistakes ? `，错 ${mistakes} 题` : ''}`);
    }
    b.append(number, g.title, el('small',mistakes ? 'review-count' : '',mistakes ? `错 ${mistakes} 题` : `${g.items?.length ?? 1} 题`));
    b.onclick = () => show(i);
    nav.append(b);
  });
}
function updateCount() {
  const state = progress.sections[progress.current];
  const group = groups[progress.current];
  const count = $('#count');
  count.className = '';
  if (!group.items) {
    const used = writingCheck(state.draft,group.words);
    document.querySelectorAll('.word').forEach((w,i) => w.classList.toggle('used', used[i]));
    count.textContent = `提示词 ${used.filter(Boolean).length} / ${used.length}`;
  } else if (state.checked) {
    const {right,total} = grade(group,state);
    count.textContent = `答对 ${right} / ${total}${total < group.items.length ? ' · 翻译自评' : ''}`;
    count.className = right === total ? 'good' : 'mistake';
  } else {
    const rows = state.pending?.map(i => state.values[i]) ?? state.values;
    const done = rows.filter(row => row.every(v => v.trim())).length;
    count.replaceChildren('已答 ',el('b','',done),` / ${rows.length}`);
  }
}
function renderReading(group) {
  const passage = el('div','passage');
  if (group.paragraphs) {
    for (const {text,image,alt} of group.paragraphs) {
      const paragraph = el('p','',text);
      const pic = el('img');
      pic.src = image;
      pic.alt = alt;
      paragraph.prepend(pic);
      passage.append(paragraph);
    }
    questions.append(passage);
    return;
  }
  group.dialogue.forEach((line,i) => {
    const p = el('p');
    p.append(el('strong','',`${group.speakers[i%2]}:`), i === group.underline ? el('u','',line) : line);
    passage.append(p);
  });
  questions.append(passage);
}
function renderPictures(group) {
  const bank = el('div','picture-bank');
  group.pictures.forEach((src,i) => {
    const letter = 'abcde'[i];
    const figure = el('figure');
    const picture = el('img');
    picture.src = src;
    picture.alt = `图片 ${letter}`;
    figure.append(picture, el('figcaption','',letter));
    bank.append(figure);
  });
  questions.append(bank);
}
function renderCategories(group,state) {
  const rows = state.values;
  const visible = state.pending ?? rows.map((_,i) => i);
  let active = visible.find(i => rows[i].includes(''));
  const bank = el('div','word-bank');
  const label = el('strong');
  label.setAttribute('aria-live','polite');
  const tokens = el('div','tokens');
  bank.append(label,tokens);
  questions.append(bank);

  function choice(text,action,ariaLabel) {
    const b = el('button','',text);
    b.type = 'button';
    if (ariaLabel) b.setAttribute('aria-label',ariaLabel);
    b.onclick = action;
    return b;
  }
  for (const word of group.bank) {
    // During a retry the correct rows, including their words, stay locked.
    if (state.pending && rows.some((row,i) => !visible.includes(i) && row.includes(word))) continue;
    tokens.append(choice(word,() => {
      const row = rows[active];
      row[row.indexOf('')] = word;
      if (!row.includes('')) active = visible.find(i => rows[i].includes(''));
      refresh(true);
    }));
  }
  const cards = visible.map(i => {
    const card = el('section','category');
    const select = choice(group.items[i].prompt,() => { active = i; refresh(); });
    const slots = el('div','slots');
    card.append(select,slots);
    questions.append(card);
    return {i,card,select,slots};
  });
  function refresh(changed = false) {
    label.textContent = active == null ? '已全部归类，可提交批改' : `点选单词，放入「${group.items[active].prompt}」`;
    for (const token of tokens.children) token.disabled = rows.some(row => row.includes(token.textContent));
    for (const {i,card,select,slots} of cards) {
      const row = rows[i];
      card.classList.toggle('active',i === active);
      select.setAttribute('aria-pressed',String(i === active));
      select.disabled = !row.includes('');
      slots.replaceChildren(...row.map((word,j) => {
        if (!word) return choice('＋',select.onclick,`选择类别：${group.items[i].prompt}`);
        const remove = choice(word,() => { row[j] = ''; active = i; refresh(true); },`移回词库：${word}`);
        remove.append(icon('close'));
        return remove;
      }));
    }
    if (changed) questions.dispatchEvent(new Event('input',{bubbles:true}));
  }
  refresh();
}
function renderOrder(body,q,field) {
  const bank = el('div','tokens');
  const ending = el('span','',q.answers[0].slice(-1));
  function change(value) {
    field.value = value;
    field.dispatchEvent(new Event('input',{bubbles:true}));
  }
  const buttons = q.tokens.map(word => {
    const b = el('button','',word);
    b.type = 'button';
    b.onclick = () => {
      const text = field.value.trim();
      if (!text) change(word[0].toUpperCase() + word.slice(1));
      else change(`${text}${word === 'too' && !text.endsWith(',') ? ',' : ''} ${word}`);
    };
    return b;
  });
  const undo = el('button','undo','撤回');
  undo.type = 'button';
  undo.onclick = () => change(field.value.trim().replace(/,?\s*\S+$/, ''));
  function sync() {
    const used = normalize(field.value).split(' ');
    ending.hidden = /[.?!。？！]$/.test(field.value.trim()) && !field.value.trim().endsWith('Mr.');
    buttons.forEach(b => { b.disabled = field.readOnly || used.includes(normalize(b.textContent)); });
    undo.disabled = field.readOnly || !field.value.trim();
  }
  field.addEventListener('input',sync);
  sync();
  bank.append(...buttons);
  if (!field.readOnly) bank.append(undo);
  const line = el('div','ordered');
  field.placeholder = '点选单词或在此输入';
  line.append(field,ending);
  body.append(bank,line);
}
function renderItem(q,i,state) {
  const group = groups[progress.current];
  const item = el('section','item');
  const body = el('div','body');
  const row = state.values[i];
  const correct = isCorrect(q,row);
  item.append(el('span','index', i+1),body);
  function input(j=0) {
    const field = el(group.kind === 'questions' || group.kind === 'imitation' ? 'textarea' : 'input');
    if (field.tagName === 'INPUT') field.type = 'text';
    else field.rows = 2;
    field.autocapitalize = 'off';
    field.setAttribute('aria-label',`第 ${i+1} 题，${group.fields?.[j] ?? `第 ${j+1} 空`}`);
    field.value = row[j];
    field.readOnly = state.checked;
    field.oninput = () => { row[j] = field.value; };
    if (q.initial) field.placeholder = `${q.initial}…`;
    if (group.kind === 'completion' && q.answers[j].length > 8) field.classList.add('long-word');
    if (group.kind === 'spelling') {
      field.maxLength = q.answers[j].length;
      field.placeholder = '_'.repeat(field.maxLength);
      field.style.width = `${field.maxLength+1.2}em`;
      field.setAttribute('aria-label',`第 ${i+1} 题，第 ${j+1} 空，${field.maxLength} 个字母`);
    }
    return field;
  }
  if (q.unordered) {
    body.append(el('p','cue',q.prompt),el('p','prompt',row.join(' · ')));
  } else if (q.tokens) {
    renderOrder(body,q,input());
  } else if (group.fields) {
    const fields = el('div','fields');
    group.fields.forEach((name,j) => {
      const label = el('label','',name);
      label.append(input(j));
      fields.append(label);
    });
    body.append(el('p','prompt',q.prompt),fields);
  } else if (q.parts) {
    const line = el('div', group.kind === 'completion' ? 'sentence multi' : 'sentence');
    if (group.kind === 'completion') {
      const cue = el('p','cue',q.cue);
      if (q.underline) {
        const [start,end] = q.cue.split(q.underline);
        cue.replaceChildren(start,el('u','',q.underline),end);
      }
      body.append(cue);
    }
    if (group.kind === 'spelling') body.append(el('span','cue',q.cue));
    q.parts.forEach((part,j) => {
      line.append(part);
      if (j < row.length) line.append(input(j));
      if (j === 0 && group.kind === 'vocab') line.append(el('span','translation',`（${q.cue}）`));
    });
    body.append(line);
  } else {
    if (q.image) {
      const pic = el('img');
      pic.src = q.image;
      pic.alt = `第 ${i+1} 题插图`;
      body.append(pic);
    } else body.append(el('p','prompt',q.prompt));
    if (group.options) {
      const select = el('select');
      select.setAttribute('aria-label',`第 ${i+1} 题，${q.prompt ?? '汽车品牌'}`);
      select.add(new Option(q.image ? '选择品牌' : '选择答语',''));
      for (const [key,value] of Object.entries(group.options)) select.add(new Option(`${key}. ${value}`,key));
      select.value = row[0];
      select.disabled = state.checked;
      select.oninput = () => { row[0] = select.value; };
      body.append(select);
    } else if (q.choices || group.pictures) {
      const options = el('div','options');
      options.setAttribute('role','radiogroup');
      options.setAttribute('aria-label',q.prompt);
      (q.choices ?? group.pictures).forEach((label,j) => {
        const letter = group.pictures ? 'abcde'[j] : (group.letters ?? 'ABCD')[j];
        const radio = el('input');
        radio.type = 'radio';
        radio.name = `q${i}`;
        radio.value = letter;
        radio.checked = row[0] === letter;
        radio.disabled = state.checked;
        radio.oninput = () => { row[0] = letter; };
        const option = el('label');
        option.append(radio,group.pictures ? letter : `${letter}. ${label}`);
        options.append(option);
      });
      body.append(options);
    } else {
      const field = input();
      if (!q.image) field.placeholder = q.placeholder ?? '写出你的答案';
      body.append(field);
    }
  }
  if (state.checked) {
    if (!q.selfCheck) item.classList.add(correct ? 'right' : 'wrong');
    if (!q.selfCheck && correct) item.append(icon('check'));
    else {
      const note = el('div','note');
      let answer = q.answers.join(group.kind === 'questions' ? '\n' : ' ');
      if (q.parts) answer = q.parts.map((part,j) => part + (q.answers[j] ?? '')).join('');
      if (group.options) answer += `. ${group.options[answer]}`;
      if (q.choices) answer += `. ${q.choices[(group.letters ?? 'ABCD').indexOf(answer)]}`;
      note.append(el('strong','',`${q.selfCheck ? '参考译文（自评）' : '参考答案'}：${answer}`), el('p','',q.hint));
      body.append(note);
    }
  }
  questions.append(item);
}
function renderWriting(group,state) {
  const prompt = el('div','writing');
  if (group.image) {
    const pic = el('img');
    pic.src = group.image;
    pic.alt = group.alt;
    prompt.append(pic);
  }
  const words = el('div','words');
  group.words.forEach(word => words.append(el('span','word',word)));
  const draft = el('textarea');
  draft.setAttribute('aria-label','我的对话');
  draft.placeholder = group.placeholder;
  draft.value = state.draft;
  draft.oninput = () => { state.draft = draft.value; };
  prompt.append(words,draft);
  if (state.checked) {
    prompt.append(el('h3','','参考范文 · 自评'),el('p','',`检查是否写满 ${group.minSentences} 句话、用齐提示词，以及对话是否通顺。你可以继续修改上面的草稿。`),el('div','passage',group.sample));
  }
  questions.append(prompt);
}
function render() {
  save();
  renderNav();
  const {current, sections} = progress;
  const group = groups[current], state = sections[current];
  $('#title').textContent = group.title + (state.pending ? ' · 错题重练' : '');
  $('#instruction').textContent = group.instruction;
  questions.replaceChildren();
  questions.className = group.kind;
  $('#alert').textContent = '';
  $('#actions').replaceChildren();
  if (group.pictures) renderPictures(group);
  if (group.example) questions.append(el('div','passage',group.example));
  if (group.dialogue || group.paragraphs) renderReading(group);
  if (!group.items) renderWriting(group,state);
  else if (group.bank && !state.checked) renderCategories(group,state);
  else group.items.forEach((q,i) => {
    if (!state.pending || state.pending.includes(i)) renderItem(q,i,state);
  });
  updateCount();
  if (!state.checked) {
    button(group.items ? '提交批改' : '查看范文并自评',null,'primary',group.items ? 'send' : 'arrow');
    if (state.pending) button('返回批改', () => { sections[current] = state.before; show(current); },'secondary');
  } else {
    if (mistakesIn(group,state)) {
      button('重练错题', () => { sections[current] = {...retry(group,state),before:state}; show(current); },'secondary','reset');
    }
    const next = [...groups.keys()].find(i => i > current && !sections[i].checked);
    const left = sections.findIndex(s => !s.checked);
    if (left !== -1) button(next == null ? '继续未完成练习' : '下一组', () => show(next ?? left),'primary','arrow');
    else {
      let total = 0, right = 0, self = 0;
      groups.forEach((g,i) => {
        if (!g.items) { self++; return; }
        const score = grade(g,sections[i]);
        total += score.total;
        right += score.right;
        self += g.items.length - score.total;
      });
      questions.append(el('p','result',`已完成全部 ${groups.length} 组 · 自动批改答对 ${right} / ${total} · 自评 ${self} 题`));
      const wrong = groups.findIndex((g,i) => mistakesIn(g,sections[i]));
      if (wrong !== -1 && wrong !== current) button('查看错题', () => show(wrong));
      if (nextUnit && units[nextUnit.id]) button('下一单元', () => location.assign(`?lesson=${nextUnit.id}`),'primary','arrow');
    }
  }
}
$('#exercise').oninput = () => {
  $('#alert').textContent = '';
  save();
  updateCount();
};
$('#exercise').onsubmit = event => {
  event.preventDefault();
  const state = progress.sections[progress.current];
  if (state.checked) return;
  if (groups[progress.current].bank && state.values.some(row => row.includes(''))) {
    $('#alert').textContent = '还有单词未归类，请先填满每个类别。';
    $('.word-bank button:enabled').focus();
    return;
  }
  const blank = [...questions.querySelectorAll('input,textarea,select')].find(field => field.type === 'radio'
    ? !questions.querySelector(`input[name="${field.name}"]:checked`) : !field.value.trim());
  if (blank) {
    $('#alert').textContent = state.values ? '还有题目未完成，请先填写所有答案。' : '请先写下你的对话。';
    blank.focus();
    return;
  }
  state.checked = true;
  delete state.pending;
  delete state.before;
  show(progress.current);
  if (!state.values) $('.writing h3').scrollIntoView({block:'center'});
  else if ($('.wrong')) $('.wrong').scrollIntoView({block:'center'});
};
const mobile = matchMedia('(max-width:800px)');
function syncDirectory() {
  directory.disabled = !mobile.matches;
  directory.setAttribute('aria-expanded', String(!mobile.matches || nav.classList.contains('open')));
}
mobile.onchange = syncDirectory;
syncDirectory();
directory.onclick = () => directory.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
const dialog = $('#reset-dialog');
$('#restart').onclick = () => dialog.showModal();
dialog.onsubmit = event => {
  if (event.submitter?.value !== 'reset') return;
  Object.assign(progress,newProgress(groups));
  show(0);
  window.scrollTo(0,0);
};
document.addEventListener('click', e => { if (!e.target.closest('summary')) $('#links').open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#links').open = false; });
render();
