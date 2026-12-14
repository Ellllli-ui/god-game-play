/* English text for the existing case. Evidence IDs and scoring stay in case1Data.js. */
window.englishCase = function englishCase(original) {
  const data = JSON.parse(JSON.stringify(original));
  data.title = "Heaven's Intern: Cold Case Review";
  data.intro = [
    "Welcome to Heaven's Department of Justice!",
    "As Heaven's newest intern, you'll review cases where earthly justice may have gone wrong.",
    "You picked quite a first day: a celebrated forensic expert has been exposed for taking bribes and giving false testimony!",
    "His cases span decades. Many of the dead never lived to see their cases reopened.",
    "Review the files and find the gaps in the original rulings.",
    "Complete all four cases to earn an offer for a permanent position in Heaven.",
    "Open the case files and trace each conclusion back to its evidence."
  ].join("\n");
  data.outline = [
    "Late on October 14, 2019, Adrian Sylens, a 34-year-old software engineer, shot and killed his neighbor Wendell Kroeger at 18 Maple Court in Sharlow, then called 911 himself. Kroeger, a retired county deputy sheriff, lived in 4A. Sylens lived alone in 4B, on the other side of a shared wall.\n\nFor more than four months, Sylens had complained about late-night motorcycle noise and reported anonymous notes, a spotlight aimed at his window, and pounding on the wall.\n\nStart with the records of their dispute.",
    "The prosecution used diary excerpts, the firearm purchase record, and a police summary to argue premeditation. The defense pleaded insanity. State-appointed forensic psychiatrist Dr. Leland Voss said two independent sources showed no corroborated psychotic symptoms before the incident.\n\nOn February 6, 2020, a jury found Sylens guilty of first-degree murder. He was sentenced to life without parole and died in custody in 2021.",
    "Find five key discrepancies. Check the original findings against the underlying records and challenge conclusions the evidence cannot support.\n\nReview the pre-incident mental health records, neighborhood complaints, the 911 excerpt, and the sources behind the expert opinion. Distinguish documented harassment, Sylens's experience of being watched, and claims that still need verification."
  ];
  const people = [
    ["Defendant", "A 34-year-old software engineer living alone in apartment 4B at 18 Maple Court. Quiet and methodical, with no criminal record, he habitually kept objects and records."],
    ["Victim", "A 58-year-old retired county deputy sheriff who lived in 4A and shared a wall with Sylens. Stubborn and confrontational, with strong ties to local law enforcement."],
    ["Defendant's sister", "Lives in a neighboring state and was close to her brother. Police and others interviewed her after the shooting."],
    ["Lead detective", "A Sharlow Police Department investigator who conducted most witness interviews and organized the case records."],
    ["County corrections officer", "A longtime law-enforcement friend of Kroeger. He was outside the investigating agency and submitted a key supplemental memorandum."],
    ["Forensic psychiatrist", "The state's retained expert. His report found no corroborated psychotic symptoms before the incident."],
    ["Building security guard", "Worked at 18 Maple Court and told police he saw Sylens using binoculars in the parking lot."],
    ["Landlord", "Owns 18 Maple Court and knew Sylens as a tenant for three years. She handled earlier complaints about the neighbors."]
  ];
  data.characters.forEach((person, i) => {
    [person.role, person.description] = people[i];
  });
  data.groups.forEach((group, i) => {
    group.title = ["Trial records", "Case records", "Supplemental records"][i];
  });
  data.cases.forEach((item, i) => {
    item.title = i ? "Case " + (i + 1) + " · Sealed" : "Case 1 · Sylens";
    item.description = i ? "Coming later" : "Review Adrian Sylens's first-degree murder conviction";
  });

  const court = "Before his arrest, the defendant had never reported persecutory delusions to any medical or social service agency";
  const after = "he first showed signs of mental disturbance after the incident";
  const monitoring = 'He reports that his neighbor (4A) is "watching me through the wall"';
  const speech = "Speech is coherent, thought processes are organized, and there are no signs of drug use.";
  const excerpt = "This recording shows that Sylens was lucid when he shot Kroeger.";
  const interrupted = "Sylens broke down emotionally several times, interrupting the call";
  const dispatch = "police were dispatched five minutes after the call ended";
  const expert = "his mental state was stable, his social functioning was intact, and there was no corroborated record of psychotic symptoms.";
  const fishing = "We went out on our bikes to fish every week.";
  const colleague = "He was my senior at the department before he retired. I transferred to county corrections shortly afterward.";
  const opinion = "He was a good man. He organized my welcome on my first day at the department. Those were good times.";

  const dossiers = {
    A1: ["Closing Argument", "Prosecution Closing Argument (Excerpt)", { name: "State v. Sylens — Closing Argument (Excerpt)" }, [
      'The defendant wrote in his diary, "It is all right. This will all end tonight..."',
      "Purchase records show that the defendant bought a gun a month before the incident.",
      "Police Report: Security guard Beale saw the defendant using binoculars in the parking lot to watch the victim's apartment.",
      "Prosecution's Position: This was a calculating killer with an antisocial personality who waited and planned for an entire month, then killed to satisfy his own desires. It was no psychotic episode."
    ]],
    A2: ["Verdict", "Verdict and Findings of Fact (Abstract)", {}, [
      "Findings of Fact: " + court + "; " + after + ". The insanity defense is rejected."
    ]],
    B1: ["Diary", "Diary Excerpts", { name: "Diary Excerpts", date: "2019-06-14 to 2019-10-13", source: "Seized during a search of the apartment. Handwriting analysis confirmed authorship.", remarks: "The prosecution submitted three pages. The full 41-page diary is in the attachments." }, [
      '06-14 "Another note under the door. I know who is behind it. WE SEE YOU. The third one this month. I took a picture. It is 3:12 a.m. And the spotlight... It looks like an interrogation light."',
      '07-20 "The buzzing in the wall started at 2 a.m. again. Now I know what it is. He wired the whole building. Maybe it is a way of watching me."',
      '08-27 "I went to the community health center and told the nurse about the surveillance. She looked confused. Maybe she cannot hear it either. She gave me sleeping medication and a psychiatrist’s card. The first appointment is October 21. It feels like forever."',
      '09-08 "I bought a gun. The clerk asked what it was for. I said home defense. That is true. The police call this a civil matter. What else would I need to defend myself from?"',
      '09-30 "I wrote to Martha asking to move to 2C. I learned my lesson. I mentioned the notes, the noise, and the spotlight. I left out the surveillance in case she asked for proof."',
      '10-13 "He held the spotlight on my window for an hour tonight. No note. He just wanted me to know he could do it. The watching will never stop. It is all right. This will all end tonight."'
    ]],
    B2: ["Intake", "Community Health Center Intake Record", { name: "Community Health Center Intake Record" }, [
      'Initial Assessment: The patient reports about six weeks of sleep disturbance. ' + monitoring + ', and says someone has been assigned to watch him outside. Reports anonymous notes. Denies suicidal or homicidal ideation.\n' + speech + '\nEvaluation: Rule out anxiety disorder versus early psychosis-spectrum symptoms.\nPlan: Lorazepam 0.5 mg as needed. Referred to outpatient psychiatry. Appointment set for 2019-10-21.',
      "This intake is separate from the hospital medical record. The importance of follow-up was emphasized."
    ]],
    B3: ["Sister's Interview", "Interview with Melissa Dwyer", { name: "Interview with Melissa Dwyer", sourceLabel: "Interviewer" }],
    B4: ["911 Excerpt", "911 Call Recording (Excerpt)", { name: "911 Call Recording (34-second Excerpt)", source: "Sharlow Police Dispatch" }],
    B5: ["Landlord Interview", "Interview with Landlord Martha Galley", { name: "Interview with Landlord Martha Galley", sourceLabel: "Interviewer" }, [
      "Q: How do you know Mr. Sylens?\nA: I am his landlord. I own 18 Maple Court. Adrian lived here almost three years and never paid late. He always said hello. He was one of my best tenants.",
      "Q: Did he have any disputes with Kroeger in 4A?",
      'A: (Pauses for about five seconds.) Yes, they did. In June Sylens began emailing me because Kroeger was revving his engine at night. I warned Kroeger. Sylens came back a few times with photos of notes and a light in his window. It looked like a spotlight. I thought it was a small dispute and only warned Kroeger verbally. I told Sylens to gather more evidence and I would talk to Kroeger. I never thought it would come to this. That is what I regret most.',
      "Q: How did Sylens seem to you?\nA: He was always quiet and polite. By September or October he seemed different. He had lost a lot of weight. On September 30 he emailed asking to move to 2C. I was traveling in China and only replied on October 13 that we would look into it next month. The shooting happened the next night.",
      "Q: Did he act normally before the incident?\nA: With me, yes. I am not a doctor. I only know something must have happened for him to change that much in such a short time."
    ]],
    B6: ["Police Summary", "Police Case Summary", { name: "Police Case Summary", source: "Sharlow Police Department, Criminal Investigations" }, [
      "Summary: Investigators found no prior complaints or disputes between suspect Sylens and victim Kroeger. There was no known conflict between the two.",
      "Building security guard Marcus Beale reported that in early October he saw Sylens using binoculars for an extended period in the parking lot, facing Kroeger's apartment. Taken together, these facts suggest premeditation."
    ]],
    B7: ["Expert Report", "Forensic Psychiatric Evaluation", { name: "Forensic Psychiatric Evaluation", source: "Voss Forensic Psychiatry Practice" }, [
      "Expert Opinion:\nTwo independent sources were reviewed:\n1. Statement by his sister, M. Dwyer (Fancher's supplemental memorandum).\n2. Hospital records show no prior psychiatric history.",
      "The sources corroborate each other on key facts. Before the incident, " + expert,
      "Conclusion: The defendant had full criminal responsibility at the time of the act on 2019-10-14."
    ]],
    B8: ["Friend's Interview", "Interview with Dale Fancher, Friend of the Victim", { name: "Interview with Dale Fancher", sourceLabel: "Interviewer" }, [
      "Q: What was your relationship with Mr. Kroeger, the victim?\nA: " + colleague + " " + fishing + "\nQ: What kind of person was he?\nA: " + opinion + " When I was called in, I could hardly believe what happened to him. The person who did this should pay for it!"
    ]],
    C1: ["Full 911 Call", "911 Call Recording (Full Record)", { name: "911 Call — Full Recording (6 min 12 sec)", source: "Original recording, Sharlow Police Dispatch" }, [
      "23:47:08 [Call connects. Heavy breathing and persistent sobbing in the background.]",
      '23:47:40 SYLENS: "He is behind the wall. He put a microphone in my wall. Please tell them to turn it off..."',
      '23:48:52 DISPATCHER: "Sir, what is your address?"',
      "23:49:10 SYLENS: [Broken, unintelligible speech for about 40 seconds.]",
      '23:49:58 SYLENS: "I did not want to shoot. He kept going. He would not stop..." [Continued sobbing and broken speech.]',
      null,
      "[Submitted excerpt starts here.] Time: 23:47:08–23:53:20. The record shows that " + interrupted + "; " + dispatch + "."
    ]],
    C2: ["Supplemental Memo", "Fancher's Supplemental Memorandum", { source: "County Department of Corrections (outside the investigating agency)" }, [
      "At Detective Pruitt's request, Dale Fancher went to the Sylens residence on October 19 and spoke with Melissa Dwyer. The conversation is summarized below:",
      'Melissa Dwyer: "He has been a little withdrawn lately, but otherwise normal."',
      "This memorandum was written by county corrections officer Dale Fancher."
    ]],
    C3: ["Exhibit List", "Prosecution Exhibit List", { name: "Prosecution Exhibit List" }, [
      "Firearm purchase receipt (2019-09-08) — submitted",
      "911 call excerpt (34 seconds) — submitted",
      "Diary excerpts (3 pages) — submitted",
      "Fancher's supplemental memorandum — submitted",
      "Beale's original statement/interview — submitted",
      "Full 911 recording — copy available; not submitted",
      "Separate corrections interview with Dwyer — not listed"
    ]]
  };
  for (const card of data.cards) {
    const [shortTitle, title, cover, lines] = dossiers[card.id];
    Object.assign(card, { shortTitle, title });
    Object.assign(card.coverMeta, cover);
    lines?.forEach((line, i) => { if (line !== null) card.content[i].text = line; });
  }
  const card = id => data.cards.find(item => item.id === id);
  card("B4").content.find(line => line.id === "excerpt-finding").text = "Recording Time: 23:51:40–23:52:14. " + excerpt;
  card("B4").audioLabel = "Play the court excerpt (34 seconds)";
  card("C1").audioLabel = "Play the lead-up to the excerpt (about 38 seconds)";
  const clips = {
    s1: { A2: [court, after], B2: [monitoring, speech] },
    s3: { B4: [excerpt], C1: [interrupted, dispatch] },
    s4: { B7: [expert] },
    s5: { B8: [fishing, colleague, opinion] }
  };
  for (const [round, files] of Object.entries(clips)) {
    for (const [id, excerpts] of Object.entries(files)) {
      excerpts.forEach((text, index) => { data.activities[round].clips[id][index][2] = text; });
    }
  }
  const rounds = [
    ["Did Sylens Show Psychotic Symptoms Before the Shooting?", "Compare the records of his mental state before and after the incident.", "Compare the verdict's finding about the defendant's mental state with what he reported at the health center.", "Circle one passage in each file: the court's finding and the intake statement that directly bears on it."],
    ["The Overlooked Neighbor Dispute", "Check what the records say about the neighbors' prior relationship.", "Compare the police summary's account of prior conflict with the account of someone who handled it.", "Read the landlord’s interview, compare her account with the police summary, and choose the best-supported conclusion."],
    ["The Edited Recording", "Compare the 911 excerpt with the full call record.", "Circle the key passages in the excerpt and the complete record that point to different conclusions.", "Play both 911 recordings, circle one passage in each file, and decide how to evaluate the excerpt."],
    ["Two Accounts of His Mental State", "Compare the expert report with the sister's original interview.", "Look for the discrepancy between Melissa Dwyer's account and the psychiatric evaluation.", "Interview Melissa, compare her account with the evaluation, and circle one passage in each file."],
    ["A Personal Tie Behind the Memo", "Identify who wrote the memo and how he knew the victim.", "Identify the passage in Dale Fancher's interview that raises a question about the memo's reliability.", "Interview Fancher and circle one passage in each file. Then consult C3 and choose the next step."]
  ];
  data.sections.forEach((section, index) => {
    const [title, task, hint, instructions] = rounds[index];
    Object.assign(section, { title, task, hint });
    section.knowledge.title = title;
    data.activities[section.id].instructions = instructions;
  });
  Object.assign(data.activities.s2, {
    question: "Which conclusion is best supported by both records?",
    options: [
      "The available evidence still supports the finding of no known conflict.",
      "The landlord handled complaints herself, so the finding of no known conflict needs review.",
      "The photos the landlord saw prove Kroeger caused all the harassment.",
      "Sylens's request to move proves Kroeger intended to harass him over time."
    ],
    explanation: "The landlord received and handled complaints herself. Her account warrants revisiting the police summary. Other evidence is needed to establish who caused each incident."
  });
  Object.assign(data.activities.s3, {
    question: "How should a reviewer evaluate the 34-second excerpt?",
    options: [
      "Consider the earlier parts of the call that could change the meaning of the excerpt.",
      "Exclude all audio excerpts outright.",
      "Treat crying alone as proof that Sylens lacked criminal responsibility at the time of the shooting.",
      "Treat his ability to state his address as decisive evidence of his mental state at the time of the shooting."
    ],
    explanation: "The lead-up helps explain the call. Other evidence is still needed to determine his mental state at the time of the act."
  });
  Object.assign(data.activities.s5, {
    question: "What should you do next to verify Fancher's memo?",
    options: [
      "Conclude from the personal relationship alone that the memo was fabricated.",
      "Conclude the interview never happened because a separate record is absent from the list.",
      "Check whether the original interview record exists and compare it with the sister's police interview in B3."
    ],
    explanation: "The relationship warrants another look. C3 shows a separate interview record was not submitted; whether it exists requires further investigation."
  });

  const notes = [
    ["Relevance", "A record shows that Sylens reported being watched to a healthcare provider before the shooting.", "Evidence is relevant when it helps resolve a disputed fact.", "In B2, Sylens described being watched to a nurse. This directly bears on A2's finding that he had never reported such experiences to an agency. The intake assessment itself called for further evaluation.", "Ask which disputed fact the record can help resolve.", [["A2 · Verdict", "The court found no previous report of persecutory delusions to an agency."], ["B2 · Intake", "Sylens told a nurse about feeling watched before the shooting."]]],
    ["Purpose of Evidence", "The landlord dealt with prior complaints. The police summary should be revisited.", "Identify the specific fact a piece of evidence is offered to establish.", "B5 records that the landlord received complaints and warned Kroeger. That challenges B6's account of no known conflict. Other records are needed to determine who left the notes or directed the light.", "The landlord's interview can establish whether complaints had been made.", [["B5 · Martha Galley", "“I warned Kroeger.”"], ["B6 · Police Summary", "“There was no known conflict between the two.”"]]],
    ["Context of an Excerpt", "The earlier parts of the call change how the court excerpt can be understood.", "Consider relevant surrounding material that changes the meaning of an excerpt.", "B4 captures Sylens stating his address. In C1, his speech repeatedly broke down earlier in the call. Read them as parts of one call. The 34 seconds alone provide limited evidence of his mental state at the time of the shooting.", "Compare the excerpt with earlier context that could affect the interpretation.", [["C1 · Earlier Part of the Call", "Sylens became distressed and struggled to speak."], ["B4 · Court Excerpt", "Sylens was able to state the address."]]],
    ["Original Interviews and Expert Opinions", "Melissa's account warrants review alongside the expert opinion.", "A witness's original words can show whether an expert report reflects important details.", "In B3, Melissa said Sylens sounded terrified and was unsure whether he was sober. B7 describes him as stable before the incident. Review the full interview. The sister's observations are a lead; clinical conclusions require more evidence.", "Check the original interview underlying the expert opinion.", [["B3 · Melissa Dwyer", "He sounded terrified. She was unsure whether he was sober."], ["B7 · Dr. Leland Voss", "The report described his pre-incident mental state as stable."]]],
    ["Source and Potential Bias", "The memo writer had a personal relationship with the victim. The summary warrants verification.", "Check who recorded a secondhand account and how that person knew the parties.", "C2 identifies Dale Fancher as the memo writer. B8 establishes his personal contact with Kroeger. C3 does not list a separate interview record among the submitted materials. Check the underlying interview if it is available.", "Identify the writer, then seek the original interview record.", [["C2 · Supplemental Memo", "Fancher recorded Melissa's account."], ["B8 · Personal Relationship", "Fancher and Kroeger saw each other regularly outside work."], ["C3 · Exhibit List", "A separate interview record is not listed."]]]
  ];
  Object.keys(data.revisedNotes).forEach((id, i) => {
    const [concept, finding, definition, application, takeaway, rows] = notes[i];
    const title = rounds[i][0];
    Object.assign(data.revisedNotes[id], { title, concept, finding, definition, application });
    data.sections[i].knowledge.definition = definition;
    data.noteHighlights[id].concept = takeaway;
    data.noteHighlights[id].rows.forEach((row, j) => {
      [row.source, row.text] = rows[j];
    });
  });
  data.ending.story = [
    "In early June 2019, Sylens emailed his landlord to complain that Kroeger was revving his motorcycle at three in the morning.",
    "After the landlord warned him, Kroeger decided Sylens had reported him. For more than four months, he slipped anonymous notes under the door, including a newspaper collage that read WE SEE YOU, swept a spotlight across the window at night, pounded on their shared wall, scratched the car, and let air out of the tires.",
    "Sylens called the police seven times. Each report was logged as a neighborhood dispute or a civil matter.",
    "Over time, Sylens's explanations drifted further from what the evidence could support. Starting in July, his diary described buzzing in the walls, microphones in the smoke detectors, and people watching him from inside the building.",
    "Police later found no surveillance devices. The psychiatrist identified these beliefs as persecutory delusions. The diary itself was authentic. Its entries combined actual harassment with a surveillance network that did not exist.",
    "On August 27, Sylens visited a community health center for insomnia and told a nurse his neighbor was watching him through the wall. The nurse documented possible psychotic symptoms and referred him to psychiatry. His October 21 appointment came too late.",
    "On September 8, afraid for his safety, he bought a handgun. At two in the morning on September 22, he called Melissa in tears. “They're in the walls, Mel,” he said.",
    "On September 30, he wrote to Martha asking to move to apartment 2C. He listed only harassment he could verify because he feared no one would take him seriously otherwise.",
    "On the evening of October 13, Kroeger aimed a spotlight at his window for another hour. At 11:40 p.m. the next night, he pounded on the shared wall again. At 11:47 p.m., Sylens shot and killed him, then called 911.",
    "In the six-minute call, Sylens sobbed for more than four minutes and struggled to speak. Only in the final 34 seconds did he manage a complete sentence."
  ];
  data.ending.record = "Department of Corrections custody record: SYLENS, Adrian M., inmate 44721. Died March 14, 2021, at Kestrel Correctional Facility. Manner of death determined to be self-inflicted. Next of kin notified.";
  return data;
};

window.englishInterface = {
  "天堂实习神：旧案重审": "Heaven's Intern: Cold Case Review",
  "天堂实习神 · 旧案重审": "Heaven's Intern · Cold Case Review",
  "开始游戏": "Start Game",
  "飞进云海的小天使导师": "Angel mentor above the clouds",
  "天堂实习导师": "Heaven's Internship Mentor",
  ">>下一句": ">> Next",
  "接下卷宗，开始实习": "Take the Case Files",
  "云端重审处 · 案件柜": "Heavenly Review Office · Case Archive",
  "选择待审案件": "Choose a Case",
  "返回开场": "Return to Title",
  "案件背景": "Case Brief",
  "涉案人物": "People",
  "实习笔记本 · 0": "Notebook · 0",
  "返回案件柜": "Case Archive",
  "三步操作指引": "How to Play",
  "步骤 1": "Step 1",
  "步骤 2": "Step 2",
  "步骤 3": "Step 3",
  "从档案柜依次抽调两份高亮档案，再点击封面拆封。": "Take both highlighted files from the archive box and click their covers to open them.",
  "在内页点击可疑句子画红圈，再点一次可取消。": "Click a passage to circle it in red. Click it again to remove the mark.",
  "点击右上角的「提交对比结果」，让卷宗过机检验。": "Select Submit Review to check your findings.",
  "💡 线索提示": "💡 Hint",
  "提交对比结果": "Submit Review",
  "等待卷宗": "Waiting for files",
  "中央对比工作台": "Comparison desk",
  "侧放档案柜": "Archive box",
  "卷宗索引": "File index",
  "收起档案柜": "Close Archive Box",
  "档案袋": "Archive Box",
  "等待抽调": "Waiting for files",
  "卷宗比对题": "Evidence Review Question",
  "档案清单": "File Index",
  "画笔": "Draw",
  "撤销绘画": "Undo Drawing",
  "在笔记上拖动画线。再次点击画笔可退出。": "Drag over the notes to draw. Select Draw again to exit.",
  "在档案正文拖动画线。再次点击画笔可退出。": "Drag over the dossier text to draw. Select Draw again to exit.",
  "收起清单": "Close Index",
  "已圈选 0 句": "0 passages circled",
  "清除本节圈选": "Clear Marks",
  "重审结案": "Close Case",
  "第一案通关": "Case One Cleared",
  "手持卷轴的小天使": "An angel holding a scroll",
  "Offer 进度": "Offer Progress",
  "查看完整卷宗": "Read the Full Record",
  "实习笔记本": "Intern's Notebook",
  "合上笔记本": "Close Notebook",
  "合上": "Close",
  "关卡笔记目录": "Round notes index",
  "笔记右页": "Current note",
  "✎ 实习神低头记下新的审查心得……": "✎ Writing a new case note…",
  "实习神低头记下新的审查心得……": "Writing a new case note…",
  "档案回看": "File Preview",
  "返回工作台": "Back to Desk",
  "案件简报": "Case Brief",
  "简报分页": "Brief sections",
  "案发背景": "Background",
  "原审定论": "Original Verdict",
  "实习神任务": "Your Assignment",
  "上一页": "Previous",
  "下一页": "Next",
  "下一步：涉案人物": "Next: People",
  "涉案人物档案": "Character Profiles",
  "返回案件背景": "Back to Brief",
  "确认档案，进入工作台": "Begin Review",
  "返回卷宗": "Back to File",
  "911 录音回放": "911 Call Playback",
  "Adrian Sylens 的像素立绘": "Pixel portrait of Adrian Sylens",
  "911 录音": "911 recording",
  "重新考核": "Try Again",
  "跳过动画 / 查看完整卷宗": "Skip Animation / Read the Full Record",
  "返回案件柜？": "Return to the Case Archive?",
  "本次考核的星级、圈选与笔记会在下一次开始时重置。": "Your stars, marks, and notes reset when you start a new review.",
  "继续审理": "Keep Reviewing",
  "结束本次考核": "Leave Review",
  "缺少案件或小节数据": "Missing case or round data",
  "卡片 id 重复": "Duplicate evidence IDs",
  "卡片分组不存在：": "Unknown file group: ",
  "档案封面或正文无效：": "Invalid file cover or contents: ",
  "段落 id 重复：": "Duplicate passage ID: ",
  "配对卡片无效：": "Invalid evidence pair: ",
  "缺少圈选或知识点：": "Missing marks or course note: ",
  "圈选规则无效：": "Invalid marking rule: ",
  "案件数据无法加载。请检查同目录的 case1Data.js。": "Could not load case data. Check the game files. ",
  "已解锁 · 进入审理工作台": "Open · Begin Review",
  "未解锁 · 等待后续开放": "Locked · Coming Later",
  "剩余 ": "Stars remaining: ",
  " 颗星，共 3 颗": " out of 3",
  "0 / 3 星": "0 / 3 stars",
  "卷宗节录 · ": "Record excerpt · ",
  "接线员（画外音）": "Dispatcher (off-screen)",
  "（抽泣，断续语句无法辨清）": "[Sobbing and broken, unintelligible speech]",
  "播放约 38 秒的前情音频。下方控件可暂停或重听，画面中的节录可对照卷宗。": "This clip plays about 38 seconds from earlier in the call. Use the controls to pause or replay it. The captions are excerpts from the record.",
  "可暂停或拖动进度条回听。": "Pause or drag the timeline to replay a passage.",
  "请点音频控件上的播放键开始回放。": "Press Play on the audio controls to start playback.",
  "音频暂时无法播放，可返回查看卷宗。": "Audio is unavailable. You can return to the written record.",
  "本节已圈选 ": "Passages circled: ",
  " 处": "",
  "租住关系": "Tenancy",
  "邻里矛盾": "Neighbor Dispute",
  "近期状态": "Recent Changes",
  "案发前表现": "Before the Incident",
  "近期变化": "Changes Over Time",
  "最后一次通话": "Last Phone Call",
  "当时是否清醒": "Was He Sober?",
  "与 Kroeger 的关系": "Relationship with Kroeger",
  "对 Kroeger 的看法": "Opinion of Kroeger",
  "圈选范围无效：": "Invalid passage range: ",
  "无药物使用迹象。": "there are no signs of drug use.",
  "向 ": "Interview topics for ",
  " 提问": "",
  " 的采访对话": " interview transcript",
  "选择一个话题，开始询问。": "Choose a topic to begin the interview.",
  "你": "You",
  "（已问，再点可回看）": " (asked; select to revisit)",
  "名称": "Name",
  "日期": "Date",
  "来源": "Source",
  "患者": "Patient",
  "出生日期": "Date of Birth",
  "案号": "Case No.",
  "病历号": "Record No.",
  "备注": "Notes",
  "点击拆封查看内页": "Click to Open",
  "合上档案袋": "Close File",
  "合上档案袋 ": "Close file ",
  "播放录音演出": "Play Recording",
  "：": ":",
  "，已抽调": ", on the desk",
  "，本节待抽调": ", needed this round",
  "，未解锁": ", locked",
  "，可回看": ", available to read",
  "两份档案已放到桌面，可拆封比对。": "Both files are on the desk. Open them to compare their contents.",
  "已放到右侧。请抽调另一份高亮档案。": " is on the right. Take the other highlighted file.",
  "档案柜已打开。点击两份高亮档案，第一份放右侧，第二份放左侧。": "The archive box is open. Take both highlighted files. The first goes on the right, the second on the left.",
  "正在归档…": "Filing records…",
  "本节档案已归档。": "The files have been returned to the archive.",
  "审查通过": "Review Passed",
  "需要复核": "Review Needed",
  "第 ": "Round ",
  " 关": "",
  "展开完整解析": "Full Analysis",
  "定义": "Definition",
  "本案应用": "Application to This Case",
  "关卡目录": "Round Index",
  "通过第一节审查后，心得会记录在这里。": "Your notes appear here after you pass the first round.",
  "实习笔记本 · ": "Notebook · ",
  "查阅 ": "Consult ",
  "的像素立绘": " pixel portrait",
  " 页，共 ": " of ",
  " 页": "",
  "惩教署在押死亡记录 —— SYLENS, Adrian M.": "Death in Custody Record — SYLENS, Adrian M.",
  "获得 ": "Earned ",
  " 星，记下 ": " stars and recorded ",
  " 条实习笔记。": " notes.",
  "重审结案：完整卷宗": "Case Closed: Full Record",
  "回顾实习笔记": "Review the Notebook",
  "合上卷宗": "Close the Record",
  "重审结案：真相还原": "Case Closed: What Happened",
  "返回关卡列表": "Return to Case Selection",
  "重新审理": "Review Again",
  "考核中止 · 星星已耗尽": "Review Ended · No Stars Left",
  "请重新开始本案，再沿着原始记录寻找依据。": "Start again and look for support in the original files.",
  "请先展开两份档案的内页，再提交对比结果。": "Open both files before submitting your review.",
  "请先播放两份卷宗中的录音演出。": "Play both recordings before submitting.",
  "请在两份卷宗中各圈一处，再提交。": "Circle one passage in each file before submitting.",
  "请选择本轮的判断，再提交。": "Choose an answer before submitting.",
  "正在检验…": "Checking evidence…",
  "绿灯 · 通过": "Green light · Passed",
  "红灯 · 需补证": "Red light · Check evidence",
  "记入笔记本": "Add to Notebook",
  "天雷提醒 · 扣除一颗星": "Thunder Warning · One Star Lost",
  "请重新核对你的判断。": "Reconsider your answer. ",
  "请重新核对圈选的依据。": "Check the passages you circled. ",
  "你还剩 ": "You have ",
  " 颗星。": " stars left.",
  "回到卷宗补证": "Back to Evidence",
  "查看考核结果": "See Results",
  "已保留两份档案和本轮作答，修改后可重新提交。": "Your files and answers are still here. Make changes and submit again."
};

