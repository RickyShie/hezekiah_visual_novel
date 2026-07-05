monogatari.assets('scenes', {
	'bg_home_menu': 'bg_home_menu.png',
	'bg_1_locked_temple': 'bg_1_locked_temple.png',
	'bg_2_courtyard': 'bg_2_courtyard.png',
	'bg_3_clean_temple': 'bg_3_clean_temple.png',
	'bg_4_siege': 'bg_4_siege.png',
	'bg_5_city_square': 'bg_5_city_square.png',
	'bg_6_empty_camp': 'bg_6_empty_camp.png',
	'bg_7_sick_room': 'bg_7_sick_room.png',
	'bg_8_wall': 'bg_8_wall.png',
	'bg_9_sundial': 'bg_9_sundial.png',
	'bg_10_throne_room': 'bg_10_throne_room.png',
	'bg_11_treasury': 'bg_11_treasury.png',
	'bg_12_prophet_warning_hezekiah': 'bg_12_prophet_warning_hezekiah.png'
});

const colors = {
	'h': '#FFD700',
	'p': '#2E8B57',
	'a': '#B22222',
	'i': '#4169E1',
	'b': '#8B4513'
};

const characterNames = {
	'en': {
		'h': 'King Hezekiah',
		'p': 'Priests and Levites',
		'a': 'Assyrian Envoy',
		'i': 'Prophet Isaiah',
		'b': 'Babylonian Envoys'
	},
	'ja': {
		'h': 'ヒゼキヤ王',
		'p': '祭司とレビ人',
		'a': 'アッスリヤの使者',
		'i': '預言者イザヤ',
		'b': 'バビロンの使者'
	},
	'zh_cn': {
		'h': '希西家王',
		'p': '祭司和利未人',
		'a': '亚述使者',
		'i': '先知以赛亚',
		'b': '巴比伦使者'
	},
	'zh_tw': {
		'h': '希西家王',
		'p': '祭司和利未人',
		'a': '亞述使者',
		'i': '先知以賽亞',
		'b': '巴比倫使者'
	}
};

const characters = {
	'n': {
		name: '',
		color: '#FFFFFF'
	}
};

Object.entries(characterNames).forEach(([language, names]) => {
	Object.entries(names).forEach(([speaker, name]) => {
		characters[`${speaker}_${language}`] = {
			name,
			color: colors[speaker]
		};
	});
});

monogatari.characters(characters);

const text = {
	'en': {
		homePrompt: 'Choose the language you want to use for this lesson.',
		refTemple: 'Bible passages: 2 Chronicles 29:1-19, 30:1-27, 31:2-21.',
		templeIntro: 'Hezekiah became king when he was 25 years old. The Bible says he did what was right before the Lord. Unlike the wicked kings before him, Hezekiah chose to follow the True God. (2 Chronicles 29:1-2)',
		templeDoors: 'In the first year of his reign, Hezekiah opened the doors of the house of the Lord and repaired them. (2 Chronicles 29:3)',
		templeCommand: 'The temple must be restored. Priests and Levites, return to the work of serving the True God.',
		sanctifyCommand: 'In 2 Chronicles 29:5, Hezekiah told the Levites to sanctify themselves and sanctify the house of the Lord.',
		sanctifyMeaning: 'Sanctification means being made clean before God and set apart for Him.',
		cleansedTemple: 'The priests and Levites obeyed. They removed the unclean things from the temple, just as 2 Chronicles 29:15-19 records.',
		sanctifyHeart: 'Sanctification is not only about cleaning the outside. God’s people remember whom they belong to, watch their actions and words, and avoid what displeases God.',
		worshipRestored: 'The Bible records that worship was restored with offerings, instruments, and praise. Hezekiah and the people rejoiced because God had prepared their hearts. (2 Chronicles 29:20-36)',
		passoverRestored: 'Hezekiah also kept the Passover, appointed the priests and Levites to their work, and the people brought what was needed for worship. (2 Chronicles 30:1-27; 31:2-10)',
		templeLesson: 'Lesson: When God gives us a chance to return to Him, we should respond quickly and serve the True God with a clean heart.',
		quiz1: 'Bible Check: According to 2 Chronicles 29:3, what important thing did Hezekiah do when he first became king?',
		quizPrompt: 'Choose the answer you remember.',
		quiz1Correct: 'He opened the doors of the house of the Lord and repaired them.',
		quiz1Wrong: 'He first built a great palace for himself.',
		quiz1CorrectResponse: 'Correct. Hezekiah began by opening the house of the Lord and restoring worship.',
		quiz1Review: 'Let’s review. The Bible says Hezekiah opened the doors of the house of the Lord and repaired them.',
		refAssyria: 'Bible passages: 2 Kings 18:13-37, 19:1-37; 2 Chronicles 32:1-23; Isaiah 36:1-22, 37:1-38.',
		assyriaCrisis: 'Years later, Sennacherib king of Assyria came against Judah. Jerusalem was in great danger. (2 Chronicles 32:1)',
		assyriaThreat: 'The Assyrian envoy mocked Hezekiah and tried to frighten the people. He asked why they thought Jerusalem could be saved. (2 Kings 18:28-35; Isaiah 36:13-20)',
		assyriaPride: 'He treated the True God as if He were the same as the idols of other nations. His words were proud and wrong. (2 Kings 18:33-35)',
		hezekiahEncourages: 'Hezekiah encouraged the people. Do not be afraid. Assyria has only human strength, but with us is the True God, who helps us and fights our battles. (2 Chronicles 32:7-8)',
		hezekiahPrays: 'The people were strengthened by Hezekiah’s words. Hezekiah went to the house of the Lord and prayed. (2 Kings 19:1, 14-19)',
		isaiahAnswer: 'Isaiah brought God’s answer: the king of Assyria would not capture Jerusalem. (2 Kings 19:20-34; Isaiah 37:21-35)',
		assyriaSaved: 'That night, the angel of the Lord struck the Assyrian camp. 185,000 soldiers fell, and Sennacherib returned to his own land. (2 Kings 19:35-37)',
		assyriaLesson: 'Lesson: When frightening problems come, God’s people should pray, trust the True God, and not let proud words shake their hearts.',
		quiz2: 'Bible Check: When the king of Assyria threatened Jerusalem, what did Hezekiah do?',
		quiz2Correct: 'He went to the house of the Lord and prayed to God.',
		quiz2Wrong: 'He forgot the True God and surrendered at once.',
		quiz2CorrectResponse: 'Correct. Hezekiah prayed in fear and waited for God’s answer.',
		quiz2Review: 'Let’s review. In 2 Kings 19, Hezekiah went to the house of the Lord, spread the letter before the Lord, and prayed.',
		refIllness: 'Bible passages: 2 Kings 20:1-11; Isaiah 38:1-22; 2 Chronicles 32:24.',
		illnessIntro: 'At that time, Hezekiah became sick and was near death. Isaiah told him to set his house in order, because he would die and not live. (2 Kings 20:1; Isaiah 38:1)',
		isaiahHardWord: 'Isaiah’s message was serious. It was a word from the Lord.',
		wallPrayer: 'Hezekiah turned his face to the wall, prayed from his heart, and wept bitterly. (2 Kings 20:2-3; Isaiah 38:2-3)',
		hezekiahPrayer: 'Hezekiah asked the Lord to remember how he had walked before Him faithfully and wholeheartedly. (2 Kings 20:3)',
		godHeard: 'Before Isaiah had gone far, the Lord sent him back. God had heard Hezekiah’s prayer and seen his tears. (2 Kings 20:4-5)',
		fifteenYears: 'Isaiah told Hezekiah that the Lord would heal him and add fifteen years to his life. (2 Kings 20:5-6; Isaiah 38:5)',
		sundialSign: 'Hezekiah asked for a sign. The Lord made the shadow on the stairway go back ten steps. (2 Kings 20:8-11; Isaiah 38:7-8)',
		illnessLesson: 'Lesson: Hezekiah’s prayer teaches us to turn straight to the True God when we are weak or afraid.',
		quiz3: 'Bible Check: After hearing Hezekiah’s prayer, how many years did the Lord say He would add to his life?',
		quiz3Prompt: 'Try to remember the number.',
		quiz3Correct: '15 years',
		quiz3Wrong: '5 years',
		quiz3CorrectResponse: 'Correct. 2 Kings 20:6 says God would add fifteen years.',
		quiz3Review: 'Let’s review. God healed Hezekiah and promised to add fifteen years to his life.',
		refBabylon: 'Bible passages: 2 Kings 20:12-19; Isaiah 39:1-8; 2 Chronicles 32:24-31.',
		babylonIntro: 'After Hezekiah recovered, the king of Babylon heard that he had been sick and sent letters and a gift. (2 Kings 20:12; Isaiah 39:1)',
		babylonVisit: 'Envoys from Babylon came to visit Hezekiah.',
		quiz4: 'Bible Check: According to 2 Kings 20:13 and Isaiah 39:2, what did Hezekiah show the Babylonian envoys?',
		quiz4Prompt: 'Choose the answer that matches the Bible.',
		quiz4Correct: 'He showed them his treasures and everything in his house.',
		quiz4Wrong: 'He only told them about his prayer and showed them nothing.',
		quiz4Review1: 'Let’s check the Bible again. 2 Kings 20:13 and Isaiah 39:2 say Hezekiah showed them his treasure house, weapons, and everything in his realm.',
		quiz4Review2: 'The second answer might sound humble, but it is not what the Bible records.',
		historical1: 'Hezekiah gladly received the envoys and showed them his treasures, weapons, and everything in his house. There was nothing he did not show them. (2 Kings 20:13; Isaiah 39:2)',
		historical2: '2 Chronicles 32:25 explains the heart problem: Hezekiah did not respond properly to the kindness he received, because his heart became proud.',
		isaiahQuestion: 'Isaiah asked what those men had seen. Hezekiah answered that they had seen everything in his house. (2 Kings 20:14-15; Isaiah 39:3-4)',
		isaiahWarning: 'Isaiah gave God’s warning: one day, the treasures of the palace would be carried away to Babylon. (2 Kings 20:16-18; Isaiah 39:5-7)',
		finalLesson1: 'Hezekiah was a good king in many ways. But this final failure teaches us an important lesson.',
		finalLesson2: 'When we receive God’s grace and help, we must stay humble, remember the True God, and give glory to God.'
	},
	'ja': {
		homePrompt: 'このレッスンで使う言語を選んでください。',
		refTemple: '聖書箇所：歴代志下29章1-19節、30章1-27節、31章2-21節（口語訳）。',
		templeIntro: 'ヒゼキヤは25歳で王になりました。聖書は、彼が主の目にかなう事を行った、と教えています。前の悪い王たちとは違い、ヒゼキヤは真の神に従おうとしました。（歴代志下29:1-2）',
		templeDoors: '王になった最初の年、ヒゼキヤは主の宮の戸を開き、それを修理しました。（歴代志下29:3）',
		templeCommand: '神殿を元どおりにしなければならない。祭司とレビ人は、真の神に仕える働きに戻りなさい。',
		sanctifyCommand: '歴代志下29章5節で、ヒゼキヤはレビ人たちに、自分自身を清め、主の宮を清めるように命じました。',
		sanctifyMeaning: 'この学びでは、その命令を「自潔」と結びつけて考えます。自潔とは、神の前で清くされ、神のために分けられることです。',
		cleansedTemple: '祭司とレビ人は従いました。彼らは神殿から汚れたものを取り除きました。これは歴代志下29章15-19節に記されています。',
		sanctifyHeart: '自潔は、外側をきれいにすることだけではありません。神の民は、自分がだれに属しているかを覚え、行いと言葉に気をつけ、神に喜ばれないことを避ける必要があります。',
		worshipRestored: '聖書は、ささげ物、楽器、賛美によって礼拝が回復したことを記しています。神が民の心を備えてくださったので、ヒゼキヤと民は喜びました。（歴代志下29:20-36）',
		passoverRestored: 'ヒゼキヤは過越の祭も守りました。また、祭司とレビ人の務めを定め、民は礼拝に必要な分を持って来ました。（歴代志下30:1-27、31:2-10）',
		templeLesson: '教訓：神が私たちに立ち返る機会をくださる時、私たちはすぐに応答し、清い心で真の神に仕えましょう。',
		quiz1: '聖書チェック：歴代志下29章3節によると、ヒゼキヤが王になって最初にした大切なことは何でしたか。',
		quizPrompt: '思い出して選びましょう。',
		quiz1Correct: '主の宮の戸を開き、それを修理した。',
		quiz1Wrong: 'まず自分のために大きな宮殿を建てた。',
		quiz1CorrectResponse: 'その通りです。ヒゼキヤは主の宮を開き、礼拝を回復することから始めました。',
		quiz1Review: 'もう一度確認しましょう。聖書は、ヒゼキヤが主の宮の戸を開き、それを修理したと記しています。',
		refAssyria: '聖書箇所：列王紀下18章13-37節、19章1-37節、歴代志下32章1-23節、イザヤ書36章1-22節、37章1-38節（口語訳）。',
		assyriaCrisis: '何年か後、アッスリヤの王セナケリブがユダを攻めて来ました。エルサレムは大きな危険の中にありました。（歴代志下32:1）',
		assyriaThreat: 'アッスリヤの使者は、ヒゼキヤと民をあざけり、恐れさせようとしました。彼は、なぜエルサレムが救われると信じているのか、と問いかけました。（列王紀下18:28-35、イザヤ書36:13-20）',
		assyriaPride: '彼は真の神を、ほかの国々の偶像と同じように扱いました。しかし、その言葉は高慢で、まちがっていました。（列王紀下18:33-35）',
		hezekiahEncourages: 'ヒゼキヤは民を励ましました。恐れてはならない。アッスリヤにあるのは人の力だが、私たちと共におられるのは真の神であり、助け、戦ってくださる方だ、と教えました。（歴代志下32:7-8）',
		hezekiahPrays: '民はヒゼキヤの言葉によって力づけられました。ヒゼキヤは主の宮へ行き、祈りました。（列王紀下19:1、14-19）',
		isaiahAnswer: 'イザヤは神からの答えを伝えました。アッスリヤの王はエルサレムを攻め取ることができない、という約束でした。（列王紀下19:20-34、イザヤ書37:21-35）',
		assyriaSaved: 'その夜、主の使がアッスリヤの陣営を打ちました。18万5千人が倒れ、セナケリブは国へ帰りました。（列王紀下19:35-37）',
		assyriaLesson: '教訓：恐ろしい問題が来た時、神の民は祈り、真の神を信頼し、高慢な言葉に心を揺らされないようにしましょう。',
		quiz2: '聖書チェック：アッスリヤの王がエルサレムを脅した時、ヒゼキヤは何をしましたか。',
		quiz2Correct: '主の宮へ行き、神に祈った。',
		quiz2Wrong: '真の神を忘れて、すぐに降参した。',
		quiz2CorrectResponse: 'その通りです。ヒゼキヤは恐れの中で祈り、神の答えを待ちました。',
		quiz2Review: '確認しましょう。列王紀下19章では、ヒゼキヤが主の宮へ行き、手紙を主の前に広げて祈ったことが記されています。',
		refIllness: '聖書箇所：列王紀下20章1-11節、イザヤ書38章1-22節、歴代志下32章24節（口語訳）。',
		illnessIntro: 'そのころ、ヒゼキヤは死ぬほどの病気になりました。イザヤは、家を整えなさい、あなたは死に、長らえることはできない、と告げました。（列王紀下20:1、イザヤ書38:1）',
		isaiahHardWord: 'イザヤの言葉は重い言葉でした。それは主からの知らせでした。',
		wallPrayer: 'ヒゼキヤは顔を壁に向け、心から祈りました。そして激しく泣きました。（列王紀下20:2-3、イザヤ書38:2-3）',
		hezekiahPrayer: 'ヒゼキヤは、まことを尽くし、一心に主の前に歩んできたことを覚えてください、と祈りました。（列王紀下20:3）',
		godHeard: 'イザヤがまだ遠くへ行かないうちに、主は彼を引き返させました。神はヒゼキヤの祈りを聞き、その涙を見られました。（列王紀下20:4-5）',
		fifteenYears: 'イザヤは、主がヒゼキヤをいやし、命を15年加えると伝えました。（列王紀下20:5-6、イザヤ書38:5）',
		sundialSign: 'ヒゼキヤはしるしを求めました。主は日時計の影を10度あとに戻されました。（列王紀下20:8-11、イザヤ書38:7-8）',
		illnessLesson: '教訓：ヒゼキヤの祈りは、弱い時や恐れる時こそ、真の神にまっすぐ向かうことを教えています。',
		quiz3: '聖書チェック：主はヒゼキヤの祈りを聞き、彼の命を何年加えると言われましたか。',
		quiz3Prompt: '数字を思い出してみましょう。',
		quiz3Correct: '15年',
		quiz3Wrong: '5年',
		quiz3CorrectResponse: 'その通りです。列王紀下20章6節には、15年を加えると記されています。',
		quiz3Review: '確認しましょう。神はヒゼキヤをいやし、命を15年加えると告げられました。',
		refBabylon: '聖書箇所：列王紀下20章12-19節、イザヤ書39章1-8節、歴代志下32章24-31節（口語訳）。',
		babylonIntro: 'ヒゼキヤが病気から回復した後、バビロンの王は、彼が病気であったことを聞き、手紙と贈り物を送りました。（列王紀下20:12、イザヤ書39:1）',
		babylonVisit: 'バビロンからの使者たちが、ヒゼキヤを訪ねて来ました。',
		quiz4: '聖書チェック：列王紀下20章13節とイザヤ書39章2節によると、ヒゼキヤはバビロンの使者たちに何を見せましたか。',
		quiz4Prompt: '聖書の内容に合う答えを選びましょう。',
		quiz4Correct: '宝物と、家にあるすべての物を見せた。',
		quiz4Wrong: '祈りのことだけを話し、何も見せなかった。',
		quiz4Review1: 'もう一度、聖書を確認しましょう。列王紀下20章13節とイザヤ書39章2節には、ヒゼキヤが宝物倉、武器、領内にあるすべての物を見せたことが記されています。',
		quiz4Review2: '2つ目の答えは、もしそうしていたら謙遜な態度だったかもしれません。しかし、それは聖書に記されている出来事ではありません。',
		historical1: 'ヒゼキヤは使者たちを喜んで迎え、宝物、武器、家にあるすべての物を見せました。彼が見せなかった物は一つもありませんでした。（列王紀下20:13、イザヤ書39:2）',
		historical2: '歴代志下32章25節は、心の問題を説明しています。ヒゼキヤは受けた恵みにふさわしく報いず、その心が高ぶったのです。',
		isaiahQuestion: 'イザヤは、あの人々は何を見たのですか、とヒゼキヤに尋ねました。ヒゼキヤは、家にあるものをみな見せた、と答えました。（列王紀下20:14-15、イザヤ書39:3-4）',
		isaiahWarning: 'イザヤは神の警告を伝えました。宮殿の宝物は、いつの日かバビロンへ運び去られる、という言葉でした。（列王紀下20:16-18、イザヤ書39:5-7）',
		finalLesson1: 'ヒゼキヤは多くの点で良い王でした。しかし、この最後の失敗は、私たちに大切な教訓を教えています。',
		finalLesson2: '神の恵みと助けを受けた時、私たちはいつも謙遜であり、真の神を覚え、神に栄光を帰しましょう。'
	},
	'zh_cn': {
		homePrompt: '请选择本课要使用的语言。',
		refTemple: '经文：历代志下29:1-19、30:1-27、31:2-21。',
		templeIntro: '希西家二十五岁登基。圣经说，他行耶和华眼中看为正的事。和以前一些恶王不同，希西家选择跟从真神。（历代志下29:1-2）',
		templeDoors: '他作王第一年，就开了耶和华殿的门，并且修理。（历代志下29:3）',
		templeCommand: '圣殿必须恢复。祭司和利未人，要回到服事真神的工作中。',
		sanctifyCommand: '在历代志下29:5，希西家吩咐利未人洁净自己，也洁净耶和华的殿。',
		sanctifyMeaning: '在这课里，我们把这个命令和“自洁”连在一起学习。自洁就是在神面前被洁净，并且分别出来归给神。',
		cleansedTemple: '祭司和利未人顺服了。他们把污秽的东西从圣殿中除去，正如历代志下29:15-19所记。',
		sanctifyHeart: '自洁不只是外面干净。神的百姓要记得自己属于谁，要注意行为和言语，并远离使神不喜悦的事。',
		worshipRestored: '圣经记载，献祭、乐器和赞美使敬拜恢复了。因为神预备了百姓的心，希西家和百姓都欢喜。（历代志下29:20-36）',
		passoverRestored: '希西家也守逾越节，安排祭司和利未人的职分，百姓也带来敬拜所需的供物。（历代志下30:1-27；31:2-10）',
		templeLesson: '教训：当神给我们机会回转时，我们要快快回应，用清洁的心服事真神。',
		quiz1: '圣经小测验：根据历代志下29:3，希西家刚作王时做了什么重要的事？',
		quizPrompt: '请回想后选择。',
		quiz1Correct: '开了耶和华殿的门，并且修理。',
		quiz1Wrong: '先为自己建造一座大宫殿。',
		quiz1CorrectResponse: '答对了。希西家从打开耶和华的殿、恢复敬拜开始。',
		quiz1Review: '我们再复习一次。圣经说希西家开了耶和华殿的门，并且修理。',
		refAssyria: '经文：列王纪下18:13-37、19:1-37；历代志下32:1-23；以赛亚书36:1-22、37:1-38。',
		assyriaCrisis: '多年以后，亚述王西拿基立来攻击犹大。耶路撒冷处在很大的危险中。（历代志下32:1）',
		assyriaThreat: '亚述使者讥笑希西家和百姓，想叫他们害怕。他问他们为什么以为耶路撒冷能得救。（列王纪下18:28-35；以赛亚书36:13-20）',
		assyriaPride: '他把真神当作其他国家的偶像一样看待。他的话骄傲，也完全错误。（列王纪下18:33-35）',
		hezekiahEncourages: '希西家鼓励百姓：不要害怕。亚述只有人的力量，但与我们同在的是真神，祂帮助我们，为我们争战。（历代志下32:7-8）',
		hezekiahPrays: '百姓因希西家的话得了力量。希西家进耶和华的殿祷告。（列王纪下19:1、14-19）',
		isaiahAnswer: '以赛亚带来神的回答：亚述王不能攻取耶路撒冷。（列王纪下19:20-34；以赛亚书37:21-35）',
		assyriaSaved: '那一夜，耶和华的使者击打亚述营。十八万五千人倒下，西拿基立回到本国。（列王纪下19:35-37）',
		assyriaLesson: '教训：可怕的问题来到时，神的百姓要祷告，信靠真神，不让骄傲的话动摇我们的心。',
		quiz2: '圣经小测验：亚述王威胁耶路撒冷时，希西家做了什么？',
		quiz2Correct: '进耶和华的殿，向神祷告。',
		quiz2Wrong: '忘记真神，立刻投降。',
		quiz2CorrectResponse: '答对了。希西家在惧怕中祷告，等候神的回答。',
		quiz2Review: '我们复习一下。列王纪下19章记载，希西家进耶和华的殿，把信展开在耶和华面前祷告。',
		refIllness: '经文：列王纪下20:1-11；以赛亚书38:1-22；历代志下32:24。',
		illnessIntro: '那时，希西家病得要死。以赛亚告诉他要安排家里的事，因为他必死，不能存活。（列王纪下20:1；以赛亚书38:1）',
		isaiahHardWord: '以赛亚的信息很严肃，这是从主来的话。',
		wallPrayer: '希西家转脸朝墙，诚心祷告，并且痛哭。（列王纪下20:2-3；以赛亚书38:2-3）',
		hezekiahPrayer: '希西家求主记念他怎样诚实、专心地行在主面前。（列王纪下20:3）',
		godHeard: '以赛亚还没有走远，主就叫他回去。神听见了希西家的祷告，也看见了他的眼泪。（列王纪下20:4-5）',
		fifteenYears: '以赛亚告诉希西家，主必医治他，并加给他十五年的寿命。（列王纪下20:5-6；以赛亚书38:5）',
		sundialSign: '希西家求一个兆头。主使日影在台阶上往后退了十度。（列王纪下20:8-11；以赛亚书38:7-8）',
		illnessLesson: '教训：希西家的祷告提醒我们，在软弱和害怕的时候，要直接转向真神。',
		quiz3: '圣经小测验：主听见希西家的祷告后，说要加给他多少年的寿命？',
		quiz3Prompt: '请想一想这个数字。',
		quiz3Correct: '十五年',
		quiz3Wrong: '五年',
		quiz3CorrectResponse: '答对了。列王纪下20:6说，神要加给他十五年。',
		quiz3Review: '我们复习一下。神医治希西家，并应许加给他十五年的寿命。',
		refBabylon: '经文：列王纪下20:12-19；以赛亚书39:1-8；历代志下32:24-31。',
		babylonIntro: '希西家康复以后，巴比伦王听说他病过，就送来书信和礼物。（列王纪下20:12；以赛亚书39:1）',
		babylonVisit: '巴比伦的使者来到希西家那里。',
		quiz4: '圣经小测验：根据列王纪下20:13和以赛亚书39:2，希西家给巴比伦使者看了什么？',
		quiz4Prompt: '请选择符合圣经的答案。',
		quiz4Correct: '给他们看宝物和家中所有的一切。',
		quiz4Wrong: '只告诉他们自己的祷告，什么都没有给他们看。',
		quiz4Review1: '我们再看圣经。列王纪下20:13和以赛亚书39:2记载，希西家给他们看宝库、武器和国内所有的一切。',
		quiz4Review2: '第二个答案听起来也许谦卑，但不是圣经记载的事实。',
		historical1: '希西家欢欢喜喜接待使者，把宝物、武器和家里所有的一切都给他们看；没有一样不给他们看的。（列王纪下20:13；以赛亚书39:2）',
		historical2: '历代志下32:25说明了内心的问题：希西家没有照所蒙的恩报答神，因为他的心高傲。',
		isaiahQuestion: '以赛亚问那些人看见了什么。希西家回答说，凡他家中所有的，他们都看见了。（列王纪下20:14-15；以赛亚书39:3-4）',
		isaiahWarning: '以赛亚传达神的警告：有一天，宫里的宝物要被带到巴比伦去。（列王纪下20:16-18；以赛亚书39:5-7）',
		finalLesson1: '希西家在许多方面是好王。但这最后的失败给我们重要的教训。',
		finalLesson2: '当我们领受神的恩典和帮助时，必须保持谦卑，记念真神，并将荣耀归给神。'
	},
	'zh_tw': {
		homePrompt: '請選擇本課要使用的語言。',
		refTemple: '經文：歷代志下29:1-19、30:1-27、31:2-21。',
		templeIntro: '希西家二十五歲登基。聖經說，他行耶和華眼中看為正的事。和以前一些惡王不同，希西家選擇跟從真神。（歷代志下29:1-2）',
		templeDoors: '他作王第一年，就開了耶和華殿的門，並且修理。（歷代志下29:3）',
		templeCommand: '聖殿必須恢復。祭司和利未人，要回到服事真神的工作中。',
		sanctifyCommand: '在歷代志下29:5，希西家吩咐利未人潔淨自己，也潔淨耶和華的殿。',
		sanctifyMeaning: '在這課裡，我們把這個命令和「自潔」連在一起學習。自潔就是在神面前被潔淨，並且分別出來歸給神。',
		cleansedTemple: '祭司和利未人順服了。他們把污穢的東西從聖殿中除去，正如歷代志下29:15-19所記。',
		sanctifyHeart: '自潔不只是外面乾淨。神的百姓要記得自己屬於誰，要注意行為和言語，並遠離使神不喜悅的事。',
		worshipRestored: '聖經記載，獻祭、樂器和讚美使敬拜恢復了。因為神預備了百姓的心，希西家和百姓都歡喜。（歷代志下29:20-36）',
		passoverRestored: '希西家也守逾越節，安排祭司和利未人的職分，百姓也帶來敬拜所需的供物。（歷代志下30:1-27；31:2-10）',
		templeLesson: '教訓：當神給我們機會回轉時，我們要快快回應，用清潔的心服事真神。',
		quiz1: '聖經小測驗：根據歷代志下29:3，希西家剛作王時做了什麼重要的事？',
		quizPrompt: '請回想後選擇。',
		quiz1Correct: '開了耶和華殿的門，並且修理。',
		quiz1Wrong: '先為自己建造一座大宮殿。',
		quiz1CorrectResponse: '答對了。希西家從打開耶和華的殿、恢復敬拜開始。',
		quiz1Review: '我們再複習一次。聖經說希西家開了耶和華殿的門，並且修理。',
		refAssyria: '經文：列王紀下18:13-37、19:1-37；歷代志下32:1-23；以賽亞書36:1-22、37:1-38。',
		assyriaCrisis: '多年以後，亞述王西拿基立來攻擊猶大。耶路撒冷處在很大的危險中。（歷代志下32:1）',
		assyriaThreat: '亞述使者譏笑希西家和百姓，想叫他們害怕。他問他們為什麼以為耶路撒冷能得救。（列王紀下18:28-35；以賽亞書36:13-20）',
		assyriaPride: '他把真神當作其他國家的偶像一樣看待。他的話驕傲，也完全錯誤。（列王紀下18:33-35）',
		hezekiahEncourages: '希西家鼓勵百姓：不要害怕。亞述只有人的力量，但與我們同在的是真神，祂幫助我們，為我們爭戰。（歷代志下32:7-8）',
		hezekiahPrays: '百姓因希西家的話得了力量。希西家進耶和華的殿禱告。（列王紀下19:1、14-19）',
		isaiahAnswer: '以賽亞帶來神的回答：亞述王不能攻取耶路撒冷。（列王紀下19:20-34；以賽亞書37:21-35）',
		assyriaSaved: '那一夜，耶和華的使者擊打亞述營。十八萬五千人倒下，西拿基立回到本國。（列王紀下19:35-37）',
		assyriaLesson: '教訓：可怕的問題來到時，神的百姓要禱告，信靠真神，不讓驕傲的話動搖我們的心。',
		quiz2: '聖經小測驗：亞述王威脅耶路撒冷時，希西家做了什麼？',
		quiz2Correct: '進耶和華的殿，向神禱告。',
		quiz2Wrong: '忘記真神，立刻投降。',
		quiz2CorrectResponse: '答對了。希西家在懼怕中禱告，等候神的回答。',
		quiz2Review: '我們複習一下。列王紀下19章記載，希西家進耶和華的殿，把信展開在耶和華面前禱告。',
		refIllness: '經文：列王紀下20:1-11；以賽亞書38:1-22；歷代志下32:24。',
		illnessIntro: '那時，希西家病得要死。以賽亞告訴他要安排家裡的事，因為他必死，不能存活。（列王紀下20:1；以賽亞書38:1）',
		isaiahHardWord: '以賽亞的信息很嚴肅，這是從主來的話。',
		wallPrayer: '希西家轉臉朝牆，誠心禱告，並且痛哭。（列王紀下20:2-3；以賽亞書38:2-3）',
		hezekiahPrayer: '希西家求主記念他怎樣誠實、專心地行在主面前。（列王紀下20:3）',
		godHeard: '以賽亞還沒有走遠，主就叫他回去。神聽見了希西家的禱告，也看見了他的眼淚。（列王紀下20:4-5）',
		fifteenYears: '以賽亞告訴希西家，主必醫治他，並加給他十五年的壽命。（列王紀下20:5-6；以賽亞書38:5）',
		sundialSign: '希西家求一個兆頭。主使日影在臺階上往後退了十度。（列王紀下20:8-11；以賽亞書38:7-8）',
		illnessLesson: '教訓：希西家的禱告提醒我們，在軟弱和害怕的時候，要直接轉向真神。',
		quiz3: '聖經小測驗：主聽見希西家的禱告後，說要加給他多少年的壽命？',
		quiz3Prompt: '請想一想這個數字。',
		quiz3Correct: '十五年',
		quiz3Wrong: '五年',
		quiz3CorrectResponse: '答對了。列王紀下20:6說，神要加給他十五年。',
		quiz3Review: '我們複習一下。神醫治希西家，並應許加給他十五年的壽命。',
		refBabylon: '經文：列王紀下20:12-19；以賽亞書39:1-8；歷代志下32:24-31。',
		babylonIntro: '希西家康復以後，巴比倫王聽說他病過，就送來書信和禮物。（列王紀下20:12；以賽亞書39:1）',
		babylonVisit: '巴比倫的使者來到希西家那裡。',
		quiz4: '聖經小測驗：根據列王紀下20:13和以賽亞書39:2，希西家給巴比倫使者看了什麼？',
		quiz4Prompt: '請選擇符合聖經的答案。',
		quiz4Correct: '給他們看寶物和家中所有的一切。',
		quiz4Wrong: '只告訴他們自己的禱告，什麼都沒有給他們看。',
		quiz4Review1: '我們再看聖經。列王紀下20:13和以賽亞書39:2記載，希西家給他們看寶庫、武器和國內所有的一切。',
		quiz4Review2: '第二個答案聽起來也許謙卑，但不是聖經記載的事實。',
		historical1: '希西家歡歡喜喜接待使者，把寶物、武器和家裡所有的一切都給他們看；沒有一樣不給他們看的。（列王紀下20:13；以賽亞書39:2）',
		historical2: '歷代志下32:25說明了內心的問題：希西家沒有照所蒙的恩報答神，因為他的心高傲。',
		isaiahQuestion: '以賽亞問那些人看見了什麼。希西家回答說，凡他家中所有的，他們都看見了。（列王紀下20:14-15；以賽亞書39:3-4）',
		isaiahWarning: '以賽亞傳達神的警告：有一天，宮裡的寶物要被帶到巴比倫去。（列王紀下20:16-18；以賽亞書39:5-7）',
		finalLesson1: '希西家在許多方面是好王。但這最後的失敗給我們重要的教訓。',
		finalLesson2: '當我們領受神的恩典和幫助時，必須保持謙卑，記念真神，並將榮耀歸給神。'
	}
};

const speaker = (language, id) => id === 'n' ? 'n' : `${id}_${language}`;
const say = (language, id, content) => `${speaker(language, id)} ${content}`;
const label = (language, name) => `${name}_${language}`;
const jump = (language, name) => `jump ${label(language, name)}`;

const choice = (language, dialog, correctText, correctTarget, reviewText, reviewTarget) => ({
	'Choice': {
		'Dialog': say(language, 'n', dialog),
		'Correct': {
			'Text': correctText,
			'Do': jump(language, correctTarget)
		},
		'Review': {
			'Text': reviewText,
			'Do': jump(language, reviewTarget)
		}
	}
});

const buildLesson = (language, t) => ({
	[label(language, 'Start')]: [
		'show scene bg_1_locked_temple with fadeIn',
		say(language, 'n', t.refTemple),
		say(language, 'n', t.templeIntro),
		say(language, 'n', t.templeDoors),
		say(language, 'h', t.templeCommand),
		'show scene bg_2_courtyard with fadeIn',
		say(language, 'h', t.sanctifyCommand),
		say(language, 'n', t.sanctifyMeaning),
		say(language, 'p', t.cleansedTemple),
		say(language, 'h', t.sanctifyHeart),
		'show scene bg_3_clean_temple with fadeIn',
		say(language, 'n', t.worshipRestored),
		say(language, 'n', t.passoverRestored),
		say(language, 'n', t.templeLesson),
		jump(language, 'Quiz_1_Temple')
	],

	[label(language, 'Quiz_1_Temple')]: [
		say(language, 'n', t.quiz1),
		choice(language, t.quizPrompt, t.quiz1Correct, 'Quiz_1_Correct', t.quiz1Wrong, 'Quiz_1_Review')
	],

	[label(language, 'Quiz_1_Correct')]: [
		say(language, 'n', t.quiz1CorrectResponse),
		jump(language, 'Scene_2')
	],

	[label(language, 'Quiz_1_Review')]: [
		say(language, 'n', t.quiz1Review),
		jump(language, 'Scene_2')
	],

	[label(language, 'Scene_2')]: [
		'show scene bg_4_siege with fadeIn',
		say(language, 'n', t.refAssyria),
		say(language, 'n', t.assyriaCrisis),
		say(language, 'a', t.assyriaThreat),
		say(language, 'a', t.assyriaPride),
		'show scene bg_5_city_square with fadeIn',
		say(language, 'h', t.hezekiahEncourages),
		say(language, 'n', t.hezekiahPrays),
		say(language, 'n', t.isaiahAnswer),
		'show scene bg_6_empty_camp with fadeIn',
		say(language, 'n', t.assyriaSaved),
		say(language, 'n', t.assyriaLesson),
		jump(language, 'Quiz_2_Assyria')
	],

	[label(language, 'Quiz_2_Assyria')]: [
		say(language, 'n', t.quiz2),
		choice(language, t.quizPrompt, t.quiz2Correct, 'Quiz_2_Correct', t.quiz2Wrong, 'Quiz_2_Review')
	],

	[label(language, 'Quiz_2_Correct')]: [
		say(language, 'n', t.quiz2CorrectResponse),
		jump(language, 'Scene_3')
	],

	[label(language, 'Quiz_2_Review')]: [
		say(language, 'n', t.quiz2Review),
		jump(language, 'Scene_3')
	],

	[label(language, 'Scene_3')]: [
		'show scene bg_7_sick_room with fadeIn',
		say(language, 'n', t.refIllness),
		say(language, 'n', t.illnessIntro),
		say(language, 'i', t.isaiahHardWord),
		'show scene bg_8_wall with fadeIn',
		say(language, 'n', t.wallPrayer),
		say(language, 'h', t.hezekiahPrayer),
		say(language, 'n', t.godHeard),
		'show scene bg_9_sundial with fadeIn',
		say(language, 'i', t.fifteenYears),
		say(language, 'n', t.sundialSign),
		say(language, 'n', t.illnessLesson),
		jump(language, 'Quiz_3_Illness')
	],

	[label(language, 'Quiz_3_Illness')]: [
		say(language, 'n', t.quiz3),
		choice(language, t.quiz3Prompt, t.quiz3Correct, 'Quiz_3_Correct', t.quiz3Wrong, 'Quiz_3_Review')
	],

	[label(language, 'Quiz_3_Correct')]: [
		say(language, 'n', t.quiz3CorrectResponse),
		jump(language, 'Scene_4')
	],

	[label(language, 'Quiz_3_Review')]: [
		say(language, 'n', t.quiz3Review),
		jump(language, 'Scene_4')
	],

	[label(language, 'Scene_4')]: [
		'show scene bg_10_throne_room with fadeIn',
		say(language, 'n', t.refBabylon),
		say(language, 'n', t.babylonIntro),
		say(language, 'b', t.babylonVisit),
		'show scene bg_11_treasury with fadeIn',
		say(language, 'n', t.quiz4),
		choice(language, t.quiz4Prompt, t.quiz4Correct, 'Scene_4_Historical', t.quiz4Wrong, 'Scene_4_Review')
	],

	[label(language, 'Scene_4_Review')]: [
		say(language, 'n', t.quiz4Review1),
		say(language, 'n', t.quiz4Review2),
		jump(language, 'Scene_4_Historical')
	],

	[label(language, 'Scene_4_Historical')]: [
		say(language, 'n', t.historical1),
		say(language, 'n', t.historical2),
		'show scene bg_12_prophet_warning_hezekiah with fadeIn',
		say(language, 'i', t.isaiahQuestion),
		say(language, 'i', t.isaiahWarning),
		say(language, 'n', t.finalLesson1),
		say(language, 'n', t.finalLesson2),
		'end'
	]
});

monogatari.script({
	'Start': [
		'show scene bg_home_menu with fadeIn',
		'n King Hezekiah / ヒゼキヤ王 / 希西家王',
		'n Choose your language. / 言語を選んでください。 / 请选择语言。 / 請選擇語言。',
		{
			'Choice': {
				'Dialog': 'n English, Japanese, Simplified Chinese, or Traditional Chinese?',
				'English': {
					'Text': 'English',
					'Do': 'jump Start_en'
				},
				'Japanese': {
					'Text': '日本語',
					'Do': 'jump Start_ja'
				},
				'Simplified_Chinese': {
					'Text': '简体中文',
					'Do': 'jump Start_zh_cn'
				},
				'Traditional_Chinese': {
					'Text': '繁體中文',
					'Do': 'jump Start_zh_tw'
				}
			}
		}
	],
	...buildLesson('en', text.en),
	...buildLesson('ja', text.ja),
	...buildLesson('zh_cn', text.zh_cn),
	...buildLesson('zh_tw', text.zh_tw)
});
