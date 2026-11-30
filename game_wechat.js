// Real-human daily Xiaohongshu posts & multi-turn, multi-bubble WeChat chats (8 days × 2 threads = 16 storylines)
window.GAME_WECHAT = {
  redPosts: [
    {
      author: "@林真昼_Mahiru",
      time: "00:18",
      img: "game_assets/cg_mahiru_rainy_night.jpg",
      body: "试营业第一天，拍立得写到手腕发麻。收工喝了杯热草莓奶，活过来了。",
      tags: "#404女仆喫茶 #下班"
    },
    {
      author: "@白石零音_Reine",
      time: "00:42",
      img: "game_assets/cg_reine_mahiru_duet.jpg",
      body: "门口那台碎纸机今天吃卷子吃吐了。B1 唱完《零分次品》嗓子冒烟，爽。",
      tags: "#零分次品 #地下live"
    },
    {
      author: "@林真昼_Mahiru",
      time: "00:55",
      img: "game_assets/cg_mahiru_birthday_cake.jpg",
      body: "吃了两个蛋糕。第二个上面的厚奶油被人偷偷刮掉了，刚好。",
      tags: "#1024 #404女仆喫茶"
    },
    {
      author: "@苏千禧_Millie",
      time: "01:12",
      img: "game_assets/bg_b1_livehouse.jpg",
      body: "披着床单出去发糖居然没人认出我。糖发完了，社恐电量也清零了，晚安世界。",
      tags: "#万圣节 #出门成功"
    },
    {
      author: "@陈琥珀_Kohaku",
      time: "01:05",
      img: "game_assets/cg_typhoon_kohaku.jpg",
      body: "B1 进了一脚深的水，我也顺带烧糊涂了。喝完姜汤退了点烧，明天继续干活。",
      tags: "#台风天 #平安"
    },
    {
      author: "@林真昼_Mahiru",
      time: "01:28",
      img: "game_assets/cg_luchen_break_badge.jpg",
      body: "雨下到现在还没停。门头灯还亮着，挺好。",
      tags: "#404女仆喫茶"
    },
    {
      author: "@白石零音_Reine",
      time: "00:50",
      img: "game_assets/bg_b1_livehouse.jpg",
      body: "那件粉红蕾丝罩衫我叠好寄回去了，别谢。跨年唱自己的歌。",
      tags: "#跨年千人场 #B1见"
    },
    {
      author: "@404女仆喫茶",
      time: "23:45",
      img: "game_assets/cg_new_year_live_finale.jpg",
      body: "一千张票全部核销完。离零点还有十五分钟，楼上露台风有点大，多穿件外套。",
      tags: "#跨年夜 #404没倒闭"
    }
  ],

  // 8 days × 2 threads per night.
  // incoming & reaction are arrays of short real-human WeChat bubbles!
  byDay: [
    // ==================== DAY 0: W1 试营业首日 ====================
    [
      {
        id: "d0_mahiru",
        cid: "mahiru",
        nick: "真昼",
        title: "歪嘴猫",
        time: "01:15",
        recall: "“真昼” 撤回了一条消息",
        preview: "睡了吗，下午那桌穿灰卫衣的...",
        turns: [
          {
            mood: "shy",
            incoming: [
              "睡了吗",
              "下午二楼那个穿灰卫衣的客人",
              "走的时候跟朋友说我画的猫嘴歪得像抽筋",
              "明天拍切要不换琥珀顶一下，我怕影响回头客"
            ],
            options: [
              {
                reply: "那哥们懂啥，你画那张歪嘴猫我留着放收银台后头了",
                affection: 8,
                stress: 16,
                mood: "shy",
                reaction: [
                  "啊？？你真放收银台了？",
                  "明早被熟客看见多丢人啊",
                  "快收起来吧求你了"
                ]
              },
              {
                reply: "刚对完账，今天二楼就你那几张涂鸦加拍最多，别理他",
                affection: 5,
                stress: 12,
                mood: "normal",
                reaction: [
                  "真的假的",
                  "那人走的时候脸拉得老长我还以为要给差评",
                  "没亏钱就行"
                ]
              },
              {
                reply: "歪嘴才稀罕，明天标个隐藏款多收十块",
                affection: 3,
                stress: 10,
                mood: "shy",
                reaction: [
                  "老板你认真的吗",
                  "卖次品还加价会被挂避雷贴的",
                  "行吧好笑了一点"
                ]
              }
            ]
          },
          {
            mood: "shy",
            incoming: [
              "对了，今天结账我算得是不是太抠了",
              "以前算错一道小题都要被念半天，有点条件反射"
            ],
            options: [
              {
                reply: "少算五块也不扣你工资，手腕贴膏药早点睡",
                affection: 8,
                stress: 14,
                mood: "shy",
                reaction: [
                  "琥珀刚才塞了我两片，膏药味好冲",
                  "行，那我真睡了",
                  "明天见"
                ]
              },
              {
                reply: "你心算比收银机还快，省了我不少对账工夫",
                affection: 5,
                stress: 10,
                mood: "normal",
                reaction: [
                  "那明天对账还是交给我吧",
                  "晚安店长"
                ]
              },
              {
                reply: "下回手酸直接喊我上楼替半小时，别闷着",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "你一个大男人去二楼比心拍立得",
                  "客人得连夜跑路吧",
                  "行，谢了，睡了"
                ]
              }
            ]
          }
        ]
      },
      {
        id: "d0_reine",
        cid: "reine",
        nick: "零音",
        title: "二楼灯坏了",
        time: "01:24",
        recall: "“零音” 撤回了一条消息",
        preview: "喂，二楼楼梯灯坏了吧",
        turns: [
          {
            mood: "glasses",
            incoming: [
              "喂",
              "二楼拐角感应灯坏了吧",
              "刚摘了隐形摸黑下楼找方糖",
              "小脚趾直接干门框上了，痛死"
            ],
            options: [
              {
                reply: "别找方糖了，刚热了杯可可，十分钟后放你门口。灯我明早换",
                affection: 8,
                stress: 15,
                mood: "glasses",
                reaction: [
                  "……谁让你跑腿了",
                  "放门口直接走啊，别敲门",
                  "我戴着黑框眼镜丑死了"
                ]
              },
              {
                reply: "五百度近视老实戴眼镜出门，店里又没外人",
                affection: 5,
                stress: 11,
                mood: "glasses",
                reaction: [
                  "切，管真宽",
                  "戴了戴了，主要是懒得摸黑找镜盒"
                ]
              },
              {
                reply: "门框没事吧，顺便别自己开微波炉热东西啊",
                affection: 3,
                stress: 9,
                mood: "normal",
                reaction: [
                  "？？你第一天就揪着微波炉不放是吧",
                  "走了，懒得理你"
                ]
              }
            ]
          },
          {
            mood: "glasses",
            incoming: [
              "问个事",
              "今晚 B1 音响啸叫那两秒挺丢人的吧",
              "换以前那家 livehouse 老板早骂娘了"
            ],
            options: [
              {
                reply: "线的锅，这周宽裕了先给你换根好的。你副歌顶得很稳",
                affection: 8,
                stress: 14,
                mood: "normal",
                reaction: [
                  "算你识货",
                  "记得买降噪好点的线，排新歌要用",
                  "睡了"
                ]
              },
              {
                reply: "地下室带点毛边才像现场，今晚底下嗨翻了",
                affection: 5,
                stress: 11,
                mood: "normal",
                reaction: [
                  "行，嘴还挺会说",
                  "等我下周新歌写完再炸一次，晚安"
                ]
              },
              {
                reply: "确实刺耳，明早九点半提前下去扫一遍频段",
                affection: 4,
                stress: 8,
                mood: "glasses",
                reaction: [
                  "至少真干活不画饼",
                  "行，九点半 B1 见"
                ]
              }
            ]
          }
        ]
      }
    ],

    // ==================== DAY 1: W2 一模出分日 · 《零分次品》 ====================
    [
      {
        id: "d1_mahiru",
        cid: "mahiru",
        nick: "真昼",
        title: "直拍录音",
        time: "01:08",
        recall: "“真昼” 撤回了一条语音",
        preview: "千禧刚把今晚演出的直拍发群里了",
        turns: [
          {
            mood: "shy",
            incoming: [
              "千禧刚把《零分次品》直拍发群里了",
              "我躲被窝里戴耳机听了三遍",
              "原来我站台上喊出来的时候，声音没想象中那么抖"
            ],
            options: [
              {
                reply: "词是你自己写的，站上去本来就不虚。前排好几个高三的都听哭了",
                affection: 8,
                stress: 16,
                mood: "shy",
                reaction: [
                  "我看见最前头有个穿校服的女生",
                  "边哭边把数学卷子撕了",
                  "说实话我那会儿也差点绷不住"
                ]
              },
              {
                reply: "副歌换气那下卡得贼准，比前两天排练稳多了",
                affection: 5,
                stress: 12,
                mood: "normal",
                reaction: [
                  "零音上台前塞了我颗薄荷糖",
                  "说紧张就咬碎，还真有用"
                ]
              },
              {
                reply: "别躲被窝里偷听了，明天店里音响循环放",
                affection: 3,
                stress: 9,
                mood: "shy",
                reaction: [
                  "别！！绝对不行",
                  "你要敢公放我明天就跟千禧挤帘子后头去"
                ]
              }
            ]
          },
          {
            mood: "normal",
            incoming: [
              "我妈刚才发微信问我一模没考是不是彻底废了",
              "盯着看了半天，这次没秒回认错"
            ],
            options: [
              {
                reply: "不想回就先放着，手机扣枕头底下睡觉。今晚你已经很棒了",
                affection: 9,
                stress: 16,
                mood: "shy",
                reaction: [
                  "嗯",
                  "已经设免打扰了",
                  "谢谢店长，晚安"
                ]
              },
              {
                reply: "哪天她真找来店里别自己硬扛，喊我出来说",
                affection: 6,
                stress: 12,
                mood: "normal",
                reaction: [
                  "听你这么说踏实多了",
                  "今晚应该能睡个整觉，晚安"
                ]
              },
              {
                reply: "半夜别看让人堵心的消息，折叠掉睡醒再说",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "嗯，折叠了",
                  "今天辛苦，早点睡"
                ]
              }
            ]
          }
        ]
      },
      {
        id: "d1_kohaku",
        cid: "kohaku",
        nick: "琥珀",
        title: "明早菜场",
        time: "00:46",
        recall: "“琥珀” 撤回了一条消息",
        preview: "老板还没睡呐，刚从医院出来",
        turns: [
          {
            mood: "normal",
            incoming: [
              "老板还没睡呐",
              "刚给外婆送完汤从医院出来",
              "店里番茄酱和鸡胸肉快见底了，明早六点我去早市顺路拎回来"
            ],
            options: [
              {
                reply: "你六点老实睡觉，清单发我，早市我去扛",
                affection: 8,
                stress: 16,
                mood: "shy",
                reaction: [
                  "哎呀你哪会挑番茄呀，回头买一堆青屁股",
                  "行吧，三号门进去第二家王阿姨，报我名字不坑你",
                  "谢啦老板！"
                ]
              },
              {
                reply: "菜不急，外婆今晚烧退了没？以后下午送饭直接早走半小时",
                affection: 7,
                stress: 14,
                mood: "shy",
                reaction: [
                  "退烧了，喝完汤睡得可香",
                  "还念叨咱店里草莓奶好喝呢",
                  "谢谢老板体谅，我就是怕店里忙不过来"
                ]
              },
              {
                reply: "别自己扛了，把单子发我直接叫个批发闪送到后门",
                affection: 4,
                stress: 10,
                mood: "normal",
                reaction: [
                  "配送费好贵的，咱刚交完第一期房租呢",
                  "行吧听老板的，省点胳膊明天颠勺"
                ]
              }
            ]
          },
          {
            mood: "shy",
            incoming: [
              "看真昼跟零音台上那么亮眼挺高兴的",
              "偶尔会觉得我只会做饭改衣服，好像帮不上啥大忙"
            ],
            options: [
              {
                reply: "少胡说，没你撑着厨房和演出服，这店第一周就散了",
                affection: 8,
                stress: 15,
                mood: "shy",
                reaction: [
                  "怎么突然夸这么直白啊怪不好意思的",
                  "那我明天多试一款特调！",
                  "老板早点睡，晚安"
                ]
              },
              {
                reply: "你翻翻账本，一楼餐食是最稳的现金流，全靠你托着",
                affection: 5,
                stress: 11,
                mood: "normal",
                reaction: [
                  "哈哈夸厨艺我最爱听",
                  "明早给你留份双倍芝士蛋包饭，晚安！"
                ]
              },
              {
                reply: "会做饭还会裁缝，外面多少店想挖你呢",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "哪儿也不去，就守着你们几个不省心的",
                  "晚安老板"
                ]
              }
            ]
          }
        ]
      }
    ],

    // ==================== DAY 2: W4 真昼生日 ====================
    [
      {
        id: "d2_mahiru",
        cid: "mahiru",
        nick: "真昼",
        title: "备用钥匙",
        time: "01:02",
        recall: "“真昼” 撤回了一条消息",
        preview: "回到屋里了，钥匙挂钥匙扣上了",
        turns: [
          {
            mood: "shy",
            incoming: [
              "回到出租屋了",
              "那把 404 的备用钥匙我挂草莓挂件旁边了",
              "问一下，你怎么知道我不爱吃蛋糕上面那层厚奶油的？我没提过吧"
            ],
            options: [
              {
                reply: "每次试吃甜品你都拿小叉子把奶油悄悄拨盘子边",
                affection: 9,
                stress: 16,
                mood: "shy",
                reaction: [
                  "你站吧台后头怎么连这个都在看啊",
                  "以前家里过生日全是双层奶油，吃两口就发腻又不敢说",
                  "今天那个正好"
                ]
              },
              {
                reply: "琥珀在厨房看出来提了一嘴，顺手帮你全刮了",
                affection: 5,
                stress: 12,
                mood: "normal",
                reaction: [
                  "琥珀也太细心了",
                  "不过你特意等散场才端出来，挺感动的"
                ]
              },
              {
                reply: "瞎猜的，我自己也不爱吃齁甜的奶油",
                affection: 3,
                stress: 9,
                mood: "shy",
                reaction: [
                  "嘴真硬",
                  "明明刮得平平整整，连草莓蒂都摘干净了"
                ]
              }
            ]
          },
          {
            mood: "shy",
            incoming: [
              "那把钥匙……以后半夜睡不着或者心情差",
              "真能随时开门进来坐着啊？"
            ],
            options: [
              {
                reply: "随时来，吧台左下角冰柜一直留着草莓奶",
                affection: 9,
                stress: 16,
                mood: "shy",
                reaction: [
                  "嗯",
                  "今年这个生日，是我记事以来最开心的一次",
                  "晚安，陆沉"
                ]
              },
              {
                reply: "随便来，记得反锁门，顺手给巷口三花抓把猫粮",
                affection: 6,
                stress: 12,
                mood: "normal",
                reaction: [
                  "哈哈连流浪猫都排进值班表了",
                  "行，成交，晚安店长"
                ]
              },
              {
                reply: "钥匙都给你了还问啥，少把自己当外人",
                affection: 5,
                stress: 10,
                mood: "shy",
                reaction: [
                  "……知道了",
                  "明早准时来开店，晚安"
                ]
              }
            ]
          }
        ]
      },
      {
        id: "d2_millie",
        cid: "millie",
        nick: "千禧",
        title: "撤回的贺图",
        time: "01:33",
        recall: "“千禧” 撤回了一张图片",
        preview: "那个，刚才撤回的是画给真昼的生日图...",
        turns: [
          {
            mood: "normal",
            incoming: [
              "那个",
              "刚才撤回那张本来是熬夜画给真昼的生日 Q 版图",
              "越看线稿越歪，算了还是别拿出来社死了"
            ],
            options: [
              {
                reply: "重发一遍，明早我彩打出来贴门口黑板正中间",
                affection: 8,
                stress: 15,
                mood: "happy",
                reaction: [
                  "[图片：四只小猫围着草莓蛋糕，边上站着端咖啡的黑眼圈店长]",
                  "真贴门口啊……那我把右下角签名改小点"
                ]
              },
              {
                reply: "真昼肯定喜欢，直接扔四人小群里吧",
                affection: 5,
                stress: 12,
                mood: "happy",
                reaction: [
                  "行……我发完立刻关机装死",
                  "已发送，再见世界"
                ]
              },
              {
                reply: "别老把自己画在帘子后头只露两根呆毛，正脸补上",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "画正脸太羞耻了",
                  "下回画成抱掌机的猫吧，算半个正脸"
                ]
              }
            ]
          },
          {
            mood: "happy",
            incoming: [
              "以前加的群和兼职我从来没待满过三周",
              "一到聚餐就删号跑路，今天居然跟着一起吹蜡烛了"
            ],
            options: [
              {
                reply: "不想社交就继续缩帘子后头，没人逼你勉强搭话",
                affection: 9,
                stress: 15,
                mood: "happy",
                reaction: [
                  "吧台最里头那个插座我贴了名牌",
                  "这次不删号跑路了",
                  "晚安老板"
                ]
              },
              {
                reply: "今天你抓拍那几张生日花絮绝了，直接能当官号封面",
                affection: 6,
                stress: 11,
                mood: "happy",
                reaction: [
                  "嘿嘿抓拍光影我还是有点东西的",
                  "明早修完发你，睡啦"
                ]
              },
              {
                reply: "习惯了就好，店里这几个都不咬人",
                affection: 4,
                stress: 8,
                mood: "normal",
                reaction: [
                  "嗯，琥珀塞的曲奇也挺好吃",
                  "晚安"
                ]
              }
            ]
          }
        ]
      }
    ],

    // ==================== DAY 3: W5 万圣节夜场 ====================
    [
      {
        id: "d3_millie",
        cid: "millie",
        nick: "千禧",
        title: "披床单发糖",
        time: "01:18",
        recall: "“千禧” 撤回了一条语音",
        preview: "救命，回来半小时了心跳还一百二",
        turns: [
          {
            mood: "happy",
            incoming: [
              "老板救命",
              "回来半小时了心跳还在蹦迪",
              "刚才披床单下去发糖，有个女生说她天天追我剪的切片……"
            ],
            options: [
              {
                reply: "她追的是认真剪片的苏千禧，今天迈出吧台挺帅的",
                affection: 9,
                stress: 16,
                mood: "happy",
                reaction: [
                  "呜哇别夸了想钻床单里滚两圈",
                  "原来线下被人当面喜欢是这种感觉"
                ]
              },
              {
                reply: "琥珀剪那俩眼睛洞简直神来之笔，物理防社恐",
                affection: 5,
                stress: 12,
                mood: "happy",
                reaction: [
                  "哈哈哈白床单是我的本体战甲！",
                  "洗完晾阳台上了，下回接着用"
                ]
              },
              {
                reply: "喝口温水顺顺气，别兴奋得通宵失眠",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "收到，摘耳机强行闭眼",
                  "保证不刷评论区到三点"
                ]
              }
            ]
          },
          {
            mood: "happy",
            incoming: [
              "万圣夜切片我想剪个全员踩点",
              "调音台旁边拍到你一张侧脸还挺帅，给你剪进去两秒？"
            ],
            options: [
              {
                reply: "行，但 C 位留给你发糖和零音甩麦，我当背景板",
                affection: 8,
                stress: 14,
                mood: "happy",
                reaction: [
                  "成交！顺手给你调个电影滤镜",
                  "评论区绝对一堆问店长微信的，晚安！"
                ]
              },
              {
                reply: "宣发总监自己拍板就行，剪完直接发不用审",
                affection: 6,
                stress: 11,
                mood: "happy",
                reaction: [
                  "获得无限开火权！爽了",
                  "明早给你看成片，晚安"
                ]
              },
              {
                reply: "饶了我吧，我一上镜跟开需求评审会一样板着脸",
                affection: 3,
                stress: 8,
                mood: "normal",
                reaction: [
                  "反差萌才吸粉好吧",
                  "行那只放你递草莓奶的手部特写，溜了"
                ]
              }
            ]
          }
        ]
      },
      {
        id: "d3_reine",
        cid: "reine",
        nick: "零音",
        title: "高音劈了",
        time: "01:40",
        recall: "“零音” 撤回了一条消息",
        preview: "安可那首高音劈了一点，听出来没",
        turns: [
          {
            mood: "glasses",
            incoming: [
              "陆沉",
              "刚才万圣节安可那首，第二段副歌高音劈了一点",
              "你在调音台肯定听出来了吧"
            ],
            options: [
              {
                reply: "听出来了，不过那下撕裂感正好把台下点炸了。就是嗓子得护着点",
                affection: 8,
                stress: 15,
                mood: "glasses",
                reaction: [
                  "也就你能把破音夸出花来",
                  "喉咙确实有点冒烟，琥珀塞了我一盒胖大海"
                ]
              },
              {
                reply: "穿厚斗篷连唱八首铁嗓子也顶不住，下次歌单砍两首",
                affection: 6,
                stress: 13,
                mood: "normal",
                reaction: [
                  "我又不是娇气主唱",
                  "行吧，下回中间塞一首让真昼和琥珀上来合唱"
                ]
              },
              {
                reply: "底下尖叫太吵没听清，我光顾着算今晚够不够交房租",
                affection: 3,
                stress: 8,
                mood: "normal",
                reaction: [
                  "掉钱眼里的老板",
                  "房租交上了就行，没白哑这回嗓子"
                ]
              }
            ]
          },
          {
            mood: "glasses",
            incoming: [
              "以前乐队散伙时吉他手说我这倔脾气早晚把路走死",
              "刚才散场看你们几个在门口扫彩带，觉得……好像没走死"
            ],
            options: [
              {
                reply: "你只管站台上把歌唱痛快，后面的烂摊子我兜着",
                affection: 9,
                stress: 15,
                mood: "shy",
                reaction: [
                  "……这话我截屏了",
                  "跨年场调音敢掉链子我拿吉他拍你",
                  "睡了"
                ]
              },
              {
                reply: "现在扫彩带调音剪片都有人一块干，不再是你一个人死磕了",
                affection: 6,
                stress: 11,
                mood: "normal",
                reaction: [
                  "确实，虽然真昼贝斯偶尔还慢半拍",
                  "凑一块挺带劲的，晚安"
                ]
              },
              {
                reply: "大半夜别文艺了，含颗润喉糖赶紧睡",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "啧，真没情调的大叔",
                  "晚安"
                ]
              }
            ]
          }
        ]
      }
    ],

    // ==================== DAY 4: W6 台风夜 ====================
    [
      {
        id: "d4_kohaku",
        cid: "kohaku",
        nick: "琥珀",
        title: "退烧了",
        time: "01:30",
        recall: "“琥珀” 撤回了一条消息",
        preview: "刚量体温降到 37.6 了，不好意思今天...",
        turns: [
          {
            mood: "shy",
            incoming: [
              "老板，刚量了下体温，降到 37.6 了",
              "对不起啊，台风天 B1 进水那么急我还烧倒了",
              "净添乱"
            ],
            options: [
              {
                reply: "道啥歉，你淋雨去医院又跑回来扛沙袋。明天老实躺着别来",
                affection: 9,
                stress: 16,
                mood: "shy",
                reaction: [
                  "被你这么一凶反而想哭了",
                  "真昼刚才拿湿毛巾给我擦了半天额头",
                  "平时都是我照顾人，头一回被大家围着转"
                ]
              },
              {
                reply: "退烧就好，明天厨房我带真昼顶着，保证不让零音进门",
                affection: 6,
                stress: 13,
                mood: "normal",
                reaction: [
                  "哈哈听到不让零音进厨房我就放心一半了",
                  "药劲上来了，眼皮好沉"
                ]
              },
              {
                reply: "长点记性，以后头晕第一时间请假，别烧到 39.5 才说",
                affection: 4,
                stress: 10,
                mood: "normal",
                reaction: [
                  "知道了老板，以后绝不逞强",
                  "保证听话"
                ]
              }
            ]
          },
          {
            mood: "shy",
            incoming: [
              "对了陆沉，刚帮着收泡水纸箱时不小心瞅见你夹合同里的旧病历了",
              "你以前在大厂熬到住院，也没比我懂照顾自己多少吧"
            ],
            options: [
              {
                reply: "被抓包了。以后咱俩互相盯着，谁也不许再硬撑",
                affection: 9,
                stress: 16,
                mood: "shy",
                reaction: [
                  "拉钩！等我退烧了每天盯你按时吃晚饭",
                  "不许拿冰美式顶夜宵",
                  "晚安，陆沉"
                ]
              },
              {
                reply: "辞职前的老黄历了，现在至少不用凌晨三点改需求",
                affection: 6,
                stress: 12,
                mood: "normal",
                reaction: [
                  "可你黑眼圈还是好重呀",
                  "答应我今晚也早点睡行不行"
                ]
              },
              {
                reply: "病号还管起老板来了，盖好被子闭眼",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "哼，就会转移话题",
                  "退烧了再找你算账，晚安"
                ]
              }
            ]
          }
        ]
      },
      {
        id: "d4_mahiru",
        cid: "mahiru",
        nick: "真昼",
        title: "积水账单",
        time: "01:48",
        recall: "“真昼” 撤回了一条消息",
        preview: "外面风好大，我把 B1 泡水的插排估了个价",
        turns: [
          {
            mood: "normal",
            incoming: [
              "风刮得窗户砰砰响睡不着",
              "顺手把 B1 泡水的排插和地毯估了个价",
              "下周还有两万四房租，咱真撑得住吗"
            ],
            options: [
              {
                reply: "计算器放下。设备提前垫高了没坏，房租我盯着，你今晚只管睡",
                affection: 8,
                stress: 16,
                mood: "shy",
                reaction: [
                  "每次你按住账本不让我算的时候",
                  "我都觉得你其实比我们紧张，就是装淡定"
                ]
              },
              {
                reply: "刚盘过流水，只要大家别累倒，交完两万四绰绰有余",
                affection: 6,
                stress: 12,
                mood: "normal",
                reaction: [
                  "你算过数我就踏实了",
                  "明天二楼拍切我多接几单拉拉流水"
                ]
              },
              {
                reply: "明天雨停挂个台风劫后余生特调，熟客肯定来捧场",
                affection: 4,
                stress: 10,
                mood: "normal",
                reaction: [
                  "你心可真大",
                  "不过熟客确实挺吃这套梗的"
                ]
              }
            ]
          },
          {
            mood: "shy",
            incoming: [
              "看到你旧病历我吓了一跳",
              "真扛不住那天，不许一个人偷偷把店卖了或者独自签违约金，行吗"
            ],
            options: [
              {
                reply: "答应你。以后店里大事都摊吧台上，五个人一块商量",
                affection: 9,
                stress: 15,
                mood: "shy",
                reaction: [
                  "嗯，说好了",
                  "雨好像小了点，我也睡了",
                  "晚安，陆沉"
                ]
              },
              {
                reply: "乌鸦嘴，这才过一半呢，跨年千人场还没演完",
                affection: 5,
                stress: 11,
                mood: "normal",
                reaction: [
                  "哈哈也是，跨年见真章",
                  "晚安"
                ]
              },
              {
                reply: "真跑路肯定先把冰柜草莓奶全打包塞你包里",
                affection: 3,
                stress: 8,
                mood: "shy",
                reaction: [
                  "谁要你打包草莓奶啊笨蛋",
                  "睡了"
                ]
              }
            ]
          }
        ]
      }
    ],

    // ==================== DAY 5: W8 折断的工牌 ====================
    [
      {
        id: "d5_mahiru",
        cid: "mahiru",
        nick: "真昼",
        title: "你的手没事吧",
        time: "01:55",
        recall: "“真昼” 撤回了一条语音",
        preview: "对不起，今天我妈冲进店里摔杯子还骂你",
        turns: [
          {
            mood: "shy",
            incoming: [
              "陆沉，对不起",
              "今天我妈冲进店里当着客人面摔杯子骂你",
              "你把那张旧工牌掰断的时候，手是不是划破了？"
            ],
            options: [
              {
                reply: "蹭破点皮早贴创可贴了。今天你没跟着低头走，比我硬气",
                affection: 10,
                stress: 18,
                mood: "shy",
                reaction: [
                  "长这么大头一次有大人站前面说我不是附属品",
                  "刚才躲被窝偷偷哭了一场，现在好多了"
                ]
              },
              {
                reply: "破工牌留着本来就膈应，今天掰断正好翻篇，别往心里去",
                affection: 6,
                stress: 13,
                mood: "normal",
                reaction: [
                  "可那也是你干了七八年的东西",
                  "谢谢你为了我直接扔了"
                ]
              },
              {
                reply: "就摔了俩杯子算啥大事，别动不动替别人跟我道歉",
                affection: 4,
                stress: 10,
                mood: "normal",
                reaction: [
                  "嗯，不道歉了",
                  "摔碎那俩杯子钱我下月提成里扣"
                ]
              }
            ]
          },
          {
            mood: "shy",
            incoming: [
              "刚给我妈发了条长消息，说跨年演完前不回去，也不按她划的线活了",
              "手抖打错俩字还是发出去了"
            ],
            options: [
              {
                reply: "发得好。跨年夜门口留张票，不管她来不来，你把这九十天唱完",
                affection: 9,
                stress: 16,
                mood: "shy",
                reaction: [
                  "嗯，以后不再躲了",
                  "明早我要喝你亲手热的草莓奶，晚安陆沉"
                ]
              },
              {
                reply: "迈出这一步最难，后面会越来越轻快的",
                affection: 6,
                stress: 12,
                mood: "normal",
                reaction: [
                  "点完发送那一秒，胸口压了三年的石头真松了点",
                  "晚安"
                ]
              },
              {
                reply: "发完赶紧开飞行模式睡觉，别傻等她半夜回小作文",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "哈哈老板你是懂保命的",
                  "这就开飞行模式！"
                ]
              }
            ]
          }
        ]
      },
      {
        id: "d5_millie",
        cid: "millie",
        nick: "千禧",
        title: "水军黑贴",
        time: "01:42",
        recall: "“千禧” 撤回了一条消息",
        preview: "同城论坛冒出一堆黑 404 的水军贴！",
        turns: [
          {
            mood: "normal",
            incoming: [
              "老板！",
              "同城论坛半夜冒出一堆黑 404 的水军贴，瞎扯什么诱导学生辍学",
              "我写好三千字反击小作文准备冲了！"
            ],
            options: [
              {
                reply: "别跟水军对骂，把排练和碎卷子直拍剪个清爽合集，把黑流量导去咱跨年预约",
                affection: 9,
                stress: 16,
                mood: "happy",
                reaction: [
                  "草！！不愧是大厂出来的，降维打击",
                  "行，我直接往他们评论区铺满咱们现场直拍链接！"
                ]
              },
              {
                reply: "大半夜还盯着口碑护大家，辛苦了。先喝口水别气坏，明早一起处理",
                affection: 7,
                stress: 14,
                mood: "happy",
                reaction: [
                  "谁准他们瞎泼真昼脏水的",
                  "行吧听老板的先歇会儿，明早把反击素材打包好"
                ]
              },
              {
                reply: "举报留证就行，三千字长文路人根本划不完",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "也是，现在大家只看十五秒短视频",
                  "那我改成十五秒打脸混剪！"
                ]
              }
            ]
          },
          {
            mood: "happy",
            incoming: [
              "以前有人网暴我画的图，我都是直接注销账号跑路",
              "今天为了护着 404 居然敢开大号直接刚，自己都吓到了"
            ],
            options: [
              {
                reply: "以前你是一个人扛，现在后头站着我们四个，怕啥",
                affection: 9,
                stress: 15,
                mood: "happy",
                reaction: [
                  "嗯！线上这块我替 404 守着",
                  "明天看我把官号冲上同城热榜，晚安老板"
                ]
              },
              {
                reply: "敢还手是大进步，但咱主打气死黑子自己按时睡觉",
                affection: 5,
                stress: 11,
                mood: "normal",
                reaction: [
                  "遵命，设完定时发布就关电脑",
                  "晚安"
                ]
              },
              {
                reply: "记得把造谣号截图留档，真越线了我走投诉",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "老板办事就是稳，存证文件夹建好了",
                  "撤退睡觉"
                ]
              }
            ]
          }
        ]
      }
    ],

    // ==================== DAY 6: W11 谁也不许退场 ====================
    [
      {
        id: "d6_reine",
        cid: "reine",
        nick: "零音",
        title: "热搜爆了",
        time: "01:10",
        recall: "“零音” 撤回了一条消息",
        preview: "直播扯罩衫那段上热搜第一了，手机震疯了",
        turns: [
          {
            mood: "normal",
            incoming: [
              "陆沉，手机快被私信震碎了",
              "直播把赞助商硬塞的蕾丝罩衫扯掉那段冲上同城热搜第一了",
              "我是不是又闯大祸了，违约金咋办"
            ],
            options: [
              {
                reply: "扯得解气。刚才票务后台发消息，最后三百张跨年票半小时秒空，赔得起",
                affection: 9,
                stress: 16,
                mood: "normal",
                reaction: [
                  "全卖空了？？哈哈哈哈哈！",
                  "那帮穿西装的老东西现在脸肯定绿透了",
                  "爽！！"
                ]
              },
              {
                reply: "强塞衣服是他们违约在先，合同漏洞我都标好了，天塌算我的",
                affection: 8,
                stress: 15,
                mood: "shy",
                reaction: [
                  "平时闷不吭声，关键时候怎么这么会兜底",
                  "谢了，陆沉"
                ]
              },
              {
                reply: "下回扯衣服前好歹眨个眼，我在导播台差点把咖啡泼键盘上",
                affection: 4,
                stress: 10,
                mood: "normal",
                reaction: [
                  "提前说你肯定拦着！",
                  "反正现在流量赚翻了，算扯平"
                ]
              }
            ]
          },
          {
            mood: "glasses",
            incoming: [
              "堵在门口不让你独自签违约金那天，我手心全是汗",
              "没碰上你，我这辈子估计唱不到千人场"
            ],
            options: [
              {
                reply: "是你自己一直没把麦放下。跨年 B1 舞台全交给白石零音",
                affection: 9,
                stress: 16,
                mood: "shy",
                reaction: [
                  "少整这么肉麻的话啊大叔",
                  "安可多写了一段木吉他，演完去三楼露台，只唱给你听",
                  "晚安"
                ]
              },
              {
                reply: "第一天你还说我撑不过半个月，现在咱俩挺默契吧",
                affection: 6,
                stress: 12,
                mood: "normal",
                reaction: [
                  "勉强算你合格吧",
                  "最后一场好好调音，睡了"
                ]
              },
              {
                reply: "别熬夜刷热搜了，护好嗓子准备跨年",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "知道啦知道啦，马上关机",
                  "跨年见"
                ]
              }
            ]
          }
        ]
      },
      {
        id: "d6_kohaku",
        cid: "kohaku",
        nick: "琥珀",
        title: "四人入股表",
        time: "00:58",
        recall: "“琥珀” 撤回了一张图片",
        preview: "我们四个把积蓄凑了张表，不许你独自扛债",
        turns: [
          {
            mood: "normal",
            incoming: [
              "别以为今天直播救场成功就糊弄过去啦",
              "我们四个在群里凑了张表，尾期房租或者违约金真有缺口，算我们入股"
            ],
            options: [
              {
                reply: "钱留着买新衣服和给外婆补营养，你们肯留这儿就是最大入股",
                affection: 9,
                stress: 16,
                mood: "shy",
                reaction: [
                  "就知道你会拒绝",
                  "但我们早把 404 当家了呀，守住这里比存折多几个零开心"
                ]
              },
              {
                reply: "钱不要，跨年零点后的庆功火锅算陈主厨技术入股，我买单",
                affection: 6,
                stress: 12,
                mood: "happy",
                reaction: [
                  "这可是你说的！",
                  "明早就去订肥牛和手打虾滑，跨年夜吃个痛快"
                ]
              },
              {
                reply: "心意收下，明年赚钱给全员涨底薪加分红",
                affection: 5,
                stress: 10,
                mood: "normal",
                reaction: [
                  "老板大气！截屏发四人小群留证了！"
                ]
              }
            ]
          },
          {
            mood: "shy",
            incoming: [
              "这三个月看你从刚来时紧绷着脸，到现在会跟着大家在吧台笑",
              "我也觉得挺安心的"
            ],
            options: [
              {
                reply: "每次忙完抬头吧台总有热茶和你，绷不住就松下来了",
                affection: 9,
                stress: 15,
                mood: "shy",
                reaction: [
                  "老板最近怎么越来越会说话了",
                  "跨年演完去三楼吹吹风吧，留了最甜的橘子给你",
                  "晚安"
                ]
              },
              {
                reply: "托你们四个的福，比以前在写字楼看报表开心一百倍",
                affection: 6,
                stress: 11,
                mood: "normal",
                reaction: [
                  "那就一直把 404 开下去吧！",
                  "明天最后一次备场，稳稳拿下，晚安"
                ]
              },
              {
                reply: "快睡吧大姐头，明天还得靠你稳住全场",
                affection: 4,
                stress: 9,
                mood: "normal",
                reaction: [
                  "好嘞，晚安老板！"
                ]
              }
            ]
          }
        ]
      }
    ],

    // ==================== DAY 7: W12 跨年夜前夕 ====================
    [
      {
        id: "d7_mahiru",
        cid: "mahiru",
        nick: "真昼",
        title: "最后一张相纸",
        time: "23:18",
        recall: "“真昼” 撤回了一条消息",
        preview: "千人场散场了，相纸盒里还剩最后一张我没卖",
        turns: [
          {
            mood: "shy",
            incoming: [
              "后台吵死了我躲楼梯间发消息",
              "一千张票全核销完了",
              "相纸盒里剩最后一张拍立得，我藏起来没卖"
            ],
            options: [
              {
                reply: "留得好，零点烟花响之前去三楼露台咱俩合拍",
                affection: 10,
                stress: 18,
                mood: "shy",
                reaction: [
                  "嗯！！",
                  "刚才对着镜子练了半天，这次不摆营业假笑，笑自然点"
                ]
              },
              {
                reply: "先拉大家拍张五人全家福挂门口，咱俩的我再买盒新相纸慢慢拍",
                affection: 7,
                stress: 14,
                mood: "normal",
                reaction: [
                  "好呀，新相纸不许赖账哦"
                ]
              },
              {
                reply: "刚下台满头汗，外头零度，披厚羽绒服再上楼",
                affection: 5,
                stress: 11,
                mood: "shy",
                reaction: [
                  "知道啦，琥珀把你的围巾也塞给我了",
                  "等下见"
                ]
              }
            ]
          },
          {
            mood: "shy",
            incoming: [
              "九十天前刚来时我以为最多干两周就会被赶走",
              "没想到真跟你把店撑到跨年了"
            ],
            options: [
              {
                reply: "九十天只是保店期，明年后年这儿都留着你的位置",
                affection: 10,
                stress: 16,
                mood: "shy",
                reaction: [
                  "嗯！",
                  "我先上三楼占位置了，结完最后一笔房租快点上来"
                ]
              },
              {
                reply: "现在谁还敢说你是次品，404 王牌店员",
                affection: 6,
                stress: 12,
                mood: "normal",
                reaction: [
                  "嘿嘿那明年记得涨工资哦，露台见！"
                ]
              },
              {
                reply: "房租结清了，今晚全员彻底下班，上楼看烟花",
                affection: 5,
                stress: 10,
                mood: "normal",
                reaction: [
                  "好！新年快乐，陆沉"
                ]
              }
            ]
          }
        ]
      },
      {
        id: "d7_kohaku",
        cid: "kohaku",
        nick: "琥珀",
        title: "外婆的砂糖橘",
        time: "23:24",
        recall: "“琥珀” 撤回了一条消息",
        preview: "外婆听说今晚千人场爆满，托人带了袋砂糖橘",
        turns: [
          {
            mood: "happy",
            incoming: [
              "老板！外婆听说千人场爆满，托护士带了一大袋砂糖橘",
              "我剥了一整盘放三楼藤椅边了，巨甜"
            ],
            options: [
              {
                reply: "忙活九十天辛苦了，今晚你坐藤椅歇着，轮到我给你剥橘子",
                affection: 10,
                stress: 18,
                mood: "shy",
                reaction: [
                  "哎呀突然这么温柔怪不好意思的",
                  "那今晚我真偷个懒靠一会儿哦！"
                ]
              },
              {
                reply: "替我谢外婆，元旦歇两天我提水果跟你一块去医院看她",
                affection: 8,
                stress: 15,
                mood: "shy",
                reaction: [
                  "真的呀？外婆天天念叨想见见收留我的老板长啥样呢"
                ]
              },
              {
                reply: "赶紧藏俩起来，别等我上楼被零音全炫完了",
                affection: 5,
                stress: 11,
                mood: "normal",
                reaction: [
                  "放心，最甜的几个我装保温盒里单留着呢"
                ]
              }
            ]
          },
          {
            mood: "shy",
            incoming: [
              "陆沉，结完这最后一笔房租",
              "咱们是不是就真把 404 保下来了？"
            ],
            options: [
              {
                reply: "保下来了，从明早起再没人能把咱们赶出这条巷子",
                affection: 9,
                stress: 15,
                mood: "shy",
                reaction: [
                  "真好啊",
                  "三楼等你上来听倒计时，新年快乐陆沉"
                ]
              },
              {
                reply: "不但保下来了，明年还得把 B1 音响和厨房升级一遍",
                affection: 6,
                stress: 12,
                mood: "normal",
                reaction: [
                  "哈哈又开始画明年大饼了，行，陪你一起折腾！露台见"
                ]
              },
              {
                reply: "先别想明年，元旦放三天带薪假睡到自然醒",
                affection: 5,
                stress: 10,
                mood: "normal",
                reaction: [
                  "老板万岁！！快上露台宣布放假！"
                ]
              }
            ]
          }
        ]
      }
    ]
  ]
};
