export function gap(text, answer, hint, cue) {
  return { parts: text.split('_'), answers: answer.split(' '), hint, cue };
}

export const groups = [
  {
    kind: 'vocab', title: '词汇填空', instruction: '根据句意和汉语意思写出所缺的单词。',
    items: [
      gap('— Is _ your book?　— Yes, it is.', 'this', '指近处的单个物品用 this。', '这'),
      gap('They like _ very much.', 'me', '动词 like 后用人称代词的宾格 me。', '我'),
      gap('This is my _.', 'handbag', 'hand 和 bag 合在一起写成 handbag。', '手提包'),
      gap('It’s a _.', 'dress', '连衣裙是 dress，半身裙是 skirt。', '连衣裙'),
      gap('Is this your _?', 'coat', 'coat 表示外套。', '外套'),
    ]
  },
  {
    kind: 'pictures', title: '看图写词', instruction: '写出与下图相对应的单词。',
    items: ['pen','pencil','watch','shirt','car'].map((word,i) => ({
      image: `images/${i + 1}.png`, answers: [word], hint: ['钢笔','铅笔','手表','衬衫','汽车'][i]
    }))
  },
  {
    kind: 'completion', title: '完成句子', instruction: '根据要求完成句子，每空一词。',
    items: [
      gap('_ _. _ _ your handbag?', 'Excuse me Is this', '引起对方注意用 Excuse me. 提问时把 is 放在 this 前面。','打扰一下。这是你的手提包吗？'),
      gap('_ _, Linda.', 'Thank you','向对方道谢用 Thank you。','谢谢你，琳达。'),
      gap('I beg _ _.', 'your pardon','I beg your pardon. 表示请对方再说一遍。','请你再说一遍。'),
      gap('_ _ _ car?', 'Is this your','将 is 提到句首，并把 my 换成 your。','This is my car.（改为一般疑问句）'),
      gap('— Is this a book?　— Yes, _ _.', 'it is','简短回答中用 it 代替 this。','作肯定回答。'),
    ]
  },
  {
    kind: 'rewrite', title: '句子改错', instruction: '下列句子中均有一处错误，请写出改正后的完整句子。',
    items: [
      ['I beg you pardon.', 'I beg your pardon.', 'pardon 前应用形容词性物主代词 your。'],
      ['Thanks you very much.', 'Thank you very much.', '可以说 Thanks 或 Thank you，不能说 Thanks you。'],
      ['Is this you book?', 'Is this your book?', '表示“你的书”用 your book。'],
      ['This’s my watch.', 'This is my watch.', '本课中 this is 不缩写。'],
      ['— Is this your house?　— Yes, this is.', 'Yes, it is.', '只改答句即可。用 it 指代问句中的 this。'],
    ].map(([prompt,answer,hint],i) => ({prompt,answers:[answer],hint, alternatives: i === 4 ? [['Is this your house? Yes, it is.']] : [], placeholder: i === 4 ? '写出正确的答句或整段对话' : '写出正确的句子'}))
  },
  {
    kind: 'reading', title: '阅读理解', instruction: '阅读对话，根据对话内容选择最佳答案。',
    speakers: ['Tom','Mary'],
    dialogue: [
      'Excuse me!', 'Yes?', 'Is this your coat?', 'Pardon?', 'Is this your coat?', 'No. It’s Lisa’s.',
      'Is this your hat（帽子）?', 'No. It’s Linda’s.', 'Is this your dress?', 'Yes, it is. Thank you very much.',
      'Is this your handbag?', 'No. It’s Emma Watson’s.', 'I don’t know her.',
      'She is the girl in Harry Potter movies（《哈利·波特》电影）.', 'Oh. She is very beautiful（漂亮的）.'
    ],
    items: [
      ['The coat is _____.', ['Lisa’s','Linda’s','Tom’s','Mary’s'], 'A', 'Mary 说 “No. It’s Lisa’s.”，所以外套是 Lisa 的。'],
      ['This is Mary’s _____.', ['coat','hat','dress','handbag'], 'C', '只有问到 dress 时，Mary 作了肯定回答。'],
      ['About Emma Watson, which of the following is NOT true?', ['Emma Watson has a handbag.', 'Tom knows Emma Watson.', 'Emma Watson is in Harry Potter movies.', 'Emma Watson is very beautiful.'], 'B', '注意 NOT。Tom 说 “I don’t know her.”，所以 B 不成立。']
    ].map(([prompt, choices, answer, hint]) => ({prompt, choices, answers:[answer], hint}))
  },
  {
    kind: 'writing', title: '对话写作', instruction: '假设图中的老师是 Miss Lee，与老师对话的女孩叫 Amy。请根据图片和所学内容编写一段对话，用上全部提示词，不少于六句话。',
    image: 'images/6.png', alt: 'Miss Lee 手拿一条半身裙，询问面前的 Amy。',
    placeholder: 'Miss Lee: …\nAmy: …', minSentences: 6,
    words: ['excuse', 'yes', 'skirt', 'pardon', 'thank'],
    sample: `Miss Lee: Excuse me, Amy.
Amy: Yes?
Miss Lee: Is this your skirt?
Amy: Pardon?
Miss Lee: Is this your skirt?
Amy: Yes, it is. Thank you very much.`
  }
];
