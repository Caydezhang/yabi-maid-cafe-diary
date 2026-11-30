// 好感度关口出门约会剧情（Lv.2 ♥30 初次出门约会 + Lv.3 ♥55 深夜心动约会，共 8 篇专属 CG 剧情）
window.GAME_DATES = [
  // ==================== 林真昼 ====================
  {
    id: "mahiru_lv2",
    cid: "mahiru",
    tier: "Lv.2",
    threshold: 30,
    title: "抓娃娃机与热罐装",
    place: "老商场三楼电玩城",
    cg: "dateMahiruArcade",
    teaser: "休假傍晚被真昼拽去电玩城，她正跟一台歪嘴黑猫娃娃机较劲。",
    lines: [
      {
        bg: "cheki2f",
        sprites: ["luchen:normal", "mahiru:normal"],
        speaking: 1,
        speaker: "林真昼",
        text: "“……先说好啊，我是顺路来买签字笔，绝对不是专门逛电玩城。”"
      },
      {
        bg: "cheki2f",
        sprites: ["luchen:normal", "mahiru:shy"],
        speaking: 0,
        speaker: "陆沉",
        text: "“嗯，顺路买笔，然后手里的游戏币还剩六枚？”"
      },
      {
        bg: "cheki2f",
        sprites: ["luchen:normal", "mahiru:shy"],
        speaking: 1,
        speaker: "林真昼",
        text: "“那只黑猫表情跟我前天画歪的那张拍立得一模一样嘛！我都算好爪子摆动周期了，刚刚就差两厘米……”"
      },
      {
        bg: "cheki2f",
        sprites: ["luchen:normal", "mahiru:normal"],
        speaking: 0,
        speaker: "旁白",
        text: "我去旁边自动贩卖机买了两罐热焦糖咖啡回来，顺手把最后两枚币投进去，瞄着黑猫耳朵旁边那点缝隙按了下去。爪子一勾，玩偶滚进洞口。"
      },
      {
        cg: "dateMahiruArcade",
        speaker: "林真昼",
        text: "“哇——真抓上来了！！店长你是不是偷偷练过啊？不对，肯定是前面我铺垫得好，位置本来就松了！”"
      },
      {
        cg: "dateMahiruArcade",
        speaker: "旁白",
        text: "她把黑猫抱在怀里，脸上沾着霓虹灯泛出来的粉红光晕，跟平时在二楼板着脸核对拍切小票的样子完全判若两人。",
        choices: [
          {
            label: "“行，算你前面九次铺垫的功劳。热饮拿着暖手。”",
            primary: true,
            affection: { mahiru: 6 },
            nextLine: 6
          },
          {
            label: "“以后谁再说你画得歪，你就把这只猫亮出来当原型。”",
            affection: { mahiru: 5 },
            nextLine: 7
          }
        ]
      },
      {
        cg: "dateMahiruArcade",
        speaker: "林真昼",
        text: "“哼，本来就是我算的位置准……不过这罐咖啡还挺好喝的。下次休假，要是还路过这边……我也勉为其难带你来抓一次。”",
        nextLine: 8
      },
      {
        cg: "dateMahiruArcade",
        speaker: "林真昼",
        text: "“噗——真放收银台旁边岂不是全店都知道我手笨了！……算了，就放我床头吧，免得被零音笑话。”",
        nextLine: 8
      },
      {
        cg: "dateMahiruArcade",
        speaker: "旁白",
        text: "回 404 的路上她一直抱着那只黑猫没松手，走到巷子口的时候，脚步轻快了不少。"
      }
    ]
  },
  {
    id: "mahiru_lv3",
    cid: "mahiru",
    tier: "Lv.3",
    threshold: 55,
    title: "摩天轮与半条围巾",
    place: "滨江游乐园 · 夜间摩天轮",
    cg: "dateMahiruFerris",
    teaser: "冷空气降温的休假晚间，真昼拿了两张快过期的摩天轮团购券找上门。",
    lines: [
      {
        bg: "rooftop3f",
        sprites: ["luchen:normal", "mahiru:shy"],
        speaking: 1,
        speaker: "林真昼",
        text: "“这个团购券再不用明天就过期了，退又退不了，浪费钱最可惜了，所以我才叫你的。”"
      },
      {
        bg: "rooftop3f",
        sprites: ["luchen:normal", "mahiru:shy"],
        speaking: 0,
        speaker: "陆沉",
        text: "“券上写的购买时间是今天下午四点零二分。”"
      },
      {
        bg: "rooftop3f",
        sprites: ["luchen:normal", "mahiru:shy"],
        speaking: 1,
        speaker: "林真昼",
        text: "“……店长你眼睛干嘛那么尖啊！快上轿厢了别磨蹭。”"
      },
      {
        cg: "dateMahiruFerris",
        speaker: "旁白",
        text: "轿厢慢慢升过河岸写字楼的楼顶，窗外整片城市的灯火都在玻璃上晃。风吹过铁架发出轻微的响声，她忽然解开自己脖子上那条黑粉针织围巾，把另一端绕到我脖子上。"
      },
      {
        cg: "dateMahiruFerris",
        speaker: "林真昼",
        text: "“你出门又只穿件薄外套，感冒了谁明天对账啊……别乱动，围巾够长。”"
      },
      {
        cg: "dateMahiruFerris",
        speaker: "林真昼",
        text: "“……店长，我以前总觉得，人只要没考到第一名，或者算错一道题，就会立刻被换掉。但这两个月在店里，好像哪怕我犯点小傻，第二天门还是照常开着。”",
        choices: [
          {
            label: "“404 不是重点班，你就算考零分，工位也给你留着。”",
            primary: true,
            affection: { mahiru: 8 },
            nextLine: 6
          },
          {
            label: "往她那边挪近半步：“别瞎想，围巾分我一半挺暖和的。”",
            affection: { mahiru: 7 },
            nextLine: 7
          }
        ]
      },
      {
        cg: "dateMahiruFerris",
        speaker: "林真昼",
        text: "“哪有你这么当老板的……行吧，那你说话算话，不许半路把我赶走。……手好凉，借我揣一下你兜里。”",
        nextLine: 8
      },
      {
        cg: "dateMahiruFerris",
        speaker: "林真昼",
        text: "“……靠太近了啦！不过轿厢里暖气好像坏了，就靠到落地这一圈，不许笑。”",
        nextLine: 8
      },
      {
        cg: "dateMahiruFerris",
        speaker: "旁白",
        text: "摩天轮转过最高点的时候，她没再看窗外的夜景，只是安静地把下巴埋进共享的半条围巾里。"
      }
    ]
  },

  // ==================== 白石零音 ====================
  {
    id: "reine_lv2",
    cid: "reine",
    tier: "Lv.2",
    threshold: 30,
    title: "雨夜二手黑胶店",
    place: "旧货市场地下 · 老唱片行",
    cg: "dateReineRecord",
    teaser: "休假下雨天，戴着银边眼镜的零音顺路把我拉进一家地下二手黑胶店。",
    lines: [
      {
        bg: "liveB1",
        sprites: ["luchen:normal", "reine:glasses"],
        speaking: 1,
        speaker: "白石零音",
        text: "“别误会，外面雨下太大打不到车，顺便来看看老板有没有收进九十年代那张后朋克首版。”"
      },
      {
        bg: "liveB1",
        sprites: ["luchen:normal", "reine:glasses"],
        speaking: 0,
        speaker: "陆沉",
        text: "“那你推着眼镜蹲在箱子前翻了二十分钟，顺便得挺专业。”"
      },
      {
        bg: "liveB1",
        sprites: ["luchen:normal", "reine:glasses"],
        speaking: 1,
        speaker: "白石零音",
        text: "“啧，闭嘴。找到了——就这张。过来，站那儿发什么呆。”"
      },
      {
        cg: "dateReineRecord",
        speaker: "旁白",
        text: "地下店里只有几盏暖黄吊灯和外头高窗上的雨痕。她把唱针放下去，没说废话，直接把头戴式耳机的另一边按到我耳朵上，自己微微侧身凑近。"
      },
      {
        cg: "dateReineRecord",
        speaker: "白石零音",
        text: "“……听前奏那段失真贝斯。比 B1 咱们那台破音箱听着带劲吧？我以前没钱买新盘，攒半个月饭钱来这儿蹭一下午试听。”",
        choices: [
          {
            label: "“这鼓点确实狠。不过我觉得你现场唱得比原版更有劲。”",
            primary: true,
            affection: { reine: 6 },
            nextLine: 5
          },
          {
            label: "“喜欢就拿下吧，算店里采购音乐参考资料，我报销。”",
            affection: { reine: 5 },
            nextLine: 6
          }
        ]
      },
      {
        cg: "dateReineRecord",
        speaker: "白石零音",
        text: "“……少拍马屁啊，我可听得出外行话。行吧，算你耳朵没白长，这张盘回去借你听两遍。”",
        nextLine: 7
      },
      {
        cg: "dateReineRecord",
        speaker: "白石零音",
        text: "“谁要你报销啊，我自己赚的演艺费买得起。……不过待会儿雨停了，请你喝楼口那家热美式当陪逛费。”",
        nextLine: 7
      },
      {
        cg: "dateReineRecord",
        speaker: "旁白",
        text: "一整张 A 面放完，外头的雨居然还没停。她也没急着把耳机拿走，只是盯着转动的黑胶盘轻轻跟着哼了两拍。"
      }
    ]
  },
  {
    id: "reine_lv3",
    cid: "reine",
    tier: "Lv.3",
    threshold: 55,
    title: "天台不插电与新歌",
    place: "404 三楼老天台 · 凌晨",
    cg: "dateReineRooftop",
    teaser: "打烊后零音发微信叫我上三楼，说有首没加混响的 Demo 想找个人试听。",
    lines: [
      {
        bg: "rooftop3f",
        sprites: ["luchen:normal", "reine:glasses"],
        speaking: 1,
        speaker: "白石零音",
        text: "“门带严实点，别让真昼和千禧听见。这破吉他弦刚换的，音色有点散，凑合听。”"
      },
      {
        cg: "dateReineRooftop",
        speaker: "旁白",
        text: "她脱了平时舞台上踩的厚底马丁靴，盘腿坐在旧木箱上，旁边摆着两罐刚从冰箱拿出来的冰汽水。没有效果器、没有尖叫和频闪灯，只有木吉他清亮的扫弦混在夜风里。"
      },
      {
        cg: "dateReineRooftop",
        speaker: "白石零音",
        text: "“……写完好几天了，总觉得太软，不像我在 B1 唱的风格。要是拿上台，底下的乐迷估计得愣住。”"
      },
      {
        cg: "dateReineRooftop",
        speaker: "旁白",
        text: "她低着头拨完最后一个和弦，耳根在串灯的光下红了一点，抬眼看过来。",
        choices: [
          {
            label: "“不用管人设，跨年演出留一首不插电，台下肯定买账。”",
            primary: true,
            affection: { reine: 8 },
            nextLine: 4
          },
          {
            label: "“真不想上台就别上，留着只在天台唱给我听也挺好。”",
            affection: { reine: 8 },
            nextLine: 5
          }
        ]
      },
      {
        cg: "dateReineRooftop",
        speaker: "白石零音",
        text: "“……胆子比我还肥。行，那到时候灯光给我调暗点，你坐调音台旁边盯着，别走神。”",
        nextLine: 6
      },
      {
        cg: "dateReineRooftop",
        speaker: "白石零音",
        text: "“咳……想得挺美啊店长。门票很贵的，拿一罐汽水就想包场？……下回记得买无糖的。”",
        nextLine: 6
      },
      {
        cg: "dateReineRooftop",
        speaker: "旁白",
        text: "两只易拉罐轻轻碰了一下。她靠着吉他盒往后仰了仰，看起来是来 404 之后最松弛的一晚。"
      }
    ]
  },

  // ==================== 陈琥珀 ====================
  {
    id: "kohaku_lv2",
    cid: "kohaku",
    tier: "Lv.2",
    threshold: 30,
    title: "菜市场与河堤橘子",
    place: "老城河堤 · 日落长椅",
    cg: "dateKohakuMarket",
    teaser: "下午陪琥珀去老菜市场采购兼给外婆送饭，回程在河堤长椅上晒了会儿夕阳。",
    lines: [
      {
        bg: "cafe1f",
        sprites: ["luchen:normal", "kohaku:normal"],
        speaking: 1,
        speaker: "陈琥珀",
        text: "“哎呀跟你说不用帮我拎菜，看你平时敲键盘的手提两兜土豆苹果都勒红了。来，坐这儿歇五分钟！”"
      },
      {
        cg: "dateKohakuMarket",
        speaker: "旁白",
        text: "夕阳把河面照得一片金橙色。她把装满青菜和苹果的布袋子往长椅边一放，顺手从袋子里摸出颗刚买的小蜜橘，咔嚓掰开，把大的一半递到我手里。"
      },
      {
        cg: "dateKohakuMarket",
        speaker: "陈琥珀",
        text: "“尝尝，门口大爷非说这批不酸。……其实刚才在病房里，我外婆问我新来的老板凶不凶，我说看着像个高冷程序员，结果连怎么挑芹菜都要记笔记。”"
      },
      {
        cg: "dateKohakuMarket",
        speaker: "陈琥珀",
        text: "“平时在店里，真昼爱钻牛角尖、零音脾气冲、千禧又不爱说话，我总觉得自己得当那个撑场面的人。今天有人顺手帮我拎袋子，感觉还怪新鲜的。”",
        choices: [
          {
            label: "“你本来也才二十出头，以后采购重活直接喊我一起。”",
            primary: true,
            affection: { kohaku: 6 },
            nextLine: 4
          },
          {
            label: "“这橘子确实甜。那下次我请客，不买菜，纯逛街看布料。”",
            affection: { kohaku: 5 },
            nextLine: 5
          }
        ]
      },
      {
        cg: "dateKohakuMarket",
        speaker: "陈琥珀",
        text: "“哈哈，说得我好像多老一样！行啊，那下礼拜二去布料市场批蕾丝边，可别嫌我挑得久哦。”",
        nextLine: 6
      },
      {
        cg: "dateKohakuMarket",
        speaker: "陈琥珀",
        text: "“哇，这可是你说的！我早就想看看南街那家裁缝铺的新印花棉布了，到时候给你也顺手改件合身的围裙。”",
        nextLine: 6
      },
      {
        cg: "dateKohakuMarket",
        speaker: "旁白",
        text: "风吹过河堤，带着一点橘子皮的清香味。天色彻底暗下来之前，我们俩把那袋橘子吃掉了小半袋。"
      }
    ]
  },
  {
    id: "kohaku_lv3",
    cid: "kohaku",
    tier: "Lv.3",
    threshold: 55,
    title: "凌晨四点的番茄蛋面",
    place: "404 1F 后厨吧台 · 深夜",
    cg: "dateKohakuKitchen",
    teaser: "熬夜算完月度账本，推开吧台门发现琥珀系着围裙在暖灯下刚煮好一碗热汤面。",
    lines: [
      {
        bg: "cafe1f",
        sprites: ["luchen:normal", "kohaku:shy"],
        speaking: 1,
        speaker: "陈琥珀",
        text: "“我就猜你还没睡。二楼灯亮到两点半，一猜又在抠那个房租表格，坐下，先吃饭。”"
      },
      {
        cg: "dateKohakuKitchen",
        speaker: "旁白",
        text: "整个店里只留了吧台上方那一盏暖黄吊灯。一碗红亮滚烫的番茄鸡蛋面推到我面前，上头还卧着一颗刚好流心的溏心蛋，热气直往眼镜片上扑。"
      },
      {
        cg: "dateKohakuKitchen",
        speaker: "陈琥珀",
        text: "“快吃呀，面坨了就不好吃了。……嘿嘿，平时看你啥事都自己往肩上扛，其实你累的时候眉头皱得比谁都紧。”"
      },
      {
        cg: "dateKohakuKitchen",
        speaker: "陈琥珀",
        text: "“不过说真的，老板——以前我总觉得我得照顾好外婆、照顾好店里这几个小的，不敢喊累。好像也就跟你待在一块儿的时候，偶尔能安心偷会儿懒。”",
        choices: [
          {
            label: "“那以后夜里别硬撑着等我，想偷懒的时候就靠我肩上歇会儿。”",
            primary: true,
            affection: { kohaku: 8 },
            nextLine: 4
          },
          {
            label: "吃了一大口：“这面比外头三十八一碗的强多了，以后咱店夜宵就卖这个。”",
            affection: { kohaku: 7 },
            nextLine: 5
          }
        ]
      },
      {
        cg: "dateKohakuKitchen",
        speaker: "陈琥珀",
        text: "“……哎哟，大晚上的突然说这么犯规的话干嘛呀！脸都给我说热了。快吃你的面，吃完碗放着我刷。”",
        nextLine: 6
      },
      {
        cg: "dateKohakuKitchen",
        speaker: "陈琥珀",
        text: "“才不卖给外人呢，店里菜单够累的了。这碗就限量供应，只煮给你一个人吃。”",
        nextLine: 6
      },
      {
        cg: "dateKohakuKitchen",
        speaker: "旁白",
        text: "她单手托着下巴坐在吧台对面，看我把连汤带面吃得干干净净，眼角的笑意比吊灯还暖。"
      }
    ]
  },

  // ==================== 苏千禧 ====================
  {
    id: "millie_lv2",
    cid: "millie",
    tier: "Lv.2",
    threshold: 30,
    title: "凌晨两点天桥散步",
    place: "高架过街天桥 · 便利店外",
    cg: "dateMillieNightwalk",
    teaser: "熬夜剪完爆款视频，把缩在帘子后的千禧拽出门去便利店买热关东煮透气。",
    lines: [
      {
        bg: "cafe1f",
        sprites: ["luchen:normal", "millie:normal"],
        speaking: 1,
        speaker: "苏千禧",
        text: "“老板……现在凌晨一点五十，街上没有活人吧？没有的话我可以跟你去便利店。”"
      },
      {
        bg: "cafe1f",
        sprites: ["luchen:normal", "millie:happy"],
        speaking: 0,
        speaker: "陆沉",
        text: "“连流浪猫都睡了，放心走。手机电量满格，想拍夜景随时拍。”"
      },
      {
        cg: "dateMillieNightwalk",
        speaker: "旁白",
        text: "高架天桥下偶尔掠过几道拉长的车灯尾迹。千禧把猫耳耳机挂回脖子上，一手拧着冰可乐，一手把手机屏幕直接凑到我眼前，眼睛亮得像刚充完电。"
      },
      {
        cg: "dateMillieNightwalk",
        speaker: "苏千禧",
        text: "“老板你看你看！我刚才在片尾藏了零点三秒的鬼畜彩蛋，评论区已经有人逐帧截出来哈哈哈了！——呃，我是不是凑太近了？”",
        choices: [
          {
            label: "“没凑太近，再放大点，这转场剪得比大厂宣发强多了。”",
            primary: true,
            affection: { millie: 6 },
            nextLine: 4
          },
          {
            label: "把冒热气的关东煮袋子递过去：“先吃个萝卜暖暖胃，别光喝冰可乐。”",
            affection: { millie: 5 },
            nextLine: 5
          }
        ]
      },
      {
        cg: "dateMillieNightwalk",
        speaker: "苏千禧",
        text: "“嘿嘿，那当然，我可是熬夜调了六遍关键帧……老板，其实凌晨出门也没那么可怕，主要是跟你走不用强行找话题。”",
        nextLine: 6
      },
      {
        cg: "dateMillieNightwalk",
        speaker: "苏千禧",
        text: "“哇你居然记得我不吃海带结只吃萝卜！……好吧，给你加十分好感，不准骄傲。”",
        nextLine: 6
      },
      {
        cg: "dateMillieNightwalk",
        speaker: "旁白",
        text: "天桥上的夜风吹过，她难得没急着钻回帘子后面，跟着我慢慢晃回巷子口，一路上又冒出三个新视频点子。"
      }
    ]
  },
  {
    id: "millie_lv3",
    cid: "millie",
    tier: "Lv.3",
    threshold: 55,
    title: "闭馆前的蓝水母缸",
    place: "城市海洋馆 · 水母展厅",
    cg: "dateMillieAquarium",
    teaser: "千禧说想拍点蓝色霓虹感空镜素材，趁闭馆前一小时拉着我溜进了水母馆。",
    lines: [
      {
        bg: "cheki2f",
        sprites: ["luchen:normal", "millie:normal"],
        speaking: 1,
        speaker: "苏千禧",
        text: "“我查过攻略了，工作日晚上七点之后海洋馆基本没人，社交电量消耗低于 5%……就是一个人走海底隧道有点吓人。”"
      },
      {
        cg: "dateMillieAquarium",
        speaker: "旁白",
        text: "整条水母长廊果然空无一人。发光的蓝紫色水母在巨大的圆柱缸里缓缓飘荡，波光打在她微微仰起的脸上，像把整个电子世界搬进了深海。"
      },
      {
        cg: "dateMillieAquarium",
        speaker: "苏千禧",
        text: "“……老板，我以前换过三次网名，删过两次号。每次觉得线下太累、或者怕别人看穿我其实挺怂的时候，我就想一键注销跑路。”"
      },
      {
        cg: "dateMillieAquarium",
        speaker: "旁白",
        text: "她忽然放下相机，手指轻轻扯住了我外套的袖口，抬头看过来，没再躲开目光。",
        choices: [
          {
            label: "“以后不用删号，累了就躲吧台后头充电，我在前头顶着。”",
            primary: true,
            affection: { millie: 8 },
            nextLine: 4
          },
          {
            label: "“那你现在社交电量还剩多少？够不够陪我顺路吃顿烤肉？”",
            affection: { millie: 7 },
            nextLine: 5
          }
        ]
      },
      {
        cg: "dateMillieAquarium",
        speaker: "苏千禧",
        text: "“……嗯，不删了。跟老板待在一块儿不怎么掉电，反而像插着快充线。……袖子我再拉五分钟再松。”",
        nextLine: 6
      },
      {
        cg: "dateMillieAquarium",
        speaker: "苏千禧",
        text: "“跟你去吃的话，电量大概还能撑三个小时！……但要选角落靠墙那桌，我坐里头。”",
        nextLine: 6
      },
      {
        cg: "dateMillieAquarium",
        speaker: "旁白",
        text: "闭馆广播响起的时候，她反手拍了张水母缸里映出的两道影子，设成了手机锁屏。"
      }
    ]
  }
];
