import { gap } from './lesson.mjs';

function category(prompt, answers, hint) {
  return { prompt, answers:answers.split(' '), unordered:true, hint };
}
function spelling(pattern, answer, cue) {
  const letters = answer.split(' ');
  return gap(pattern,answer,`“${cue}”缺少的字母依次为 ${letters.join('、')}。`,cue);
}
function question(prompt, answer, hint, ...variants) {
  return {prompt, answers:[answer], hint, alternatives:variants.map(text=>[text])};
}

export const groups = [
  {
    kind:'categories', title:'单词归类', instruction:'先选类别，再点词卡放入，每类 3 个，顺序不限。点已选的词可放回词库。',
    bank:'French bus milkman dress taxi skirt car postman shirt Chinese Italian mechanic'.split(' '),
    items:[
      category('国籍','French Chinese Italian','French、Chinese、Italian 分别表示法国的、中国的、意大利的。'),
      category('职业','milkman postman mechanic','milkman 是送奶工，postman 是邮递员，mechanic 是机械工。'),
      category('服装','dress skirt shirt','dress 是连衣裙，skirt 是半身裙，shirt 是衬衫。'),
      category('交通工具','bus taxi car','bus 是公共汽车，taxi 是出租车，car 是小汽车。')
    ]
  },
  {
    kind:'match', title:'职业配对', instruction:'观察人物的服装和工具，选出对应的职业图片。每张图片只用一次。',
    pictures:['a','b','c','d','e'].map(id=>`images/7-8/${id}.png`),
    items:[
      ['policeman','c','戴着警帽、指挥交通的是警察。'],
      ['engineer','d','戴安全帽、使用测量仪器的是工程师。'],
      ['taxi driver','e','坐在出租车驾驶座上的是出租车司机。'],
      ['hairdresser','a','正在给顾客剪头发的是理发师。'],
      ['nurse','b','站在医院前、手拿注射器的是护士。']
    ].map(([prompt,letter,hint])=>({prompt,answers:[letter],hint}))
  },
  {
    kind:'spelling', title:'补全单词', instruction:'根据中文提示补全单词。每条短线代表一个字母，连续缺少的字母填在同一格里。',
    items:[
      spelling('n_m_','a e','名字'), spelling('j_b','o','工作'),
      spelling('st_d_nt','u e','学生'), spelling('engin_','eer','工程师'),
      spelling('h_sew_fe','ou i','家庭妇女'), spelling('air h_st_','o ess','空中小姐'),
      spelling('p_li_woman','o ce','女警察'), spelling('op_tor','era','操作人员'),
      spelling('n_tion_l_ty','a a i','国籍'), spelling('k_board','ey','键盘')
    ]
  },
  {
    kind:'completion', title:'句型转换', instruction:'按要求完成句子，每空一词。对画线部分提问时，注意人称变化。',
    items:[
      {...gap('_ _ name?','What’s your','询问对方的姓名用 What’s your name?','My name is Robert.（对画线部分提问）'), underline:'Robert'},
      gap('_ _ French?','Are you','I am 变成询问对方的一般疑问句时，用 Are you 开头。','I am French.（改为一般疑问句）'),
      {...gap('_ _ _ Miss Brown?','What nationality is','用 What nationality 询问国籍，Miss Brown 是第三人称单数。','Miss Brown is Italian.（对画线部分提问）'), underline:'Italian'},
      {...gap('_ is your father’s _?','What job','问职业用 What is …’s job?，my 要改为 your。','My father is an engineer.（对画线部分提问）'), underline:'an engineer'},
      {...gap('— No, _ _.','he isn’t','用 he 指代 David，否定形式可以用 isn’t。','— Is David a student?（作出否定回答）'),alternatives:[['he’s','not']]}
    ]
  },
  {
    kind:'be', title:'be 动词填空', instruction:'用 be 动词的适当形式填空。',
    items:[
      gap('I _ a student.','am','主语 I 与 am 搭配。'),
      gap('We _ good friends.','are','主语 we 表示“我们”，用 are。'),
      gap('The boy _ French.','is','The boy 是单数，用 is。'),
      gap('This _ a handbag.','is','介绍一个物品用 This is …。'),
      gap('It _ not my dress.','is','It 后用 is，题目已给出 not。'),
      gap('You _ Korean.','are','无论表示“你”还是“你们”，you 都用 are。'),
      gap('Mr. Zhang _ a good man.','is','Mr. Zhang 指一个人，用 is。'),
      gap('_ Miss Lee a teacher?','Is','Miss Lee 是第三人称单数，疑问句把 Is 放在句首。'),
      gap('Ben and Lisa _ English.','are','Ben and Lisa 指两个人，用 are。'),
      gap('Here _ my watch.','is','my watch 是单数，所以用 Here is …。')
    ]
  },
  {
    kind:'pronouns', title:'代词填空', instruction:'从 he、she、his 和 her 中选词填空。',
    items:[
      gap('This is my father. _ is a policeman.','He','代替 my father 作主语用 He。'),
      gap('— What’s _ name?　— Jack.','his','询问男孩的名字，name 前用 his。'),
      gap('— What’s _ name?　— Lily.','her','询问女孩的名字，name 前用 her。'),
      gap('_ is my mother.','She','指代母亲作主语用 She。'),
      gap('_ name is Sophie.','Her','name 前需要表示“她的”的 Her。')
    ]
  },
  {
    kind:'reading', title:'任务型阅读', instruction:'读 Miss Lee 和 John 的对话，用英语回答问题。',
    speakers:['Miss Lee','John'],
    dialogue:[
      'Welcome（欢迎）to Class（班级）Five.', 'Thank you.',
      'Are you a new student?', 'Yes, I am. I’m new here.',
      'I’m Miss Lee. I am your teacher. Nice to meet you, John.', 'Nice to meet you, too.',
      'Are you English?', 'No, I’m not.', 'What nationality are you?', 'I’m American.',
      'Is your father a teacher?', 'No, he isn’t. He is an engineer.',
      'What’s your mother’s job?', 'She is a nurse.'
    ],
    items:[
      question('Is Miss Lee a teacher?','Yes, she is.','Miss Lee 说 “I am your teacher.”，回答时用 she。','Yes, she is a teacher.','Yes, Miss Lee is a teacher.','Yes.'),
      question('Is John a new student?','Yes, he is.','John 回答 “Yes, I am. I’m new here.”，转述时用 he。','Yes, he is a new student.','Yes, John is a new student.','Yes.'),
      question('What nationality is John?','He is American.','John 说 “I’m American.”，不是 English。','He’s American.','John is American.','John’s American.','American.'),
      question('What’s John’s father’s job?','He is an engineer.','John 否认了父亲是老师，接着说父亲是工程师。','He’s an engineer.','John’s father is an engineer.','His father is an engineer.','An engineer.','Engineer.'),
      question('What’s John’s mother’s job?','She is a nurse.','对话最后一句说明 John 的母亲是护士。','She’s a nurse.','John’s mother is a nurse.','His mother is a nurse.','A nurse.','Nurse.')
    ]
  },
  {
    kind:'writing', title:'对话写作', instruction:'碧昂丝（Beyoncé）是一位美国歌手。请围绕她的姓名、国籍和职业写一段不少于六句话的双人对话，可以用特殊疑问句或一般疑问句。',
    words:['Beyoncé','American','singer'], minSentences:6, placeholder:'A: …\nB: …\nA: …\nB: …\nA: …\nB: …',
    sample:`A: What’s her name?
B: Her name is Beyoncé.
A: What nationality is she?
B: She is American.
A: What’s her job?
B: She is a singer.`
  }
];
