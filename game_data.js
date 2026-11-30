window.GAME_DATA = {
  assetsBase: "game_assets/",
  backgrounds: {
    cafe1f: "game_assets/bg_1f_maid_cafe.jpg",
    cheki2f: "game_assets/bg_2f_cheki_booth.jpg",
    liveB1: "game_assets/bg_b1_livehouse.jpg",
    rooftop3f: "game_assets/bg_3f_rooftop_night.jpg"
  },
  cgs: {
    prologueAlley: "game_assets/cg_prologue_alley_404.jpg",
    mahiruRain: "game_assets/cg_mahiru_rainy_night.jpg",
    duetZero: "game_assets/cg_reine_mahiru_duet.jpg",
    microwave: "game_assets/cg_kohaku_microwave.jpg",
    birthdayCake: "game_assets/cg_mahiru_birthday_cake.jpg",
    typhoonKohaku: "game_assets/cg_typhoon_kohaku.jpg",
    breakBadge: "game_assets/cg_luchen_break_badge.jpg",
    finaleLive: "game_assets/cg_new_year_live_finale.jpg",
    dateMahiruArcade: "game_assets/cg_date_mahiru_arcade.jpg",
    dateReineRecord: "game_assets/cg_date_reine_record.jpg",
    dateKohakuMarket: "game_assets/cg_date_kohaku_market.jpg",
    dateMillieNightwalk: "game_assets/cg_date_millie_nightwalk.jpg",
    dateMahiruFerris: "game_assets/cg_date_mahiru_ferris.jpg",
    dateReineRooftop: "game_assets/cg_date_reine_rooftop_guitar.jpg",
    dateKohakuKitchen: "game_assets/cg_date_kohaku_kitchen.jpg",
    dateMillieAquarium: "game_assets/cg_date_millie_aquarium.jpg",
    evOmuriceSpell: "game_assets/cg_ev_omurice_spell.jpg",
    evChekiBooth: "game_assets/cg_ev_cheki_booth.jpg",
    evReineRock: "game_assets/cg_ev_reine_rock.jpg",
    evBandEncore: "game_assets/cg_ev_band_encore.jpg",
    evUnpluggedCandle: "game_assets/cg_ev_unplugged_candle.jpg",
    evNightEditing: "game_assets/cg_ev_night_editing.jpg",
    evTrainVocal: "game_assets/cg_ev_train_vocal.jpg",
    evSpecialEncore: "game_assets/cg_ev_special_aff_encore.jpg"
  },
  characters: {
    mahiru: {
      id: "mahiru",
      name: "林真昼",
      tag: "NO.01 · 拍切担当",
      styleDesc: "原本是省重点的理科尖子生，心算极快，嘴硬又极怕出错被赶走。",
      avatar: "game_assets/char_mahiru_base.jpg",
      sprites: {
        normal: "game_assets/sprite_mahiru_normal.png",
        shy: "game_assets/sprite_mahiru_shy.png"
      },
      food: 60,
      charm: 85,
      stage: 35,
      social: 80,
      fatigue: 15,
      stress: 68,
      bond: 20,
      affection: 20,
      prefMorning: "m_charm",
      prefAfternoon: "a_cp",
      morningTask: "m_charm",
      afternoonTask: "a_cp",
      capUnlocked: false,
      onDuty: true,
      forcedRest: false
    },
    reine: {
      id: "reine",
      name: "白石零音",
      tag: "NO.02 · 地下主唱",
      styleDesc: "B1 舞台的视觉系主唱，唱功很硬；摘了隐形是五百度近视，进厨房必翻车。",
      avatar: "game_assets/char_reine_base.jpg",
      sprites: {
        normal: "game_assets/sprite_reine_stage.png",
        glasses: "game_assets/sprite_reine_glasses.png"
      },
      food: 18,
      charm: 55,
      stage: 92,
      social: 45,
      fatigue: 10,
      stress: 30,
      bond: 15,
      affection: 15,
      prefMorning: "m_stage",
      prefAfternoon: "a_cp",
      morningTask: "m_stage",
      afternoonTask: "a_cp",
      capUnlocked: false,
      onDuty: true,
      forcedRest: false
    },
    kohaku: {
      id: "kohaku",
      name: "陈琥珀",
      tag: "NO.03 · 主厨兼裁缝",
      styleDesc: "后厨和缝纫机一把抓，每天下午还要去医院给外婆送饭，习惯替别人兜底。",
      avatar: "game_assets/char_kohaku_base.jpg",
      sprites: {
        normal: "game_assets/sprite_kohaku_normal.png",
        shy: "game_assets/sprite_kohaku_shy.png"
      },
      food: 82,
      charm: 75,
      stage: 42,
      social: 68,
      fatigue: 20,
      stress: 15,
      bond: 25,
      affection: 25,
      prefMorning: "m_food",
      prefAfternoon: "a_food",
      morningTask: "m_food",
      afternoonTask: "a_food",
      capUnlocked: false,
      onDuty: true,
      forcedRest: false
    },
    millie: {
      id: "millie",
      name: "苏千禧",
      tag: "NO.04 · 宣发与杂务",
      styleDesc: "常年缩在吧台最里头的帘子后，怕生不敢见客，但画图、剪片和玩梗很有一套。",
      avatar: "game_assets/char_millie_base.jpg",
      sprites: {
        normal: "game_assets/sprite_millie_normal.png",
        happy: "game_assets/sprite_millie_happy.png"
      },
      food: 45,
      charm: 15,
      stage: 25,
      social: 95,
      fatigue: 10,
      stress: 25,
      bond: 20,
      affection: 20,
      prefMorning: "m_craft",
      prefAfternoon: "a_food",
      morningTask: "m_craft",
      afternoonTask: "a_food",
      capUnlocked: false,
      onDuty: true,
      forcedRest: false
    },
    luchen: {
      id: "luchen",
      name: "陆沉",
      tag: "店长 · 前大厂架构师",
      styleDesc: "三十岁裸辞，花积蓄盘下这条后巷里的旧喫茶店。平时话不多，但真出事时顶得住。",
      avatar: "game_assets/char_luchen_base.jpg",
      sprites: {
        normal: "game_assets/sprite_luchen_normal.png"
      }
    }
  },

  tutorialSteps: {
    1: {
      step: "引导 1 / 6 · 早会排班与分工",
      title: "给每位妹妹分别定制【上午培训】和【下午岗位】，再点确认",
      detail: "• 卡片内可直接给每位出勤店员单独分配上午练什么、下午站哪一楼（也可一键按专长推荐排班）。\n• 设为【★休假】的店员当天双状态清零；次日自动恢复出勤。\n• 出勤人数决定客容（4人 108% / 3人 98% / 2人 82% / 1人 55%）；按专长安排额外涨好感。",
      highlightSelector: "#btn-confirm-roster"
    },
    2: {
      step: "引导 2 / 6 · ① 上午备场巡场",
      title: "查看各人培训成果，挑一位妹妹去搭把手（涨好感）",
      detail: "• 上午各人已按你早会定好的分工独立训练并涨属性。\n• 巡场选一位店员互动可额外提升她的【♥ 好感度】并缓解疲劳/压力，选完自动进入午市。",
      highlightSelector: ".op-list"
    },
    3: {
      step: "引导 3 / 6 · ② 下午营业巡场",
      title: "查看各岗位营收拆解，选一位妹妹去支援（涨好感）",
      detail: "• 1F 餐食看各人美食力（稳健、压力 +4%），2F 拍切看各人饭撒力（高收益、压力 +34%）。\n• 选一位店员去帮忙盯场，涨好感并减压，随后进入晚间 B1 演出。",
      highlightSelector: ".op-list"
    },
    4: {
      step: "引导 4 / 6 · ③ 晚间演出",
      title: "安排今晚 B1 舞台的演出形式",
      detail: "• 晚场看【唱跳力】，赚门票钱的同时涨粉丝。\n• 全员乐队场票房最高但耗 24% 体力；状态吃紧时可选不插电慢歌夜回血减压。",
      highlightSelector: ".op-list"
    },
    5: {
      step: "引导 5 / 6 · ④ 打烊后",
      title: "选宣发给明天拉客，或点 ★ 留店减压涨好感看 CG",
      detail: "• 宣发选项：发小红书次日 +28%（微减压）；熬夜剪视频次日 +40%（压力 +8%）。\n• ★ 留店选项：打烊后独处谈心，全员大降 45% 压力、真昼好感 +10 并解锁 CG（次日无流量倍率）。",
      highlightSelector: ".op-list"
    },
    6: {
      step: "引导 6 / 6 · 睡前手机与多轮微信",
      title: "挑一位妹妹进行多轮微信深聊，再点【🌙 关灯睡觉】",
      detail: "• 每晚随剧情刷出 2 组专属微信私聊，每组包含 2 轮对话 × 3 种不同风格回复。\n• 不同选项增加不同【♥ 好感度】与减压量，聊完后关灯睡觉（交租日自动实扣房租）。",
      highlightSelector: "#wx-reply-box"
    }
  },

  calendar: [
    {
      dayIndex: 0,
      weekLabel: "W1 · 周一 (10/07)",
      title: "试营业首日",
      rentGoal: 12000,
      payRent: false,
      specialId: "opening_day",
      shortHint: "★ 试营业首日 · W2 交租 ¥12,000",
      specialHint: "试营业首日：按早会、备场、营业、演出走完一天流程。下一日程 W2 打烊后将实扣首期房租 ¥12,000。"
    },
    {
      dayIndex: 1,
      weekLabel: "W2 · 周六 (10/15)",
      title: "一模出分日 · 《零分次品》",
      rentGoal: 12000,
      payRent: true,
      specialId: "exam_duet",
      shortHint: "💳 本日交租 ¥12,000 · 碎卷活动 & 新歌首演",
      specialHint: "首期房租结算日（打烊后实扣 ¥12,000）：下午开放「碎试卷换半价饮料」，晚上解锁零音与真昼合作的《零分次品》首演。"
    },
    {
      dayIndex: 2,
      weekLabel: "W4 · 周四 (10/24)",
      title: "★ 真昼生日",
      rentGoal: 18000,
      payRent: false,
      specialId: "mahiru_bday",
      shortHint: "★ 生日限定全天活动 · W5 交租 ¥18,000",
      specialHint: "林真昼生日：全天解锁生日限定安排（偷偷布置大厅、手写生日拍立得、打烊后的第二个小蛋糕）。"
    },
    {
      dayIndex: 3,
      weekLabel: "W5 · 周四 (10/31)",
      title: "★ 万圣节夜场",
      rentGoal: 18000,
      payRent: true,
      specialId: "halloween",
      shortHint: "💳 本日交租 ¥18,000 · 万圣变装演出",
      specialHint: "第二期房租结算日（打烊后实扣 ¥18,000）：万圣节当晚 B1 开放变装特别场，千禧也会破例披着床单走出吧台给观众发糖。"
    },
    {
      dayIndex: 4,
      weekLabel: "W6 · 周六 (11/09)",
      title: "★ 台风夜",
      rentGoal: 24000,
      payRent: false,
      specialId: "typhoon_kohaku",
      shortHint: "★ 第二幕：台风倒灌 B1 · W8 交租 ¥24,000",
      specialHint: "台风登陆，雨水倒灌地下室。硬撑的琥珀烧到 39.5 度，店员们也无意间翻出了陆沉的旧病历与合同。"
    },
    {
      dayIndex: 5,
      weekLabel: "W8 · 周四 (11/21)",
      title: "★ 折断的工牌",
      rentGoal: 24000,
      payRent: true,
      specialId: "break_badge",
      shortHint: "💳 本日交租 ¥24,000 · 第三幕暴雨夜访客",
      specialHint: "第三期房租结算日（打烊后实扣 ¥24,000）：真昼的母亲雨夜闯进店里抓人，陆沉当场折断了自己的旧大厂工牌。"
    },
    {
      dayIndex: 6,
      weekLabel: "W11 · 周六 (12/20)",
      title: "★ 谁也不许退场",
      rentGoal: 32000,
      payRent: false,
      specialId: "reine_rebel",
      shortHint: "★ 第四幕：全网直播场 · 跨夜交租 ¥32,000",
      specialHint: "四个人把打算独自顶下违约金的陆沉堵在店里；次日全网直播，零音当场扯掉了强塞的甜美罩衫。下个日程就是最终结算日。"
    },
    {
      dayIndex: 7,
      weekLabel: "W12 · 跨夜 (12/31)",
      title: "★ 跨年夜与露台",
      rentGoal: 32000,
      payRent: true,
      specialId: "new_year_finale",
      shortHint: "💳 最终交租 ¥32,000 · 千人场与个人结局",
      specialHint: "九十天最终结算日（打烊后实扣尾期房租 ¥32,000 并考核千人粉丝目标）：演出落幕后登上三楼露台，进入个人结局。"
    }
  ],

  periodOptions: {
    morning: [
      {
        id: "m_food",
        name: "A. 水吧试做新品",
        chips: [
          { text: "美食 +12", tone: "gold" },
          { text: "疲劳 +10%", tone: "blue" },
          { text: "压力 -4%", tone: "green" },
          { text: "★ 专属CG", tone: "pink" }
        ],
        desc: "琥珀带零音试做新饮品，拉高全队美食力，触发微波炉翻车专属 CG，顺带降 4% 压力。",
        stat: "food",
        gain: 12,
        fatigue: 10,
        stress: -4,
        storyKey: "train_microwave"
      },
      {
        id: "m_stage",
        name: "B. B1 声乐合练",
        chips: [
          { text: "唱跳 +12", tone: "gold" },
          { text: "疲劳 +14%", tone: "blue" },
          { text: "压力 +4%", tone: "pink" }
        ],
        desc: "零音带真昼抠节拍和换气点，大幅提升全队唱跳力，高强度排练会微涨 4% 压力。",
        stat: "stage",
        gain: 12,
        fatigue: 14,
        stress: 4,
        storyKey: "train_breath"
      },
      {
        id: "m_charm",
        name: "C. 2F 镜头对练",
        chips: [
          { text: "饭撒 +12", tone: "gold" },
          { text: "疲劳 +8%", tone: "blue" }
        ],
        desc: "真昼教千禧怎么躲在掌机后头自然看镜头，提升饭撒力，节奏轻松不攒压力。",
        stat: "charm",
        gain: 12,
        fatigue: 8,
        stress: 0,
        storyKey: "train_cheki"
      },
      {
        id: "m_craft",
        name: "D. 改宽松演出服",
        chips: [
          { text: "社媒 +10", tone: "gold" },
          { text: "压力 -12%", tone: "green" },
          { text: "疲劳 +6%", tone: "blue" }
        ],
        desc: "琥珀帮真昼把勒胃的腰线暗褶放宽半寸，提升社媒表现，全员压力 -12%。",
        stat: "social",
        gain: 10,
        fatigue: 6,
        stress: -12,
        storyKey: "train_dress"
      },
      {
        id: "m_bday_prep",
        specialFor: "mahiru_bday",
        name: "★ 偷偷布置生日角",
        chips: [
          { text: "饭撒 +15", tone: "gold" },
          { text: "压力 -15%", tone: "green" },
          { text: "★ 生日限定", tone: "pink" }
        ],
        desc: "趁真昼出去买草莓，大家在店里挂气球装灯带，全员压力 -15%。",
        stat: "charm",
        gain: 15,
        fatigue: 6,
        stress: -15,
        storyKey: "special_bday_morning"
      }
    ],

    afternoon: [
      {
        id: "a_food",
        name: "A. 1F 餐食与招牌特调",
        chips: [
          { text: "基准 ¥3,100", tone: "gold" },
          { text: "看美食力", tone: "purple" },
          { text: "压力 +4%", tone: "green" }
        ],
        desc: "主推蛋包饭和特调饮品，按美食力稳健结算。耗 12% 体力，压力只微涨 4%。",
        stat: "food",
        baseMoney: 3100,
        fatigue: 12,
        stress: 4,
        storyKey: "af_omurice"
      },
      {
        id: "a_cheki",
        name: "B. 2F 单人拍切加场",
        chips: [
          { text: "基准 ¥4,800", tone: "gold" },
          { text: "看饭撒力", tone: "purple" },
          { text: "压力 +34%", tone: "pink" }
        ],
        desc: "凑房租最快的办法，按饭撒力高倍率结算，但连轴假笑营业会让压力大涨 34%。",
        stat: "charm",
        baseMoney: 4800,
        fatigue: 12,
        stress: 34,
        storyKey: "af_cheki_rush"
      },
      {
        id: "a_cp",
        name: "C. 双人合影特典",
        chips: [
          { text: "基准 ¥4,000", tone: "gold" },
          { text: "压力 +16%", tone: "pink" },
          { text: "风险折中", tone: "green" }
        ],
        desc: "真昼和零音搭档接合影，两个人互相分担气氛，收入与压力都比较均衡。",
        stat: "charm",
        baseMoney: 4000,
        fatigue: 10,
        stress: 16,
        storyKey: "af_cp_cheki"
      },
      {
        id: "a_exam",
        specialFor: "exam_duet",
        name: "★ 碎试卷换半价草莓奶",
        chips: [
          { text: "基准 ¥5,200", tone: "gold" },
          { text: "压力 -12%", tone: "green" },
          { text: "★ 一模限定", tone: "pink" }
        ],
        desc: "门口摆上碎纸机，学生带考砸的卷子来碎掉就半价，人气爆棚且全员减压 12%。",
        stat: "charm",
        baseMoney: 5200,
        fatigue: 10,
        stress: -12,
        storyKey: "special_exam_shred"
      },
      {
        id: "a_bday_cheki",
        specialFor: "mahiru_bday",
        name: "★ 真昼生日手写拍立得",
        chips: [
          { text: "基准 ¥6,600", tone: "gold" },
          { text: "压力 -8%", tone: "green" },
          { text: "★ 生日限定", tone: "pink" }
        ],
        desc: "生日限定场，熟客排到楼梯口，真昼破例用右手一笔一划写满背面寄语。",
        stat: "charm",
        baseMoney: 6600,
        fatigue: 12,
        stress: -8,
        storyKey: "special_bday_afternoon"
      }
    ],

    evening: [
      {
        id: "e_solo",
        name: "A. 零音摇滚专场",
        chips: [
          { text: "基准 ¥3,900", tone: "gold" },
          { text: "看唱跳力", tone: "purple" },
          { text: "疲劳 +16%", tone: "blue" },
          { text: "压力 +10%", tone: "pink" }
        ],
        desc: "零音扛主唱，其余人看吧台卖酒水。按唱跳力结算票房和新增粉丝，节奏偏紧凑。",
        stat: "stage",
        baseMoney: 3900,
        fatigue: 16,
        stress: 10,
        storyKey: "ev_reine_solo"
      },
      {
        id: "e_full_band",
        name: "B. 全员乐队场",
        chips: [
          { text: "基准 ¥5,400", tone: "gold" },
          { text: "疲劳 +24%", tone: "blue" },
          { text: "压力 -6%", tone: "green" }
        ],
        desc: "四个人一起上台，票房和涨粉最可观。消耗 24% 体力，演完能小幅释放 6% 压力。",
        stat: "stage",
        baseMoney: 5400,
        fatigue: 24,
        stress: -6,
        storyKey: "ev_full_live"
      },
      {
        id: "e_unplugged",
        name: "C. 不插电慢歌夜",
        chips: [
          { text: "基准 ¥3,300", tone: "gold" },
          { text: "疲劳 +8%", tone: "blue" },
          { text: "压力 -15%", tone: "green" }
        ],
        desc: "搬高脚凳坐着弹木吉他，消耗最低且大降 15% 压力，适合连轴转之后稳住状态。",
        stat: "stage",
        baseMoney: 3300,
        fatigue: 8,
        stress: -15,
        storyKey: "ev_unplugged"
      },
      {
        id: "e_zero_debut",
        specialFor: "exam_duet",
        name: "★ 首演《零分次品》",
        chips: [
          { text: "基准 ¥6,400", tone: "gold" },
          { text: "压力 -18%", tone: "green" },
          { text: "★ 高潮CG", tone: "pink" }
        ],
        desc: "零音把真昼备忘录里的字谱成了新歌，两人同台首演，解锁专属舞台 CG。",
        stat: "stage",
        baseMoney: 6400,
        fatigue: 18,
        stress: -18,
        storyKey: "act1_climax_duet"
      },
      {
        id: "e_halloween",
        specialFor: "halloween",
        name: "★ 万圣节变装专场",
        chips: [
          { text: "基准 ¥7,200", tone: "gold" },
          { text: "压力 -12%", tone: "green" },
          { text: "★ 万圣限定", tone: "pink" }
        ],
        desc: "万圣夜特别演出，千禧披着床单发糖，全场气氛拉满。",
        stat: "stage",
        baseMoney: 7200,
        fatigue: 18,
        stress: -12,
        storyKey: "special_halloween_live"
      }
    ],

    night: [
      {
        id: "n_rain_stay",
        name: "★ 21:30 留店：雨夜吧台",
        chips: [
          { text: "全员压力 -45%", tone: "green" },
          { text: "次日无倍率", tone: "blue" },
          { text: "★ 专属CG", tone: "pink" }
        ],
        desc: "打烊后留下来陪真昼收拾账本、喝杯热草莓奶，全员降 45% 压力并解锁雨夜 CG（今晚不发宣发，明天无流量加成）。",
        buffNext: 1.0,
        stressDelta: -45,
        storyKey: "stay_mahiru_rain"
      },
      {
        id: "n_red",
        name: "A. 发小红书图文",
        chips: [
          { text: "次日 +28%", tone: "gold" },
          { text: "压力 -5%", tone: "green" }
        ],
        desc: "整理今天的特调和穿搭照片发出去，明天营业收益提升 28%，顺带微降 5% 压力。",
        buffNext: 1.28,
        stressDelta: -5,
        storyKey: "night_red_interaction"
      },
      {
        id: "n_video",
        name: "B. 熬夜剪演出切片",
        chips: [
          { text: "次日 +40%", tone: "gold" },
          { text: "压力 +8%", tone: "pink" }
        ],
        desc: "千禧熬夜剪 B1 副歌切片传同城，明天收益大涨 40%，但连轴加班会让全员多攒 8% 压力。",
        buffNext: 1.4,
        stressDelta: 8,
        storyKey: "night_wx_group"
      },
      {
        id: "n_bday_cake",
        specialFor: "mahiru_bday",
        name: "★ 22:30 留店：第二个小蛋糕",
        chips: [
          { text: "全员压力 -60%", tone: "green" },
          { text: "次日 +20%", tone: "gold" },
          { text: "★ 生日CG", tone: "pink" }
        ],
        desc: "人群散场后，把刮掉厚奶油的草莓方盒和备用钥匙交给真昼，解锁生日专属 CG，全员大降 60% 压力。",
        buffNext: 1.2,
        stressDelta: -60,
        storyKey: "stay_mahiru_bday"
      }
    ]
  }
};
