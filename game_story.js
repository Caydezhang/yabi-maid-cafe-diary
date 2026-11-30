window.GAME_STORIES = {
  "prologue_story": {
    "bg": "cafe1f",
    "cg": "prologueAlley",
    "loc": "序章 · 404 后巷",
    "sub": "10月06日 · 夜雨",
    "lines": [
      {
        "speaker": "旁白",
        "cg": "prologueAlley",
        "unlockDossier": "luchen",
        "text": "10月6日凌晨三点，写字楼42层还亮着半层灯。陆沉刚签完年度绩效表，电脑右下角弹出人事发的续约邮件——再熬一年，剩下的股票就归属了。",
        "voice": "game_assets/voices/prologue_story_00.mp3"
      },
      {
        "speaker": "陆沉",
        "tag": "前互联网架构师 · 30岁",
        "cg": "prologueAlley",
        "text": "“两小时前，组里刚转正的小伙子在楼梯间吐了血，救护车刚拉走，总监在群里发的第一条消息是：把工位收拾干净，别让明天来参观的客户看见。”",
        "voice": "game_assets/voices/prologue_story_01.mp3"
      },
      {
        "speaker": "旁白",
        "cg": "prologueAlley",
        "text": "早上九点，他把辞职单和工牌一起放在了前台。雨下了一整天，傍晚路过平时常去买美式的那条旧巷子，看见街尾那家『404 女仆喫茶』门口贴着白纸黑字的转让告示，粉紫色的霓虹灯牌坏了一角，滋滋闪着。",
        "voice": "game_assets/voices/prologue_story_02.mp3"
      },
      {
        "speaker": "陆沉",
        "bg": "cafe1f",
        "sprites": [
          "luchen:normal"
        ],
        "text": "他推开没上锁的玻璃门。屋里堆着几个没封口的纸箱，四个姑娘守在吧台边谁也没走。\n“打扰一下，门没锁。请问这儿还在营业吗？”",
        "voice": "game_assets/voices/prologue_story_03.mp3"
      },
      {
        "speaker": "林真昼",
        "tag": "NO.01 · 拍切担当",
        "bg": "cafe1f",
        "sprites": [
          "mahiru:normal",
          "luchen:normal"
        ],
        "speaking": 0,
        "unlockDossier": "mahiru",
        "text": "“啧，穿得跟房产中介似的，收房的还是来催债的？先说清楚啊，上个跑路老板还欠我三百二十块拍立得提成，不给钱我今晚就睡收银台底下。”",
        "voice": "game_assets/voices/prologue_story_04.mp3"
      },
      {
        "speaker": "陆沉",
        "bg": "cafe1f",
        "sprites": [
          "mahiru:normal",
          "luchen:normal"
        ],
        "speaking": 1,
        "text": "陆沉扫了眼她手边写满密密麻麻数字的烟盒背面，从钱包数出三百二十块压在吧台上。\n“不是收房的。刚签完转让合同，我叫陆沉。欠你的提成先结清，以后每月十号准时发。”",
        "voice": "game_assets/voices/prologue_story_05.mp3"
      },
      {
        "speaker": "陈琥珀",
        "tag": "NO.03 · 主厨兼裁缝",
        "bg": "cafe1f",
        "sprites": [
          "kohaku:normal",
          "mahiru:normal"
        ],
        "speaking": 0,
        "unlockDossier": "kohaku",
        "text": "后厨帘子一掀，一个金粉短发姑娘端着半锅排骨汤走出来，围裙上还沾着油点。\n“真接手啊？那丑话说前头——角落那台缝纫机是我自己买的，还有我每天下午四点半得去市三院给外婆送饭。要扣全勤的话，我这就收拾东西。”",
        "voice": "game_assets/voices/prologue_story_06.mp3"
      },
      {
        "speaker": "白石零音",
        "tag": "NO.02 · B1 乐队主唱",
        "bg": "cafe1f",
        "sprites": [
          "reine:glasses",
          "kohaku:normal"
        ],
        "speaking": 0,
        "unlockDossier": "reine",
        "text": "地下室铁门哐当一声推开，戴着厚框眼镜的长发女生走上台阶，手里攥着一把旧贝斯调音器。\n“楼上卖咖啡还是卖女仆我不管。敢把 B1 舞台拆了改仓库，我现在就走。”",
        "voice": "game_assets/voices/prologue_story_07.mp3"
      },
      {
        "speaker": "苏千禧",
        "tag": "NO.04 · 宣发与杂务",
        "bg": "cafe1f",
        "sprites": [
          "millie:normal",
          "luchen:normal"
        ],
        "speaking": 0,
        "unlockDossier": "millie",
        "text": "吧台最里头的黑帘子撩开一条缝，一只手把几页折得皱巴巴的补充条款推了出来。\n“……新老板，现在反悔还来得及。对面娱乐公司要打包收这条街，房东签了附带条件——跨年夜前凑不齐一千人进场看原创 Live，或者中间哪期房租断了，店直接清退。”",
        "voice": "game_assets/voices/prologue_story_08.mp3"
      },
      {
        "speaker": "陆沉",
        "bg": "cafe1f",
        "sprites": [
          "luchen:normal",
          "mahiru:normal"
        ],
        "speaking": 0,
        "choices": [
          {
            "label": "“行，这九十天我来扛，店不关。”（真昼/琥珀 好感 +5）",
            "nextLine": 10,
            "affection": { "mahiru": 5, "kohaku": 5 }
          },
          {
            "label": "“B1 舞台留着，跨年那天照常开演。”（零音/千禧 好感 +5）",
            "nextLine": 10,
            "affection": { "reine": 6, "millie": 4 }
          }
        ],
        "text": "陆沉把那几页纸翻了一遍，从上衣口袋摸出笔。\n“就这些？那把签字页翻出来吧。”",
        "voice": "game_assets/voices/prologue_story_09.mp3"
      },
      {
        "speaker": "陆沉",
        "bg": "cafe1f",
        "sprites": [
          "luchen:normal",
          "reine:glasses"
        ],
        "speaking": 0,
        "text": "签完字，他把合同推回去，顺手把吧台边歪掉的咖啡杯摆正。\n“店里规矩简单：不加班、不打卡扣钱，谁撑不住了直接请假。剩下的账和房租，我来想办法。”",
        "voice": "game_assets/voices/prologue_story_10.mp3"
      },
      {
        "speaker": "苏千禧",
        "bg": "cafe1f",
        "sprites": [
          "millie:happy",
          "kohaku:normal"
        ],
        "speaking": 0,
        "isPrologueEnd": true,
        "text": "帘子后面安静了两秒，千禧把一台贴满贴纸的旧平板推了出来。\n“……行吧，那明天正式开工。排班表和账本我都整理进平板里了，你先熟悉一下。”",
        "voice": "game_assets/voices/prologue_story_11.mp3"
      }
    ]
  },
  "opening_day": {
    "bg": "cafe1f",
    "loc": "1F · 404 女仆喫茶",
    "sub": "第1周 · 周一 (10/07) · 试营业首日",
    "lines": [
      {
        "speaker": "苏千禧",
        "tag": "NO.04 · 宣发与账目",
        "sprites": [
          "millie:happy",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "“早啊店长。平板里把每天的排班、备场、营业和晚上演出都按时段列好了，头两天先照着提示走一遍，顺手了就很快。”",
        "voice": "game_assets/voices/opening_day_00.mp3"
      },
      {
        "speaker": "林真昼",
        "tag": "NO.01 · 拍切担当",
        "sprites": [
          "mahiru:normal",
          "kohaku:normal"
        ],
        "speaking": 0,
        "text": "真昼打着哈欠趴在吧台上，眼底下挂着两道淡青色。\n“昨晚帮着对前任留下的烂账熬到三点，我现在脑子嗡嗡的……喂，昨天说好不压榨人的，今天给不给放假啊？”",
        "voice": "game_assets/voices/opening_day_01.mp3"
      }
    ]
  },
  "train_microwave": {
    "bg": "cafe1f",
    "cg": "microwave",
    "loc": "1F · 水吧台",
    "sub": "上午备场 · 琥珀与零音",
    "lines": [
      {
        "speaker": "陈琥珀",
        "sprites": [
          "kohaku:normal",
          "reine:glasses"
        ],
        "speaking": 0,
        "text": "“停停停！白石零音你往冰沙机里舀的那勺是海盐！我让你拿出来化冻的抹茶砖呢？”",
        "voice": "game_assets/voices/train_microwave_00.mp3"
      },
      {
        "speaker": "白石零音",
        "sprites": [
          "kohaku:normal",
          "reine:glasses"
        ],
        "speaking": 1,
        "text": "零音推了下眼镜，指指身后正在转的微波炉。\n“放常温太慢。我直接连包装调了高火三分钟。”",
        "voice": "game_assets/voices/train_microwave_01.mp3"
      },
      {
        "speaker": "旁白",
        "cg": "microwave",
        "text": "话音没落，微波炉里“啪”地爆出一串蓝火花，紧接着一股焦烟冒了出来。陆沉三步跨过去扯掉插头，琥珀顺手揪着零音衣领把人拉到一边。",
        "voice": "game_assets/voices/train_microwave_02.mp3"
      },
      {
        "speaker": "白石零音",
        "cg": "microwave",
        "text": "零音鼻尖沾了点黑灰，耳根红了一片，嘴上还硬撑着：\n“……包装袋上没写不能进微波炉。算机器设计缺陷。”",
        "voice": "game_assets/voices/train_microwave_03.mp3"
      },
      {
        "speaker": "陈琥珀",
        "cg": "microwave",
        "text": "“行行行，机器的错。别躲，纸巾拿来擦擦脸——以后热个便当都来找我，再自己折腾，房东还没赶人咱先得赔装修费。”",
        "voice": "game_assets/voices/train_microwave_04.mp3"
      }
    ]
  },
  "train_breath": {
    "bg": "liveB1",
    "loc": "B1 · 排练室",
    "sub": "上午备场 · 零音与真昼",
    "lines": [
      {
        "speaker": "白石零音",
        "sprites": [
          "reine:normal",
          "mahiru:normal"
        ],
        "speaking": 0,
        "text": "零音拿鼓槌轻轻敲了下真昼的鞋尖。\n“第三小节又抢半拍。你平时在楼上算提成挺准的，怎么一到节拍器前头就乱？”",
        "voice": "game_assets/voices/train_breath_00.mp3"
      },
      {
        "speaker": "林真昼",
        "sprites": [
          "reine:normal",
          "mahiru:shy"
        ],
        "speaking": 1,
        "text": "真昼喘着气，从口袋摸出红蓝笔在谱子空白处飞快标了几个换气记号。\n“吵死了，我刚才在算哪两句能偷口气。把伴奏倒回去，再来一遍，再抢拍今天晚饭我请。”",
        "voice": "game_assets/voices/train_breath_01.mp3"
      }
    ]
  },
  "train_cheki": {
    "bg": "cheki2f",
    "loc": "2F · 拍立得角",
    "sub": "上午备场 · 真昼与千禧",
    "lines": [
      {
        "speaker": "林真昼",
        "sprites": [
          "mahiru:normal",
          "millie:normal"
        ],
        "speaking": 0,
        "text": "“你盯着地板干嘛呀？不敢看客人脸就把你那台掌机举到鼻梁底下，只露双眼睛比个耶，拍出来还挺有范儿的。”",
        "voice": "game_assets/voices/train_cheki_00.mp3"
      },
      {
        "speaker": "苏千禧",
        "sprites": [
          "mahiru:normal",
          "millie:happy"
        ],
        "speaking": 1,
        "text": "千禧乖乖把掌机举高半寸，从屏幕后头探出眼睛小声试了一遍。\n“……这样行吗？谢谢光临，欢迎下次再来。”",
        "voice": "game_assets/voices/train_cheki_01.mp3"
      }
    ]
  },
  "train_dress": {
    "bg": "cheki2f",
    "loc": "2F · 后台更衣间",
    "sub": "上午备场 · 琥珀与真昼",
    "lines": [
      {
        "speaker": "陈琥珀",
        "sprites": [
          "kohaku:normal",
          "mahiru:shy"
        ],
        "speaking": 0,
        "text": "“吸什么肚子，勒得胃不难受？这阵子总算按点吃饭了，脸上有点肉才顺眼。转过去，我把侧边暗褶放开半寸，外头根本看不出来。”",
        "voice": "game_assets/voices/train_dress_00.mp3"
      },
      {
        "speaker": "林真昼",
        "sprites": [
          "kohaku:normal",
          "mahiru:shy"
        ],
        "speaking": 1,
        "text": "“……不许跟陆沉说我腰围松了半寸啊。敢说漏嘴，你今天炖的排骨我一口不给你留。”",
        "voice": "game_assets/voices/train_dress_01.mp3"
      }
    ]
  },
  "special_bday_morning": {
    "bg": "cafe1f",
    "loc": "1F · 营业前大厅",
    "sub": "10/24 · 偷偷布置生日角",
    "lines": [
      {
        "speaker": "陈琥珀",
        "sprites": [
          "kohaku:normal",
          "reine:glasses"
        ],
        "speaking": 0,
        "text": "“快点快点！店长刚把真昼支去路口买草莓，零音帮我把那串气球挂高点，千禧把灯带插上！”",
        "voice": "game_assets/voices/special_bday_morning_00.mp3"
      },
      {
        "speaker": "林真昼",
        "sprites": [
          "mahiru:shy",
          "kohaku:normal"
        ],
        "speaking": 0,
        "text": "玻璃门提前半小时被推开。拎着两盒草莓的真昼在门口愣了两秒，脸刷地红透，反手又把门轻轻带上了。\n“……我什么都没看见。你们继续弄，我在外头转一圈十分钟后再进！”",
        "voice": "game_assets/voices/special_bday_morning_01.mp3"
      }
    ]
  },
  "af_omurice": {
    "bg": "cafe1f",
    "loc": "1F · 吧台出餐口",
    "sub": "下午营业 · 餐食与饮品",
    "lines": [
      {
        "speaker": "陈琥珀",
        "sprites": [
          "kohaku:normal",
          "mahiru:normal"
        ],
        "speaking": 0,
        "text": "琥珀利落地把刚出锅的蛋包饭滑进盘子，往出餐台上一推。\n“三号桌的流心蛋包饭好了！真昼，过来挤个番茄酱。”",
        "voice": "game_assets/voices/af_omurice_00.mp3"
      },
      {
        "speaker": "林真昼",
        "sprites": [
          "kohaku:normal",
          "mahiru:normal"
        ],
        "speaking": 1,
        "text": "真昼拿挤酱瓶三下五除二画了只歪嘴猫，冲客人扬了下下巴。\n“别嫌歪，歪嘴猫是限量款，别人想点还没呢。”",
        "voice": "game_assets/voices/af_omurice_01.mp3"
      }
    ]
  },
  "af_cheki_rush": {
    "bg": "cheki2f",
    "loc": "2F · 拍立得角",
    "sub": "下午营业 · 拍切高峰",
    "lines": [
      {
        "speaker": "林真昼",
        "sprites": [
          "mahiru:normal",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "趁下一位客人上楼的空档，真昼垮下肩膀揉了揉发酸的脸颊，端起桌边温水灌了一大口。\n“今天队伍排到楼梯拐角了，签字笔都写秃了一支……打烊不请我喝热草莓奶，明天真不干了。”",
        "voice": "game_assets/voices/af_cheki_rush_00.mp3"
      }
    ]
  },
  "af_cp_cheki": {
    "bg": "cheki2f",
    "loc": "2F · 拍立得角",
    "sub": "下午营业 · 双人合影",
    "lines": [
      {
        "speaker": "林真昼",
        "sprites": [
          "mahiru:normal",
          "reine:normal"
        ],
        "speaking": 0,
        "text": "快门倒计时还剩两秒，真昼故意往零音肩上一靠。\n“笑一下嘛零音姐，你板着脸拍出来像来收保护费的。”",
        "voice": "game_assets/voices/af_cp_cheki_00.mp3"
      },
      {
        "speaker": "白石零音",
        "sprites": [
          "mahiru:normal",
          "reine:normal"
        ],
        "speaking": 1,
        "text": "零音面无表情地伸出一根手指，精准抵住真昼额头把人推开两寸。\n“靠太近了。草莓味熏得头疼。”",
        "voice": "game_assets/voices/af_cp_cheki_01.mp3"
      }
    ]
  },
  "special_exam_shred": {
    "bg": "cafe1f",
    "loc": "1F · 吧台门口",
    "sub": "10/15 · 模考出分日",
    "lines": [
      {
        "speaker": "陆沉",
        "sprites": [
          "luchen:normal",
          "mahiru:normal"
        ],
        "speaking": 0,
        "text": "陆沉从库房搬出一台二手碎纸机摆在门口，拿粉笔在小黑板上写了一行字：\n“今天一模出分。带考砸的卷子来碎掉，饮料半价；真考零分，今天我请客。”",
        "voice": "game_assets/voices/special_exam_shred_00.mp3"
      },
      {
        "speaker": "林真昼",
        "sprites": [
          "luchen:normal",
          "mahiru:shy"
        ],
        "speaking": 1,
        "text": "真昼守在碎纸机边上，往刚热好的牛奶里多舀了一勺草莓酱。\n“才扣二十分哭什么呀？我当年数学最后两道大题直接空着交的。快把卷子塞进去，喝完热奶回学校。”",
        "voice": "game_assets/voices/special_exam_shred_01.mp3"
      }
    ]
  },
  "special_bday_afternoon": {
    "bg": "cheki2f",
    "loc": "2F · 生日特别场",
    "sub": "10/24 · 生诞拍立得",
    "lines": [
      {
        "speaker": "林真昼",
        "sprites": [
          "mahiru:shy",
          "kohaku:normal"
        ],
        "speaking": 0,
        "text": "看着楼梯口排得老长的熟客，真昼把琥珀连夜改好的蕾丝发箍扶正，难得老老实实用右手一笔一划在相纸背面写了句谢谢。\n“……烦死了，过个生日排这么长干嘛。拿好了，这张不许转手挂闲鱼啊。”",
        "voice": "game_assets/voices/special_bday_afternoon_00.mp3"
      }
    ]
  },
  "ev_reine_solo": {
    "bg": "liveB1",
    "loc": "B1 · 地下舞台",
    "sub": "晚间演出 · 零音专场",
    "lines": [
      {
        "speaker": "白石零音",
        "sprites": [
          "reine:normal",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "地下室顶灯灭掉，一束白光落在台中央。零音拨开效果器，试了声失真吉他。\n“废话不多说，今晚八首歌连着唱。嫌吵的现在出门还来得及。”",
        "voice": "game_assets/voices/ev_reine_solo_00.mp3"
      }
    ]
  },
  "ev_full_live": {
    "bg": "liveB1",
    "cg": "finaleLive",
    "loc": "B1 · 地下舞台",
    "sub": "晚间演出 · 全员乐队场",
    "lines": [
      {
        "speaker": "陈琥珀",
        "cg": "finaleLive",
        "text": "“千禧，鼓点推上来！真昼、零音，白天憋了一肚子气全冲着话筒喊出来——后排站着的别干愣着，一起噪起来！”",
        "voice": "game_assets/voices/ev_full_live_00.mp3"
      }
    ]
  },
  "ev_unplugged": {
    "bg": "liveB1",
    "loc": "B1 · 地下舞台",
    "sub": "晚间演出 · 不插电专场",
    "lines": [
      {
        "speaker": "白石零音",
        "sprites": [
          "reine:glasses",
          "mahiru:normal"
        ],
        "speaking": 0,
        "text": "四个人搬了高脚凳坐在台边，零音换了把木吉他，轻轻拨了个分解和弦。\n“今晚不开失真。陆沉，把热红茶端过来。这首慢歌……给今天下班晚的人。”",
        "voice": "game_assets/voices/ev_unplugged_00.mp3"
      }
    ]
  },
  "special_halloween_live": {
    "bg": "liveB1",
    "cg": "finaleLive",
    "loc": "B1 · 万圣节特别场",
    "sub": "10/31 · 变装演出夜",
    "lines": [
      {
        "speaker": "苏千禧",
        "sprites": [
          "millie:happy",
          "mahiru:normal"
        ],
        "speaking": 0,
        "text": "千禧顶着一块剪了两个眼洞的旧白床单，难得走出吧台给前排观众递糖。\n“……不拿糖的话，我回去给你电脑弹弹窗。万圣节快乐。”",
        "voice": "game_assets/voices/special_halloween_live_00.mp3"
      }
    ]
  },
  "act1_climax_duet": {
    "bg": "liveB1",
    "cg": "duetZero",
    "loc": "B1 · 地下舞台",
    "sub": "10/15 · 《零分次品》首演",
    "lines": [
      {
        "speaker": "林真昼",
        "sprites": [
          "mahiru:shy",
          "reine:normal"
        ],
        "speaking": 0,
        "text": "“白石零音你把手机还我！谁让你乱翻我备忘录的？！笑我以前考砸很好玩吗！”",
        "voice": "game_assets/voices/act1_climax_duet_00.mp3"
      },
      {
        "speaker": "白石零音",
        "cg": "duetZero",
        "text": "零音没理她，直接扫响前奏，对着麦把备忘录里那几行字吼了出来：\n“红笔划掉的那一页，少拿一分就不配站在这里；对着镜头笑到脸发僵，零分的次品，今晚不用讨谁欢喜。”",
        "voice": "game_assets/voices/act1_climax_duet_01.mp3"
      },
      {
        "speaker": "白石零音",
        "cg": "duetZero",
        "text": "曲终，音箱还留着余震。零音把一张手抄谱塞进真昼怀里。\n“你平时在台上净说漂亮假话，但这几句是真的。这首歌作词写你名字，以后新歌的词，你来填。”",
        "voice": "game_assets/voices/act1_climax_duet_02.mp3"
      },
      {
        "speaker": "林真昼",
        "cg": "duetZero",
        "text": "真昼把谱子攥得发皱，眼睛红了一圈，嘴上却不饶人：\n“……版权费得按五五算！不，我出词我拿五成半。第二段副歌太糙了，明早十点我重改。”",
        "voice": "game_assets/voices/act1_climax_duet_03.mp3"
      }
    ]
  },
  "night_red_interaction": {
    "bg": "cafe1f",
    "loc": "22:00 · 吧台整理",
    "sub": "打烊后 · 图文宣发",
    "lines": [
      {
        "speaker": "苏千禧",
        "sprites": [
          "millie:happy",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "“今天的特调图和穿搭笔记发完了，评论区好几个问地址的。对了店长，真昼刚在小号发了条动态，手机切过去看一眼吧。”",
        "voice": "game_assets/voices/night_red_interaction_00.mp3"
      }
    ]
  },
  "night_wx_group": {
    "bg": "cafe1f",
    "loc": "22:00 · 吧台剪辑",
    "sub": "打烊后 · 演出切片",
    "lines": [
      {
        "speaker": "苏千禧",
        "sprites": [
          "millie:happy",
          "reine:glasses"
        ],
        "speaking": 0,
        "text": "“今晚 B1 的副歌片段剪好传上去了，同城推荐已经起量了。手机那边还有几条未读消息，看完早点关灯回吧。”",
        "voice": "game_assets/voices/night_wx_group_00.mp3"
      }
    ]
  },
  "stay_mahiru_rain": {
    "bg": "cafe1f",
    "cg": "mahiruRain",
    "loc": "1F · 21:40 打烊后",
    "sub": "雨夜 · 吧台边",
    "lines": [
      {
        "speaker": "旁白",
        "cg": "mahiruRain",
        "text": "卷帘门拉下半截，外头下着细雨。陆沉从地下室断完电闸上来，见真昼还没走。她甩掉了高跟玛丽珍鞋，光脚踩在凳子横梁上，正拿纸巾手忙脚乱地擦一张被奶昔洇湿的盘点单。",
        "voice": "game_assets/voices/stay_mahiru_rain_00.mp3"
      },
      {
        "speaker": "林真昼",
        "cg": "mahiruRain",
        "text": "“行吧，抓个现行。手滑把半杯奶昔打翻在账本上了，今天三十二单流水全糊了。要扣工资还是让我明天不用来了，直说就行。”",
        "voice": "game_assets/voices/stay_mahiru_rain_01.mp3"
      },
      {
        "speaker": "陆沉",
        "cg": "mahiruRain",
        "text": "陆沉没接话，把刚热好的一杯草莓牛奶推到她手边。\n“三十二单拍切，抽屉里多出三十五块零头——你七点半交班前，不是早就拿铅笔把总数记在烟盒背面了？”",
        "voice": "game_assets/voices/stay_mahiru_rain_02.mp3"
      },
      {
        "speaker": "陆沉",
        "cg": "mahiruRain",
        "text": "“算得比收银机还快，用不着拿弄脏纸张来试探我。牛奶趁热喝完，外头雨小了就回家。”",
        "voice": "game_assets/voices/stay_mahiru_rain_03.mp3"
      },
      {
        "speaker": "林真昼",
        "cg": "mahiruRain",
        "text": "真昼盯着杯口冒出的热气看了半天，声音小下来。\n“……管得真宽。我又没胃疼，就是这双破鞋磨脚。”",
        "voice": "game_assets/voices/stay_mahiru_rain_04.mp3"
      }
    ]
  },
  "stay_mahiru_bday": {
    "bg": "cafe1f",
    "cg": "birthdayCake",
    "loc": "1F · 10月24日 22:30",
    "sub": "打烊后的第二个蛋糕",
    "lines": [
      {
        "speaker": "旁白",
        "cg": "birthdayCake",
        "text": "热闹散场，大蛋糕早被琥珀和零音分干净了。灯关掉大半，陆沉从冷藏柜底层端出一个巴掌大的玻璃盒——刮掉了厚奶油，只铺了切好的新鲜草莓，旁边压着一把挂着粉色猫牌的备用钥匙。",
        "voice": "game_assets/voices/stay_mahiru_bday_00.mp3"
      },
      {
        "speaker": "陆沉",
        "cg": "birthdayCake",
        "text": "“刚才见你嫌奶油腻，全挑给零音了。钥匙收着，以后下雨来早了，不用蹲巷口屋檐下等我开门，热奶机一直插着电。”",
        "voice": "game_assets/voices/stay_mahiru_bday_01.mp3"
      },
      {
        "speaker": "林真昼",
        "cg": "birthdayCake",
        "text": "真昼一把把钥匙攥进衣兜里，趴在吧台上小声嘟囔。\n“连个礼盒都舍不得买，真抠。……钥匙是你非要塞给我的啊，明年十月二十四号，这店可得还在。”",
        "voice": "game_assets/voices/stay_mahiru_bday_02.mp3"
      }
    ]
  },
  "typhoon_kohaku": {
    "bg": "liveB1",
    "cg": "typhoonKohaku",
    "loc": "B1 · 积水的配电间",
    "sub": "11/09 · 台风夜",
    "lines": [
      {
        "speaker": "陈琥珀",
        "cg": "typhoonKohaku",
        "text": "暴雨倒灌进地下室，琥珀烧到三十九度五，还蹲在干木箱上赶缝明天要穿的演出服。见陆沉下来，她慌忙把脸侧进阴影里。\n“别开大灯，妆全花了难看死了……我外婆进急诊的事别跟真昼她们提。歇五分钟我就缝完，我一倒下，她们几个连晚饭都对付不了。”",
        "voice": "game_assets/voices/typhoon_kohaku_00.mp3"
      },
      {
        "speaker": "陆沉",
        "cg": "typhoonKohaku",
        "text": "陆沉反手拉下总闸，把她手里的针线放回铁盒，蹲到她身前。\n“二十岁的小姑娘，用不着替老板撑天。市三院的住院押金我已经垫了，今晚你什么都别管，上来，我背你去医院挂水。”",
        "voice": "game_assets/voices/typhoon_kohaku_01.mp3"
      },
      {
        "speaker": "苏千禧",
        "sprites": [
          "millie:normal",
          "mahiru:shy"
        ],
        "speaking": 0,
        "text": "楼上，收拾湿公文包的千禧把几张被雨水浸软的纸铺在桌上。\n“……真昼姐、零音姐，你们看这个。离职证明、重度失眠诊断单，还有押了全部存款的对赌合同……店长其实也跟我们一样，是无处可去才盘下这里的。”",
        "voice": "game_assets/voices/typhoon_kohaku_02.mp3"
      }
    ]
  },
  "break_badge": {
    "bg": "cafe1f",
    "cg": "breakBadge",
    "loc": "1F · 雨夜大厅",
    "sub": "11/21 · 折断的工牌",
    "lines": [
      {
        "speaker": "旁白",
        "cg": "breakBadge",
        "text": "晚上八点，真昼的母亲直接闯进店里，拽着她的手腕往外拉，嗓门盖过了音响——“考砸一次就自暴自弃，穿成这样鬼混，以后拿什么进大厂过体面日子？”真昼嘴唇发白，站在原地一动不动。陆沉走过去把人拦在身后，从抽屉里翻出一张印着大厂 logo 的旧工牌。",
        "voice": "game_assets/voices/break_badge_00.mp3"
      },
      {
        "speaker": "陆沉",
        "cg": "breakBadge",
        "text": "他没提高嗓门，只是双手把那张工牌折成两半，丢进了脚边的垃圾桶。\n“林老师，您想让她拼命挤进去的地方，我上个月刚走出来。那儿凌晨三点有人在消防通道吐血，真没什么体面的。”",
        "voice": "game_assets/voices/break_badge_01.mp3"
      },
      {
        "speaker": "林真昼",
        "cg": "mahiruRain",
        "text": "卷帘门拉下来后，屋里只剩雨声。真昼蹲在吧台边，抓着陆沉袖口小声问：\n“……要是我以后一直这么没出息，连强装笑脸都撑不住了，你也会嫌麻烦把我赶走吗？”",
        "voice": "game_assets/voices/break_badge_02.mp3"
      },
      {
        "speaker": "陆沉",
        "cg": "mahiruRain",
        "text": "陆沉蹲下来，替她把领口那枚快散开的别针扣好。\n“不用讨好谁。店在一天，你随时可以回来待着。”",
        "voice": "game_assets/voices/break_badge_03.mp3"
      }
    ]
  },
  "reine_rebel": {
    "bg": "liveB1",
    "cg": "duetZero",
    "loc": "B1 · 决战前夜",
    "sub": "12/20 · 谁也不许先退场",
    "lines": [
      {
        "speaker": "林真昼",
        "sprites": [
          "mahiru:shy",
          "kohaku:normal"
        ],
        "speaking": 0,
        "text": "深夜十一点，陆沉刚把独担违约金的变更协议装进信封，卷帘门就被从外头撬开了。真昼冲进来一把抢过协议撕成两半。\n“骗子！不是说好九十天一起扛吗，自己偷偷写免责书算什么？我不认，你哪儿也别想去！”",
        "voice": "game_assets/voices/reine_rebel_00.mp3"
      },
      {
        "speaker": "白石零音",
        "sprites": [
          "reine:normal",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "零音指了指台下第一排那把旧铁椅——琥珀下午拿钢丝把它牢牢绑在了栏杆上。\n“明晚八点全网直播。你就坐那儿看着，看我们怎么凭真本事把场子赢回来。”",
        "voice": "game_assets/voices/reine_rebel_01.mp3"
      },
      {
        "speaker": "白石零音",
        "cg": "duetZero",
        "text": "次日晚直播开启，主办方强塞进来的甜美伴奏刚响两秒，控台里的陆沉直接拉掉垫音，把实录麦推到最大。零音扯掉身上那件粉色蕾丝罩衫，抓紧立麦：\n“对嘴假唱的戏到此为止——这首原创，叫《裂缝里的安可》。”",
        "voice": "game_assets/voices/reine_rebel_02.mp3"
      }
    ]
  },
  "new_year_finale": {
    "bg": "rooftop3f",
    "cg": "finaleLive",
    "loc": "B1 地下舞台 → 3F 露台",
    "sub": "12/31 · 跨年夜",
    "lines": [
      {
        "speaker": "旁白",
        "cg": "finaleLive",
        "text": "12月31日晚，B1 地下室破天荒挤满了上千号人。千禧在控台稳稳接住每一段灯光与音效，琥珀守着后勤和饮品，真昼和零音在台前唱完了最后一首安可曲。九十天到期，404 留下来了。",
        "voice": "game_assets/voices/new_year_finale_00.mp3"
      },
      {
        "speaker": "陆沉",
        "bg": "rooftop3f",
        "sprites": [
          "luchen:normal"
        ],
        "text": "23点55分，庆功的火锅局刚散，手机在兜里震了一下。离零点还有五分钟，上去三楼露台吹吹风吧。",
        "voice": "game_assets/voices/new_year_finale_01.mp3"
      }
    ]
  },
  "true_end_mahiru": {
    "bg": "rooftop3f",
    "loc": "3F · 跨年露台",
    "sub": "林真昼结局 ·《99 分与备用钥匙》",
    "lines": [
      {
        "speaker": "林真昼",
        "sprites": [
          "mahiru:shy",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "风有点凉，真昼裹着围巾，把手顺理成章塞进你风衣口袋暖着，指尖碰到了那把挂猫牌的备用钥匙。\n“喂，陆沉。刚才结年底总账的时候，我故意少算了五块钱，这样今年就只有 99 分——挺好的，不用拿满分。”",
        "voice": "game_assets/voices/true_end_mahiru_00.mp3"
      },
      {
        "speaker": "林真昼",
        "sprites": [
          "mahiru:shy",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "远处第一朵烟花炸开。她仰起脸，耳尖冻得发红：\n“提前说清楚，明年我还是会赖床，心情不好还是爱挑刺。五、四、三、二、一……过零点了，反悔来不及啦，新年快乐。”",
        "voice": "game_assets/voices/true_end_mahiru_01.mp3"
      }
    ]
  },
  "true_end_reine": {
    "bg": "rooftop3f",
    "loc": "3F · 跨年露台",
    "sub": "白石零音结局 ·《不加混响》",
    "lines": [
      {
        "speaker": "白石零音",
        "sprites": [
          "reine:glasses",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "零音摘了美瞳，重新架上黑框眼镜，把半边有线耳机塞进你耳朵里。里头是一段刚录的木吉他清唱，没有修音，连翻谱的声音都听得清。\n“台上那些话都是哄观众的。这首只唱给你听——没加混响，听不清就拉倒。”",
        "voice": "game_assets/voices/true_end_reine_00.mp3"
      }
    ]
  },
  "true_end_kohaku": {
    "bg": "rooftop3f",
    "loc": "3F · 跨年露台",
    "sub": "陈琥珀结局 ·《剥好的橘子》",
    "lines": [
      {
        "speaker": "陈琥珀",
        "sprites": [
          "kohaku:shy",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "琥珀踢掉靴子盘腿坐在旧藤椅上，低头看你替她往干裂的指节抹护手霜，嘴角压了半天没压住。\n“话先放这儿啊，人是你惯懒的，以后我外婆复查你得跟着去，累了也归你背——行了别笑了，拿个橘子剥给我吃。”",
        "voice": "game_assets/voices/true_end_kohaku_00.mp3"
      }
    ]
  },
  "true_end_millie": {
    "bg": "rooftop3f",
    "loc": "3F · 跨年露台",
    "sub": "苏千禧结局 ·《留给我的插座》",
    "lines": [
      {
        "speaker": "苏千禧",
        "sprites": [
          "millie:happy",
          "luchen:normal"
        ],
        "speaking": 0,
        "text": "千禧摘下耳机挂在脖子上，犹豫了两秒，伸出小指轻轻勾住你的袖口。\n“……陆沉，以前我换过四份兼职，每次待不满一个月就删号跑路了。明年吧台最里头那个插座，还留给我好不好？”",
        "voice": "game_assets/voices/true_end_millie_00.mp3"
      }
    ]
  },
  "wx_mahiru_reply": {
    "bg": "cafe1f",
    "loc": "深夜 · 微信私聊",
    "sub": "真昼压力 -35% · 羁绊上升",
    "lines": [
      {
        "speaker": "陆沉",
        "sprites": [
          "luchen:normal",
          "mahiru:shy"
        ],
        "speaking": 0,
        "text": "“他眼光不行。你画的那张歪嘴猫我拿相框装起来挂收银台后头了，只看不卖。”",
        "voice": "game_assets/voices/wx_mahiru_reply_00.mp3"
      },
      {
        "speaker": "林真昼",
        "sprites": [
          "luchen:normal",
          "mahiru:shy"
        ],
        "speaking": 1,
        "text": "“……挂那个干嘛呀，多丢人！明天早上我重新画张顺眼的换上去。困了，不跟你聊了。”",
        "voice": "game_assets/voices/wx_mahiru_reply_01.mp3"
      }
    ]
  },
  "wx_reine_reply": {
    "bg": "cafe1f",
    "loc": "深夜 · 微信私聊",
    "sub": "零音压力 -35% · 羁绊上升",
    "lines": [
      {
        "speaker": "陆沉",
        "sprites": [
          "luchen:normal",
          "reine:glasses"
        ],
        "speaking": 0,
        "text": "“别摸黑找糖罐了，刚煮了杯热可可，十分钟后挂你门把手上。”",
        "voice": "game_assets/voices/wx_reine_reply_00.mp3"
      },
      {
        "speaker": "白石零音",
        "sprites": [
          "luchen:normal",
          "reine:glasses"
        ],
        "speaking": 1,
        "text": "“……少放糖。到了敲两下门就行，我没化妆不开。”",
        "voice": "game_assets/voices/wx_reine_reply_01.mp3"
      }
    ]
  }
};
