/* 剧本来源：天堂实习神.docx。
 * coverMeta 保存封面的必填字段与可选字段；content 为内页正文。
 * sections.cards 按左右顺序派发，marks 引用 content 中可圈选的段落。
 * B3 笔录的 2pm 与结局中的凌晨两点均照录原稿。
 */
window.CASE1_DATA = {
  activities: {
      s1: {
        instructions: "在两份卷宗中各圈一处，找出原审认定和能直接复核它的接诊原话。",
        clips: {
          A2: [["finding", "finding", "被告人在被捕前从未向任何医疗或社会机构表达被害类妄想"],
               ["after-incident", "finding", "其在案发后首次出现精神异常表现"]],
          B2: [["intake", "intake", '称邻居（4A 室）"通过墙壁监视我"'],
               ["organized-speech", "intake", "言语连贯，思维过程有条理，无药物使用迹象。"]]
        }
      },
      s2: {
        circle: false,
        instructions: "阅读房东访谈，将她的回答与警方摘要比对，再选择最有依据的一项。作答时可以回看对话和摘要。",
        question: "哪项判断最符合两份卷宗？",
        options: [
          "现有材料仍只支持双方没有已知矛盾。",
          "房东亲自处理过投诉，警方摘要中的「无已知矛盾」需要复核。",
          "房东看过照片，足以确认所有骚扰都是 Kroeger 实施的。",
          "Sylens 曾要求搬家，足以证明 Kroeger 有意长期骚扰他。"
        ],
        answer: 1,
        explanation: "房东亲自收到并处理过投诉。这支持复核警方摘要。要确认每次骚扰的实施者，还需要其他材料。"
      },
      s3: {
        instructions: "打开卷宗，点击「播放录音演出」回听两段录音。各圈一处，再判断该怎样审查节选。",
        clips: {
          B4: [["excerpt-finding", "excerpt-finding", "由此录音可看出，Sylens杀人时神智清醒。"],
               ["reply", "reply"], ["last", "last"]],
          C1: [["full-recording-finding", "full-recording-finding", "谈话数次被Sylens情绪崩溃打断"],
               ["dispatch-time", "full-recording-finding", "警方在谈话结束五分钟后出警"],
               ["address", "address"]]
        },
        question: "审查这段 34 秒节选时，最恰当的做法是什么？",
        options: [
          "把能够改变节选含义的通话前情一并纳入审查。",
          "直接排除所有节选录音。",
          "只凭哭泣认定 Sylens 在开枪时不具备刑事责任能力。",
          "以 Sylens 能报出地址作为判断开枪时精神状态的决定性依据。"
        ],
        answer: 0,
        explanation: "前情有助于理解整通电话。要判断行为时的精神状态，仍需其他证据。"
      },
      s4: {
        instructions: "向姐姐提问，对照她的回答和鉴定报告，再在两边各圈一处。",
        clips: {
          B7: [["finding", "finding", "精神状态平稳，社会功能完好，无任何可佐证的精神病性症状记录。"],
               ["sources", "sources"], ["conclusion", "conclusion"]],
          B3: [["assessment", "assessment", "I’m not sure. He sounded terrified."],
               ["weekly-calls", "interview", "He used to call me every Sunday. Starting this summer, he called less and less."],
               ["call-time", "interview", "He called me at about 2pm."]]
        }
      },
      s5: {
        instructions: "向 Fancher 提问，在对话和备忘录中各圈一处，再查阅 C3 并选择下一步核查行动。",
        clips: {
          B8: [["relationship", "relationship", "我们每周都会骑车出去钓鱼。"],
               ["former-colleague", "relationship", "他退休前是我在警署的前辈，他退休不久后我就被调到县惩教署了，"],
               ["opinion", "relationship", "他是个好人，我进警署第一天还是他组织的欢迎仪式，那是多么值得怀念的时光啊……"]],
          C2: [["interview", "interview"], ["dwyer", "dwyer"], ["signature", "signature"]]
        },
        source: "C3",
        question: "结合卷宗和证物清单，下一步怎样核实 Fancher 的备忘录？",
        options: [
          "根据 Fancher 和 Kroeger 的私人关系，直接认定备忘录造假。",
          "因为清单未列出单独笔录，认定访谈从未发生。",
          "核查原始访谈记录是否存在，并和姐姐的警方笔录 B3 对照。"
        ],
        answer: 2,
        explanation: "私人关系给出了复核理由。C3 说明单独笔录未列在提交清单中，是否存在原始记录还要另行核查。"
      }
    },
  revisedNotes: {
    "k1": {
      "id": "k1",
      "title": "案发前的接诊记录",
      "definition": "判断一份材料是否相关，要先明确它能帮助回答哪个争议事实。",
      "concept": "证据可采性 · 相关性",
      "finding": "案发前已有向医疗人员报告被监视体验的记录。",
      "application": "B2 记载 Sylens 在案发前向社区健康中心的护士报告了被监视的体验。它直接关系到 A2 所称「此前从未向医疗或社会机构表达」的认定，因此应纳入复核。接诊时的评估仍有待进一步排查。"
    },
    "k2": {
      "id": "k2",
      "title": "被遗漏的邻里冲突",
      "definition": "审查一项材料时，要说明它是为证明哪一件具体事实而提出的。",
      "concept": "证据可采性 · 证据的提出目的",
      "finding": "房东处理过投诉，警方关于「无已知矛盾」的说法需要复核。",
      "application": "B5 中，房东说她收到过 Sylens 的投诉，也为此警告过 Kroeger。这段笔录可以用来质疑 B6 的「无已知矛盾」。至于纸条和灯光分别由谁造成，还需要结合其他材料核实。"
    },
    "k3": {
      "id": "k3",
      "title": "被剪辑的录音",
      "definition": "节选可能给人不同于完整记录的印象。审查节选时，应一并考虑会影响其理解的相关内容。",
      "concept": "证据可采性 · 节选的完整语境",
      "finding": "通话前情会改变对庭审录音节选的理解。",
      "application": "B4 保留了 Sylens 能说清地址的部分，C1 还记录了他在此前多次因情绪激动而中断讲话。两部分应放在同一通电话里理解。仅凭这 34 秒，对开枪时精神状态所作的判断依据有限。"
    },
    "k4": {
      "id": "k4",
      "title": "两份关于精神状态的说法",
      "definition": "原始笔录保留了证人实际说过的话，可以用来核对鉴定报告是否充分反映了材料中的细节。",
      "concept": "证据审查 · 原始笔录与鉴定结论",
      "finding": "姐姐对通话时状态的描述，值得与鉴定意见一并复核。",
      "application": "B3 中，姐姐说 Sylens 听起来很害怕，也表示无法确定他当时是否清醒。B7 则概括其案发前精神状态平稳。应结合整份笔录复核这两处材料。姐姐的描述提供了线索，临床判断仍需更多资料。"
    },
    "k5": {
      "id": "k5",
      "title": "备忘录背后的私人关系",
      "definition": "审查一份转述材料时，应核对记录者的身份，以及他与案件当事人的关系。",
      "concept": "证据审查 · 来源与潜在偏差",
      "finding": "备忘录的记录者与被害人存在私人交往，摘要值得进一步核实。",
      "application": "C2 的署名显示，记录姐姐陈述的是 Fancher。B8 显示他和被害人私下经常往来，因此有理由进一步核实摘要。C3 显示提交清单未列出单独的询问笔录，可以据此继续查找原始记录。"
    }
  },
  noteHighlights: {
      k1: {
        concept: "先问这份材料能回答哪个争议事实。",
        rows: [
          { source: "A2 · 法庭裁决", text: "原审认定此前从未向机构表达被害类妄想。" },
          { source: "B2 · Sylens 的接诊记录", text: "案发前已向护士报告被监视的体验。", people: ["Adrian Sylens"] }
        ]
      },
      k2: {
        layout: "exchange",
        concept: "房东笔录可用来复核此前是否有过投诉。",
        rows: [
          { source: "B5 · 房东 Martha Galley", text: "「我警告过 Kroeger。」", people: ["Martha Galley"] },
          { source: "B6 · 警方摘要", text: "「双方无已知矛盾。」" }
        ]
      },
      k3: {
        layout: "timeline",
        concept: "理解节选前，先对照会影响判断的通话前情。",
        rows: [
          { source: "C1 · 通话前情", text: "Sylens 情绪激动，讲话数次中断。", people: ["Adrian Sylens"] },
          { source: "B4 · 庭审节选", text: "Sylens 能说清住址。", people: ["Adrian Sylens"] }
        ]
      },
      k4: {
        concept: "用证人的原话复核专家鉴定所依据的材料。",
        rows: [
          { source: "B3 · 姐姐 Melissa Dwyer", text: "她觉得他听起来很害怕，也不确定他当时是否清醒。", people: ["Melissa Dwyer"] },
          { source: "B7 · 鉴定人 Leland Voss", text: "鉴定报告称他案发前精神状态平稳。", people: ["Dr. Leland Voss"] }
        ]
      },
      k5: {
        layout: "sources",
        concept: "先核对记录者，再查访谈原始记录。",
        rows: [
          { source: "C2 · 补充备忘录", text: "Fancher 记录了姐姐的陈述。", people: ["Officer Dale Fancher"] },
          { source: "B8 · 私人关系", text: "Fancher 和 Kroeger 私下经常来往。", people: ["Wendell Kroeger"] },
          { source: "C3 · 证物清单", text: "提交清单未列单独笔录，下一步可查找原始记录。" }
        ]
      }
    },
  title: "天堂实习神：旧案重审",
  intro: "欢迎来到天堂司法部！你的身份是拨正人间冤假错案的【天堂实习神】！\n\n恭喜你入职第一天就赶上了大新闻——人间一位德高望重的权威鉴定专家，晚年被揭露长期受贿作伪证！他经手的旧案跨越数十年，许多冤魂已无法等来重审。\n\n你的实习考核任务很简单：重审这些积压的旧卷宗，找出原审逻辑里的破绽。只要成功通关所有案件，你就能拿到【转正 Offer】，晋升为正职神明！\n\n现在，请翻开旧卷宗，追查每一项结论的依据，让被掩埋的疑问重新被听见！",
  media: {"intro":"./assets/Angel.gif","introType":"image","thunder":""},
  cases: [
    {"id":"case1","title":"Case 1 · Sylens 案","description":"重审 Adrian Sylens 的一级谋杀案","unlocked":true},
    {"id":"case2","title":"Case 2 · 待启封","description":"后续案件待开发","unlocked":false},
    {"id":"case3","title":"Case 3 · 待启封","description":"后续案件待开发","unlocked":false},
    {"id":"case4","title":"Case 4 · 待启封","description":"后续案件待开发","unlocked":false}
  ],
  outline: [
    "2019 年 10 月 14 日深夜，34 岁的软件工程师 Adrian Sylens 在 Sharlow 市 18 Maple Court 公寓打死了邻居 Wendell Kroeger，随后自己拨打 911。Kroeger 是退休县警局副警长，住 4A 室，与独居 4B 室的 Sylens 共用一堵墙。\n\n案发前四个多月，Sylens 投诉过 Kroeger 深夜轰摩托车引擎，并陆续报告匿名纸条、探照灯照窗和砸墙。\n\n重审从这些邻里冲突记录入手。",
    "检方把日记节选、购枪记录与警方案情摘要串成预谋叙事。辩方提出精神错乱抗辩。州方委托的法精神科医生 Leland Voss 称，两份相互独立的材料一致表明 Sylens 案发前没有可佐证的精神病性症状。\n\n2020 年 2 月 6 日，陪审团裁定一级谋杀成立，Sylens 被判终身监禁不得假释，于 2021 年在狱中死亡。",
    "找出卷宗中的5 处核心矛盾。用原始卷宗检验原审结论，推翻证据无法支持的定论。\n\n重审目标：逐一核对原审结论与卷宗原文，检查案发前的精神状态记录、邻里投诉、911 录音节选及专家鉴定的来源。区分可查证的骚扰、Sylens 对监控的主观体验，以及仍需核实的说法。"
  ],
  characters: [
    {"name":"Adrian Sylens","role":"被告人","description":"34 岁，软件工程师，独居 18 Maple Court 公寓 4B 室。安静、规律，无犯罪记录，因职业习惯有留存物品与记录的癖好。","portrait":"./assets/01_Adrian_Sylens.png"},
    {"name":"Wendell Kroeger","role":"被害人","description":"58 岁，退休县警局副警长，住 4A 室，与 Sylens 共用一堵墙。性格固执、好斗，在当地警队人脉深厚。","portrait":"./assets/02_Wendell_Kroeger.png"},
    {"name":"Melissa Dwyer","role":"被告人姐姐","description":"住邻州，平时与弟弟关系密切，案发后接受了警方与相关人员的询问。","portrait":"./assets/03_Melissa_Dwyer.png"},
    {"name":"Officer Raymond Pruitt","role":"主办刑警","description":"Sharlow 市警局刑事组探员，负责主持本案绝大部分证人询问与笔录整理。","portrait":"./assets/04_Raymond_Pruitt.png"},
    {"name":"Officer Dale Fancher","role":"县惩教署警官","description":"非本案办案单位人员，被害人 Kroeger 的多年警队老友，曾提交过一份关键补充备忘录。","portrait":"./assets/05_Dale_Fancher.png"},
    {"name":"Dr. Leland Voss","role":"法精神科医生","description":"州方委托的权威鉴定专家，出具了认定被告人“案发前无精神病性症状”的专家报告。","portrait":"./assets/06_Leland_Voss.png"},
    {"name":"Marcus Beale","role":"小区保安","description":"18 Maple Court 公寓安保人员，曾向警方反映目击被告人在停车场使用望远镜。","portrait":"./assets/07_Marcus_Beale.png"},
    {"name":"Martha Galley","role":"公寓房东","description":"18 Maple Court 业主，年长房东，了解被告人三年来的居住情况及此前邻里投诉经过。","portrait":"./assets/08_Martha_Galley.png"}
  ],
  groups: [
    {"id":"A","title":"原审材料 A 类"},
    {"id":"B","title":"证据材料 B 类"},
    {"id":"C","title":"附件清单 C 类"}
  ],
  cards: [
    {
      id: "A1", group: "A",
      shortTitle: "检方结辩",
      title: "检方结辩陈词节选",
      coverMeta: {
        name: "State v. Sylens — Closing Argument（节选）",
        date: "2020-02-06",
        source: "Mercer County Court of Common Pleas"
      },
      content: [
        {"id":"journal","text":"被告人在日记中写道：“没关系，这一切都会在今晚结束...“"},
        {"id":"purchase","text":"被告人的购买记录显示，他于案发前一个月买了枪。"},
        {"id":"beale","text":"警方案情报告记录：保安Beale看见被告人在停车场用望远镜观察被害人住所。"},
        {"id":"argument","text":"检方认定：这不是精神病发作，这是一个处心积虑、以杀戮满足自己欲望的反社会人格，等待并策划了整整一个月……"}
      ]
    },
    {
      id: "A2", group: "A",
      shortTitle: "法庭裁决",
      title: "陪审团裁决及法庭认定摘要",
      coverMeta: {
        name: "Verdict & Findings of Fact (Abstract)",
        date: "2020-02-06",
        source: "Mercer County Court of Common Pleas",
        caseNumber: "CR-2019-0417-V"
      },
      content: [
        {"id":"finding","text":"...本院认定：被告人在被捕前从未向任何医疗或社会机构表达被害类妄想；其在案发后首次出现精神异常表现，辩护方精神错乱抗辩不成立。","markable":true}
      ]
    },
    {
      id: "B1", group: "B",
      shortTitle: "日记节选",
      title: "日记节选",
      coverMeta: {
        name: "日记节选",
        date: "2019-06-14 至 2019-10-13",
        source: "公寓搜查扣押（笔迹鉴定确认系本人书写）",
        remarks: "检方仅提交 3 页节选，全本 41 页存附件"
      },
      content: [
        {"id":"june-14","text":"06-14 \"门缝下面又是一张纸条。我知道是谁的恶作剧。WE SEE YOU，是这个月第三张了。我拍了照，现在是凌晨 3:12。还有探照灯……多像审讯室的灯光啊。\""},
        {"id":"july-20","text":"07-20 \"墙里的嗡鸣凌晨两点又开始了，我现在知道那是什么了，他把整栋楼都布了线，或许是监控的一种手段。“"},
        {"id":"august-27","text":"08-27 \"今天去了社区健康中心，跟护士说了监控的事。她表现的很困惑，或许她也是听不见的那一类人。总之给了我助眠药和精神科医生的名片，但这个月已经排满了。10 月 21 号才能排到，真远得像一辈子。\""},
        {"id":"september-08","text":"09-08 \"今天买了枪。柜台的人问用途，我说是家庭防卫——这是真的。真可笑，警察说这只是民事纠纷，那我不知道防卫还能是为了什么。\""},
        {"id":"september-30","text":"09-30 \"给 Martha写信要求搬到 2C。这次我汲取教训，只提了纸条、噪音记录、探照灯。没提监控的事，以防她要看证据\""},
        {"id":"october-13","text":"10-13 \"他今晚把探照灯钉在我窗上整整一个小时。没有纸条。他只是想让我知道他做得到。监视永远不会停止，没关系，这一切都会在今晚结束。\""}
      ]
    },
    {
      id: "B2", group: "B",
      shortTitle: "接诊记录",
      title: "社区健康中心接诊记录",
      coverMeta: {
        name: "社区健康中心接诊记录",
        date: "2019-08-27 14:32",
        source: "Kestrel Community Health Center\nRenata Ibarra, RN (intake)",
        patient: "SYLENS, Adrian M.",
        birthDate: "03/11/1985",
        recordNumber: "KCH-88213"
      },
      content: [
        {"id":"intake","text":"初步诊断: 患者主诉约 6 周睡眠障碍。称邻居（4A 室）\"通过墙壁监视我\"，\n\"在外面安排了人盯着我\"。称收到匿名纸条。否认自杀/他杀意念。\n言语连贯，思维过程有条理，无药物使用迹象。\n评估: 焦虑障碍 vs. 精神病性谱系早期表现待排查。\n处置: 劳拉西泮 0.5mg PRN；转介门诊精神科，预约 2019-10-21。","markable":true},
        {"id":"notice","text":"本报告非权威医院病历，已向患者强调复诊重要性。"}
      ]
    },
    {
      id: "B3", group: "B",
      shortTitle: "姐姐笔录",
      title: "姐姐 Melissa Dwyer 询问笔录",
      coverMeta: {
        name: "姐姐 Melissa Dwyer 询问笔录",
        date: "2019-10-16 10:05",
        source: "Det. Raymond Pruitt",
        sourceLabel: "询问人"
      },
      content: [
        {"id":"interview","text":"Q: Was there anything unusual about your brother before the incident? A: He used to call me every Sunday. Starting this summer, he called less and less. Q: When was the last time you spoke? A: Emm, I think it is...September 22? A Sunday, right. He called me at about 2pm. He was crying. He said, “They’re in the walls, Mel. You can’t hear them, but they’re in the walls.” He also said the person upstairs monitored him the whole day in the wall."},
        {"id":"assessment","text":"Q: Do you think he was sober at the time? A: I’m not sure. He sounded terrified.","markable":true}
      ]
    },
    {
      id: "B4", group: "B",
      shortTitle: "911片段",
      title: "接警电话录音（片段）",
      audioSrc: "./assets/Emergency_Call_Excerpt.mp3",
      audioLabel: "庭审提交录音片段",
      coverMeta: {
        name: "接警电话录音（片段）",
        date: "2019-10-14",
        source: "Sharlow 警局通信中心"
      },
      content: [
        {"id":"opening","text":"[0:00] SYLENS: \"I shot him. It's 18 Maple Court, apartment 4A.\nI shot him. I couldn't take it anymore.\""},
        {"id":"dispatcher","text":"[0:12] DISPATCHER: \"Sir, is the person breathing?\""},
        {"id":"reply","text":"[0:15] SYLENS: \"He's...I don't know. Send someone. Please send someone.\""},
        {"id":"last","text":"[0:30] SYLENS: \"I'm not going anywhere. I'll be sitting here.\""},
        {"id":"excerpt-finding","text":"录音时间：23:51:40–23:52:14 由此录音可看出，Sylens杀人时神智清醒。","markable":true}
      ]
    },
    {
      id: "B5", group: "B",
      shortTitle: "房东笔录",
      title: "房东 Martha Galley 询问笔录",
      coverMeta: {
        name: "房东 Martha Galley 询问笔录",
        date: "2019-10-17 15:20",
        source: "Det. Raymond Pruitt",
        sourceLabel: "询问人"
      },
      content: [
        {"id":"relationship","text":"Q: 你和 Sylens 先生是什么关系？\nA: 我是他房东，也是这栋楼的业主。18 Maple Court 是我的。Adrian 在我这儿住了快三年，从来不拖欠房租，每次见面都打招呼。他是我最好的房客之一。"},
        {"id":"complaints-question","text":"Q: 他和 居住在4A的Kroeger 之间有过矛盾吗？"},
        {"id":"complaints","text":"A: （沉默约五秒）矛盾是有的。今年六月开始，Sylens 给我发邮件，说 Kroeger 半夜轰引擎。我警告过 Kroeger。之后 Sylens 又来找过我几次，他给我看那些纸条的照片，还有窗户上那个光——他拍了照片给我，像是探照灯还是什么的。我还以为只是小矛盾，所以只口头警告过Kroeger别再这么干。我还跟他说\"你再收集收集证据，我可以去和 Kroeger 谈\"……我没想到会发展成这样，这是我最后悔的事。","markable":true},
        {"id":"mental-state","text":"Q: 你觉得 Sylens 这个人精神状态怎么样？\nA: 他一直很安静，对我很有礼貌。到九月十月的时候，他看起来越来越不对劲了——瘦了很多，简直像那些大街上游荡的人，我不好说……9 月 30 号他给了我一封邮件，要求换到 2C。因为我一直在中国旅游，10 月 13 号我才回复他说\"下个月看看\"，第二天晚上就出事了。"},
        {"id":"observation","text":"Q: 所以在你看来，他案发前的行为正常吗？\nA: 他对我一直很正常。但我不是医生，我只知道他身上一定发生了什么，否则他短时间是不会有这么大的改变的。"}
      ]
    },
    {
      id: "B6", group: "B",
      shortTitle: "警方摘要",
      title: "警方案情摘要",
      coverMeta: {
        name: "警方案情摘要",
        date: "2019-10-15",
        source: "Sharlow PD 刑事组"
      },
      content: [
        {"id":"no-dispute","text":"摘要：……经查，嫌疑人 Sylens 与被害人 Kroeger 此前无任何投诉或纠纷记录，\n双方无已知矛盾……","markable":true},
        {"id":"beale","text":"另据大楼保安 Marcus Beale 向本探员反映，其曾于 10 月上旬目击 Sylens 在停车场用望远镜长时间观察，Kroeger 住所方向……综合以上，本案具备预谋特征。"}
      ]
    },
    {
      id: "B7", group: "B",
      shortTitle: "精神鉴定",
      title: "精神鉴定报告（专家报告卡）",
      coverMeta: {
        name: "精神鉴定报告（专家报告卡）",
        date: "2019-11-25",
        source: "Voss 法医精神科事务所"
      },
      content: [
        {"id":"sources","text":"鉴定意见：\n经审查本案两份相互独立的信息来源\n1. 姐姐 M. Dwyer 的陈述（来源于Fancher 补充备忘录）\n2．医院病历无既往精神病史"},
        {"id":"finding","text":"两者在关键事实上彼此印证，一致表明：被告人于案发前\n精神状态平稳，社会功能完好，无任何可佐证的精神病性症状记录。","markable":true},
        {"id":"conclusion","text":"结论：被告人在 2019-10-14 实施行为时具备完全刑事责任能力。"}
      ]
    },
    {
      id: "B8", group: "B",
      shortTitle: "好友笔录",
      title: "被害人好友 Dale Fancher 笔录",
      coverMeta: {
        name: "被害人好友 Dale Fancher 笔录",
        date: "2019-10-15",
        source: "Det. Raymond Pruitt",
        sourceLabel: "询问人"
      },
      content: [
        {"id":"relationship","text":"Q：你和被害人，也就是Kroeger 先生是什么关系。\nA：他退休前是我在警署的前辈，他退休不久后我就被调到县惩教署了，我们每周都会骑车出去钓鱼。\nQ：他是个怎样的人？\nA：他是个好人，我进警署第一天还是他组织的欢迎仪式，那是多么值得怀念的时光啊……被传唤的时候我简直不敢相信，他这样一个人居然被人就这么……那个人真应该付出相应的代价！","markable":true}
      ]
    },
    {
      id: "C1", group: "C",
      shortTitle: "完整911",
      title: "接警电话完整录音",
      audioSrc: "./assets/911_Call_Prequel_38s.mp3",
      audioLabel: "播放通话前情节选（约 38 秒）",
      coverMeta: {
        name: "911 Call — Full Recording（6 分 12 秒）",
        date: "2019-10-14 23:47:08–23:53:20",
        source: "Sharlow PD 通信中心原始录音"
      },
      content: [
        {"id":"start","text":"23:47:08 [接通，背景音：剧烈呼吸与持续抽泣]"},
        {"id":"microphone","text":"23:47:40 SYLENS: \"他就在墙后面……他把麦克风装在我的墙里，求求你们告诉他们关掉……\""},
        {"id":"address","text":"23:48:52 DISPATCHER: \"先生，你的地址是？\""},
        {"id":"fragmented","text":"23:49:10 SYLENS: （无法辨别的断续语句，持续约 40 秒）"},
        {"id":"distress","text":"23:49:58 SYLENS: \"我不想开枪的。他不停的。他不会停的。……（持续哭述与断续语句）……"},
        {"id":"clip-start","text":"23:51:40 SYLENS: \"I shot him. It's 18 Maple Court, apartment 4A. I shot him. I couldn't take it anymore.\""},
        {"id":"full-recording-finding","text":"[提交片段自此句开始] 时间：23:47:08–23:53:20 谈话数次被Sylens情绪崩溃打断，警方在谈话结束五分钟后出警。","markable":true}
      ]
    },
    {
      id: "C2", group: "C",
      shortTitle: "补充备忘",
      title: "Fancher 补充备忘录",
      coverMeta: {
        name: "Supplemental Information — Off. Dale Fancher",
        date: "2019-10-19",
        source: "县惩教署（非本案办案单位）"
      },
      content: [
        {"id":"interview","text":"应 Pruitt 警探要求，Dale Fancher 于 10 月 19 日赴 Sylens 住所，\n与 Melissa Dwyer 进行了谈话，摘要如下："},
        {"id":"dwyer","text":"Melissa Dwyer：\"他最近有点孤僻，但很正常。\""},
        {"id":"signature","text":"该备忘录由县惩教署警官 Dale Fancher 撰写","markable":true}
      ]
    },
    {
      id: "C3", group: "C",
      shortTitle: "证物清单",
      title: "检方证物提交清单",
      coverMeta: {
        name: "检方证物提交清单",
        date: "2020-01-08",
        source: "Mercer County Prosecutor's Office"
      },
      content: [
        {"id":"purchase","text":"购枪收据（2019-09-08）              ✔ 已提交"},
        {"id":"excerpt","text":"911 电话录音片段（34 秒）            ✔ 已提交"},
        {"id":"journal","text":"日记节选（3 页）                    ✔ 已提交"},
        {"id":"memo","text":"Fancher 补充备忘录                  ✔ 已提交"},
        {"id":"beale","text":"Beale 原始陈述/笔录                  ✔ 已提交"},
        {"id":"full-recording","text":"—— 完整 911 录音                        标注\"副本可提供\"，未提交"},
        {"id":"dwyer","text":"—— 县惩教署Dwyer单独询问笔录             清单中不存在"}
      ]
    }
  ],
  sections: [
    {
      id: "s1", kind: "main", title: "Sylens 在案发前有精神病性症状吗？",
      task: "对照案发前后的精神状态记录。",
      cards: ["A2","B2"],
      marks: [
        {"card":"A2","line":"finding"},
        {"card":"B2","line":"intake"}
      ],
      hint: "对比「陪审团裁决及法庭认定摘要」里对被告精神状态的认定，与「社区健康中心接诊记录」里患者对自我症状的描述。",
      knowledge: {
        id: "k1", title: "案发前的接诊记录",
        definition: "法庭认定被告人在被捕前从未向任何医疗或社会机构表达被害类妄想，虽未进入官方病历记录，但社区健康中心初步评估其表现焦虑障碍，由已知证据采信B2。"
      }
    },
    {
      id: "s2", kind: "main", title: "被遗漏的邻里冲突",
      task: "核对卷宗对既往邻里关系的说法。",
      cards: ["B5","B6"],
      marks: [
        {"card":"B5","line":"complaints"},
        {"card":"B6","line":"no-dispute"}
      ],
      hint: "找出官方摘要中关于Sylens和Kroeger是否有矛盾的判断，以及一位亲历者对此事的描述，各圈一处。",
      knowledge: {
        id: "k2", title: "被遗漏的邻里冲突",
        definition: "原警方摘要中显示双方无已知矛盾，但房东 Martha Galley笔录显示双方矛盾存在，由已知证据采信B5。"
      }
    },
    {
      id: "s3", kind: "main", title: "被剪辑的录音",
      task: "对照录音节选与完整录音。",
      cards: ["B4","C1"],
      marks: [
        {"card":"B4","line":"excerpt-finding"},
        {"card":"C1","line":"full-recording-finding"}
      ],
      hint: "圈出提交的录音片段，和完整录音中的矛盾点。",
      knowledge: {
        id: "k3", title: "被剪辑的录音",
        definition: "录音片段以及完整录音中得出截然相反的结论，可能显示录音片段经过精密剪辑与刻意引导或无法完整展示真相，选择采信C1。"
      }
    },
    {
      id: "s4", kind: "main", title: "两份关于精神状态的说法",
      task: "核对鉴定报告与姐姐的原始笔录。",
      cards: ["B7","B3"],
      marks: [
        {"card":"B7","line":"finding"},
        {"card":"B3","line":"assessment"}
      ],
      hint: "圈出姐姐 Melissa Dwyer 在笔录中对Sylens精神状态的看法以及精神鉴定报告中的矛盾点。",
      knowledge: {
        id: "k4", title: "两份关于精神状态的说法",
        definition: "姐姐笔录中的观点与鉴定报告矛盾，建议进一步探查鉴定报告真实性。（社区健康中心诊断并未进入官方病历，可能导致偏差）"
      }
    },
    {
      id: "s5", kind: "main", title: "备忘录背后的私人关系",
      task: "追溯备忘录的记录者及其与本案当事人的关系。",
      cards: ["B8","C2"],
      marks: [
        {"card":"B8","line":"relationship"},
        {"card":"C2","line":"signature"}
      ],
      hint: "圈出Dale Fancher笔录中可能导致Fancher备忘录无法采信的原因。",
      knowledge: {
        id: "k5", title: "备忘录背后的私人关系",
        definition: "Fancher在笔录中承认了与Kroeger的私人关系，这可能导致他出具的证明无法采信，建议进一步查证。其他佐证可见C3物证清单。"
      }
    }
  ],
  ending: {
    story: [
      "2019 年 6 月初，Sylens 因 Kroeger 凌晨三点轰摩托车引擎一事发邮件向房东投诉。",
      "Kroeger 被房东警告后，认定是 Sylens \"告密\"，开始了一场持续四个多月的精神折磨：门缝里塞匿名纸条（报纸拼起来的\"WE SEE YOU\"）、深夜用探照灯扫 Sylens 的窗户、猛砸共用墙壁、划车、放气。",
      "Sylens 报了七次警，警察每次都登记为\"邻里纠纷/民事问题\"。",
      "但 Sylens 的应对方式逐渐偏离现实。从 7 月起，他在日记里开始记录\"墙里的嗡鸣\"、\"烟雾报警器里的麦克风\"、\"他在楼里有眼线\"。",
      "这些关于监控设备的说法，警方事后搜查一无所获，被精神科医生认定为被害妄想——即日记里\"伪造\"的部分：不是有人伪造日记，而是日记内容真假混合，真实骚扰叠加上不存在的\"监控网络\"。",
      "8 月 27 日他去社区健康中心看失眠，对护士说出\"邻居通过墙监视我\"，被记录下疑似精神病性症状，转介精神科，复诊预约定在 10 月 21 日，但他没能坚持到那天。",
      "9 月 8 日，出于恐惧，他购买了手枪。9 月 22 日凌晨两点，他打电话给姐姐 Melissa，哭着说\"他们在墙里面，Mel\"。",
      "9 月 30 日，他致信房东Martha要求换到 2C 室，信中只列举了可查证的骚扰项目——他清楚地知道别人会把他当疯子，所以刻意\"在纸面上只对可以查证的事情发疯\"。",
      "10 月 13 日晚，Kroeger 又把探照灯钉在他窗上一小时。14 日深夜 11 点 40 分， Kroeger 再次砸墙。23 点 47 分，Sylens 开枪打死了他，然后自己打了 911。",
      "六分钟的报警录音里，他哭了四分多钟，语无伦次，直到最后 34 秒才说出一句完整的话。"
    ],
    record: "惩教署在押记录 —— SYLENS, Adrian M.，编号 44721。卒于 2021 年 3 月 14 日，Kestrel 惩教所。死亡方式裁定：自我造成。已通知近亲。",
    stamp: "[Examined]"
  }
};

