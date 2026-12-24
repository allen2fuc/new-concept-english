import { gap } from './lesson.mjs';

function greeting(text, answer, hint) {
  return {...gap(text,answer,hint),initial:answer[0]};
}
function describe(subject, pronoun, adjective) {
  const start = `Look at ${subject}. ${pronoun}`;
  return {
    prompt:`${subject} / ${adjective}`, answers:[`${start}’s very ${adjective}.`],
    alternatives:[[`${start} is very ${adjective}.`]],
    hint:`用 Look at 引出 ${subject}，再用 ${pronoun} is very … 描述。`
  };
}
function translation(prompt, first, second, hint) {
  return {prompt,choices:[first,second],answers:['B'],hint};
}
function judgement(prompt, answer, hint) {
  return {prompt,choices:['正确','错误'],answers:[answer],hint};
}

export const groups = [
  {
    kind:'initials', title:'首字母填空', instruction:'根据句意和框内的首字母提示，输入完整单词。',
    items:[
      greeting('— _ are you, Lisa?　— I’m OK.','How','询问身体状况用 How are you?'),
      greeting('— How’s your father?　— He is very _.','well','描述身体健康用 well。'),
      greeting('— How are you?　— _. Thank you.','Fine','Fine. Thank you. 表示“很好，谢谢”。'),
      greeting('Nice to _ you, Helen.','see','见到熟人可以说 “Nice to see you.”。'),
      greeting('— Excuse me! Is this your book?\n— Yes, it is. _, David.','Thanks','一个词表示感谢用 Thanks，注意末尾的 s。')
    ]
  },
  {
    kind:'opposites', title:'对应词', instruction:'写出下列单词的对应词。最后一题中的 old 指年纪大。',
    items:[
      ['man','woman','man 表示男人，woman 表示女人。'],
      ['fat','thin','fat 表示胖的，thin 表示瘦的。'],
      ['tall','short','描述身高时，tall 表示高的，short 表示矮的。'],
      ['hot','cold','hot 表示热的，cold 表示冷的。'],
      ['old','young','形容年龄时，old 的反义词是 young；形容物品新旧时才用 new。']
    ].map(([prompt,word,hint])=>({prompt,answers:[word],hint}))
  },
  {
    kind:'imitation', title:'仿写句子', instruction:'仿照示例，先请对方看某人或某物，再用 very 加形容词描述。每题写两句话。',
    example:'示例：that man / thin\nLook at that man. He’s very thin.',
    items:[
      describe('Emma','She','well'), describe('Mr. Bond','He','tall'), describe('my father','He','busy'),
      describe('Helen','She','lazy'), describe('that car','It','clean')
    ]
  },
  {
    kind:'translations', title:'选择译文', instruction:'根据中文句子，选出正确的英文译文。',
    items:[
      translation('看那个警察。','Look that policeman.','Look at that policeman.','look 后接要看的对象时，需要加介词 at。'),
      translation('他很忙。','He very busy.','He is very busy.','busy 是形容词，主语 He 后需要 be 动词 is。'),
      translation('“你好吗？”“我很好。”','— How are you? — I’m very good.','— How are you? — I’m very well.','本课用 well 表示身体状况良好。'),
      translation('这条裙子很脏。','It a very dirty dress.','The dress is very dirty.','第一句缺少 be 动词；第二句用 is 连接主语和形容词。'),
      translation('格林小姐不是一名老师，她是一位护士。','Miss Green isn’t a teacher. He’s a nurse.','Miss Green isn’t a teacher. She’s a nurse.','指代 Miss Green 要用 She，不能用 He。')
    ]
  },
  {
    kind:'pronouns', title:'缩写填空', instruction:'从 He’s、She’s 和 It’s 中选词填空，注意撇号。',
    items:[
      gap('Helen isn’t a student. _ a teacher.','She’s','Helen 是女性，用 She’s，即 She is。'),
      gap('It’s not my handbag. _ my mother’s.','It’s','指代 handbag 用 It’s（It is），不要写成表示“它的”的 its。'),
      gap('The boy isn’t tall. _ short.','He’s','用 He’s 指代 The boy 并补上 is。'),
      gap('The girl isn’t lazy. _ busy.','She’s','The girl 对应 She’s。'),
      gap('Miss Green isn’t German. _ French.','She’s','指代 Miss Green 用 She’s。')
    ]
  },
  {
    kind:'judgement', title:'阅读判断', instruction:'读下面三段短文，判断句子正误。正确选 T，错误选 F。',
    letters:'TF',
    paragraphs:[
      {image:'images/9-10/lily.png',alt:'Lily',text:'Look at the nurse. She is Lily. She isn’t tall. She is short. She isn’t Japanese. She is Chinese. But（但是）she has a Japanese car. Her car is very clean.'},
      {image:'images/9-10/henry.png',alt:'Henry',text:'Look at the policeman. He is Henry. He isn’t old. He is very young. He is only 20 years old. Henry isn’t Korean. He is Italian. But he likes（喜欢）Korean movies.'},
      {image:'images/9-10/rose.png',alt:'Rose',text:'Look at me. My name is Rose. I am a girl. I am not a teacher. I am a student. I am 18 years old. I am American. But I live（居住）in China.'}
    ],
    items:[
      judgement('Lily is a nurse.','T','第一段开头就介绍了护士 Lily。'),
      judgement('Lily’s car is dirty.','F','第一段说 “Her car is very clean.”，clean 与 dirty 意思相反。'),
      judgement('Henry likes Korean films.','T','第二段说 Henry 喜欢 Korean movies，films 和 movies 都表示电影。'),
      judgement('Rose is 20 years old.','F','20 岁的是 Henry，Rose 只有 18 岁。'),
      judgement('Rose is Chinese, but she is in America now.','F','Rose 是美国人，住在中国。注意区分国籍和居住地。')
    ]
  },
  {
    kind:'writing', title:'对话写作', instruction:'Mr. Blake 和 Mrs. Green 在路上见面，互相问好，还问候了对方的孩子。Jack 是 Mr. Blake 的儿子，Mary 是 Mrs. Green 的女儿。请编写一段不少于八句话的对话。',
    image:'images/9-10/greeting.png',alt:'Mrs. Green 和 Mr. Blake 见面握手。',
    words:['Jack','Mary'], minSentences:8, placeholder:'Mr. Blake: …\nMrs. Green: …\nMr. Blake: …\nMrs. Green: …',
    sample:`Mr. Blake: Hello, Mrs. Green.
Mrs. Green: Hello, Mr. Blake.
Mr. Blake: How are you today?
Mrs. Green: I’m very well, thank you. And you?
Mr. Blake: I’m fine, thanks.
Mrs. Green: How’s Jack?
Mr. Blake: He’s very well. How’s Mary?
Mrs. Green: She’s very well, too.`
  }
];
