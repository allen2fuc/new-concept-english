import { gap } from './lesson.mjs';

function sentence(prompt, answer, hint, ...alternatives) {
  return { prompt, answers: [answer], hint, alternatives: alternatives.map(text => [text]) };
}

export const groups = [
  {
    kind: 'match', title: '图词配对', instruction: '为每个单词选择对应的图片编号，每张图用一次。',
    pictures: ['a','b','c','d','e'].map(letter => `images/3-4/${letter}.png`),
    items: [
      ['umbrella','c','umbrella 是雨伞，注意弯曲的伞柄。'],
      ['ticket','d','ticket 是票，也可以指寄存物品时领取的号码牌。'],
      ['suit','b','suit 是一套西装，包括上衣和裤子。'],
      ['teacher','e','teacher 是老师，图中的老师站在黑板前。'],
      ['cloakroom','a','cloakroom 是衣帽间，可以寄存衣物。']
    ].map(([prompt,letter,hint]) => ({prompt,answers:[letter],hint}))
  },
  {
    kind: 'vocab', title: '词汇填空', instruction: '根据句意和汉语意思写出所缺的单词。',
    items: [
      gap('My coat and my dress, _.','please','提出请求时，可以在句末加 please 表示礼貌。','请'),
      gap('This is _ five.','number','number five 表示“五号”。','号码'),
      gap('Is this your _?','school','注意 school 中的双写字母 o。','学校'),
      gap('My shirt is _.','here','here 表示“在这里”，前面不用加介词。','这里'),
      gap('This is my _.','daughter','女儿是 daughter，儿子是 son。','女儿')
    ]
  },
  {
    kind: 'completion', title: '完成句子', instruction: '根据汉语完成句子，每空一词。',
    items: [
      gap('_ _ my teacher.','This is','介绍近处的人用 This is …','这是我的老师。'),
      gap('_ my watch.','Here’s','Here’s 是 Here is 的缩写，本题只有一空。','这是我的手表。'),
      {...gap('_ _ a car.','It’s not','It is not 可以缩写成 It’s not 或 It isn’t。','它不是一辆汽车。'), alternatives: [['It','isn’t']]},
      {...gap('— _ _ your daughter?\n— No, _ _.','Is this it isn’t','以 Is this 提问，否定回答用 No, it isn’t.','“这是你的女儿吗？” “不，不是。”'), alternatives: [['Is','this','it’s','not']]},
      gap('_, sir.','Sorry','道歉时用 Sorry，称呼 sir 放在逗号后。','对不起，先生。')
    ]
  },
  {
    kind: 'rewrite', title: '句型转换', instruction: '按要求改写句子或作出回答。',
    items: [
      sentence('This is my pencil.（改为一般疑问句）','Is this your pencil?','将 is 提到句首。原书按对话视角把 my 换成 your；保留 my 也可。','Is this my pencil?'),
      sentence('Is this your son?（改为陈述句）','This is my son.','陈述句中 this 在 is 前面。原书采用回答者的视角，用 my。','This is your son.'),
      sentence('Is this your car?（作肯定回答）','Yes, it is.','肯定简答中用 it 代替 this，句末的 it is 不缩写。'),
      sentence('Is this your shirt?（作否定回答）','No, it isn’t.','否定回答要在 is 后加 not。','No, it is not.', 'No, it’s not.'),
      sentence('This is my book.（改为否定句）','This is not my book.','在 is 后加 not，也可以把 is not 缩写成 isn’t。','This isn’t my book.')
    ]
  },
  {
    kind: 'reading', title: '任务型阅读', instruction: '阅读对话，依次完成填空、问答和翻译。翻译题对照参考译文自评。',
    speakers: ['W','M'], underline: 3,
    dialogue: [
      'Excuse me, sir!', 'Yes?', 'My umbrella, please.', 'Please show（给……看）me your ticket.',
      'Here’s my ticket.', 'Oh. Number five. Is this your umbrella?',
      'No, it isn’t. It’s a black（黑色的）umbrella. My umbrella is red（红色的）.',
      'Is this your umbrella?', 'Yes, it is. Thank you very much.'
    ],
    items: [
      gap('The woman wants to get her _.','umbrella','从 “My umbrella, please.” 可知她想取回雨伞。'),
      gap('The woman’s ticket is number _.','five','男士看到号码牌后说 “Number five.”。'),
      sentence('What colour（什么颜色）is the woman’s umbrella?', 'It’s red.', '她说 “My umbrella is red.”，黑色的是第一把伞。', 'It is red.', 'Red.', 'Her umbrella is red.', 'The umbrella is red.', 'The woman’s umbrella is red.'),
      {prompt:'请把画线的句子翻译成汉语。', answers:['请让我看看你（寄存东西）的牌子。'], selfCheck:true, placeholder:'写下你的中文译文', hint:'show me 表示“给我看”，ticket 在这里指寄存物品的凭证。意思相符即可。'}
    ]
  },
  {
    kind: 'writing', title: '对话写作', instruction: 'Emma 捡到一盆花，想找到花的主人。她先问 Lily 花是不是她的，Lily 回答不是。她又问 Sally，Sally 回答是，并向 Emma 表示感谢。请根据以上内容写一段不少于五句话的对话。',
    image: 'images/3-4/flower.png', alt:'Emma 手里捧着一盆花。', minSentences:5,
    placeholder:'Emma: …\nLily: …\nEmma: …\nSally: …', words:['excuse me','flower','thank','much'],
    sample:`Emma: Excuse me, Lily.
Lily: Yes?
Emma: Is this your flower?
Lily: No, it isn’t.
Emma: Is this your flower, Sally?
Sally: Yes, it is. Thank you very much.`
  }
];
