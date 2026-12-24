import { groups } from './lesson.mjs';
import { isCorrect, newProgress, retry, writingCheck } from './practice.mjs';

const $ = selector => document.querySelector(selector);
const storageKey = 'nce:book1:1-2:v1';
const questions = $('#questions');
const nav = $('#groups');
const directory = $('#directory');
const progress = load();

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (groups[data?.current] && data.sections?.length === groups.length) return data;
  } catch { /* Storage may be disabled. */ }
  return newProgress();
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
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
    const mistakes = section.checked && g.items ? g.items.filter((q,j) => !isCorrect(q,section.values[j])).length : 0;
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
    const used = writingCheck(state.draft);
    document.querySelectorAll('.word').forEach((w,i) => w.classList.toggle('used', used[i]));
    count.textContent = `提示词 ${used.filter(Boolean).length} / ${used.length}`;
  } else if (state.checked) {
    const right = group.items.filter((q,i) => isCorrect(q,state.values[i])).length;
    count.textContent = `答对 ${right} / ${group.items.length}`;
    count.className = right === group.items.length ? 'good' : 'mistake';
  } else {
    const rows = state.pending?.map(i => state.values[i]) ?? state.values;
    const done = rows.filter(row => row.every(v => v.trim())).length;
    count.replaceChildren('已答 ',el('b','',done),` / ${rows.length}`);
  }
}
function renderReading(group) {
  const passage = el('div','passage');
  group.dialogue.forEach((line,i) => {
    const p = el('p');
    p.append(el('strong','',i%2 ? 'Mary:' : 'Tom:'),line);
    passage.append(p);
  });
  questions.append(passage);
}
function renderItem(q,i,state) {
  const item = el('section','item');
  const body = el('div','body');
  const row = state.values[i];
  const correct = isCorrect(q,row);
  item.append(el('span','index', i+1),body);
  function input(j=0) {
    const field = el('input');
    field.type = 'text';
    field.autocapitalize = 'off';
    field.setAttribute('aria-label',`第 ${i+1} 题，第 ${j+1} 空`);
    field.value = row[j];
    field.readOnly = state.checked;
    field.oninput = () => { row[j] = field.value; };
    return field;
  }
  if (q.parts) {
    const line = el('div', q.cue && progress.current === 2 ? 'sentence multi' : 'sentence');
    if (progress.current === 2) body.append(el('p','cue',q.cue));
    q.parts.forEach((part,j) => {
      line.append(part);
      if (j < row.length) line.append(input(j));
      if (j === 0 && progress.current === 0) line.append(el('span','translation',`（${q.cue}）`));
    });
    body.append(line);
  } else if (q.image) {
    const pic = el('img');
    pic.src = q.image;
    pic.alt = `第 ${i+1} 题插图`;
    body.append(pic,input());
  } else {
    body.append(el('p','prompt',q.prompt));
    if (q.choices) {
      const options = el('div','options');
      q.choices.forEach((label,j) => {
        const letter = 'ABCD'[j];
        const radio = el('input');
        radio.type = 'radio';
        radio.name = `q${i}`;
        radio.checked = row[0] === letter;
        radio.disabled = state.checked;
        radio.oninput = () => { row[0] = letter; };
        const option = el('label');
        option.append(radio,`${letter}. ${label}`);
        options.append(option);
      });
      body.append(options);
    } else {
      const field = input();
      field.placeholder = i === 4 ? '写出正确的答句或整段对话' : '写出正确的句子';
      body.append(field);
    }
  }
  if (state.checked) {
    item.classList.add(correct ? 'right' : 'wrong');
    if (correct) item.append(icon('check'));
    else {
      const note = el('div','note');
      note.append(el('strong','',`参考答案：${q.answers.join(' ')}`), el('p','',q.hint));
      body.append(note);
    }
  }
  questions.append(item);
}
function renderWriting(group,state) {
  const prompt = el('div','writing');
  const pic = el('img');
  pic.src = 'images/6.png';
  pic.alt = 'Miss Lee 手拿一条半身裙，询问面前的 Amy。';
  const words = el('div','words');
  group.words.forEach(word => words.append(el('span','word',word)));
  const draft = el('textarea');
  draft.setAttribute('aria-label','我的对话');
  draft.placeholder = 'Miss Lee: …\nAmy: …';
  draft.value = state.draft;
  draft.oninput = () => { state.draft = draft.value; };
  prompt.append(pic,words,draft);
  if (state.checked) {
    prompt.append(el('h3','','参考范文 · 自评'),el('p','','检查是否写满六句话、用齐提示词，以及对话是否通顺。你可以继续修改上面的草稿。'),el('div','passage',group.sample));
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
  questions.className = `group${current}`;
  $('#alert').textContent = '';
  $('#actions').replaceChildren();
  if (group.dialogue) renderReading(group);
  if (!group.items) renderWriting(group,state);
  else group.items.forEach((q,i) => {
    if (!state.pending || state.pending.includes(i)) renderItem(q,i,state);
  });
  updateCount();
  if (!state.checked) {
    button(group.items ? '提交批改' : '查看范文并自评',null,'primary',group.items ? 'send' : 'arrow');
    if (state.pending) button('返回批改', () => { sections[current] = state.before; show(current); },'secondary');
  } else {
    if (group.items?.some((q,i) => !isCorrect(q,state.values[i]))) {
      button('重练错题', () => { sections[current] = {...retry(group,state),before:state}; show(current); },'secondary','reset');
    }
    const next = [...groups.keys()].find(i => i > current && !sections[i].checked);
    const left = sections.findIndex(s => !s.checked);
    if (left !== -1) button(next == null ? '继续未完成练习' : '下一组', () => show(next ?? left),'primary','arrow');
    else {
      const total = groups.slice(0,-1).reduce((n,g,i) => n + g.items.filter((q,j) => isCorrect(q,sections[i].values[j])).length,0);
      questions.append(el('p','result',`已完成全部 6 组 · 客观题答对 ${total} / 23 · 写作自评`));
      const wrong = groups.findIndex((g,i) => g.items?.some((q,j) => !isCorrect(q,sections[i].values[j])));
      if (wrong !== -1 && wrong !== current) button('查看错题', () => show(wrong));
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
  const blank = [...questions.querySelectorAll('input,textarea')].find(field => field.type === 'radio'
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
const dialog = $('dialog');
$('#restart').onclick = () => dialog.showModal();
dialog.onsubmit = event => {
  if (event.submitter?.value !== 'reset') return;
  Object.assign(progress,newProgress());
  show(0);
  window.scrollTo(0,0);
};
document.addEventListener('click', e => { if (!e.target.closest('summary')) $('#links').open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#links').open = false; });
render();
