import { gap } from './lesson.mjs';

function meaning(prompt, country, language, other) {
  const answers = [`${country}人`, language, `${country}的`];
  const alternatives = other ? [[answers[0], other, answers[2]]] : [];
  return { prompt, answers, alternatives, hint:`${prompt} 作名词时可以指人或语言，作形容词时表示“${country}的”。` };
}
function brand(number, letter, hint) {
  return { image:`images/5-6/${number}.png`, answers:[letter], hint };
}
function order(words, sentence, hint) {
  return { tokens:words.split(' '), answers:[sentence], hint };
}
function question(prompt, subject, first, second, hint, contracted = true) {
  const ask = `Is ${subject.toLowerCase()} ${first} or ${second}?`;
  const positive = [`${subject}’s`, `${subject} is`];
  if (!contracted) positive.reverse();
  const negative = [`${subject} isn’t`, `${subject} is not`, `${subject}’s not`];
  const [answers, ...alternatives] = negative.flatMap(no =>
    positive.map(yes => [ask, `${no} ${first}. ${yes} ${second}.`])
  );
  return { prompt, answers, alternatives, hint };
}
function response(prompt, letter, hint) {
  return { prompt, answers:[letter], hint };
}

export const groups = [
  {
    kind:'vocab', title:'词汇填空', instruction:'根据句意和汉语意思写出所缺的单词。',
    items:[
      gap('Good _, Mr. Green.', 'morning', '早上问好用 Good morning。', '早晨'),
      gap('This is a _ book.', 'new', '形容词 new 放在名词 book 前。', '新的'),
      gap('Nice to _ you.', 'meet', '初次见面时用 Nice to meet you. 打招呼。', '遇见'),
      gap('I am _.', 'Chinese', 'Chinese 表示中国人，首字母要大写。', '中国人'),
      gap('It is an _ car.', 'English', 'English 以元音音素开头，前面用 an。', '英国的'),
      gap('She is an _ girl.', 'American', 'American 在这里修饰 girl。', '美国的'),
      gap('I am Korean. She is Korean, _.', 'too', '肯定句中表示“也”，可以把 too 放在句末。', '也'),
      gap('She is a _.', 'student', 'student 是可数名词，a student 表示一名学生。', '学生'),
      gap('Excuse me, _ Brown. Is this your handbag?', 'Miss', '称呼 Miss 放在姓氏 Brown 前。', '小姐'),
      gap('— What _ is the car?\n— It’s a Volvo.', 'make', '询问汽车的品牌用 What make …?','牌子')
    ]
  },
  {
    kind:'meanings', title:'一词多义', instruction:'写出下列单词在不同词性下的汉语意思。例：German → 德国人、德语、德国的。',
    fields:['n. 人','n. 语言','adj. 形容词'],
    items:[
      meaning('Japanese','日本','日语','日文'), meaning('French','法国','法语','法文'),
      meaning('Korean','韩国','韩语','韩文'), meaning('Italian','意大利','意大利语','意大利文'),
      meaning('Swedish','瑞典','瑞典语','瑞典文')
    ]
  },
  {
    kind:'brands', title:'车标配对', instruction:'观察车标，为每张图选择对应的汽车品牌。',
    options:{ A:'Peugeot', B:'Mercedes', C:'Toyota', D:'Mini', E:'Daewoo' },
    items:[
      brand(1,'C','三个椭圆组成的是丰田车标。'), brand(2,'B','三叉星是奔驰的标志。'),
      brand(3,'A','直立的狮子是标致的标志。'), brand(4,'E','图案下方写着大宇的英文名 DAEWOO。'),
      brand(5,'D','双翼之间的圆圈里写着 MINI。')
    ]
  },
  {
    kind:'order', title:'连词成句', instruction:'按顺序点选单词，或直接输入句子。每个词只能用一次，句末标点已给出。',
    items:[
      order('to too you meet nice','Nice to meet you, too.','Nice to meet you 后接 too，表示“我也很高兴认识你”。'),
      order('Mr. is this Bond','This is Mr. Bond.','用 This is … 介绍他人，Mr. 放在姓氏前。'),
      order('a is student Chinese he','He is a Chinese student.','用 He is … 开头，Chinese 放在 student 前面。'),
      order('is car American it an','Is it an American car?','一般疑问句把 is 提到主语 it 前，American 前用 an。'),
      order('daughter Mr. Wang’s is she','She is Mr. Wang’s daughter.','Mr. Wang’s 表示“王先生的”，放在 daughter 前面。')
    ]
  },
  {
    kind:'pronouns', title:'代词填空', instruction:'从 he、she 与 it 中选词填空，注意句首大写。',
    items:[
      gap('This is Miss Green. _ is a teacher.', 'She','用 She 指代 Miss Green。'),
      gap('David is English. _ isn’t French.', 'He','用 He 指代 David。'),
      gap('Alice is a student. _ is Korean.', 'She','用 She 指代 Alice。'),
      gap('— Is this your coat?　— Yes, _ is.', 'it','回答时用 it 指代这件外套。'),
      gap('_ is a French car.', 'It','指代一辆车用 it，句首写作 It。')
    ]
  },
  {
    kind:'questions', title:'选择疑问句', instruction:'仿照示例，用 or 连接两个选项。答句先否定原选项，再肯定括号中的选项，必要时补上 a 或 an。',
    example:'示例：This is a Toyota. (Ford)\nIs it a Toyota or a Ford?\nIt isn’t a Toyota. It’s a Ford.',
    fields:['选择疑问句','答句'],
    items:[
      question('This is Lily. (Susan)','She','Lily','Susan','用 she 指代女孩，人名前不加冠词。'),
      question('This is a dress. (skirt)','It','a dress','a skirt','dress 和 skirt 都是单数可数名词，前面各加 a。'),
      question('This is an English car. (American)','It','an English car','an American car','两个选项都要写出 car，English 和 American 前都用 an。',false),
      question('This is Mr. Lee. (Mr. Liu)','He','Mr. Lee','Mr. Liu','用 he 指代男士，两个姓氏前都保留 Mr.。'),
      question('He is German. (Japanese)','He','German','Japanese','这里 German 和 Japanese 表示国籍，不加冠词。',false)
    ]
  },
  {
    kind:'responses', title:'答语配对', instruction:'为每句话选择合适的答语。每个选项各用一次。',
    options:{ A:'Yes, he is.', B:'Yes, it is.', C:'No, she isn’t.', D:'Good morning.', E:'It’s a Ford.',
      F:'He is Chinese.', G:'You’re welcome.', H:'That’s all right.', I:'Nice to meet you, too.', J:'Hello.' },
    items:[
      response('Good morning, Mr. Lee.','D','对方说早上好，也用 Good morning 回应。'),
      response('Nice to meet you.','I','用 too 表达“我也很高兴认识你”。'),
      response('Is this your book?','B','回答时用 it 指代书。'),
      response('Is she your daughter?','C','问句主语是 she，答语也用 she。'),
      response('Hello.','J','用 Hello 回应问候。'),
      response('Is he Chinese or Japanese?','F','选择疑问句要选出其中一项，不能只用 Yes 或 No。'),
      response('What make is the car?','E','询问汽车品牌，回答具体的品牌名。'),
      response('Is Tom a student?','A','用 he 指代 Tom。'),
      response('I’m sorry.','H','That’s all right. 在这里表示“没关系”。'),
      response('Thank you very much.','G','You’re welcome. 表示“不客气”。')
    ]
  },
  {
    kind:'writing', title:'对话写作', instruction:'早上，Tony 遇到了 Henry，又把自己的朋友 David 介绍给 Henry 认识。请用提示词 friend（朋友）编写一段不少于四句话的对话。',
    image:'images/5-6/friends.png', alt:'Tony 站在中间，Henry 和 David 正在握手。', minSentences:4,
    placeholder:'Tony: …\nHenry: …\nTony: …\nDavid: …', words:['friend'],
    sample:`Tony: Good morning, Henry.
Henry: Good morning, Tony.
Tony: Henry, this is my friend, David. David, this is Henry.
Henry: Nice to meet you, David.
David: Nice to meet you, too.`
  }
];
