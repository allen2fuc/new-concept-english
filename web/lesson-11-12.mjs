import { gap } from './lesson.mjs';

function sentence(prompt, answer, hint, ...variants) {
  return {prompt, answers:[answer], hint, alternatives:variants.map(text => [text])};
}

function possession(item, owner, pronoun, hint) {
  const question = `Whose is this ${item}?`;
  const reply = (first,second) => `${question} ${first} ${owner}’s. ${second} ${pronoun} ${item}.`;
  return sentence(`${item} / ${owner}`,reply('It’s','It’s'),hint,
    reply('It is','It’s'),reply('It’s','It is'),reply('It is','It is'));
}

export const groups = [
  {
    kind:'same-class', title:'同类词选择', instruction:'从四个选项中选出与题目所给单词同类的一项。',
    items:[
      ['father',['mother','friend','teacher','student'],'A','father 和 mother 分别表示父亲和母亲，都是家庭成员称谓。'],
      ['white',['good','clean','blue','cold'],'C','white 是白色，blue 是蓝色，都是颜色词。'],
      ['blouse',['umbrella','pencil','handbag','coat'],'D','blouse 是女衬衫，coat 是外套，都是衣服。'],
      ['his',['I','you','he','her'],'D','his 和 her 都可以放在名词前表示所属关系，如 his shirt 和 her blouse。'],
      ['whose',['what','this','that','it'],'A','whose 问“谁的”，what 问“什么”，都是疑问词。']
    ].map(([prompt,choices,answer,hint]) => ({prompt,choices,answers:[answer],hint}))
  },
  {
    kind:'vocab', title:'词汇填空', instruction:'根据句意和汉语提示写出所缺的单词。',
    items:[
      gap('This is my _.','sister','sister 可以指姐姐，也可以指妹妹。','姐姐'),
      gap('— Is David your _?\n— Yes, he is.','brother','brother 可以指哥哥，也可以指弟弟。','弟弟'),
      gap('This is a _.','tie','领带是 tie，注意词尾是 ie。','领带'),
      gap('Here you are! _!','Catch','把东西抛给别人时，可以用 Catch! 提醒对方接住。','抓住'),
      {...gap('_ it is my father’s shirt.','Perhaps','本课用 Perhaps 表示“可能，也许”，放在句首。','可能'),alternatives:[['Maybe']]}
    ]
  },
  {
    kind:'completion', title:'句型转换', instruction:'按要求完成句子，每空一词。第 4 题还要写出肯定回答。',
    items:[
      gap('It _ my pen.','isn’t','is not 缩写为 isn’t，正好填入一个空。','It is my pen.（改为否定句）'),
      gap('My shirt _ _.','is blue','把 isn’t 改为 is，保留表示颜色的 blue。','My shirt isn’t blue.（改为肯定句）'),
      gap('_ _ _ Tom’s?','Is this bag','把 is 提到句首，this bag 仍放在一起。','This bag is Tom’s.（改为一般疑问句）'),
      gap('— _ _ a handbag?\n— Yes, _ _.','Is that it is','问句用 Is that …?，简短回答用 it 代替 that。','That is a handbag.（改为一般疑问句，并作肯定回答）'),
      {...gap('_ _ is this?','Whose dress','画线部分 Lily’s 表示所属关系，用 Whose 修饰 dress。','This is Lily’s dress.（对画线部分提问）'),underline:'Lily’s'}
    ]
  },
  {
    kind:'imitation', title:'仿写句子', instruction:'仿照示例，用 Whose is this …? 提问，再分别用名词所有格和 his 或 her 回答。每题写三句话。',
    example:'示例：blouse / Mary\nWhose is this blouse? It’s Mary’s. It’s her blouse.',
    items:[
      possession('shirt','Tom','his','Tom 的衬衫可以说 Tom’s shirt，也可以说 his shirt。'),
      possession('pencil','Sophie','her','Sophie’s 表示“索菲的”，再用 her 修饰 pencil。'),
      possession('book','Miss Green','her','在 Miss Green 的末尾加 ’s，再用 her 指明是她的书。'),
      possession('umbrella','my father','his','my father’s 表示“我父亲的”，再用 his 修饰 umbrella。'),
      possession('bag','her brother','his','包的主人是 brother，所以第二次回答用 his bag，而不是 her bag。')
    ]
  },
  {
    kind:'reading', title:'任务型阅读', instruction:'阅读 Helen 和 Mr. Black 的对话，用英语回答问题。注意区分物品的主人和颜色。',
    speakers:['Helen','Mr. Black'],
    dialogue:[
      'Whose handbag is this, Mr. Black?', 'It’s my wife’s（妻子）.',
      'Oh. It’s Mrs. Black’s.', 'Yeah.',
      'Is the handbag red?', 'No, it is white.',
      'Is that suit yours, Mr. Black?', 'Yes, it is. It is a blue suit.',
      'Is this your tie, Mr. Black?', 'No, it isn’t. It’s my son’s. Look at it. It is white. But my tie is blue.'
    ],
    items:[
      sentence('Is this Mrs. Black’s handbag?','Yes, it is.','Mr. Black 说手提包是他妻子的，妻子就是 Mrs. Black。',
        'Yes.','Yes, it is Mrs. Black’s.','Yes, it’s Mrs. Black’s handbag.','Yes, it is Mrs. Black’s handbag.'),
      sentence('What colour（什么颜色）is the handbag?','It’s white.','Mr. Black 否认手提包是红色的，并说 “it is white”。',
        'It is white.','The handbag is white.','White.'),
      sentence('Whose suit is that?','It’s Mr. Black’s.','Helen 问西装是不是 Mr. Black 的，他回答 “Yes, it is.”。',
        'It is Mr. Black’s.','Mr. Black’s.','It’s Mr. Black’s suit.','It is Mr. Black’s suit.','The suit is Mr. Black’s.','That’s Mr. Black’s suit.','That is Mr. Black’s suit.'),
      sentence('Is the suit blue?','Yes, it is.','“It is a blue suit.” 说明西装是蓝色的。',
        'Yes.','Yes, it is blue.','Yes, it’s blue.','Yes, the suit is blue.'),
      sentence('Whose tie is this?','It’s Mr. Black’s son’s.','这条白领带是儿子的。Mr. Black 自己的领带是蓝色的。',
        'It is Mr. Black’s son’s.','Mr. Black’s son’s.','It’s Mr. Black’s son’s tie.','It is Mr. Black’s son’s tie.',
        'The tie is Mr. Black’s son’s.','It’s his son’s.','It is his son’s.','It’s his son’s tie.','It is his son’s tie.')
    ]
  },
  {
    kind:'writing', title:'对话写作', instruction:'假设你是 Tim，请和 Lily 编写一段不少于六句话的对话。先问这条连衣裙是不是她的（不是），再问是谁的（她姐姐的），最后问 Lily 自己的裙子是不是红色的（不是，是白色的）。提示：red 表示红色的。',
    words:['dress','sister','red','white'], minSentences:6, placeholder:'Tim: …\nLily: …\nTim: …\nLily: …\nTim: …\nLily: …',
    sample:`Tim: Is this your dress?
Lily: No, it isn’t.
Tim: Whose dress is this?
Lily: It’s my sister’s.
Tim: Is your dress red?
Lily: No, it isn’t. My dress is white.`
  }
];
