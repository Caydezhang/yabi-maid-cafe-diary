// 经营演出随机事件池 + 好感度解锁特殊演出（共 40+ 段不重复小剧场 & 专属插画）
// 每个选项包含多段随机小剧情（优先抽取未看过的），并在达到指定好感度后自动解锁金色「★ 好感特殊演出」
window.GAME_EVENTS = {
  // ==================== ① 上午备场训练 ====================
  m_food: [
    {
      id: "ev_m_food_1",
      title: "微波炉奶油灾变",
      cg: "microwave",
      loc: "1F 水吧 · 试做翻车",
      lines: [
        {
          cg: "microwave",
          speaker: "白石零音",
          text: "“我照着小红书教程按的高火三分钟，谁知道奶油盒不能连盖子一起转……”"
        },
        {
          cg: "microwave",
          speaker: "陈琥珀",
          text: "“零音大小姐，求你以后离水吧两米远！来来来老板，拿抹布救火，这锅半成品草莓酱居然还能抢救一下！”"
        },
        {
          cg: "microwave",
          speaker: "旁白",
          text: "折腾完半小时，水吧飘出一股奇异的焦糖奶香——误打误撞试出了今天午市最卖座的「焦糖草莓热奶」。"
        }
      ]
    },
    {
      id: "ev_m_food_2",
      title: "隐藏菜单盲测会",
      cg: "evOmuriceSpell",
      loc: "1F 后厨 · 盲测新品",
      lines: [
        {
          cg: "evOmuriceSpell",
          speaker: "陈琥珀",
          text: "“今天试了个厚蛋烧配辣番茄酱，老板你先闭眼尝一口，不许客气，不好吃直接打回去！”"
        },
        {
          cg: "evOmuriceSpell",
          speaker: "苏千禧",
          text: "“（举着手机贴脸拍）别动别动，老板皱眉那半秒特写我剪进探店视频里肯定有梗。”",
          choices: [
            {
              label: "“蛋够嫩，但辣度再降一档，女生更好入口。”",
              primary: true,
              affection: { kohaku: 3 },
              nextLine: 2
            },
            {
              label: "“挺带劲的，给千禧也盛一勺，看她辣不辣。”",
              affection: { kohaku: 2, millie: 2 },
              nextLine: 3
            }
          ]
        },
        {
          cg: "evOmuriceSpell",
          speaker: "陈琥珀",
          text: "“收到！果然还是老板嘴刁，降一档辣度加点芝士碎，午市直接上黑板写今日限定！”",
          nextLine: 4
        },
        {
          cg: "evOmuriceSpell",
          speaker: "苏千禧",
          text: "“咳咳咳——太辣了！！救命谁给我递盒冰牛奶！！……不过好香，再给我挖半勺。”",
          nextLine: 4
        },
        {
          cg: "evOmuriceSpell",
          speaker: "旁白",
          text: "新品定稿，还没开门就已经把门口路过的两个写字楼白领馋得探头问几点营业。"
        }
      ]
    },
    {
      id: "ev_m_food_aff",
      title: "只留给店长的溏心蛋",
      cg: "dateKohakuKitchen",
      reqAff: { cid: "kohaku", min: 30 },
      bonus: { stress: -10, affection: { kohaku: 3 } },
      loc: "★ 好感特殊演出 · 1F 晨间后厨",
      lines: [
        {
          cg: "dateKohakuKitchen",
          speaker: "陈琥珀",
          text: "“嘘，别叫真昼她们看见。刚才煎蛋的时候手顺，多给你煎了个刚好流心的太阳蛋，配热美式正好。”"
        },
        {
          cg: "dateKohakuKitchen",
          speaker: "陈琥珀",
          text: "“你每天比谁来得都早，空腹喝黑咖啡胃要抗议的。赶紧趁热吃，吃完我再把早班食材端出去。”"
        },
        {
          cg: "dateKohakuKitchen",
          speaker: "旁白",
          text: "（★ 好感特殊演出触发：全员状态放松，压力额外 -10%，陈琥珀好感 +3）"
        }
      ]
    }
  ],

  m_stage: [
    {
      id: "ev_m_stage_1",
      title: "B1 换气点魔鬼特训",
      cg: "evTrainVocal",
      loc: "B1 舞台 · 上午声乐合练",
      lines: [
        {
          cg: "evTrainVocal",
          speaker: "白石零音",
          text: "“停！副歌第三拍那儿气太短了，真昼你老憋着一口气冲高音，唱完两首嗓子就哑。”"
        },
        {
          cg: "evTrainVocal",
          speaker: "林真昼",
          text: "“呜……我看着谱子算拍子反而更紧张了嘛！零音姐你示范那遍听着好轻松啊……”"
        },
        {
          cg: "evTrainVocal",
          speaker: "旁白",
          text: "零音摘了眼镜叹口气，把节拍器调慢二十拍带着她逐字拆。练完三遍，真昼的高音居然稳了不少。"
        }
      ]
    },
    {
      id: "ev_m_stage_2",
      title: "音箱底噪排查战",
      bg: "liveB1",
      loc: "B1 调音台 · 晨间试音",
      lines: [
        {
          bg: "liveB1",
          sprites: ["reine:glasses", "millie:normal"],
          speaking: 0,
          speaker: "白石零音",
          text: "“喂，左侧返听音箱滋滋响，昨晚谁把奶茶放功放旁边了？”"
        },
        {
          bg: "liveB1",
          sprites: ["reine:glasses", "millie:happy"],
          speaking: 1,
          speaker: "苏千禧",
          text: "“不是奶茶！是插线板地线松了。老板借我一下螺丝刀，三分钟搞定，顺便还能把灯控同步调亮两档。”"
        },
        {
          bg: "liveB1",
          sprites: ["luchen:normal", "reine:glasses"],
          speaking: 1,
          speaker: "白石零音",
          text: "“……行啊千禧，今晚演出给你留个打碟特写镜头。”"
        }
      ]
    },
    {
      id: "ev_m_stage_aff",
      title: "戴眼镜的独唱试音",
      cg: "evTrainVocal",
      reqAff: { cid: "reine", min: 30 },
      bonus: { fans: 15, affection: { reine: 3 } },
      loc: "★ 好感特殊演出 · B1 清晨试音",
      lines: [
        {
          cg: "evTrainVocal",
          speaker: "白石零音",
          text: "“门没锁？……算了，既然你都听见了，就坐第一排帮我听听这段新编的前奏行不行。”"
        },
        {
          cg: "evTrainVocal",
          speaker: "白石零音",
          text: "“平时舞台上太吵，我都听不清自己真声。也就早上店里安静、你又在台下坐着，唱起来还挺顺。”"
        },
        {
          cg: "evTrainVocal",
          speaker: "旁白",
          text: "（★ 好感特殊演出触发：排练默契大增，白石零音好感 +3，口碑发酵粉丝 +15）"
        }
      ]
    }
  ],

  m_charm: [
    {
      id: "ev_m_charm_1",
      title: "猫爪姿势教学班",
      cg: "evChekiBooth",
      loc: "2F 拍切间 · 镜头对练",
      lines: [
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“千禧你看，相机举高十五度，下巴微收，手比猫爪的时候别僵着——就像这样，咔嚓！”"
        },
        {
          cg: "evChekiBooth",
          speaker: "苏千禧",
          text: "“唔……真昼姐你笑起来好自然，我一对镜头就想把脸埋进耳机里……要不我拿掌机挡半张脸算人设？”"
        },
        {
          cg: "evChekiBooth",
          speaker: "旁白",
          text: "结果拍出来的那张半遮脸赛博酷妹拍立得意外好看，真昼当场宣布把这招列入 2F 隐藏姿势。"
        }
      ]
    },
    {
      id: "ev_m_charm_2",
      title: "涂鸦笔试色大会",
      cg: "evChekiBooth",
      loc: "2F 化妆台 · 拍立得备料",
      lines: [
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“老板你看，新买的金粉丙烯笔干得快还不糊手！来，借你手背试一笔——哎呀画成一只歪嘴猫了。”"
        },
        {
          cg: "evChekiBooth",
          speaker: "陆沉",
          text: "“这下好了，今天我端咖啡出去，全店客人都知道我手背上有个限定款涂鸦。”"
        },
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“……不许洗掉！这可是店长专属签名版，别人加五十块我都不给画的！”"
        }
      ]
    },
    {
      id: "ev_m_charm_aff",
      title: "试拍的第一张双人切",
      cg: "evChekiBooth",
      reqAff: { cid: "mahiru", min: 30 },
      bonus: { money: 400, affection: { mahiru: 4 } },
      loc: "★ 好感特殊演出 · 2F 独家试拍",
      lines: [
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“新相纸装好了，第一张得测曝光……店长你别站门口发呆，过来蹲一下嘛，一个人测不准双人构图！”"
        },
        {
          cg: "evChekiBooth",
          speaker: "旁白",
          text: "快门闪光亮起，相纸吐出来慢慢显影——真昼偷偷往我这边偏了一点脑袋，比了个很小的剪刀手。她红着脸把相纸塞进自己围裙内袋：“这张废片，我替你保管了。”"
        },
        {
          cg: "evChekiBooth",
          speaker: "旁白",
          text: "（★ 好感特殊演出触发：林真昼状态极佳，好感 +4，今日拍切打赏额外 +¥400）"
        }
      ]
    }
  ],

  m_craft: [
    {
      id: "ev_m_craft_1",
      title: "半寸暗褶拯救计划",
      bg: "cafe1f",
      loc: "1F 裁缝角 · 改演出服",
      lines: [
        {
          bg: "cafe1f",
          sprites: ["kohaku:normal", "mahiru:shy"],
          speaking: 0,
          speaker: "陈琥珀",
          text: "“来真昼吸口气——我就说这批裙子腰线太紧了，难怪你午市连站两小时老胃疼！我给你暗褶放宽半寸，外头根本看不出来。”"
        },
        {
          bg: "cafe1f",
          sprites: ["kohaku:normal", "mahiru:shy"],
          speaking: 1,
          speaker: "林真昼",
          text: "“真的舒服多了……谢谢琥珀姐，我差点以为是我最近草莓奶喝多长胖了。”"
        },
        {
          bg: "cafe1f",
          sprites: ["kohaku:shy", "luchen:normal"],
          speaking: 0,
          speaker: "陈琥珀",
          text: "“长点肉才好呢！老板你说是吧，咱们店又不是模特公司，穿得自在笑起来才好看。”"
        }
      ]
    },
    {
      id: "ev_m_craft_2",
      title: "猫耳耳机改灯珠",
      cg: "evNightEditing",
      loc: "1F 吧台 · 道具改造",
      lines: [
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“老板你看，我把淘宝十块钱的灯带焊到旧猫耳上了，还能跟着 B1 音乐节奏闪！就是刚才烫了一下手指头。”"
        },
        {
          cg: "evNightEditing",
          speaker: "陆沉",
          text: "“创可贴贴上。这改装手艺可以啊，回头直接挂店里当拍照道具，小红书肯定有人问链接。”"
        },
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“嘿嘿，独家非卖品！不过老板你要是戴着拍一张营业照，我今天就给你多剪两条爆款。”"
        }
      ]
    }
  ],

  // ==================== ② 下午午市经营 ====================
  a_food: [
    {
      id: "ev_a_food_1",
      title: "番茄酱施法翻车记",
      cg: "evOmuriceSpell",
      loc: "1F 午市 · 招牌蛋包饭",
      lines: [
        {
          cg: "evOmuriceSpell",
          speaker: "陈琥珀",
          text: "“欢迎光临 404！今天这盘蛋包饭是刚出锅的流心款，我给你画一只店长同款冷面黑猫——哎哟番茄酱挤猛了一点，变成胖橘了！”"
        },
        {
          cg: "evOmuriceSpell",
          speaker: "旁白",
          text: "那桌刚考完试的女大学生笑得前仰后合，举着手机连拍七八张发朋友圈，顺手又加点了两杯特调草莓奶。"
        },
        {
          cg: "evOmuriceSpell",
          speaker: "苏千禧",
          text: "“琥珀姐，你这只胖橘已经被客人刷上同城热帖了，门口又排进来三桌要同款画猫蛋包饭！”"
        }
      ]
    },
    {
      id: "ev_a_food_2",
      title: "写字楼打工人避难所",
      bg: "cafe1f",
      loc: "1F 午市 · 下午茶高峰",
      lines: [
        {
          bg: "cafe1f",
          sprites: ["luchen:normal", "kohaku:normal"],
          speaking: 1,
          speaker: "陈琥珀",
          text: "“靠窗那桌西装哥连着三天翘下午茶来咱这儿改 PPT 了，说是听着零音在楼下试音反而有灵感。”"
        },
        {
          bg: "cafe1f",
          sprites: ["luchen:normal", "kohaku:shy"],
          speaking: 0,
          speaker: "陆沉",
          text: "“给他多送一小碟曲奇吧。以前我在大厂写方案写吐的时候，也最想找个没人催命的角落喘口气。”",
          choices: [
            {
              label: "顺手帮他把角落插座拉出来，免得电脑断电",
              primary: true,
              affection: { kohaku: 2, millie: 2 },
              nextLine: 2
            },
            {
              label: "让千禧把免费 Wi-Fi 密码改成「今天不加班」",
              affection: { millie: 3 },
              nextLine: 3
            }
          ]
        },
        {
          bg: "cafe1f",
          sprites: ["kohaku:shy", "luchen:normal"],
          speaking: 0,
          speaker: "旁白",
          text: "那位白领走的时候一口气充了张五百块会员卡，说下周要把整个部门拉过来团建。",
          nextLine: 4
        },
        {
          bg: "cafe1f",
          sprites: ["millie:happy", "luchen:normal"],
          speaking: 0,
          speaker: "旁白",
          text: "白领小哥连上 Wi-Fi 瞬间笑出声，拍照发到公司大群里，下午直接多了四波好奇探店的上班族。",
          nextLine: 4
        },
        {
          bg: "cafe1f",
          sprites: ["kohaku:normal", "luchen:normal"],
          speaking: 0,
          speaker: "陈琥珀",
          text: "“老板这招绝了，1F 翻台率比昨天又涨了一截，后厨忙得挺有劲！”"
        }
      ]
    },
    {
      id: "ev_a_food_3",
      title: "探店博主突击测评",
      cg: "evOmuriceSpell",
      loc: "1F 午市 · 探店打卡",
      lines: [
        {
          cg: "evOmuriceSpell",
          speaker: "苏千禧",
          text: "“紧急情报！门口刚进来个带稳定器的十万粉探店 Up 主，说要盲测后巷女仆喫茶到底是不是智商税！”"
        },
        {
          cg: "evOmuriceSpell",
          speaker: "陈琥珀",
          text: "“怕啥呀，我这就现打新鲜草莓果泥配现煎厚蛋。等他咬下第一口，看他还敢不敢说咱是预制菜！”"
        },
        {
          cg: "evOmuriceSpell",
          speaker: "旁白",
          text: "十分钟后，那位 Up 主对着镜头竖起大拇指连夸三句“比连锁店实在”，走前还顺带买了两张晚上 B1 的演出票。"
        }
      ]
    },
    {
      id: "ev_a_food_aff",
      title: "厨娘与店长的双人特调",
      cg: "evOmuriceSpell",
      reqAff: { cid: "kohaku", min: 35 },
      bonus: { money: 700, fans: 15, affection: { kohaku: 3 } },
      loc: "★ 好感特殊演出 · 1F 默契配合",
      lines: [
        {
          cg: "evOmuriceSpell",
          speaker: "陈琥珀",
          text: "“老板，单子爆了！你帮我打奶泡拉花，我专攻铁板和炒饭，咱们俩分工配合试试！”"
        },
        {
          cg: "evOmuriceSpell",
          speaker: "旁白",
          text: "不用多说一句话，递杯、撒粉、装盘严丝合缝，吧台前的老客看得直拍手：“老板跟琥珀姐配合得跟开了十年夫妻店似的！”"
        },
        {
          cg: "evOmuriceSpell",
          speaker: "陈琥珀",
          text: "“咳、什么夫妻店啊乱讲！……不过跟老板搭班确实顺手。今天加餐小费赚翻了！”\n（★ 好感特殊演出：额外创收 +¥700，粉丝 +15，陈琥珀好感 +3）"
        }
      ]
    }
  ],

  a_cheki: [
    {
      id: "ev_a_cheki_1",
      title: "歪嘴猫限定返场",
      cg: "evChekiBooth",
      loc: "2F 拍切间 · 人气爆棚",
      lines: [
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“欢迎来到二楼——诶，你点名要我画那只‘歪嘴抽筋猫’？谁把这梗传出去的啊！！”"
        },
        {
          cg: "evChekiBooth",
          speaker: "旁白",
          text: "排队的小姑娘们纷纷举手表示“小红书刷到的，就想要真昼亲手画的抽象猫”。真昼耳根通红，却还是认认真真给每一张背面都画了独一无二的小表情。"
        },
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“……虽然有点丢人，但大家拿到拍立得笑得好开心。相纸又快用完一盒了，店长快帮我补货！”"
        }
      ]
    },
    {
      id: "ev_a_cheki_2",
      title: "社恐客人的破冰五秒",
      cg: "evChekiBooth",
      loc: "2F 拍切间 · 温柔营业",
      lines: [
        {
          cg: "evChekiBooth",
          speaker: "旁白",
          text: "轮到一个第一次来女仆喫茶的戴眼镜男生，紧张得手都不知道往哪儿放，连比耶都在发抖。"
        },
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“别紧张嘛，我第一次站在镜头前比你还僵硬。来，你只要举着这块‘今天也活着’的牌子就行，表情交给我来撑场子！三、二、一——”"
        },
        {
          cg: "evChekiBooth",
          speaker: "旁白",
          text: "拍完他拿着真昼写满加油寄语的拍立得连声道谢，临走前在门口留言板上认真写了一整段长评。"
        }
      ]
    },
    {
      id: "ev_a_cheki_3",
      title: "缠人怪客风波",
      bg: "cheki2f",
      loc: "2F 拍切间 · 店长救场",
      lines: [
        {
          bg: "cheki2f",
          sprites: ["mahiru:shy", "luchen:normal"],
          speaking: 0,
          speaker: "旁白",
          text: "一个喝了点酒的男客非要超时拉着真昼合影，真昼嘴角维持着礼貌弧度，握着相机的手指已经泛白。"
        },
        {
          bg: "cheki2f",
          sprites: ["luchen:normal", "mahiru:shy"],
          speaking: 0,
          speaker: "陆沉",
          text: "“不好意思先生，二楼计时到了，后面还有七位客人排队。要是想续聊，我请您下楼喝杯醒酒冰水。”",
          choices: [
            {
              label: "礼貌但强硬地把对方请下楼，给真昼换杯热奶",
              primary: true,
              affection: { mahiru: 4 },
              nextLine: 2
            },
            {
              label: "让零音提着吉他盒在楼梯口“路过”镇场",
              affection: { mahiru: 3, reine: 2 },
              nextLine: 3
            }
          ]
        },
        {
          bg: "cheki2f",
          sprites: ["mahiru:shy", "luchen:normal"],
          speaking: 0,
          speaker: "林真昼",
          text: "“……还好你上来得快。以前在别家打工遇到这种人只能自己忍着，在 404 好像真的不用怕。”",
          nextLine: 4
        },
        {
          bg: "cheki2f",
          sprites: ["reine:normal", "mahiru:shy"],
          speaking: 0,
          speaker: "白石零音",
          text: "“啧，那家伙看我一眼自己就溜下楼了。真昼你歇五分钟，我替你顶两张。”",
          nextLine: 4
        },
        {
          bg: "cheki2f",
          sprites: ["mahiru:normal", "luchen:normal"],
          speaking: 0,
          speaker: "旁白",
          text: "小插曲顺利化解，后排熟客反而更认可 404 的规矩，下午加拍单一路排到关门。"
        }
      ]
    },
    {
      id: "ev_a_cheki_aff",
      title: "只画给你的隐藏彩蛋切",
      cg: "evChekiBooth",
      reqAff: { cid: "mahiru", min: 40 },
      bonus: { money: 850, fans: 20, affection: { mahiru: 4 } },
      loc: "★ 好感特殊演出 · 2F 王牌状态",
      lines: [
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“今天手感特别顺！客人夸我画得比上周更灵动了——才不是因为看到店长在楼梯口盯着我就安心了呢！”"
        },
        {
          cg: "evChekiBooth",
          speaker: "旁白",
          text: "最后一张收官相纸拍完，她趁人群散去悄悄塞给我一张藏在桌底的涂鸦切，背面用极小的字写着：「店长今天也辛苦啦，记得吃晚饭」。"
        },
        {
          cg: "evChekiBooth",
          speaker: "旁白",
          text: "（★ 好感特殊演出触发：二楼口碑爆棚，额外创收 +¥850，粉丝 +20，林真昼好感 +4）"
        }
      ]
    }
  ],

  a_cp: [
    {
      id: "ev_a_cp_1",
      title: "反差萌双人营业",
      cg: "duetZero",
      loc: "2F 拍切间 · 双人合影特典",
      lines: [
        {
          cg: "duetZero",
          speaker: "白石零音",
          text: "“先说好，我不比爱心也不喊萌萌哒，我就负责在旁边臭脸当背景板。”"
        },
        {
          cg: "duetZero",
          speaker: "林真昼",
          text: "“没关系！你越冷酷，跟我比耶的反差就越强——哇你看客人眼睛都亮了，一连要拍三张！”"
        },
        {
          cg: "duetZero",
          speaker: "旁白",
          text: "一冷一甜的奇妙组合意外成了二楼最火的 CP 特典，两人互相接梗分摊气氛，一整下午居然谁也没喊累。"
        }
      ]
    },
    {
      id: "ev_a_cp_2",
      title: "眼镜娘零音意外爆火",
      cg: "evChekiBooth",
      loc: "2F 拍切间 · 眼镜限定场",
      lines: [
        {
          cg: "evChekiBooth",
          speaker: "白石零音",
          text: "“隐形眼镜刚才干得难受，我戴框架镜拍两张行不行？丑死了别嫌弃啊。”"
        },
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“哪丑了！刚才前排两个女粉看到你戴银边眼镜差点当场尖叫，说这是限定知性酷姐皮肤，已经开始加单了！”"
        },
        {
          cg: "evChekiBooth",
          speaker: "白石零音",
          text: "“……这届客人的审美真是搞不懂。行吧，那今晚下班多卖十张顺便把琴弦钱赚回来。”"
        }
      ]
    },
    {
      id: "ev_a_cp_aff",
      title: "四格连拍幕后花絮",
      cg: "evSpecialEncore",
      reqTeamAff: 110,
      bonus: { money: 900, fans: 25 },
      loc: "★ 团队好感特殊演出 · 2F 满员特典",
      lines: [
        {
          cg: "evSpecialEncore",
          speaker: "陈琥珀",
          text: "“午市快收摊前正好四个人都在二楼，干脆拉老板一起拍张 404 全员合照贴在楼梯口墙上吧！”"
        },
        {
          cg: "evSpecialEncore",
          speaker: "苏千禧",
          text: "“倒计时三秒——真昼别挤我耳机、零音姐笑一下嘛！咔嚓！绝了，这张发小红书点赞肯定破千！”"
        },
        {
          cg: "evSpecialEncore",
          speaker: "旁白",
          text: "（★ 团队羁绊特殊演出触发：全员默契升温，额外收益 +¥900，粉丝 +25）"
        }
      ]
    }
  ],

  // ==================== ③ 晚间 B1 演出 ====================
  e_solo: [
    {
      id: "ev_e_solo_1",
      title: "紫红追光下的嘶吼",
      cg: "evReineRock",
      loc: "B1 Livehouse · 零音摇滚专场",
      lines: [
        {
          cg: "evReineRock",
          speaker: "白石零音",
          text: "“楼上那些装乖的规矩到这儿为止——晚上好，这里是地下 404！把手机收起来，听鼓点！”"
        },
        {
          cg: "evReineRock",
          speaker: "旁白",
          text: "失真吉他的音墙瞬间轰开整间地下室，零音握着立麦甩开黑长发，一开口就把前排所有人的情绪直接点燃。"
        },
        {
          cg: "evReineRock",
          speaker: "白石零音",
          text: "“（散场后递来擦汗毛巾）今晚前排来了好几个新面孔，一直在跟着甩荧光棒。酒吧台那边的酒水应该卖爆了吧？”"
        }
      ]
    },
    {
      id: "ev_e_solo_2",
      title: "断弦即兴清唱安可",
      cg: "evReineRock",
      loc: "B1 Livehouse · 突发救场",
      lines: [
        {
          cg: "evReineRock",
          speaker: "旁白",
          text: "唱到高潮段落，伴奏音箱的音频线忽然咯噔一声断了响，台下顿时一阵骚动。"
        },
        {
          cg: "evReineRock",
          speaker: "白石零音",
          text: "“设备老毛病犯了——那正好，不用伴奏，全体打拍子！一、二、三、走！”"
        },
        {
          cg: "evReineRock",
          speaker: "旁白",
          text: "全场几十号人齐刷刷拍手打节拍，零音硬是靠纯人声把整段副歌飙到顶，演完欢呼声差点掀翻地下室天花板。"
        }
      ]
    },
    {
      id: "ev_e_solo_3",
      title: "老乐迷的安利现场",
      cg: "evReineRock",
      loc: "B1 Livehouse · 口碑爆发",
      lines: [
        {
          cg: "evReineRock",
          speaker: "苏千禧",
          text: "“老板，后排那个穿乐队 T 恤的大哥刚才一直在录直拍，还问我零音姐以前是不是在地下圈唱过！”"
        },
        {
          cg: "evReineRock",
          speaker: "白石零音",
          text: "“（下台拧开冰水）管他以前在哪唱的，现在我在 404 唱。把咱们的演出排期二维码贴他脑门上，下周带朋友再来。”"
        },
        {
          cg: "evReineRock",
          speaker: "旁白",
          text: "散场时门口排起了一小队买周边贴纸和打听下场演出的乐迷，B1 的名号开始在圈子里传开了。"
        }
      ]
    },
    {
      id: "ev_e_solo_aff",
      title: "唱给调音台的眼神",
      cg: "evReineRock",
      reqAff: { cid: "reine", min: 40 },
      bonus: { money: 950, fans: 35, affection: { reine: 4 } },
      loc: "★ 好感特殊演出 · B1 巅峰专场",
      lines: [
        {
          cg: "evReineRock",
          speaker: "白石零音",
          text: "“下一首是新加的安可曲。送给今晚台下所有没认命的家伙——还有后头调音台那个总怕我嗓子哑的老好人。”"
        },
        {
          cg: "evReineRock",
          speaker: "旁白",
          text: "紫红追光打在她眼角，她隔着整片挥舞的荧光棒朝我抬了抬下巴。那一晚的副歌稳得像录音室母带，散场后整条后巷还在回荡尖叫声。"
        },
        {
          cg: "evReineRock",
          speaker: "旁白",
          text: "（★ 好感特殊演出触发：口碑狂飙！额外票房 +¥950，粉丝 +35，白石零音好感 +4）"
        }
      ]
    }
  ],

  e_full_band: [
    {
      id: "ev_e_band_1",
      title: "四重奏星海安可",
      cg: "evBandEncore",
      loc: "B1 Livehouse · 全员乐队场",
      lines: [
        {
          cg: "evBandEncore",
          speaker: "白石零音",
          text: "“右边电吉他林真昼、左边贝斯陈琥珀、后面打碟控光苏千禧——今晚 404 全员都在这儿了，别留遗憾！”"
        },
        {
          cg: "evBandEncore",
          speaker: "林真昼",
          text: "“大家一起举手——！哇，从台上往下看荧光棒好像一片海啊，我手心都在冒汗，可是好开心！！”"
        },
        {
          cg: "evBandEncore",
          speaker: "旁白",
          text: "金色的彩带随着最后一个和弦飘落下来，四个平时在后台拌嘴的姑娘在追光下相视一笑，整场演出一气呵成。"
        }
      ]
    },
    {
      id: "ev_e_band_2",
      title: "千禧灯光暴走变神级现场",
      cg: "evBandEncore",
      loc: "B1 Livehouse · 赛博电音编排",
      lines: [
        {
          cg: "evBandEncore",
          speaker: "苏千禧",
          text: "“完蛋，刚才手滑按成霓虹频闪模式了……不对，这节奏卡上零音姐鼓点居然帅爆了？！”"
        },
        {
          cg: "evBandEncore",
          speaker: "陈琥珀",
          text: "“干得漂亮千禧！台下都在喊‘神级舞美’呢，贝斯再给它加两拍！”"
        },
        {
          cg: "evBandEncore",
          speaker: "旁白",
          text: "意外触发的赛博灯光秀把现场气氛顶上最高点，散场后连着好几条现场短视频直接冲上了本地音乐榜。"
        }
      ]
    },
    {
      id: "ev_e_band_3",
      title: "谢幕后的后台击掌",
      cg: "evBandEncore",
      loc: "B1 Livehouse · 满座返场",
      lines: [
        {
          cg: "evBandEncore",
          speaker: "陈琥珀",
          text: "“呼——最后那段返场唱得我差点喘不过气，但听见台下喊‘再来一首’的时候浑身鸡皮疙瘩都起来了！”"
        },
        {
          cg: "evBandEncore",
          speaker: "林真昼",
          text: "“刚才我那段 Solo 没弹错一个音！零音姐你听见没？！”"
        },
        {
          cg: "evBandEncore",
          speaker: "白石零音",
          text: "“听见了听见了，算你及格。……都别愣着了，老板给冰镇饮料都备好了，下去庆功！”"
        }
      ]
    },
    {
      id: "ev_e_band_aff",
      title: "只唱给店长的私密彩排安可",
      cg: "evSpecialEncore",
      reqTeamAff: 120,
      bonus: { money: 1200, fans: 45, stress: -15 },
      loc: "★ 团队羁绊特殊演出 · 404 独家安可",
      lines: [
        {
          cg: "evSpecialEncore",
          speaker: "旁白",
          text: "观众散尽，我正准备拉闸关灯，四个人却嘻嘻哈哈把我按在了台下第一排空椅子上，舞台上方只留了一盏暖金色追光。"
        },
        {
          cg: "evSpecialEncore",
          speaker: "林真昼",
          text: "“每次演出老板都在后头盯着调音台和门票，从来没正经坐在台下看过我们一场呢！”"
        },
        {
          cg: "evSpecialEncore",
          speaker: "白石零音",
          text: "“别废话了，这一首不收门票，只唱给你一个人听。——起拍！”"
        },
        {
          cg: "evSpecialEncore",
          speaker: "旁白",
          text: "四张笑脸在舞台边沿亮得晃眼。那一刻忽然觉得，把积蓄全押在这间后巷旧店上，大概是这辈子最值的一回赌注。\n（★ 团队羁绊特殊演出：额外票房/周边 +¥1,200，粉丝 +45，全员压力额外 -15%）"
        }
      ]
    }
  ],

  e_unplugged: [
    {
      id: "ev_e_unp_1",
      title: "烛光里的木吉他夜",
      cg: "evUnpluggedCandle",
      loc: "B1 Livehouse · 不插电慢歌夜",
      lines: [
        {
          cg: "evUnpluggedCandle",
          speaker: "白石零音",
          text: "“今晚不吵耳朵，灯调暗一点。搬把椅子坐着听，想发呆、想叹气、想偷偷抹眼泪都随你们便。”"
        },
        {
          cg: "evUnpluggedCandle",
          speaker: "林真昼",
          text: "“（轻声和声）这首慢歌是我跟零音姐挑的，祝今晚坐在这里的每一个人，明天醒来都能好过一点点。”"
        },
        {
          cg: "evUnpluggedCandle",
          speaker: "旁白",
          text: "暖黄烛光映着摇曳的琴弦声，平时喧闹的地下室安静得能听见呼吸。一曲终了，没有尖叫，只有温柔绵长的掌声。"
        }
      ]
    },
    {
      id: "ev_e_unp_2",
      title: "点歌纸条里的秘密",
      cg: "evUnpluggedCandle",
      loc: "B1 Livehouse · 深夜点歌台",
      lines: [
        {
          cg: "evUnpluggedCandle",
          speaker: "林真昼",
          text: "“我抽到一张匿名点歌纸条，上面写着：‘明天要二战考研了，好怕考不上，想听一首不会催我努力的歌’。”"
        },
        {
          cg: "evUnpluggedCandle",
          speaker: "白石零音",
          text: "“（拨响温柔的分解和弦）那就不催你。考得上就来喝香槟，考不上就来碎卷子喝半价草莓奶，404 门随时开着。”"
        },
        {
          cg: "evUnpluggedCandle",
          speaker: "旁白",
          text: "角落里一个背着双肩包的女生低头笑了笑，把纸巾收进口袋，整晚跟着节奏轻轻哼唱。"
        }
      ]
    },
    {
      id: "ev_e_unp_aff",
      title: "双人微醺清唱加时",
      cg: "evUnpluggedCandle",
      reqAff: { cid: "mahiru", min: 35 },
      bonus: { fans: 28, stress: -12, affection: { mahiru: 3, reine: 3 } },
      loc: "★ 好感特殊演出 · B1 烛光加时",
      lines: [
        {
          cg: "evUnpluggedCandle",
          speaker: "林真昼",
          text: "“平时在二楼总是笑到脸僵，但晚上坐在烛光底下唱歌，感觉心里的疙瘩全都松开了……”"
        },
        {
          cg: "evUnpluggedCandle",
          speaker: "白石零音",
          text: "“你今晚和声比排练稳多了。……别光顾着感动，台下还有人录着呢，收尾漂亮点。”"
        },
        {
          cg: "evUnpluggedCandle",
          speaker: "旁白",
          text: "（★ 好感特殊演出触发：治愈场大获好评！粉丝 +28，全员压力额外 -12%，真昼 & 零音好感 +3）"
        }
      ]
    }
  ],

  // ==================== ④ 打烊后宣发与夜生活 ====================
  n_red: [
    {
      id: "ev_n_red_1",
      title: "九宫格修图大作战",
      cg: "evNightEditing",
      loc: "1F 打烊后 · 小红书宣发",
      lines: [
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“今日份九宫格出炉！封面放琥珀姐那只胖橘蛋包饭，第二张放零音姐甩头发特写，标题就写《后巷 404：社畜下班续命指南》！”"
        },
        {
          cg: "evNightEditing",
          speaker: "林真昼",
          text: "“等等千禧！第三张我刘海有点翘，帮我稍微液化拉平一点点啦！”"
        },
        {
          cg: "evNightEditing",
          speaker: "旁白",
          text: "刚发出去十分钟，同城定位底下就冒出十几条问地址和预约拍切的评论，明天的客流稳了不少。"
        }
      ]
    },
    {
      id: "ev_n_red_2",
      title: "热评区活人互怼",
      cg: "evNightEditing",
      loc: "1F 打烊后 · 评论区运营",
      lines: [
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“老板快看，有条评论问‘店长是不是真从大厂裸辞的，还是剧本啊？’我回他啥？”",
          choices: [
            {
              label: "“如假包换，不信明天来点单我给你画张架构图。”",
              primary: true,
              affection: { millie: 3 },
              nextLine: 1
            },
            {
              label: "“顺手回他：来店里凭加班打卡记录送冰美式。”",
              affection: { millie: 2, kohaku: 2 },
              nextLine: 2
            }
          ]
        },
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“哈哈哈哈发出去瞬间被顶成神评了！一堆程序员在底下艾特同事说明天午休来围观前同行！”",
          nextLine: 3
        },
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“太狠了老板，这条回复半小时涨了三百收藏，明天 1F 估计要挤满苦命打工人了！”",
          nextLine: 3
        },
        {
          cg: "evNightEditing",
          speaker: "旁白",
          text: "轻轻松松收完宣发尾，大家各自收拾包准备回宿舍，明天流量看涨。"
        }
      ]
    }
  ],

  n_video: [
    {
      id: "ev_n_video_1",
      title: "凌晨一点的热奶茶与爆款轨",
      cg: "evNightEditing",
      loc: "1F 吧台后 · 熬夜剪辑",
      lines: [
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“再卡最后三个踩点转场——哇老板你怎么还没睡？这杯热奶茶太及时了，我魂都要飞出天灵盖了！”"
        },
        {
          cg: "evNightEditing",
          speaker: "陆沉",
          text: "“别光喝冰能量饮料，胃受不了。这段零音高音切真昼笑脸的转场挺绝，发完赶紧睡。”"
        },
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“搞定上传！坐等明天一早算法把咱们 404 推爆！”"
        }
      ]
    },
    {
      id: "ev_n_video_2",
      title: "鬼畜花絮意外出圈",
      cg: "evNightEditing",
      loc: "1F 吧台后 · 爆款剪辑",
      lines: [
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“我把零音姐在厨房手忙脚乱和舞台上帅翻全场的反差剪成 15 秒卡点视频了，播放量刚过三十分钟已经破五千了！”"
        },
        {
          cg: "evNightEditing",
          speaker: "白石零音",
          text: "“（发来语音吼）苏千禧！！你把我煎糊鸡蛋那三秒删了！！明天进店你就死定了！”"
        },
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“哈哈哈哈来不及了零音姐，评论区都在刷‘反差萌老婆’，明天客流量直接起飞！”"
        }
      ]
    },
    {
      id: "ev_n_video_aff",
      title: "双屏背后的独家片尾彩蛋",
      cg: "evNightEditing",
      reqAff: { cid: "millie", min: 35 },
      bonus: { fans: 40, affection: { millie: 4 } },
      loc: "★ 好感特殊演出 · 深夜剪辑室",
      lines: [
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“老板，你看片尾我多留了一秒镜头——是你平时弯腰给客人扶椅子、还有给咱们煮热奶的背影。”"
        },
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“以前我剪视频总觉得自己像个透明人，但剪 404 的时候，居然很想让全网都知道这家小店有多暖和。”"
        },
        {
          cg: "evNightEditing",
          speaker: "旁白",
          text: "（★ 好感特殊演出触发：视频质感拉满，直接吸粉 +40，苏千禧好感 +4）"
        }
      ]
    }
  ],

  n_rain_stay: [
    {
      id: "ev_n_stay_1",
      title: "打烊后的热草莓奶",
      cg: "mahiruRain",
      loc: "1F 吧台 · 雨夜留店",
      lines: [
        {
          cg: "mahiruRain",
          speaker: "林真昼",
          text: "“外面好像又飘雨了……店长，我鞋跟磨脚，先脱一会儿不介意吧？反正已经拉卷帘门了。”"
        },
        {
          cg: "mahiruRain",
          speaker: "旁白",
          text: "她晃着双腿坐在吧台高脚凳上，捧着冒热气的草莓奶翻看今天收到的客人小纸条，白天紧绷的肩膀终于彻底松了下来。"
        },
        {
          cg: "mahiruRain",
          speaker: "林真昼",
          text: "“其实每天最喜欢的还是打烊后这二十分钟，不用端着笑脸，也不用算今天考第几名……谢谢店长留门。”"
        }
      ]
    },
    {
      id: "ev_n_stay_2",
      title: "四人的夜宵小圆桌",
      cg: "dateKohakuKitchen",
      loc: "1F 打烊后 · 内部聚餐",
      lines: [
        {
          cg: "dateKohakuKitchen",
          speaker: "陈琥珀",
          text: "“今晚谁也不许提房租和 KPI！我用剩下的食材煮了一大锅番茄肥牛面，一人一碗，吃饱了明天才有力气干活！”"
        },
        {
          cg: "dateKohakuKitchen",
          speaker: "白石零音",
          text: "“……嗯，今天这汤底比昨天鲜。千禧你把耳机摘了专心吃面，别掉汤里了。”"
        },
        {
          cg: "dateKohakuKitchen",
          speaker: "旁白",
          text: "暖黄灯光下五个人挤在一张圆桌边吃得热气腾腾，一整天攒下的疲惫和焦虑被这碗热汤冲得一干二净。"
        }
      ]
    },
    {
      id: "ev_n_stay_aff",
      title: "空荡舞台的五人夜谈",
      cg: "evSpecialEncore",
      reqTeamAff: 100,
      bonus: { stress: -15, affection: { mahiru: 2, reine: 2, kohaku: 2, millie: 2 } },
      loc: "★ 团队羁绊特殊演出 · 打烊夜话",
      lines: [
        {
          cg: "evSpecialEncore",
          speaker: "白石零音",
          text: "“喂老板，说实话，刚接手那周你是不是每天都在后悔盘下这破店？”"
        },
        {
          cg: "evSpecialEncore",
          speaker: "陆沉",
          text: "“第一周算房租的时候确实心慌过。但现在看着你们四个从互相防着到现在能一起撑起一整晚，挺值的。”"
        },
        {
          cg: "evSpecialEncore",
          speaker: "旁白",
          text: "四个姑娘同时笑出声，千禧偷偷按了手机快门，说要把今晚留作 404 的镇店纪念。\n（★ 团队羁绊特殊演出：全员压力额外 -15%，全员好感 +2）"
        }
      ]
    }
  ],

  // ==================== 巡场互动（每人多条不重复小剧场） ====================
  patrol_mahiru: [
    {
      id: "pat_mahiru_1",
      title: "换相纸的空档",
      bg: "cheki2f",
      lines: [
        {
          bg: "cheki2f",
          sprites: ["luchen:normal", "mahiru:shy"],
          speaking: 1,
          speaker: "林真昼",
          text: "“啊，正好相纸见底了……谢啦店长！刚才连着笑了四十分钟，感觉脸颊肉都在抖。借我靠着墙歇三十秒。”"
        },
        {
          bg: "cheki2f",
          sprites: ["luchen:normal", "mahiru:normal"],
          speaking: 1,
          speaker: "林真昼",
          text: "“嗯，充完电了！你下楼忙吧，剩下几组熟客我稳稳拿下。”"
        }
      ]
    },
    {
      id: "pat_mahiru_2",
      title: "偷偷塞的薄荷糖",
      cg: "evChekiBooth",
      lines: [
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“店长伸手——给，草莓味硬糖。你刚才在楼下帮客人端盘子跑得满头汗，含一颗提神。”"
        },
        {
          cg: "evChekiBooth",
          speaker: "林真昼",
          text: "“……不许问我为什么兜里总揣着糖！就当是给你的加班费，快拿着啦。”"
        }
      ]
    }
  ],
  patrol_reine: [
    {
      id: "pat_reine_1",
      title: "温蜂蜜水与理线",
      bg: "liveB1",
      lines: [
        {
          bg: "liveB1",
          sprites: ["luchen:normal", "reine:glasses"],
          speaking: 1,
          speaker: "白石零音",
          text: "“算你眼尖，喉咙正干着呢。蜂蜜水温度刚好，别搁音响上，放谱架边就行。”"
        },
        {
          bg: "liveB1",
          sprites: ["luchen:normal", "reine:normal"],
          speaking: 1,
          speaker: "白石零音",
          text: "“晚上 B1 状态已经找回来了，等着看票房往上蹿吧。”"
        }
      ]
    },
    {
      id: "pat_reine_2",
      title: "临时借用的拨片",
      cg: "evTrainVocal",
      lines: [
        {
          cg: "evTrainVocal",
          speaker: "白石零音",
          text: "“喂，帮我从吉他盒夹层摸片 0.8 毫米的紫色拨片……对，就是那片。你手怎么还挺稳的，以前学过琴？”"
        },
        {
          cg: "evTrainVocal",
          speaker: "白石零音",
          text: "“没学过啊？那下次有空教你按两个和弦，免得你天天光会敲键盘。”"
        }
      ]
    }
  ],
  patrol_kohaku: [
    {
      id: "pat_kohaku_1",
      title: "后厨洗番茄搭把手",
      bg: "cafe1f",
      lines: [
        {
          bg: "cafe1f",
          sprites: ["luchen:normal", "kohaku:shy"],
          speaking: 1,
          speaker: "陈琥珀",
          text: "“老板你卷袖子洗菜的样子越来越像专业帮厨了呀！省了我二十分钟，晚上多给你加两块牛肉！”"
        },
        {
          bg: "cafe1f",
          sprites: ["luchen:normal", "kohaku:normal"],
          speaking: 1,
          speaker: "陈琥珀",
          text: "“嘿嘿，有人一起忙活，厨房里都不觉得闷热了。”"
        }
      ]
    },
    {
      id: "pat_kohaku_2",
      title: "围裙系带松了",
      cg: "evOmuriceSpell",
      lines: [
        {
          cg: "evOmuriceSpell",
          speaker: "陈琥珀",
          text: "“哎呀我两手都是面粉，背后围裙带子松了——老板快帮我重新打个蝴蝶结！”"
        },
        {
          cg: "evOmuriceSpell",
          speaker: "陈琥珀",
          text: "“哇，这结打得工整得像写代码一样严谨！哈哈谢啦老板！”"
        }
      ]
    }
  ],
  patrol_millie: [
    {
      id: "pat_millie_1",
      title: "帘子后的补给投喂",
      bg: "cafe1f",
      lines: [
        {
          bg: "cafe1f",
          sprites: ["luchen:normal", "millie:happy"],
          speaking: 1,
          speaker: "苏千禧",
          text: "“（从门帘缝里迅速伸手接走冰牛奶和烤吐司边）……谢谢老板！刚修完十二张返图，差点低血糖掉线。”"
        },
        {
          bg: "cafe1f",
          sprites: ["luchen:normal", "millie:normal"],
          speaking: 1,
          speaker: "苏千禧",
          text: "“待会儿顺手把咱店小红书定位再优化一下，保证明天流量多涨一截。”"
        }
      ]
    },
    {
      id: "pat_millie_2",
      title: "偷偷抓拍的搞笑表情包",
      cg: "evNightEditing",
      lines: [
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“老板看屏幕——我把刚才零音姐打喷嚏、真昼偷吃草莓酱的瞬间做成内部群表情包了，发不发？”"
        },
        {
          cg: "evNightEditing",
          speaker: "苏千禧",
          text: "“哈哈收到，先存着当秘密武器，老板你也别想跑，下次抓拍你喝美式皱眉的。”"
        }
      ]
    }
  ]
};
