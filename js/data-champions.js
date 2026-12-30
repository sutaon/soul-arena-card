/* 斗魂牌局 · 英雄数据（自动生成，勿手改）
   来源：Riot 客户端 zh_CN 16.23 + Data Dragon 16.23.1 + Meraki Analytics
   英雄 173 名 · 技能卡 692 张
   ========================================================================== */
(function (global) {
  'use strict';
  const CHAMPIONS = {
  "annie": {
    "id": "annie",
    "alias": "Annie",
    "name": "安妮",
    "title": "黑暗之女",
    "region": "符文之地",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 6,
    "tags": [
      "护盾",
      "持续伤害",
      "法术",
      "辅助"
    ],
    "blurb": "拥有危险夺命的能力，却长着一幅小大人儿的可爱模样，这就是掌握深不可测占火魔法的女孩——安妮。安妮生活在诺克萨斯北边的山脚下，但即便是在这种地方，她也依然是魔法师中的异类。她与火焰的紧密关系与生俱来——最初那些火焰是伴随着喜怒无常的冲动情绪出现的，后来她学会了如何掌握这些“好玩的小把戏”。其中，安妮最喜欢的就是她召唤亲爱的泰迪熊提伯斯——那头狂野的守护火兽。如今安妮已经迷失在了永恒的天真里，她在黑暗森林中游荡，寻觅着能陪自己玩耍的人。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/annie.png",
    "splash": "assets/splash/annie.jpg",
    "stats": {
      "hp": 560,
      "hpLv": 96,
      "mp": 418,
      "mpLv": 25,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 50,
      "adLv": 0,
      "armor": 23,
      "armorLv": 4,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.61,
      "asLv": 1.36,
      "ms": 335,
      "range": 625,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "嗜火",
      "icon": "assets/passives/annie.png",
      "desc": "每打出 <b>4</b> 张牌，下一张伤害牌额外晕眩目标 <b>1</b> 回合。",
      "original": "在施放4个技能后，安妮的下一次伤害类技能就会对目标造成短暂的晕眩效果。安妮在游戏开始时和重生时，会带着满层的【嗜火】。",
      "mods": {
        "ap": 15
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "every": 4,
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "status",
              "status": "stun",
              "stacks": 1,
              "target": "enemy"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "碎裂之火",
        "icon": "assets/abilities/annie_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>187</b> 点魔法伤害，（+80% 法术强度）。",
        "original": "安妮向目标投出注入了法力值的火球，对目标造成魔法伤害。如果目标死于碎裂之火，则碎裂之火消耗的法力值会返还给安妮，且碎裂之火的冷却时间减半。",
        "flavor": "安妮向目标投出注入了法力值的火球，对目标造成魔法伤害"
      },
      "W": {
        "key": "W",
        "name": "焚烧",
        "icon": "assets/abilities/annie_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            120,
            170,
            220,
            270
          ],
          "ap": 0.85,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>172</b> 点魔法伤害，（+85% 法术强度），施加 <b>1</b> 层灼烧。",
        "original": "安妮向锥形区域施放一道烈焰，对区域内的所有敌人造成伤害。",
        "flavor": "安妮向锥形区域施放一道烈焰，对区域内的所有敌人造成伤害"
      },
      "E": {
        "key": "E",
        "name": "熔岩护盾",
        "icon": "assets/abilities/annie_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            25,
            35,
            45,
            55,
            65
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            60,
            95,
            130,
            165,
            200
          ],
          "ap": 0.4,
          "target": "lowestAlly"
        },
        "desc": "对目标造成 <b>67</b> 点魔法伤害，（+40% 法术强度），为生命最低的友军提供 <b>130</b> 点护盾。",
        "original": "为安妮或一名友军提供一层护盾、一个爆发性的移动速度加成并且对任何用攻击或技能袭击她的敌人造成伤害。",
        "flavor": "提伯斯在被召唤出来时总会获得熔岩护盾的效果"
      },
      "R": {
        "key": "R",
        "name": "提伯斯之怒",
        "icon": "assets/abilities/annie_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            275,
            400
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>311</b> 点魔法伤害，（+75% 法术强度），施加 <b>1</b> 层晕眩，施加 <b>2</b> 层灼烧。",
        "original": "安妮召唤地狱火泰迪：提伯斯为其作战，对目标区域造成伤害，提伯斯也会攻击和烧伤站在它周围的敌人。",
        "flavor": "被动：安妮获得@RPercentPenBuff*100@%法术穿透"
      }
    }
  },
  "olaf": {
    "id": "olaf",
    "alias": "Olaf",
    "name": "奥拉夫",
    "title": "狂战士",
    "region": "弗雷尔卓德",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 3,
    "tags": [
      "护盾",
      "真实伤害",
      "重装"
    ],
    "blurb": "来自弗雷尔卓德海岸洛克法半岛的奥拉夫，是一股无坚不摧的毁灭之力，手持战斧的他一心渴望光荣地战死。奥拉夫曾在一次占卜中听到了自己将安详辞世的预言——这是懦夫的命运，也是对他们族人的莫大侮辱。为了追寻另外一种结局，在狂怒的驱动下，他在这片土地上暴跳横行，屠杀了数十名伟大的战士和传说中的野兽，只希望能够找到能够阻止自己的对手。如今的奥拉夫，是凛冬之爪部族的残酷执法者，他期待在即将到来的大战中终结自己的性命。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/olaf.png",
    "splash": "assets/splash/olaf.jpg",
    "stats": {
      "hp": 645,
      "hpLv": 119,
      "mp": 316,
      "mpLv": 50,
      "hpRegen": 6.5,
      "hpRegenLv": 0.6,
      "mpRegen": 7.5,
      "mpRegenLv": 0.6,
      "ad": 68,
      "adLv": 0,
      "armor": 35,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.72,
      "asLv": 2.7,
      "ms": 350,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "狂战之怒",
      "icon": "assets/passives/olaf.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "奥拉夫基于已损失生命值获得攻击速度和生命偷取。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "逆流投掷",
        "icon": "assets/abilities/olaf_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            110,
            160,
            210,
            260
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>230</b> 点物理伤害，（+100% 攻击力），施加 <b>1</b> 层迟滞，回复 <b>1</b> 点能量。",
        "original": "奥拉夫将战斧投至目标区域，对所有被战斧穿过的敌人造成伤害并削减他们的护甲和移动速度。如果奥拉夫捡起斧头，那么该技能冷却时间就会重置。",
        "flavor": "如果奥拉夫捡起斧头，那么该技能冷却时间就会重置"
      },
      "W": {
        "key": "W",
        "name": "挺过去",
        "icon": "assets/abilities/olaf_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            45,
            70,
            100,
            130
          ],
          "hp": 0.175,
          "target": "self"
        },
        "desc": "为自身提供 <b>81</b> 点护盾。",
        "original": "奥拉夫的攻击速度得到提升，并获得一层护盾。",
        "flavor": "奥拉夫的攻击速度得到提升，并获得一层护盾"
      },
      "E": {
        "key": "E",
        "name": "鲁莽挥击",
        "icon": "assets/abilities/olaf_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            115,
            160,
            205,
            250
          ],
          "ad": 0.5,
          "type": "true"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>187</b> 点真实伤害，（+50% 攻击力）。",
        "original": "奥拉夫以破釜沉舟之势发动进攻，对目标造成真实伤害（不受护甲与魔抗减免），同时，自身也会根据敌方所受的伤害而受到真实伤害的反噬。",
        "flavor": "奥拉夫狂野地挥舞他的双斧，造成@TotalDamage@真实伤害"
      },
      "R": {
        "key": "R",
        "name": "诸神黄昏",
        "icon": "assets/abilities/olaf_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "shield": {
          "base": [
            70,
            85,
            100
          ],
          "ap": 0.15,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "cleanse"
          }
        ],
        "desc": "为自身提供 <b>134</b> 点护盾，施加 <b>1</b> 层定身，抽 <b>1</b> 张牌。",
        "original": "奥拉夫被动获得护甲和魔法抗性提升。他可以激活这个技能来变得免疫控制效果，并且会在他保持攻击时一直持续。",
        "flavor": "奥拉夫被动获得护甲和魔法抗性提升"
      }
    }
  },
  "galio": {
    "id": "galio",
    "alias": "Galio",
    "name": "加里奥",
    "title": "正义巨像",
    "region": "德玛西亚",
    "roles": [
      "tank",
      "mage"
    ],
    "roleName": "坦克 · 法师",
    "difficulty": 5,
    "tags": [
      "控制",
      "护盾",
      "法术",
      "重装"
    ],
    "blurb": "光彩熠熠的德玛西亚城外，石巨像加里奥始终如一地守望着。他被创造出来是为了抵挡来犯的法师，却往往伫立不动数十年，直至受到强烈魔法干扰的时候才会苏醒。只要加里奥醒来，他便会利用这段时间仔细品味战斗的刺激与守护人民的荣耀。可惜胜利对他而言永远都是一件喜忧参半的事情。因为他必须摧毁的魔法力量，同时也是激活他的泉源，而每一次战斗的胜利，都会让他再次陷入不知世事的深眠之中。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/galio.png",
    "splash": "assets/splash/galio.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 126,
      "mp": 410,
      "mpLv": 40,
      "hpRegen": 8,
      "hpRegenLv": 0.8,
      "mpRegen": 9.5,
      "mpRegenLv": 0.7,
      "ad": 59,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 1.5,
      "ms": 340,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "巨像重击",
      "icon": "assets/passives/galio.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "每过若干秒，加里奥的下次普攻就能在小范围内造成额外魔法伤害。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "战争罡风",
        "icon": "assets/abilities/galio_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>164</b> 点魔法伤害，（+70% 法术强度）。",
        "original": "加里奥发射两道罡风，罡风在汇聚后会形成一团大型龙卷风，造成持续伤害。",
        "flavor": "加里奥发射两道罡风，罡风在汇聚后会形成一团大型龙卷风，造成持续伤害"
      },
      "W": {
        "key": "W",
        "name": "杜朗护盾",
        "icon": "assets/abilities/galio_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "control",
        "dmg": {
          "base": [
            20,
            30,
            40,
            50,
            60
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            45,
            45,
            45,
            45
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "taunt",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>52</b> 点魔法伤害，（+30% 法术强度），为自身提供 <b>81</b> 点护盾，施加 <b>1</b> 层嘲讽，回复 <b>1</b> 点能量。",
        "original": "加里奥在防御姿态下蓄力，同时移动速度减慢。在蓄力得以释放时，加里奥将嘲讽并伤害附近的敌人。",
        "flavor": "加里奥在防御姿态下蓄力，同时移动速度减慢"
      },
      "E": {
        "key": "E",
        "name": "正义冲拳",
        "icon": "assets/abilities/galio_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            90,
            130,
            170,
            210,
            250
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>211</b> 点魔法伤害，（+90% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "加里奥将暂时后跳然后冲锋，击飞他遇到的第一个敌方英雄。",
        "flavor": "加里奥将暂时后跳然后冲锋，击飞他遇到的第一个敌方英雄"
      },
      "R": {
        "key": "R",
        "name": "英雄登场",
        "icon": "assets/abilities/galio_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64
          ],
          "ap": 0.25,
          "target": "allAllies"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>308</b> 点魔法伤害，（+70% 法术强度），为所有友军提供 <b>95</b> 点护盾，施加 <b>1</b> 层晕眩。",
        "original": "加里奥将一名友军的当前位置作为他的着陆点，并为区域内的所有友军提供一个魔法护盾。在短暂的延迟后，加里奥会落到该位置上，然后击退附近的敌人。",
        "flavor": "在短暂的延迟后，加里奥会落到该位置上，然后击退附近的敌人"
      }
    }
  },
  "twistedfate": {
    "id": "twistedfate",
    "alias": "TwistedFate",
    "name": "崔斯特",
    "title": "卡牌大师",
    "region": "比尔吉沃特",
    "roles": [
      "mage",
      "marksman"
    ],
    "roleName": "法师 · 射手",
    "difficulty": 9,
    "tags": [
      "多段",
      "治疗",
      "法术"
    ],
    "blurb": "崔斯特是一名声名狼藉的诈骗惯犯，他让那些富人既羡慕又嫉恨，这世上任何有人烟之地都有过这位纸牌高手施展“魅力”与赌艺的足迹。他鲜少会认真干一件事，总是用一抹轻蔑的微笑和一副漫不经心的样子面对每一天。但无论什么情况，崔斯特的袖子里永远都会藏着一张王牌。",
    "quote": "",
    "color": "#7fe0c8",
    "color2": "#1f4a4a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/twistedfate.png",
    "splash": "assets/splash/twistedfate.jpg",
    "stats": {
      "hp": 604,
      "hpLv": 108,
      "mp": 333,
      "mpLv": 39,
      "hpRegen": 5.5,
      "hpRegenLv": 0.6,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 52,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.35,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 2.5,
      "ms": 330,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "灌铅骰子",
      "icon": "assets/passives/twistedfate.png",
      "desc": "参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "在击杀了一名单位后，崔斯特会投掷他的“幸运”骰，随机获得1到6的额外赏金。",
      "mods": {},
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "万能牌",
        "icon": "assets/abilities/twistedfate_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            105,
            150,
            195,
            240
          ],
          "ad": 0.5,
          "ap": 0.85,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>201</b> 点魔法伤害，（+50% 攻击力 + 85% 法术强度）。",
        "original": "崔斯特扔出三张卡牌，卡牌会对沿途的每个敌方单位造成伤害。",
        "flavor": "崔斯特扔出三张卡牌，卡牌会对沿途的每个敌方单位造成伤害"
      },
      "W": {
        "key": "W",
        "name": "选牌",
        "icon": "assets/abilities/twistedfate_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            60,
            80,
            100,
            120
          ],
          "ad": 1.0,
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>220</b> 点魔法伤害，（+100% 攻击力 + 100% 法术强度），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "崔斯特挑选魔法卡牌，用于下次攻击，并附加额外效果。",
        "flavor": "崔斯特挑选魔法卡牌，用于下次攻击，并附加额外效果"
      },
      "E": {
        "key": "E",
        "name": "卡牌骗术",
        "icon": "assets/abilities/twistedfate_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            90,
            115,
            140,
            165
          ],
          "ad": 0.2,
          "ap": 0.4,
          "type": "magic",
          "hits": 4
        },
        "target": "enemy",
        "desc": "对目标造成 <b>157</b> 点魔法伤害，共 <b>4</b> 段，（+20% 攻击力 + 40% 法术强度）。",
        "original": "崔斯特每四次攻击附加一次额外伤害。另外，崔斯特的攻击速度得到被动提升。",
        "flavor": "崔斯特每四次攻击附加一次额外伤害"
      },
      "R": {
        "key": "R",
        "name": "命运",
        "icon": "assets/abilities/twistedfate_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "获得 <b>162</b> 点护盾。",
        "original": "崔斯特为他的敌人算卜命运，短时间内显示所有敌方英雄的位置，并可使用传送，让他在引导1.5秒后传送至目标位置。",
        "flavor": "再次施放：崔斯特传送到@Effect4Amount@码以内的任何地方"
      }
    }
  },
  "xinzhao": {
    "id": "xinzhao",
    "alias": "XinZhao",
    "name": "赵信",
    "title": "德邦总管",
    "region": "德玛西亚",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 2,
    "tags": [
      "多段",
      "重装"
    ],
    "blurb": "赵信是效忠于光盾王朝的坚毅勇士。他曾经沦落于诺克萨斯的角斗场，在无数次角斗中得以幸存。被德玛西亚军队解救以后，他便立誓为这群勇敢的解放者奉献生命和忠诚。如今手持三爪长枪的赵信，正为自己的第二祖国而战，一往无前，暴虎冯河。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/xinzhao.png",
    "splash": "assets/splash/xinzhao.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 106,
      "mp": 274,
      "mpLv": 55,
      "hpRegen": 8,
      "hpRegenLv": 0.7,
      "mpRegen": 7.25,
      "mpRegenLv": 0.45,
      "ad": 63,
      "adLv": 0,
      "armor": 35,
      "armorLv": 4.4,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.645,
      "asLv": 3.5,
      "ms": 345,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "果决",
      "icon": "assets/passives/xinzhao.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命；每打出第 <b>3</b> 张牌获得护盾与能量。",
      "original": "每第三次攻击造成额外伤害并治疗赵信自身。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "self"
            },
            {
              "type": "energy",
              "amount": 1
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "三重爪击",
        "icon": "assets/abilities/xinzhao_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            105,
            150,
            195,
            240
          ],
          "ad": 1.2,
          "type": "physical",
          "hits": 3
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>244</b> 点物理伤害，共 <b>3</b> 段，（+120% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "赵信的下3次普攻将造成额外伤害并且第三次攻击将击飞目标。",
        "flavor": "赵信的下3次普攻将造成额外伤害并且第三次攻击将击飞目标"
      },
      "W": {
        "key": "W",
        "name": "风斩电刺",
        "icon": "assets/abilities/xinzhao_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            125,
            170,
            215,
            260
          ],
          "ad": 1.2,
          "ap": 0.65,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "对目标造成 <b>315</b> 点物理伤害，（+120% 攻击力 + 65% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "赵信用他的长枪斩击他的前方，之后将长枪向前刺击，并使被击中的敌人减速并对其施加被挑战印记。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "无畏冲锋",
        "icon": "assets/abilities/xinzhao_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>122</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "赵信对一名敌人发起冲锋，获得攻击速度并对范围内的所有敌人造成伤害，并使他们暂时减速。以被挑战的敌人为目标时，这个技能的施放距离会获得提升。",
        "flavor": "以被挑战的敌人为目标时，这个技能的施放距离会获得提升"
      },
      "R": {
        "key": "R",
        "name": "新月护卫",
        "icon": "assets/abilities/xinzhao_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            75,
            175,
            275
          ],
          "ad": 1.0,
          "ap": 1.1,
          "hp": 0.12,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>442</b> 点物理伤害，（+100% 攻击力 + 110% 法术强度 + 12% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "赵信被动地挑战一名近期被他造成过伤害的敌人。在主动施放时，赵信对附近的敌人们造成基于其当前生命值的伤害，并击退未被挑战的目标们，且自身变得不会受到来自圆环之外的敌人所造成的伤害。",
        "flavor": "赵信被动地挑战一名近期被他造成过伤害的敌人"
      }
    }
  },
  "urgot": {
    "id": "urgot",
    "alias": "Urgot",
    "name": "厄加特",
    "title": "无畏战车",
    "region": "祖安",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 8,
    "tags": [
      "护盾",
      "持续伤害",
      "重装"
    ],
    "blurb": "厄加特曾一度是诺克萨斯强大的处刑人，但这个让他为之杀人如麻的帝国，最后却背叛了他。铁链束缚着他，并迫使他在一个新的地方懂得了力量的真正意义——祖安地下深处的监牢矿坑——“沉钩”。后来的一场灾难让祖安城中混乱肆虐，厄加特也借机破土而出，在祖安的地下犯罪世界傲视群雄。曾经奴役他的铁链，现在是他折磨猎物的工具，他会用枪火洗礼自己新的家园，肃清那些不配苟活的人，将祖安铸成一座痛苦的熔炉。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/urgot.png",
    "splash": "assets/splash/urgot.jpg",
    "stats": {
      "hp": 655,
      "hpLv": 102,
      "mp": 340,
      "mpLv": 45,
      "hpRegen": 7.5,
      "hpRegenLv": 0.7,
      "mpRegen": 7.25,
      "mpRegenLv": 0.8,
      "ad": 63,
      "adLv": 0,
      "armor": 36,
      "armorLv": 5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 3.75,
      "ms": 330,
      "range": 350,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "回响烈焰",
      "icon": "assets/passives/urgot.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "厄加特的普攻和【净除】会周期性地触发他腿上的烈焰喷射，造成物理伤害。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "腐蚀电荷",
        "icon": "assets/abilities/urgot_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            25,
            70,
            115,
            160,
            205
          ],
          "ad": 0.7,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>124</b> 点物理伤害，（+70% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "发射一个可爆炸的电荷至目标位置，对爆炸波及到的敌人造成物理伤害和减速效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "净除",
        "icon": "assets/abilities/urgot_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          30,
          20,
          10,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            12,
            12,
            12,
            12,
            12
          ],
          "ad": 0.2,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>44</b> 点物理伤害，（+20% 攻击力），施加 <b>1</b> 层迟滞，施加 <b>2</b> 层灼烧。",
        "original": "厄加特减速自身的同时对附近的敌人们火力全开。优先攻击被厄加特近期用其它技能命中过的敌方英雄，并触发回响烈焰。",
        "flavor": "厄加特减速自身的同时对附近的敌人们火力全开"
      },
      "E": {
        "key": "E",
        "name": "鄙弃",
        "icon": "assets/abilities/urgot_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            90,
            120,
            150,
            180,
            210
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "allEnemies",
        "shield": {
          "base": [
            55,
            75,
            95,
            115,
            135
          ],
          "ad": 1.35,
          "hp": 0.135,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>275</b> 点物理伤害，（+100% 攻击力），为自身提供 <b>99</b> 点护盾，施加 <b>1</b> 层晕眩。",
        "original": "厄加特向一个方向冲锋，为自身提供护盾并践踏非英雄的敌人。如果他捕捉到一个敌方英雄，他将会停下并将该英雄抛到他的另一侧。",
        "flavor": "厄加特向一个方向冲锋，为自身提供护盾并践踏非英雄的敌人"
      },
      "R": {
        "key": "R",
        "name": "超越死亡的恐惧",
        "icon": "assets/abilities/urgot_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            225,
            350
          ],
          "ad": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>237</b> 点魔法伤害，（+50% 攻击力），施加 <b>1</b> 层恐惧。",
        "original": "厄加特发射一个化学钻头，刺穿命中的第一个敌方英雄。如果该英雄的生命值低于一定阈值，那么厄加特就会将该英雄评判为弱者并将其处决。",
        "flavor": "厄加特发射一个化学钻头，刺穿命中的第一个敌方英雄"
      }
    }
  },
  "leblanc": {
    "id": "leblanc",
    "alias": "Leblanc",
    "name": "乐芙兰",
    "title": "诡术妖姬",
    "region": "诺克萨斯",
    "roles": [
      "assassin",
      "mage"
    ],
    "roleName": "刺客 · 法师",
    "difficulty": 9,
    "tags": [
      "法术",
      "爆发"
    ],
    "blurb": "即使是在秘密团体黑色玫瑰的成员内部，乐芙兰也同样保持神秘，而乐芙兰这个名字也只是众多化名之一。这个皮肤惨白的女人自从诺克萨斯建国初期就开始操纵大小人物，推动事态发展。这位女法师能用魔法制造自己的镜像，她可以出现在任何地点、任何人面前,甚至同时现身于许多地方。乐芙兰永远都在暗处密谋策划，而她真正的动机和她变换不定的身份一样令人难以捉摸。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/leblanc.png",
    "splash": "assets/splash/leblanc.jpg",
    "stats": {
      "hp": 598,
      "hpLv": 108,
      "mp": 400,
      "mpLv": 25,
      "hpRegen": 7.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 22,
      "armorLv": 4.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 1.5,
      "ms": 340,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "镜花水月",
      "icon": "assets/passives/leblanc.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "当乐芙兰跌至40%最大生命值以下时，她会隐形1秒并创造一个幻像（不能造成伤害），幻像最多可持续8秒。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "恶意魔印",
        "icon": "assets/abilities/leblanc_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            90,
            115,
            140,
            165
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>139</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "乐芙兰朝目标投射一个魔印，造成魔法伤害并标记目标3.5秒。用一个技能对被标记的目标造成伤害时，会引爆魔印，造成附加伤害。如果这两部分伤害中有任一部分击杀了目标，那么乐芙兰就会返还此技能的法力消耗和此技能的一部分剩余冷却时间。",
        "flavor": "乐芙兰朝目标投射一个魔印，造成魔法伤害并标记目标3.5秒"
      },
      "W": {
        "key": "W",
        "name": "魔影迷踪",
        "icon": "assets/abilities/leblanc_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            115,
            155,
            195,
            235
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>173</b> 点魔法伤害，（+70% 法术强度）。",
        "original": "乐芙兰位移至目标位置，并对目标位置附近的敌人造成伤害。在接下来的4秒里，她可以激活此技能来回到她的初始位置。",
        "flavor": "乐芙兰位移至目标位置，并对目标位置附近的敌人造成伤害"
      },
      "E": {
        "key": "E",
        "name": "幻影锁链",
        "icon": "assets/abilities/leblanc_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            70,
            90,
            110,
            130
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>112</b> 点魔法伤害，（+40% 法术强度），施加 <b>1</b> 层定身。",
        "original": "乐芙兰抛出一条锁链来束缚命中的第一个敌人。如果目标持续被束缚1.5秒，那么目标就会受到额外的魔法伤害并且被禁锢。",
        "flavor": "乐芙兰抛出一条锁链来束缚命中的第一个敌人"
      },
      "R": {
        "key": "R",
        "name": "故技重施",
        "icon": "assets/abilities/leblanc_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            300,
            450
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>311</b> 点魔法伤害，（+75% 法术强度），施加 <b>1</b> 层定身。",
        "original": "乐芙兰可以施放她一个技能的故技重施版。",
        "flavor": "乐芙兰可以施放她一个技能的故技重施版"
      }
    }
  },
  "vladimir": {
    "id": "vladimir",
    "alias": "Vladimir",
    "name": "弗拉基米尔",
    "title": "猩红收割者",
    "region": "诺克萨斯",
    "roles": [
      "mage",
      "fighter"
    ],
    "roleName": "法师 · 战士",
    "difficulty": 7,
    "tags": [
      "多段",
      "治疗",
      "法术"
    ],
    "blurb": "弗拉基米尔是一个渴望凡人鲜血的魔鬼，早在诺克萨斯帝国建立之初，他就开始干涉帝国内政。他熟练掌握的血巫术，不仅能超越自然规律延长其寿命，还能让他随心所欲地控制他人的身体和思想。他用这个能力在诺克萨斯贵族奢华的沙龙聚会上聚拢了一群狂热的教众，也让他在社会底层的后巷里吸干了敌人的鲜血。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/vladimir.png",
    "splash": "assets/splash/vladimir.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 110,
      "mp": 2,
      "mpLv": 0,
      "hpRegen": 7,
      "hpRegenLv": 0.6,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 55,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.5,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 2,
      "ms": 330,
      "range": 450,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "血色契约",
      "icon": "assets/passives/vladimir.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "每30生命值加成给予弗拉基米尔1法术强度，每1法术强度给予弗拉基米尔1.6生命值（不会自我循环叠加）。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "鲜血转换",
        "icon": "assets/abilities/vladimir_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            100,
            120,
            140,
            160
          ],
          "ap": 0.6,
          "type": "magic",
          "hits": 2
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            40
          ],
          "ap": 0.35,
          "target": "self"
        },
        "desc": "对目标造成 <b>176</b> 点魔法伤害，共 <b>2</b> 段，（+60% 法术强度），为自身回复 <b>91</b> 点生命。",
        "original": "弗拉基米尔从目标敌人身上偷取生命值。当弗拉基米尔的资源槽攒满后，鲜血转换将暂时获得增益，提升伤害和治疗效果。",
        "flavor": "弗拉基米尔从目标敌人身上偷取生命值"
      },
      "W": {
        "key": "W",
        "name": "血红之池",
        "icon": "assets/abilities/vladimir_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            135,
            190,
            245,
            300
          ],
          "hp": 0.12,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>274</b> 点魔法伤害，（+12% 最大生命），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "弗拉基米尔潜入血泊之中，变得不可被选取，持续2秒。血泊上的敌人被减速，同时弗拉基米尔会从他们身上吸取生命。",
        "flavor": "弗拉基米尔潜入血泊之中，变得不可被选取，持续2秒"
      },
      "E": {
        "key": "E",
        "name": "血之潮汐",
        "icon": "assets/abilities/vladimir_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            45,
            60,
            75,
            90
          ],
          "ap": 0.35,
          "hp": 0.015,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>89</b> 点魔法伤害，（+35% 法术强度 + 2% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "弗拉基米尔消耗他的生命值来持续灌注一个蓄血库，蓄血库在释放时会对他身边的敌人造成伤害，但会被敌方单位所阻挡。",
        "flavor": "在攒满后，弗拉基米尔会被减速20%"
      },
      "R": {
        "key": "R",
        "name": "血之瘟疫",
        "icon": "assets/abilities/vladimir_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            150,
            250,
            330
          ],
          "ap": 0.7,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>308</b> 点魔法伤害，（+70% 法术强度），为自身回复 <b>308</b> 点生命，施加 <b>1</b> 层中毒。",
        "original": "弗拉基米尔令一片区域感染上剧毒瘟疫，增加受感染敌人所受的伤害。在几秒后，血之瘟疫会对被感染的敌人造成魔法伤害，并根据命中的敌方英雄数来治疗弗拉基米尔。",
        "flavor": "弗拉基米尔令一片区域感染上剧毒瘟疫，增加受感染敌人所受的伤害"
      }
    }
  },
  "fiddlesticks": {
    "id": "fiddlesticks",
    "alias": "FiddleSticks",
    "name": "费德提克",
    "title": "远古恐惧",
    "region": "符文之地",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 9,
    "tags": [
      "控制",
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "某物已在符文之地苏醒，远古且可怖。它潜伏于人类世界的边缘，被浓烈的妄想所吸引，以受害者的惊骇为食，人们将这永恒的恐怖之物称为费德提克。这个狂乱的拼凑之物挥舞着镰刀收割恐惧，摧毁不幸与之相逢的人的神志。当心乌鸦的声响，或是那<i>近乎</i>人形的怪物所发出的呓语吧……费德提克已经归来。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/fiddlesticks.png",
    "splash": "assets/splash/fiddlesticks.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 106,
      "mp": 500,
      "mpLv": 28,
      "hpRegen": 5.5,
      "hpRegenLv": 0.6,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 34,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 2.11,
      "ms": 335,
      "range": 480,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "巫骇草人",
      "icon": "assets/passives/fiddlesticks.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "费德提克的饰品会被替换为【草间人】。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "恐惧",
        "icon": "assets/abilities/fiddlesticks_Q.png",
        "cost": 65,
        "manaCosts": [
          65,
          65,
          65,
          65,
          65
        ],
        "type": "control",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ap": 0.02,
          "hp": 0.05,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>60</b> 点魔法伤害，（+2% 法术强度 + 5% 最大生命），施加 <b>1</b> 层恐惧。",
        "original": "费德提克在非战斗状态且未被敌人看见时，如果用技能对敌人造成了伤害，或者对一名敌人使用了【Q恐惧】的主动效果，都会使目标因害怕而逃跑一段时间。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "五骨丰登",
        "icon": "assets/abilities/fiddlesticks_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            120,
            180,
            240,
            300,
            360
          ],
          "ap": 0.7,
          "hp": 0.12,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            59,
            96,
            143,
            198
          ],
          "ap": 0.175,
          "hp": 0.03,
          "target": "self"
        },
        "desc": "对目标造成 <b>394</b> 点魔法伤害，（+70% 法术强度 + 12% 最大生命），为自身回复 <b>81</b> 点生命。",
        "original": "费德提克从附近敌人们身上吸取生命值，在持续结束时造成额外的处决伤害。",
        "flavor": "费德提克从附近敌人们身上吸取生命值，在持续结束时造成额外的处决伤害"
      },
      "E": {
        "key": "E",
        "name": "夜割",
        "icon": "assets/abilities/fiddlesticks_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "silence",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>153</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层沉默。",
        "original": "费德提克用它的镰刀斩击一个区域，使命中的所有敌人减速，并使斩击区域中心的敌人沉默。",
        "flavor": "处于区域正中的敌人还会受到沉默效果"
      },
      "R": {
        "key": "R",
        "name": "群鸦风暴",
        "icon": "assets/abilities/fiddlesticks_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            355,
            592,
            829
          ],
          "ap": 1.495,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>720</b> 点魔法伤害，（+150% 法术强度）。",
        "original": "一群杀人鸦盘旋于费德提克身边，每秒对范围内的所有敌方单位造成伤害。",
        "flavor": "一群杀人鸦盘旋于费德提克身边，每秒对范围内的所有敌方单位造成伤害"
      }
    }
  },
  "kayle": {
    "id": "kayle",
    "alias": "Kayle",
    "name": "凯尔",
    "title": "正义天使",
    "region": "德玛西亚",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 7,
    "tags": [
      "治疗",
      "法术"
    ],
    "blurb": "在符文战争最激烈的时刻，一位巨神星灵诞下了凯尔，她传承了母亲的荣耀，在圣火飞翼的承载下为了正义而战。她和孪生妹妹莫甘娜曾是德玛西亚的保护神——但凡人反反复复的失败最终让凯尔的幻想破灭，彻底抛弃了这个国度。但关于她用火焰长剑惩罚不义之徒的传说依然在流传，关于她终将回归的希望也依然在持续……",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/kayle.png",
    "splash": "assets/splash/kayle.jpg",
    "stats": {
      "hp": 670,
      "hpLv": 92,
      "mp": 330,
      "mpLv": 50,
      "hpRegen": 5,
      "hpRegenLv": 0.5,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 50,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.2,
      "mr": 22,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 1.5,
      "ms": 335,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "登神长阶",
      "icon": "assets/passives/kayle.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "凯尔的攻击会随着她提升等级和分配技能点而获得增强。她的羽翼将燃起圣焰，逐步提供攻击速度，移动速度，攻击距离，以及攻击附带焰浪。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "耀焰冲击",
        "icon": "assets/abilities/kayle_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            100,
            140,
            180,
            220
          ],
          "ad": 0.6,
          "ap": 0.5,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>189</b> 点魔法伤害，（+60% 攻击力 + 50% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "凯尔召出一个传送门，召唤出一把星界之剑来刺穿敌人，对命中的所有敌人造成减速、伤害和防御属性击碎效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "星界恩典",
        "icon": "assets/abilities/kayle_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "guard",
        "heal": {
          "base": [
            55,
            80,
            105,
            130,
            155
          ],
          "ap": 0.25,
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身回复 <b>113</b> 点生命，抽 <b>1</b> 张牌。",
        "original": "通过神圣的赐福，凯尔为自己和距她最近的友方英雄提供治疗和移动速度。",
        "flavor": "通过神圣的赐福，凯尔为自己和距她最近的友方英雄提供治疗和移动速度"
      },
      "E": {
        "key": "E",
        "name": "星火符刃",
        "icon": "assets/abilities/kayle_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            15,
            20,
            25,
            30,
            35
          ],
          "ad": 0.1,
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>47</b> 点魔法伤害，（+10% 攻击力 + 20% 法术强度）。",
        "original": "被动：凯尔的星界之剑，“美德”，会对她在攻击的敌人造成额外伤害。主动：凯尔的下次攻击将用星火重击她的目标，基于敌人的已损失生命值造成额外伤害。",
        "flavor": "被动：凯尔的星界之剑，“美德”，会对她在攻击的敌人造成额外伤害"
      },
      "R": {
        "key": "R",
        "name": "圣裁之刻",
        "icon": "assets/abilities/kayle_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          50,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ad": 1.0,
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "cleanse"
          }
        ],
        "desc": "对目标造成 <b>488</b> 点魔法伤害，（+100% 攻击力 + 70% 法术强度）。",
        "original": "凯尔让一名友方英雄免疫伤害，并号召曾经的正义星灵们用一阵神圣剑雨来纯化她目标附近的区域。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "masteryi": {
    "id": "masteryi",
    "alias": "MasterYi",
    "name": "易",
    "title": "无极剑圣",
    "region": "艾欧尼亚",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 4,
    "tags": [
      "护盾",
      "治疗",
      "真实伤害",
      "爆发"
    ],
    "blurb": "易大师锤炼身体、磨砺心智，直至身心合一。尽管他将暴力作为不得已的选择，但他优雅迅猛的剑法总是让这一手段显得尤为快捷。作为无极之道最后的门徒，易大师致力于这个门派的传承，用七度洞悉目镜搜寻着最有资格的人，寻找潜在的新弟子。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/masteryi.png",
    "splash": "assets/splash/masteryi.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 105,
      "mp": 251,
      "mpLv": 42,
      "hpRegen": 7.5,
      "hpRegenLv": 0.65,
      "mpRegen": 7.25,
      "mpRegenLv": 0.45,
      "ad": 65,
      "adLv": 0,
      "armor": 33,
      "armorLv": 5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.679,
      "asLv": 2.5,
      "ms": 355,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "双重打击",
      "icon": "assets/passives/masteryi.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "易大师每攻击数次，就会同时对目标进行2次打击。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "阿尔法突袭",
        "icon": "assets/abilities/masteryi_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            8,
            15,
            23,
            30,
            38
          ],
          "ad": 0.125,
          "type": "physical"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>29</b> 点物理伤害，（+13% 攻击力）。",
        "original": "易以肉眼难以发觉的速度穿梭于战场，对多个敌人造成物理伤害，同时处于不可被选取的状态下。阿尔法突袭可以暴击，并对野怪造成额外物理伤害。普通攻击可以减少阿尔法突袭的冷却时间。",
        "flavor": "阿尔法突袭可以暴击，并对野怪造成额外物理伤害"
      },
      "W": {
        "key": "W",
        "name": "冥想",
        "icon": "assets/abilities/masteryi_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "guard",
        "heal": {
          "base": [
            40,
            40,
            40,
            45,
            55
          ],
          "ap": 0.125,
          "target": "self"
        },
        "desc": "为自身回复 <b>79</b> 点生命。",
        "original": "易通过集中念力来活化他的身体，从而回复生命值，并暂时减少所受的伤害。此外，易还会为双重打击充能，并暂停无极剑道和高原血统的持续时长。",
        "flavor": "易通过集中念力来活化他的身体，从而回复生命值，并暂时减少所受的伤害"
      },
      "E": {
        "key": "E",
        "name": "无极剑道",
        "icon": "assets/abilities/masteryi_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            25,
            30,
            35,
            40
          ],
          "ad": 0.35,
          "type": "true"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>77</b> 点真实伤害，（+35% 攻击力）。",
        "original": "提供额外真实伤害至普攻",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "高原血统",
        "icon": "assets/abilities/masteryi_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "shield": {
          "base": [
            70,
            85,
            100
          ],
          "ap": 0.15,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>134</b> 点护盾，施加 <b>1</b> 层迟滞，抽 <b>1</b> 张牌。",
        "original": "易以超乎想象的身法进行移动，短时间内提升移动速度和攻击速度，并免疫减速效果。该技能激活期间，易在参与击杀一名敌方英雄的同时，会延长该技能的持续时间。在击杀和助攻后，也会被动地减少易其它技能的冷却时间。",
        "flavor": "在击杀和助攻后，也会被动地减少易其它技能的冷却时间"
      }
    }
  },
  "alistar": {
    "id": "alistar",
    "alias": "Alistar",
    "name": "阿利斯塔",
    "title": "牛头酋长",
    "region": "符文之地",
    "roles": [
      "tank",
      "support"
    ],
    "roleName": "坦克 · 辅助",
    "difficulty": 7,
    "tags": [
      "护盾",
      "重装",
      "辅助"
    ],
    "blurb": "阿利斯塔是一名威名远扬的巨力勇士，誓要为自己被屠杀的氏族向诺克萨斯帝国复仇。虽然他曾被奴役，被迫成为斗兽场中的角斗士，但他坚不可摧的意志使他免于沦为真正的野兽。现在，挣脱了奴役枷锁的他继续以受苦之人和弱者的名义战斗。他的愤怒，还有犄角、蹄子和拳头，都是他的武器。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/alistar.png",
    "splash": "assets/splash/alistar.jpg",
    "stats": {
      "hp": 685,
      "hpLv": 120,
      "mp": 350,
      "mpLv": 40,
      "hpRegen": 8.5,
      "hpRegenLv": 0.85,
      "mpRegen": 8.5,
      "mpRegenLv": 0.8,
      "ad": 62,
      "adLv": 0,
      "armor": 40,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2.125,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "凯旋怒吼",
      "icon": "assets/passives/alistar.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命；参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "阿利斯塔在对敌方英雄造成晕眩或强制位移时，或附近有敌人阵亡时，会积攒他的怒吼层数。在层数攒满后，他会治疗他自己和所有附近的友方英雄。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "大地粉碎",
        "icon": "assets/abilities/alistar_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            100,
            140,
            180,
            220
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>151</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "阿利斯塔锤击地面，对附近的敌人造成魔法伤害并使他们浮空。",
        "flavor": "阿利斯塔锤击地面，对附近的敌人造成魔法伤害并使他们浮空"
      },
      "W": {
        "key": "W",
        "name": "野蛮冲撞",
        "icon": "assets/abilities/alistar_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            110,
            165,
            220,
            275
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "阿利斯塔冲撞目标，对其造成伤害并击退目标。",
        "flavor": "阿利斯塔冲撞目标，对其造成伤害并击退目标"
      },
      "E": {
        "key": "E",
        "name": "践踏",
        "icon": "assets/abilities/alistar_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            110,
            140,
            170,
            200
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>182</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "阿利斯塔践踏附近的敌方单位，无视单位的碰撞体积并在他伤害到一名敌方英雄时获得一层充能。在满层充能时，阿利斯塔的下次对敌方英雄发起的普攻将造成额外魔法伤害和晕眩效果。",
        "flavor": "每段践踏在至少伤害到一名敌方英雄时会为阿利斯塔提供一层效果"
      },
      "R": {
        "key": "R",
        "name": "坚定意志",
        "icon": "assets/abilities/alistar_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "shield": {
          "base": [
            45,
            55,
            65
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "cleanse"
          }
        ],
        "desc": "为自身提供 <b>81</b> 点护盾。",
        "original": "阿利斯塔发出野性的咆哮，移除身上所有控制效果，并且持续时间内所受的物理和魔法伤害将减少。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "ryze": {
    "id": "ryze",
    "alias": "Ryze",
    "name": "瑞兹",
    "title": "符文法师",
    "region": "符文之地",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 7,
    "tags": [
      "法术"
    ],
    "blurb": "瑞兹是符文之地广为人知的最老练的法师之一。他生于远古，饱经风霜，肩负着不可承受之重任。这位大法师的武器，是他无可摧折的决心和丰富的秘法学识，他一生都在寻找着世界符文 ——它们是令这世界从无到有、万物成形的原生魔法所留下的碎片。他一定要找到所有这些神秘的字符，以免落入恶人之手，因为瑞兹知道它们可能给符文之地带来怎样的浩劫。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ryze.png",
    "splash": "assets/splash/ryze.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 124,
      "mp": 300,
      "mpLv": 70,
      "hpRegen": 8,
      "hpRegenLv": 0.8,
      "mpRegen": 8,
      "mpRegenLv": 1,
      "ad": 55,
      "adLv": 0,
      "armor": 22,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 2.11,
      "ms": 340,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "奥术专精",
      "icon": "assets/passives/ryze.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "瑞兹的技能会造成基于他法力值加成的额外伤害，并且他的最大法力值会基于他的法术强度来获得百分比的提升。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "超负荷",
        "icon": "assets/abilities/ryze_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          38,
          36,
          34,
          32
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            95,
            115,
            135,
            155
          ],
          "ap": 0.55,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>165</b> 点魔法伤害，（+55% 法术强度），施加 <b>1</b> 层定身，回复 <b>1</b> 点能量。",
        "original": "被动部分：瑞兹的其它基础技能会重置【超负荷】的冷却时间并且充能一层符文。当瑞兹带着2层符文施放【超负荷】时，他会获得短暂的爆发性移动速度加成。施放时，瑞兹会沿直线扔出一团纯粹能量，来对命中的第一个敌人造成伤害。如果目标身上有【涌动】效果，那么【超负荷】会造成额外伤害并弹射至附近带有【涌动】效果的敌人身上。",
        "flavor": "当瑞兹带着2层符文施放【超负荷】时，他会获得短暂的爆发性移动速度加成"
      },
      "W": {
        "key": "W",
        "name": "符文禁锢",
        "icon": "assets/abilities/ryze_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            110,
            140,
            170,
            200
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>182</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层定身。",
        "original": "瑞兹将一个目标陷入一个符文牢笼中，来对其造成伤害和减速效果。如果目标身上带有【涌动】效果，那么减速效果会替换为禁锢效果。",
        "flavor": "瑞兹将一个目标陷入一个符文牢笼中，来对其造成伤害和减速效果"
      },
      "E": {
        "key": "E",
        "name": "法术涌动",
        "icon": "assets/abilities/ryze_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          50,
          60,
          70,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>135</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "瑞兹放出一颗纯净魔法能量球，对一名敌人造成伤害并对附近的敌人造成减益效果。瑞兹的技能可以对带有该减益的敌人造成额外效果。",
        "flavor": "瑞兹的技能可以对带有该减益的敌人造成额外效果"
      },
      "R": {
        "key": "R",
        "name": "曲境折跃",
        "icon": "assets/abilities/ryze_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>365</b> 点魔法伤害，（+75% 法术强度）。",
        "original": "被动部分：【超负荷】对带有【涌动】效果的目标造成更多伤害。施放时，瑞兹会创造一个传送门来通向一个附近的位置。在若干秒后，站在传送门附近的友军会被传送至目标位置。",
        "flavor": "被动部分：【超负荷】对带有【涌动】效果的目标造成更多伤害"
      }
    }
  },
  "sion": {
    "id": "sion",
    "alias": "Sion",
    "name": "赛恩",
    "title": "亡灵战神",
    "region": "诺克萨斯",
    "roles": [
      "tank",
      "fighter"
    ],
    "roleName": "坦克 · 战士",
    "difficulty": 5,
    "tags": [
      "护盾",
      "重装"
    ],
    "blurb": "赛恩是一个来自先前时代的诺克萨斯战争英雄，曾经徒手掐死过一代德玛西亚国王。但他拒绝了死亡和湮灭，以活尸的状态继续为帝国效命。只要挡住他的去路，都会被他无差别地屠杀，敌我不分，足可证明他已经失去了从前的人性。即便如此，他腐朽的身体还是被钉进了粗糙的装甲，继续以丧心病狂的鲁莽冲上战场，在每一下巨斧的挥砍中艰难地回忆真正的自我。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/sion.png",
    "splash": "assets/splash/sion.jpg",
    "stats": {
      "hp": 655,
      "hpLv": 95,
      "mp": 400,
      "mpLv": 52,
      "hpRegen": 9,
      "hpRegenLv": 0.8,
      "mpRegen": 8,
      "mpRegenLv": 0.6,
      "ad": 68,
      "adLv": 0,
      "armor": 36,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.679,
      "asLv": 1.3,
      "ms": 345,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "死亡荣耀",
      "icon": "assets/passives/sion.png",
      "desc": "每场战斗一次：阵亡后以 <b>40%</b> 生命复活，并回复 <b>2</b> 点能量。",
      "original": "在被击杀后，赛恩会回光返照一段时间并且生命值会快速衰减。在此期间，他的攻击会变得超快，获得生命偷取，并且每次攻击会额外造成基于目标最大生命值的额外伤害。",
      "mods": {
        "healOnAttack": 12,
        "reviveOnce": true,
        "revivePct": 0.4
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "残虐猛击",
        "icon": "assets/abilities/sion_Q.png",
        "cost": 45,
        "manaCosts": [
          45,
          45,
          45,
          45,
          45
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            60,
            80,
            100,
            120
          ],
          "ad": 0.4,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>121</b> 点物理伤害，（+40% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "赛恩开始蓄力，并在释放时对他前方的一个区域进行一次强劲的猛击，对区域内的敌人造成伤害。如果他蓄力时间足够久，那么被命中的敌人还会受到击飞和晕眩效果。",
        "flavor": "如果他蓄力时间足够久，那么被命中的敌人还会受到击飞和晕眩效果"
      },
      "W": {
        "key": "W",
        "name": "灵魂熔炉",
        "icon": "assets/abilities/sion_W.png",
        "cost": 75,
        "manaCosts": [
          75,
          80,
          85,
          90,
          95
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            65,
            90,
            115,
            140
          ],
          "ap": 0.4,
          "hp": 0.12,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            60,
            75,
            90,
            105,
            120
          ],
          "ap": 0.4,
          "hp": 0.08,
          "target": "self"
        },
        "desc": "对目标造成 <b>235</b> 点魔法伤害，（+40% 法术强度 + 12% 最大生命），为自身提供 <b>130</b> 点护盾。",
        "original": "赛恩为自己套上护盾，并能在3秒后再次激活这个技能来对身边的敌人造成魔法伤害。在赛恩击杀敌人时，他会被动获得最大生命值。",
        "flavor": "在赛恩击杀敌人时，他会被动获得最大生命值"
      },
      "E": {
        "key": "E",
        "name": "杀手怒吼",
        "icon": "assets/abilities/sion_E.png",
        "cost": 35,
        "manaCosts": [
          35,
          40,
          45,
          50,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            100,
            135,
            170,
            205
          ],
          "ap": 0.55,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>147</b> 点魔法伤害，（+55% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "赛恩发射一个短程冲击波，来对命中的第一个敌人造成伤害、减速效果和破甲效果。如果冲击波命中的是小兵或者野怪，那么目标敌方单位还会被击退，对沿途的所有敌方单位造成伤害、减速和护甲击碎效果。",
        "flavor": "被命中的非英雄单位会被击退"
      },
      "R": {
        "key": "R",
        "name": "蛮横冲撞",
        "icon": "assets/abilities/sion_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            300,
            450
          ],
          "ad": 0.4,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>319</b> 点物理伤害，（+40% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "赛恩朝着一个方向冲锋，持续提升移动速度。他可以朝着鼠标悬停处进行微小的转向。当他与一名敌人产生碰撞时，他会基于敌人们与碰撞点之间的距离造成伤害和击飞效果。",
        "flavor": "赛恩朝着一个方向冲锋，持续提升移动速度"
      }
    }
  },
  "sivir": {
    "id": "sivir",
    "alias": "Sivir",
    "name": "希维尔",
    "title": "战争女神",
    "region": "恕瑞玛",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 4,
    "tags": [
      "治疗"
    ],
    "blurb": "希维尔是著名的宝藏猎人和雇佣兵队长，在恕瑞玛沙漠中进行频繁的契约交易。她的兵器是一柄颇具传奇色彩的十字刃，她曾赢得过无数次战斗，虽然她本人报价不菲，但却深得雇主青睐。她有着著名的无畏决心和无尽的野心，并且以自己的事业为傲——只要赏金够高，她就能从凶险的恕瑞玛古墓中寻回深埋于地下的宝藏。不过随着好几股远古的力量搅动着恕瑞玛的根骨，希维尔突然发现自己被裹挟着、拉扯着，卷入了截然不同的命运。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/sivir.png",
    "splash": "assets/splash/sivir.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 104,
      "mp": 340,
      "mpLv": 45,
      "hpRegen": 3.25,
      "hpRegenLv": 0.55,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 60,
      "adLv": 0,
      "armor": 30,
      "armorLv": 4,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.625,
      "asLv": 1.6,
      "ms": 335,
      "range": 500,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "敏锐疾行",
      "icon": "assets/passives/sivir.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "希维尔在攻击一名敌方英雄时，会短暂地获得移动速度提升。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "回旋之刃",
        "icon": "assets/abilities/sivir_Q.png",
        "cost": 55,
        "manaCosts": [
          55,
          60,
          65,
          70,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 1.0,
          "ap": 0.6,
          "type": "physical"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>248</b> 点物理伤害，（+100% 攻击力 + 60% 法术强度）。",
        "original": "希维尔像挥舞回力标一样挥出她的十字刃，并在往返时造成伤害。",
        "flavor": "希维尔像挥舞回力标一样挥出她的十字刃，并在往返时造成伤害"
      },
      "W": {
        "key": "W",
        "name": "弹射",
        "icon": "assets/abilities/sivir_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.3,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>32</b> 点物理伤害，（+30% 攻击力）。",
        "original": "希维尔的下几次普通攻击将获得额外攻击速度并弹射到周围的目标上，在弹射时造成削减过的伤害。",
        "flavor": "如果生成弹射的那次攻击造成了暴击，那么该次普攻的所有弹射都会暴击"
      },
      "E": {
        "key": "E",
        "name": "法术护盾",
        "icon": "assets/abilities/sivir_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "guard",
        "heal": {
          "base": [
            60,
            65,
            70,
            75,
            80
          ],
          "ap": 0.5,
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身回复 <b>135</b> 点生命，抽 <b>1</b> 张牌。",
        "original": "制造一层法术屏障，来格挡一次对着希维尔施放的敌方单体技能。如果希维尔成功格挡了一次技能，那么就会回复生命值并获得爆发性的移动速度加成。",
        "flavor": "制造一层法术屏障，来格挡一次对着希维尔施放的敌方单体技能"
      },
      "R": {
        "key": "R",
        "name": "狩猎",
        "icon": "assets/abilities/sivir_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>421</b> 点物理伤害，（+90% 攻击力）。",
        "original": "希维尔在战斗中引领她的友军，为他们提供持续一段时间的爆发性移动速度加成。此外，希维尔的攻击会缩短她的技能的冷却时间。",
        "flavor": "此外，希维尔的攻击会缩短她的技能的冷却时间"
      }
    }
  },
  "soraka": {
    "id": "soraka",
    "alias": "Soraka",
    "name": "索拉卡",
    "title": "众星之子",
    "region": "巨神峰",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 3,
    "tags": [
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "作为一个来自天界的流浪者，索拉卡放弃了不朽的神格，只为保护凡人免于受到无知与暴力天性的危害。她对遇见的每一个人都施以慈悲与怜悯——即便是那些对她心存恶念的人也不例外。尽管早已经看遍这世上的苦痛与挣扎，索拉卡依然相信符文之地的人们有着更多的潜力等待发现。",
    "quote": "",
    "color": "#ffd9a0",
    "color2": "#6a4a2a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/soraka.png",
    "splash": "assets/splash/soraka.jpg",
    "stats": {
      "hp": 605,
      "hpLv": 88,
      "mp": 425,
      "mpLv": 40,
      "hpRegen": 2.5,
      "hpRegenLv": 0.5,
      "mpRegen": 11.5,
      "mpRegenLv": 0.4,
      "ad": 50,
      "adLv": 0,
      "armor": 32,
      "armorLv": 5,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 2.14,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "拯救",
      "icon": "assets/passives/soraka.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "索拉卡在朝着附近低血量的友方英雄移动时会提升移动速度。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "流星坠落",
        "icon": "assets/abilities/soraka_Q.png",
        "cost": 45,
        "manaCosts": [
          45,
          50,
          55,
          60,
          65
        ],
        "type": "attack",
        "dmg": {
          "base": [
            85,
            120,
            155,
            190,
            225
          ],
          "ap": 0.35,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            60,
            75,
            90,
            105,
            120
          ],
          "ap": 0.3,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>172</b> 点魔法伤害，（+35% 法术强度），为自身回复 <b>124</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "一颗流星从天而降，落在目标地点，造成魔法伤害，并对区域中心的敌人造成减速效果。如果一名敌人被此技能命中，那么索拉卡就会回复生命值。",
        "flavor": "如果一名敌人被此技能命中，那么索拉卡就会回复生命值"
      },
      "W": {
        "key": "W",
        "name": "星之灌注",
        "icon": "assets/abilities/soraka_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "guard",
        "heal": {
          "base": [
            90,
            110,
            130,
            150,
            170
          ],
          "ap": 0.5,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军回复 <b>189</b> 点生命。",
        "original": "索拉卡牺牲自己的一部分生命值来治疗一个友方英雄。",
        "flavor": "索拉卡牺牲自己的一部分生命值来治疗一个友方英雄"
      },
      "E": {
        "key": "E",
        "name": "星体结界",
        "icon": "assets/abilities/soraka_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            95,
            120,
            145,
            170
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "silence",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>148</b> 点魔法伤害，（+40% 法术强度），施加 <b>1</b> 层沉默。",
        "original": "在目标区域创造一个结界，沉默结界中的所有敌人。当结界消散时，仍在结界内的敌人会被禁锢。",
        "flavor": "在目标区域创造一个结界，沉默结界中的所有敌人"
      },
      "R": {
        "key": "R",
        "name": "祈愿",
        "icon": "assets/abilities/soraka_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "heal": {
          "base": [
            150,
            250,
            330
          ],
          "ap": 0.5,
          "target": "allAllies"
        },
        "desc": "为所有友军回复 <b>297</b> 点生命。",
        "original": "索拉卡让友军充满希望，立刻使她和所有友方英雄回复生命值。",
        "flavor": "索拉卡让友军充满希望，立刻使她和所有友方英雄回复生命值"
      }
    }
  },
  "teemo": {
    "id": "teemo",
    "alias": "Teemo",
    "name": "提莫",
    "title": "迅捷斥候",
    "region": "班德尔城",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 6,
    "tags": [
      "护盾",
      "法术"
    ],
    "blurb": "不畏艰难险阻、不惧坎坷危途，提莫怀着无比的热情和欢欣的精神探索着整个世界。作为一个约德尔人，他对自己的道德观坚定不移，也对班德尔斥候的信条倍感自豪，有时候，过分的热忱甚至会让他无法看到自己的行为将会导致什么样的后果。虽然有人认为，“班德尔斥候小队”是否真实存在还有待商榷，但有一件事可以肯定，那就是提莫的信念。",
    "quote": "",
    "color": "#ffb3d4",
    "color2": "#6a3352",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/teemo.png",
    "splash": "assets/splash/teemo.jpg",
    "stats": {
      "hp": 615,
      "hpLv": 104,
      "mp": 334,
      "mpLv": 25,
      "hpRegen": 5.5,
      "hpRegenLv": 0.65,
      "mpRegen": 9.6,
      "mpRegenLv": 0.45,
      "ad": 54,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.5,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.69,
      "asLv": 3.38,
      "ms": 330,
      "range": 500,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "游击队军备",
      "icon": "assets/passives/teemo.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "如果提莫在短时间内静止站立且不受任何伤害，就会进入无定期的隐形状态。如果提莫在草丛中，他就能在移动的同时进入并保持隐形状态。离开隐形状态后，提莫会获得“出奇制胜”的增益效果，提升攻击速度，持续3秒。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "致盲吹箭",
        "icon": "assets/abilities/teemo_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            125,
            170,
            215,
            260
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "blind",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>182</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层致盲。",
        "original": "用一团强力的毒液来侵蚀一名敌人的视野，对目标单位造成伤害并使目标致盲一段时间。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "小莫快跑",
        "icon": "assets/abilities/teemo_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            50,
            60,
            70,
            80
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>81</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "提莫动如脱兔，提升移动速度，直到被敌方英雄或防御塔击中为止。提莫可以通过冲刺来获得额外移动速度，且短时间内不会因被击中而使加速效果中止。",
        "flavor": "提莫动如脱兔，提升移动速度，直到被敌方英雄或防御塔击中为止"
      },
      "E": {
        "key": "E",
        "name": "毒性射击",
        "icon": "assets/abilities/teemo_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            24,
            48,
            72,
            96,
            120
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>65</b> 点魔法伤害，（+40% 法术强度），施加 <b>1</b> 层中毒。",
        "original": "提莫每次攻击附带毒液伤害%i:OnHit% 攻击特效，造成持续性伤害，持续4秒。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "种蘑菇",
        "icon": "assets/abilities/teemo_R.png",
        "cost": 75,
        "manaCosts": [
          75,
          55,
          35
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            325,
            450
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "对目标造成 <b>387</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "提莫投掷一个可爆炸的毒性陷阱，需要消耗提莫背包里的一个蘑菇。陷阱会在被敌方踩中时爆炸，释放出一团毒云，对附近的敌人造成减速效果和持续伤害。如果提莫把一个蘑菇扔到另一个蘑菇上，那么这个蘑菇会进行弹跳，获得额外的距离。",
        "flavor": "提莫投掷一个可爆炸的毒性陷阱，需要消耗提莫背包里的一个蘑菇"
      }
    }
  },
  "tristana": {
    "id": "tristana",
    "alias": "Tristana",
    "name": "崔丝塔娜",
    "title": "麦林炮手",
    "region": "班德尔城",
    "roles": [
      "marksman",
      "assassin"
    ],
    "roleName": "射手 · 刺客",
    "difficulty": 4,
    "tags": [
      "爆发"
    ],
    "blurb": "许多约德尔人都将自己的精力花在了探索发现、发明创造或者搞恶作剧上，但崔丝塔娜却一心向往伟大勇者的冒险传奇。她听过太多关于符文之地的故事，关于不同的势力、庞大的战争。崔丝塔娜相信自己也有资格成为传奇。她毅然踏进了这个世界，扛着她信赖的加农炮“轰隆”，带着坚定的勇气和乐观精神飞身跃入战场。",
    "quote": "",
    "color": "#ffb3d4",
    "color2": "#6a3352",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/tristana.png",
    "splash": "assets/splash/tristana.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 102,
      "mp": 300,
      "mpLv": 32,
      "hpRegen": 4,
      "hpRegenLv": 0.5,
      "mpRegen": 7.2,
      "mpRegenLv": 0.45,
      "ad": 60,
      "adLv": 0,
      "armor": 30,
      "armorLv": 4,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.656,
      "asLv": 1.5,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "瞄准",
      "icon": "assets/passives/tristana.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "崔丝塔娜的射程随等级提升。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "急速射击",
        "icon": "assets/abilities/tristana_Q.png",
        "cost": 15,
        "manaCosts": [
          15,
          20,
          25,
          30,
          35
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "崔丝塔娜急速射击，短时间内提升攻击速度。",
        "flavor": "崔丝塔娜急速射击，短时间内提升攻击速度"
      },
      "W": {
        "key": "W",
        "name": "火箭跳跃",
        "icon": "assets/abilities/tristana_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          35,
          40,
          45,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ad": 1.0,
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>261</b> 点魔法伤害，（+100% 攻击力 + 50% 法术强度），施加 <b>1</b> 层迟滞，回复 <b>1</b> 点能量。",
        "original": "崔丝塔娜朝地面开火，跳跃至目标区域，落地造成伤害并减速附近敌人一小段时间。",
        "flavor": "参与击杀后，或者满层爆炸火花爆炸后，会重置这个技能的冷却时间"
      },
      "E": {
        "key": "E",
        "name": "爆炸火花",
        "icon": "assets/abilities/tristana_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            45,
            60,
            75,
            90,
            105
          ],
          "ap": 0.25,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>95</b> 点物理伤害，（+25% 法术强度）。",
        "original": "当崔丝塔娜杀死一个单位，加农炮弹会炸裂伤害周围的敌人。可通过主动施放这个技能来将一颗炸弹放置在目标身上，炸弹会在短时间内或被崔丝塔娜攻击数次后爆炸，爆炸时对目标及其附近的敌人造成伤害。",
        "flavor": "当崔丝塔娜杀死一个单位，加农炮弹会炸裂伤害周围的敌人"
      },
      "R": {
        "key": "R",
        "name": "毁灭射击",
        "icon": "assets/abilities/tristana_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            225,
            275,
            325
          ],
          "ad": 0.7,
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>535</b> 点魔法伤害，（+70% 攻击力 + 100% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "崔丝塔娜装填巨型加农炮弹攻击目标单位，造成巨大伤害并击退目标。如果目标携带着【爆炸火花】的炸弹，那么该炸弹的爆炸半径翻倍。",
        "flavor": "崔丝塔娜装填巨型加农炮弹攻击目标单位，造成巨大伤害并击退目标"
      }
    }
  },
  "warwick": {
    "id": "warwick",
    "alias": "Warwick",
    "name": "沃里克",
    "title": "祖安怒兽",
    "region": "祖安",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 3,
    "tags": [
      "多段",
      "控制",
      "治疗",
      "重装"
    ],
    "blurb": "沃里克是一头游猎于祖安灰色小巷的怪兽。经过剧痛实验的折磨，他的身体发生了变异，精密复杂的储液舱和药泵与他的血肉融为一体，不断向他的血管中注入炼金合成的愤怒激素。他从阴影中一跃而出，猎杀那些在城市最深处肆虐的罪犯。沃里克受鲜血的召唤，血腥味会让他变得癫狂。只要沾上了鲜血，就别想逃过他的猎杀。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/warwick.png",
    "splash": "assets/splash/warwick.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 99,
      "mp": 280,
      "mpLv": 35,
      "hpRegen": 4,
      "hpRegenLv": 0.75,
      "mpRegen": 7.45,
      "mpRegenLv": 0.6,
      "ad": 65,
      "adLv": 0,
      "armor": 33,
      "armorLv": 4.4,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.638,
      "asLv": 2,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "血之饥渴",
      "icon": "assets/passives/warwick.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命。",
      "original": "沃里克的普攻造成额外魔法伤害。如果沃里克的生命值低于50%，那么他会获得等额的治疗效果。如果他的生命值低于25%，则治疗效果提升至三倍。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "野兽之口",
        "icon": "assets/abilities/warwick_Q.png",
        "cost": 80,
        "manaCosts": [
          80,
          85,
          90,
          95,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 1.2,
          "ap": 1.0,
          "hp": 0.06,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            63,
            75
          ],
          "target": "self"
        },
        "desc": "对目标造成 <b>261</b> 点魔法伤害，（+120% 攻击力 + 100% 法术强度 + 6% 最大生命），为自身回复 <b>72</b> 点生命。",
        "original": "沃里克向前猛扑并撕咬他的目标，造成基于目标最大生命值的伤害，并造成基于实际伤害值的治疗效果。",
        "flavor": "蓄力：沃里克猛扑并用它的狼嘴紧咬目标，并跃到目标身后"
      },
      "W": {
        "key": "W",
        "name": "鲜血追猎",
        "icon": "assets/abilities/warwick_W.png",
        "cost": 55,
        "manaCosts": [
          55,
          55,
          55,
          55,
          55
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "沃里克感知生命值在50%以下的敌人，在朝着这些敌人移动时会获得移动速度加成，并在攻击这些敌人时会获得攻速加成。当这些敌人的生命值在25%以下时，他会狂暴并让这些加成提升至三倍。",
        "flavor": "当这些敌人的生命值在25%以下时，他会狂暴并让这些加成提升至三倍"
      },
      "E": {
        "key": "E",
        "name": "远祖嗥叫",
        "icon": "assets/abilities/warwick_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "control",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层恐惧。",
        "original": "沃里克获得持续2.5秒的伤害减免效果。在效果结束时，或者重新激活技能时，沃里克会嗥叫，使附近的敌人因恐惧而逃跑1秒。",
        "flavor": "沃里克获得持续2.5秒的伤害减免效果"
      },
      "R": {
        "key": "R",
        "name": "无尽束缚",
        "icon": "assets/abilities/warwick_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            175,
            350,
            525
          ],
          "ad": 1.67,
          "type": "magic",
          "hits": 3
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>510</b> 点魔法伤害，共 <b>3</b> 段，（+167% 攻击力），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "沃里克朝一个方向跳跃（跳跃距离可从他的移动速度加成中获益），将他所碰撞到的第一个敌方英雄压制1.5秒。",
        "flavor": "沃里克在引导期间会获得100%实际伤害值的治疗效果"
      }
    }
  },
  "nunu": {
    "id": "nunu",
    "alias": "Nunu",
    "name": "努努和威朗普",
    "title": "雪原双子",
    "region": "弗雷尔卓德",
    "roles": [
      "tank",
      "mage"
    ],
    "roleName": "坦克 · 法师",
    "difficulty": 4,
    "tags": [
      "多段",
      "控制",
      "护盾",
      "治疗"
    ],
    "blurb": "很久以前，曾有个小男孩，他要证明自己是个英雄，于是决定去杀掉一头凶猛的怪兽——但他却发现这个怪兽其实是个孤独的魔法雪人，而且他需要的只是一个朋友。雪人和男孩被古老的力量所连结，也因对雪球的共同爱好而玩到一起。努努和威朗普如今在弗雷尔卓德的土地上肆意撒欢打滚，为想象中的冒险注入鲜活的生命力。他们希望能够在前面的某个地方找到努努的母亲。如果他们能拯救她，或许他们就真的是英雄了。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/nunu.png",
    "splash": "assets/splash/nunu.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 90,
      "mp": 280,
      "mpLv": 42,
      "hpRegen": 5,
      "hpRegenLv": 0.8,
      "mpRegen": 7,
      "mpRegenLv": 0.5,
      "ad": 61,
      "adLv": 0,
      "armor": 29,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2.25,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "弗雷尔卓德的召唤",
      "icon": "assets/passives/nunu.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "努努提升威朗普和一名附近友军的攻击速度和移动速度，并使威朗普的普攻可以伤害目标周围的敌人。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "吞噬",
        "icon": "assets/abilities/nunu_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            220,
            330,
            440,
            550,
            660
          ],
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            65,
            95,
            125,
            155,
            185
          ],
          "ap": 0.9,
          "hp": 0.1,
          "target": "self"
        },
        "desc": "对目标造成 <b>396</b> 点魔法伤害，为自身回复 <b>166</b> 点生命。",
        "original": "威朗普撕咬一个小兵、野怪或敌方英雄，造成巨大伤害并回复自己的生命值。",
        "flavor": "威朗普撕咬一个小兵、野怪或敌方英雄，造成巨大伤害并回复自己的生命值"
      },
      "W": {
        "key": "W",
        "name": "史上最大雪球！",
        "icon": "assets/abilities/nunu_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "control",
        "dmg": {
          "base": [
            36,
            45,
            54,
            63,
            72
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>81</b> 点魔法伤害，（+30% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "威朗普滚起一个雪球，它的尺寸和速度将随着滚动时间而增长。雪球会伤害并击飞敌人。",
        "flavor": "威朗普滚起一个雪球，它的尺寸和速度将随着滚动时间而增长"
      },
      "E": {
        "key": "E",
        "name": "雪球飞射",
        "icon": "assets/abilities/nunu_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "control",
        "dmg": {
          "base": [
            20,
            30,
            40,
            50,
            60
          ],
          "ap": 0.8,
          "type": "magic",
          "hits": 2
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>79</b> 点魔法伤害，共 <b>2</b> 段，（+80% 法术强度），施加 <b>1</b> 层定身。",
        "original": "努努掷出多个雪球以伤害敌人。当他完成后，威朗普就会禁锢被雪球命中过的任何英雄或大型野怪。",
        "flavor": "努努掷出多个雪球以伤害敌人"
      },
      "R": {
        "key": "R",
        "name": "绝对零度",
        "icon": "assets/abilities/nunu_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            355,
            540,
            724
          ],
          "ap": 1.495,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            65,
            75,
            85
          ],
          "ap": 1.5,
          "hp": 0.3,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>720</b> 点魔法伤害，（+150% 法术强度），为自身提供 <b>198</b> 点护盾，施加 <b>2</b> 层迟滞。",
        "original": "努努和威朗普在一个区域内创造一阵强大的暴风雪，来减速敌人并在结束时造成巨额伤害。",
        "flavor": "努努和威朗普可以再次施放来使暴风雪提前结束"
      }
    }
  },
  "missfortune": {
    "id": "missfortune",
    "alias": "MissFortune",
    "name": "厄运小姐",
    "title": "赏金猎人",
    "region": "比尔吉沃特",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 1,
    "tags": [
      "法术"
    ],
    "blurb": "以美貌闻名，但却以无情立命的莎拉是一位比尔吉沃特的船长，她在这座彪悍港城的犯罪集团中塑造了不容轻视的形象。在她还是个孩子的时候，曾亲眼目睹海盗之王普朗克谋杀了自己的家人。多年以后，她残忍地报仇雪恨，将普朗克连人带舰一同炸飞。所有低估她的人都会发现，自己面对的是一个极具欺骗性的狡黠对手，一不留神就得处理几颗射进肚子里的子弹。",
    "quote": "",
    "color": "#7fe0c8",
    "color2": "#1f4a4a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/missfortune.png",
    "splash": "assets/splash/missfortune.jpg",
    "stats": {
      "hp": 625,
      "hpLv": 100,
      "mp": 300,
      "mpLv": 40,
      "hpRegen": 3.75,
      "hpRegenLv": 0.65,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 25,
      "armorLv": 4,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.656,
      "asLv": 3,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "厄运的眷顾",
      "icon": "assets/passives/missfortune.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "在对一个新目标进行普攻时，厄运小姐会造成额外物理伤害。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "一箭双雕",
        "icon": "assets/abilities/missfortune_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            45,
            70,
            95,
            120
          ],
          "ad": 1.0,
          "ap": 0.35,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>154</b> 点物理伤害，（+100% 攻击力 + 35% 法术强度）。",
        "original": "厄运小姐向敌人发射子弹，伤害他们以及他们后面的目标。两次攻击都可以施加【厄运的眷顾】。",
        "flavor": "厄运小姐向敌人发射子弹，伤害他们以及他们后面的目标"
      },
      "W": {
        "key": "W",
        "name": "大步流星",
        "icon": "assets/abilities/missfortune_W.png",
        "cost": 45,
        "manaCosts": [
          45,
          45,
          45,
          45,
          45
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "厄运小姐在不被攻击时会被动获得移动速度加成。可以主动施放这个技能来获得短时间的攻击速度加成。在【大步流星】尚未冷却完毕时，【厄运的眷顾】可减少【大步流星】的剩余持续时间。",
        "flavor": "厄运小姐在不被攻击时会被动获得移动速度加成"
      },
      "E": {
        "key": "E",
        "name": "枪林弹雨",
        "icon": "assets/abilities/missfortune_E.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 1.2,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>191</b> 点魔法伤害，（+120% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "厄运小姐发射一阵弹雨来获得目标区域的视野，对敌人造成几波伤害，并减缓他们的移动速度。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "弹幕时间",
        "icon": "assets/abilities/missfortune_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            14,
            16,
            18
          ],
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>25</b> 点物理伤害。",
        "original": "厄运小姐向她面前的锥形范围内引导一阵子弹风暴，对敌人造成大量伤害。这个技能的每波子弹都可以暴击。",
        "flavor": "厄运小姐向她面前的锥形范围内引导一阵子弹风暴，对敌人造成大量伤害"
      }
    }
  },
  "ashe": {
    "id": "ashe",
    "alias": "Ashe",
    "name": "艾希",
    "title": "寒冰射手",
    "region": "弗雷尔卓德",
    "roles": [
      "marksman",
      "support"
    ],
    "roleName": "射手 · 辅助",
    "difficulty": 4,
    "tags": [
      "辅助"
    ],
    "blurb": "作为阿瓦罗萨部族的战母，拥有寒冰血脉的艾希率领着这个北方人数最多的部落。她克己、智慧、忠于理想，但并不太适应自己作为领袖的角色。艾希与自己血脉中蕴藏的先祖魔法相通，挽起了臻冰打造的长弓，她的族人相信她就是神话中的女英雄阿瓦罗萨的转世。在人们的追随下，艾希渴望夺回那些属于部族的古代领土，让伟大的弗雷尔卓德再次实现统一。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ashe.png",
    "splash": "assets/splash/ashe.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 101,
      "mp": 280,
      "mpLv": 35,
      "hpRegen": 3.5,
      "hpRegenLv": 0.55,
      "mpRegen": 7,
      "mpRegenLv": 0.65,
      "ad": 59,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.6,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.658,
      "asLv": 3,
      "ms": 325,
      "range": 600,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "冰霜射击",
      "icon": "assets/passives/ashe.png",
      "desc": "暴击几率 <b>+15%</b>、暴击伤害 <b>+10%</b>；普通攻击施加 <b>1</b> 层迟滞。",
      "original": "艾希的攻击会让目标减速，并使艾希对这些目标造成更高伤害。艾希的暴击不会造成额外伤害，但会对目标施加一个强化版减速效果。",
      "mods": {
        "crit": 15,
        "critDmg": 10
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "slow",
              "stacks": 1,
              "target": "enemy"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "射手的专注",
        "icon": "assets/abilities/ashe_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 1.1,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>117</b> 点物理伤害，（+110% 攻击力）。",
        "original": "艾希会在攻击时聚集【全神贯注】效果。在【全神贯注】到达最大值时，艾希就能施放【射手的专注】来消耗掉所有【全神贯注】效果，以临时提升她的攻击速度，并在持续期间将她的普攻转变为一阵强力的飓风箭阵。",
        "flavor": "艾希会在攻击时聚集【全神贯注】效果"
      },
      "W": {
        "key": "W",
        "name": "万箭齐发",
        "icon": "assets/abilities/ashe_W.png",
        "cost": 75,
        "manaCosts": [
          75,
          70,
          65,
          60,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            95,
            130,
            165,
            200
          ],
          "ad": 1.1,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>225</b> 点物理伤害，（+110% 攻击力）。",
        "original": "艾希向前方的锥形范围射出多支箭，对敌人造成额外伤害。也会触发冰霜射击的效果。",
        "flavor": "艾希向前方的锥形范围射出多支箭，对敌人造成额外伤害"
      },
      "E": {
        "key": "E",
        "name": "鹰击长空",
        "icon": "assets/abilities/ashe_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "艾希将她的猎鹰之灵派去执行侦查任务，可派往地图上的任意地点。",
        "flavor": "艾希将她的猎鹰之灵派去执行侦查任务，可派往地图上的任意地点"
      },
      "R": {
        "key": "R",
        "name": "魔法水晶箭",
        "icon": "assets/abilities/ashe_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            400,
            600
          ],
          "ap": 1.2,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>425</b> 点魔法伤害，（+120% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "艾希射出一支沿直线飞行的魔法水晶箭。如果水晶箭命中了一名敌方英雄，那么它会对该英雄造成伤害和晕眩效果，晕眩时长取决于水晶箭的飞行距离。此外，该英雄附近的敌方单位会受到伤害和减速效果。",
        "flavor": "艾希射出一支沿直线飞行的魔法水晶箭"
      }
    }
  },
  "tryndamere": {
    "id": "tryndamere",
    "alias": "Tryndamere",
    "name": "泰达米尔",
    "title": "蛮族之王",
    "region": "弗雷尔卓德",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 5,
    "tags": [
      "护盾",
      "治疗",
      "爆发"
    ],
    "blurb": "桀骜不羁和无尽的愤怒，驱使着泰达米尔在弗雷尔卓德一路所向披靡。为了对即将到来的黑暗时代做好准备，他曾公开挑战北方最伟大的战士。这位愤怒的野蛮人，一直奔走在为自己被灭绝的氏族复仇的路上。但最近他开始与阿瓦洛萨部族的战母艾希联手，并在她的部落中重新安定下来。拥有非人力量与毅力的泰达米尔，是众人皆知的传奇，为自己与新盟友带来了无数次奇迹般的胜利。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/tryndamere.png",
    "splash": "assets/splash/tryndamere.jpg",
    "stats": {
      "hp": 696,
      "hpLv": 108,
      "mp": 100,
      "mpLv": 0,
      "hpRegen": 8.5,
      "hpRegenLv": 0.9,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 66,
      "adLv": 0,
      "armor": 33,
      "armorLv": 4.8,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.67,
      "asLv": 3.4,
      "ms": 345,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "战斗狂怒",
      "icon": "assets/passives/tryndamere.png",
      "desc": "每场战斗一次：受到致命伤害时不会倒下，改为保留 <b>1</b> 点生命并获得 <b>1</b> 回合无敌。",
      "original": "泰达米尔每次攻击、暴击或击杀都能获得怒气。怒气被动地增加他的暴击几率，且可以通过释放嗜血杀戮来消耗。",
      "mods": {
        "crit": 15,
        "critDmg": 10,
        "reviveOnce": true,
        "revivePct": 0.4
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "嗜血杀戮",
        "icon": "assets/abilities/tryndamere_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "guard",
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            40
          ],
          "ap": 0.012,
          "target": "self"
        },
        "desc": "为自身回复 <b>73</b> 点生命。",
        "original": "泰达米尔对战斗极度饥渴，他受伤程度越高，攻击力越强。他能通过释放【Q嗜血杀戮】消耗怒气并治疗自己。",
        "flavor": "泰达米尔对战斗极度饥渴，他受伤程度越高，攻击力越强"
      },
      "W": {
        "key": "W",
        "name": "蔑视",
        "icon": "assets/abilities/tryndamere_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层迟滞。",
        "original": "泰达米尔嘲笑敌人，减少身边敌方英雄的攻击力。背对泰达米尔的敌人还会被减速。",
        "flavor": "泰达米尔嘲笑敌人，减少身边敌方英雄的攻击力"
      },
      "E": {
        "key": "E",
        "name": "旋风斩",
        "icon": "assets/abilities/tryndamere_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            105,
            135,
            165,
            195
          ],
          "ad": 1.3,
          "ap": 0.8,
          "type": "physical"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>333</b> 点物理伤害，（+130% 攻击力 + 80% 法术强度）。",
        "original": "泰达米尔挥舞大剑冲向目标，对冲锋路线上所有敌人造成伤害。",
        "flavor": "泰达米尔挥舞大剑冲向目标，对冲锋路线上所有敌人造成伤害"
      },
      "R": {
        "key": "R",
        "name": "无尽怒火",
        "icon": "assets/abilities/tryndamere_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "shield": {
          "base": [
            70,
            85,
            100
          ],
          "ap": 0.15,
          "target": "self"
        },
        "desc": "为自身提供 <b>134</b> 点护盾。",
        "original": "泰达米尔是如此渴望战斗，以至于承受再多的伤害也不会死亡。",
        "flavor": "泰达米尔是如此渴望战斗，以至于承受再多的伤害也不会死亡"
      }
    }
  },
  "jax": {
    "id": "jax",
    "alias": "Jax",
    "name": "贾克斯",
    "title": "武器大师",
    "region": "符文之地",
    "roles": [
      "fighter"
    ],
    "roleName": "战士",
    "difficulty": 5,
    "tags": [
      "多段"
    ],
    "blurb": "无论是各种兵器的攻防技法，还是挖苦嘲讽的刻薄口才，贾克斯都无人能及。他是目前已知的最后一名艾卡西亚武器大师。曾经，故土的人们因狂妄自大而引来了虚空，导致家园被夷为平地，在那之后，贾克斯和幸存的同胞们发誓要保护仅存的一切。如今，魔法再次涌起，沉睡的威胁也再次被触动，于是贾克斯开始在瓦洛兰大陆上四处漫游。他手握艾卡西亚最后的光明，考验他遇到的每一名战士，为的是寻找与自己不相伯仲的强者，并肩作战。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/jax.png",
    "splash": "assets/splash/jax.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 103,
      "mp": 339,
      "mpLv": 52,
      "hpRegen": 8.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8.2,
      "mpRegenLv": 0.7,
      "ad": 68,
      "adLv": 0,
      "armor": 36,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.638,
      "asLv": 3.4,
      "ms": 350,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "无情连打",
      "icon": "assets/passives/jax.png",
      "desc": "攻击力 <b>+6</b>、最大生命 <b>+40</b>。",
      "original": "贾克斯连续的普通攻击，会持续地提高他的攻击速度。",
      "mods": {
        "ad": 6,
        "hp": 40
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "跳斩",
        "icon": "assets/abilities/jax_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            105,
            145,
            185,
            225
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>239</b> 点物理伤害，（+100% 攻击力）。",
        "original": "贾克斯跳向一个单位。如果目标是敌人，贾克斯会用他的武器狠狠地抽打敌人的脸，造成额外伤害。",
        "flavor": "如果目标是敌人，贾克斯会用他的武器狠狠地抽打敌人的脸，造成额外伤害"
      },
      "W": {
        "key": "W",
        "name": "蓄力一击",
        "icon": "assets/abilities/jax_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            85,
            120,
            155,
            190
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>122</b> 点魔法伤害，（+60% 法术强度）。",
        "original": "贾克斯为武器充能，使他的下次攻击能造成额外伤害。",
        "flavor": "贾克斯为武器充能，使他的下次攻击能造成额外伤害"
      },
      "E": {
        "key": "E",
        "name": "反击风暴",
        "icon": "assets/abilities/jax_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            70,
            100,
            130,
            160
          ],
          "ap": 0.7,
          "hp": 0.035,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>151</b> 点魔法伤害，（+70% 法术强度 + 4% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "贾克斯的武艺让他能够在短时间里躲闪掉所有即将到来的普通攻击，随后对所有周围的敌人快速发起反击，并将他们击晕。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "武器大师",
        "icon": "assets/abilities/jax_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            175,
            250
          ],
          "ap": 1.0,
          "type": "magic",
          "hits": 2
        },
        "target": "enemy",
        "desc": "对目标造成 <b>234</b> 点魔法伤害，共 <b>2</b> 段，（+100% 法术强度）。",
        "original": "每连续攻击2次，第3次攻击就会造成额外的魔法伤害。另外，贾克斯可以激活这个技能来在他周围造成伤害并增强他的决心，从而暂时性地提升他的护甲和魔法抗性。",
        "flavor": "每连续攻击2次，第3次攻击就会造成额外的魔法伤害"
      }
    }
  },
  "morgana": {
    "id": "morgana",
    "alias": "Morgana",
    "name": "莫甘娜",
    "title": "堕落天使",
    "region": "德玛西亚",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 1,
    "tags": [
      "控制",
      "护盾",
      "治疗",
      "持续伤害"
    ],
    "blurb": "在天界与凡间双重本性的夹缝中左右为难的莫甘娜，束缚了自己的双翼并拥抱了人性，还将自己的痛苦和怨恨施加给那些失信和堕落之人。她抗拒一切在她眼中不公正的法律和传统，并从德玛西亚的黑影中投出保护的盾牌和暗焰的锁链，在别人想要打压的暗处为真理而战。最重要的是，莫甘娜坚信，即使是被放逐、被遗弃的人，也可能有朝一日东山再起。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/morgana.png",
    "splash": "assets/splash/morgana.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 104,
      "mp": 340,
      "mpLv": 60,
      "hpRegen": 5.5,
      "hpRegenLv": 0.4,
      "mpRegen": 11,
      "mpRegenLv": 0.4,
      "ad": 56,
      "adLv": 0,
      "armor": 25,
      "armorLv": 4.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 1.53,
      "ms": 335,
      "range": 450,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "灵魂吸取",
      "icon": "assets/passives/morgana.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "莫甘娜从她的敌人身上吸取灵魂，在对英雄、大型小兵、中型野怪和大型野怪造成技能伤害时获得治疗效果。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "暗之禁锢",
        "icon": "assets/abilities/morgana_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            135,
            190,
            245,
            300
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>193</b> 点魔法伤害，（+90% 法术强度），施加 <b>1</b> 层定身。",
        "original": "莫甘娜用黑暗魔法将一名敌人禁锢在原地，迫使其感受自己造成的痛苦并对其造成魔法伤害。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "折磨之影",
        "icon": "assets/abilities/morgana_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          80,
          90,
          100,
          110
        ],
        "type": "attack",
        "dmg": {
          "base": [
            6,
            12,
            17,
            23,
            28
          ],
          "ap": 0.085,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>15</b> 点魔法伤害，（+9% 法术强度），为自身回复 <b>83</b> 点生命，施加 <b>2</b> 层灼烧。",
        "original": "莫甘娜在一个区域施放一团诅咒之影，对胆敢站在她黑色环形之中的敌人造成伤害。敌人会持续受到魔法伤害，并且生命值越低受到伤害越高。",
        "flavor": "敌人会持续受到魔法伤害，并且生命值越低受到伤害越高"
      },
      "E": {
        "key": "E",
        "name": "黑暗之盾",
        "icon": "assets/abilities/morgana_E.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "control",
        "shield": {
          "base": [
            100,
            155,
            210,
            260,
            260
          ],
          "ap": 0.7,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "为生命最低的友军提供 <b>218</b> 点护盾，施加 <b>1</b> 层定身。",
        "original": "莫甘娜为一名友方英雄涂上一层保护性的星火屏障，在被打破之前吸收魔法伤害和限制效果。",
        "flavor": "护盾会阻挡限制和定身效果，直至被打破为止"
      },
      "R": {
        "key": "R",
        "name": "灵魂镣铐",
        "icon": "assets/abilities/morgana_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            275,
            350
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "cleanse"
          }
        ],
        "desc": "对目标造成 <b>403</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "莫甘娜全力释放她的星界能量，与此同时，她的羽翼会解除束缚并且会悬浮在地面上。她将黑暗痛苦组成的锁链抽击到附近的敌方英雄身上，获得移动速度。锁链会减速并造成初段伤害，并在一段延迟后，晕眩那些未能挣脱的敌方英雄。",
        "flavor": "她将黑暗痛苦组成的锁链抽击到附近的敌方英雄身上，获得移动速度"
      }
    }
  },
  "zilean": {
    "id": "zilean",
    "alias": "Zilean",
    "name": "基兰",
    "title": "时光守护者",
    "region": "符文之地",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 6,
    "tags": [
      "护盾",
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "基兰曾是一位强大的艾卡西亚法师，在目睹了家园被虚空毁灭以后，他开始执迷于时间的流逝。他甚至没有时间为这场灾难感到悲哀，立刻就召唤了远古的时间魔法，预测全部的发展结局。从实际结果来说，他已成为不朽的存在。如今的基兰在过去、现在、未来之间漂泊，弯折、扭曲自己周围的时间，追寻那稍纵即逝的关键时刻，逆转时光，阻止艾卡西亚的毁灭。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/zilean.png",
    "splash": "assets/splash/zilean.jpg",
    "stats": {
      "hp": 574,
      "hpLv": 96,
      "mp": 452,
      "mpLv": 50,
      "hpRegen": 5.5,
      "hpRegenLv": 0.5,
      "mpRegen": 11.35,
      "mpRegenLv": 0.8,
      "ad": 52,
      "adLv": 0,
      "armor": 24,
      "armorLv": 5,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 2.13,
      "ms": 335,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "瓶中时光",
      "icon": "assets/passives/zilean.png",
      "desc": "每场战斗一次：受到致命伤害时以 <b>50%</b> 生命复活。",
      "original": "基兰将时光储存为经验值并能将其提供给他的友军。当他拥有足够的经验值来使一名友方英雄升级时，他就能通过右键点击来传授经验值。基兰自身也会获得等值的经验值。",
      "mods": {
        "ap": 18,
        "reviveOnce": true,
        "revivePct": 0.4
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "定时炸弹",
        "icon": "assets/abilities/zilean_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            115,
            165,
            230,
            300
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>184</b> 点魔法伤害，（+90% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "将一颗炸弹扔向目标区域，炸弹会附着在靠近它的单位身上（英雄优先）。炸弹会在3秒后爆炸，造成范围魔法伤害。如果炸弹被另一颗定时炸弹给提前引爆，那么还会使敌人晕眩。",
        "flavor": "将一颗炸弹扔向目标区域，炸弹会附着在靠近它的单位身上（英雄优先）"
      },
      "W": {
        "key": "W",
        "name": "穿梭未来",
        "icon": "assets/abilities/zilean_W.png",
        "cost": 35,
        "manaCosts": [
          35,
          35,
          35,
          35,
          35
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "基兰为未来的对抗做准备，减少他所有其它基础技能的冷却时间。",
        "flavor": "基兰为未来的对抗做准备，减少他所有其它基础技能的冷却时间"
      },
      "E": {
        "key": "E",
        "name": "时光发条",
        "icon": "assets/abilities/zilean_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            50,
            60,
            70,
            80
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>81</b> 点护盾，施加 <b>1</b> 层迟滞，抽 <b>1</b> 张牌。",
        "original": "基兰扭曲任意单位的时光，短时间内提升友方单位移动速度或减少敌方单位移动速度。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "时光倒流",
        "icon": "assets/abilities/zilean_R.png",
        "cost": 125,
        "manaCosts": [
          125,
          150,
          175
        ],
        "type": "ultimate",
        "heal": {
          "base": [
            330,
            330,
            330
          ],
          "ap": 2.0,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军回复 <b>702</b> 点生命。",
        "original": "基兰对友方英雄施放时光结界，若目标死亡，则时光倒流，救活目标。",
        "flavor": "基兰对友方英雄施放时光结界，若目标死亡，则时光倒流，救活目标"
      }
    }
  },
  "singed": {
    "id": "singed",
    "alias": "Singed",
    "name": "辛吉德",
    "title": "炼金术士",
    "region": "祖安",
    "roles": [
      "tank",
      "mage"
    ],
    "roleName": "坦克 · 法师",
    "difficulty": 5,
    "tags": [
      "治疗",
      "法术",
      "重装"
    ],
    "blurb": "辛吉德是一位天资卓越但品行不端的炼金术士，他的实验甚至能让最穷凶极恶的罪犯都感到反胃。他把自己的技术卖给出价最高的卖家，至于这些剧毒药剂会被用在哪里，他毫不在乎，甚至还将它们招致的混乱视作实验的一部分。他最臭名昭著的发明当属“微光”。借助微光的力量，炼金男爵把祖安变成了自己的私人游乐场。在疯狂的驱使下，辛吉德一直不断在尝试新的发明，一次比一次堕落……",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/singed.png",
    "splash": "assets/splash/singed.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 96,
      "mp": 330,
      "mpLv": 45,
      "hpRegen": 9.5,
      "hpRegenLv": 0.55,
      "mpRegen": 7.5,
      "mpRegenLv": 0.55,
      "ad": 63,
      "adLv": 0,
      "armor": 34,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.7,
      "asLv": 1.9,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "剧毒冲流",
      "icon": "assets/passives/singed.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "辛吉德借助附近英雄进行漂移，在经过他们时获得爆发性的移动速度加成。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "剧毒踪迹",
        "icon": "assets/abilities/singed_Q.png",
        "cost": 13,
        "manaCosts": [
          13,
          13,
          13,
          13,
          13
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            60,
            80,
            100,
            120
          ],
          "ap": 0.85,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>118</b> 点魔法伤害，（+85% 法术强度），施加 <b>1</b> 层中毒。",
        "original": "辛吉德在身后留下剧毒踪迹，对经过上面的敌人造成持续伤害。",
        "flavor": "辛吉德在身后留下剧毒踪迹，对经过上面的敌人造成持续伤害"
      },
      "W": {
        "key": "W",
        "name": "强力粘胶",
        "icon": "assets/abilities/singed_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "utility",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>2</b> 层迟滞。",
        "original": "扔出一瓶强力粘合剂在地上，其中的敌人会被减速和缚地。",
        "flavor": "扔出一瓶强力粘合剂在地上，其中的敌人会被减速和缚地"
      },
      "E": {
        "key": "E",
        "name": "过肩摔",
        "icon": "assets/abilities/singed_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            60,
            70,
            80,
            90
          ],
          "ap": 0.55,
          "hp": 0.06,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>190</b> 点魔法伤害，（+55% 法术强度 + 6% 最大生命），施加 <b>1</b> 层定身。",
        "original": "伤害目标敌方单位，并将他们投掷到辛吉德身后。如果辛吉德将目标扔到强力粘胶上，目标还会被禁锢。",
        "flavor": "伤害目标敌方单位，并将他们投掷到辛吉德身后"
      },
      "R": {
        "key": "R",
        "name": "疯狂药剂",
        "icon": "assets/abilities/singed_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "heal": {
          "base": [
            40,
            40,
            50
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层中毒，抽 <b>1</b> 张牌。",
        "original": "辛吉德喝下精心炮制的化学药剂，大幅提高战斗属性，并使他的【剧毒踪迹】可以施加重伤效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "evelynn": {
    "id": "evelynn",
    "alias": "Evelynn",
    "name": "伊芙琳",
    "title": "痛苦之拥",
    "region": "符文之地",
    "roles": [
      "assassin",
      "mage"
    ],
    "roleName": "刺客 · 法师",
    "difficulty": 10,
    "tags": [
      "多段",
      "法术",
      "爆发"
    ],
    "blurb": "在符文之地的黑暗裂缝中，恶魔伊芙琳一直在搜寻着下一个目标。她披着人类女性的撩人外表，勾引她的猎物。只要有人被她魅惑，伊芙琳就会显露出真正的形态，对其施加难以言喻的折磨，再从他们的痛苦中获得满足。对于这个恶魔来说，这样的欢愉只是单纯的纵情享受；但是对于符文之地上的其他人，则是一个个血肉模糊的传说，提醒着人们肉欲的危险和纵欲的代价。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/evelynn.png",
    "splash": "assets/splash/evelynn.jpg",
    "stats": {
      "hp": 642,
      "hpLv": 98,
      "mp": 315,
      "mpLv": 42,
      "hpRegen": 8.5,
      "hpRegenLv": 0.75,
      "mpRegen": 8.11,
      "mpRegenLv": 0.6,
      "ad": 61,
      "adLv": 0,
      "armor": 37,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.667,
      "asLv": 2.1,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "恶魔魅影",
      "icon": "assets/passives/evelynn.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "在非战斗状态下，伊芙琳进入【恶魔魅影】。【恶魔魅影】会在伊芙琳生命值较低时治疗她，并在6级后为她提供【伪装】。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "憎恨之刺",
        "icon": "assets/abilities/evelynn_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            25,
            30,
            35,
            40,
            45
          ],
          "ap": 0.25,
          "type": "magic",
          "hits": 3
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>59</b> 点魔法伤害，共 <b>3</b> 段，（+25% 法术强度）。",
        "original": "伊芙琳用鞭子进行抽击，对命中的第一个敌方单位造成伤害。随后，伊芙琳可以朝附近的敌人发出一列尖刺，可发射若干次。",
        "flavor": "伊芙琳用鞭子进行抽击，对命中的第一个敌方单位造成伤害"
      },
      "W": {
        "key": "W",
        "name": "引诱",
        "icon": "assets/abilities/evelynn_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            220,
            264,
            308,
            352,
            396
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "charm",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>428</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层魅惑。",
        "original": "伊芙琳诅咒她的目标，并使她在一段延时后的下次攻击或技能对目标施加魅惑和魔抗击碎效果。",
        "flavor": "伊芙琳标记一名英雄或野怪5秒"
      },
      "E": {
        "key": "E",
        "name": "鞭笞",
        "icon": "assets/abilities/evelynn_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ap": 0.03,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对所有敌人造成 <b>110</b> 点魔法伤害，（+3% 法术强度），回复 <b>1</b> 点能量。",
        "original": "伊芙琳鞭笞她的目标，并造成伤害。她随后会获得短暂持续的移动速度加成。",
        "flavor": "伊芙琳鞭笞她的目标，并造成伤害"
      },
      "R": {
        "key": "R",
        "name": "最终抚慰",
        "icon": "assets/abilities/evelynn_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            125,
            250,
            375
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>266</b> 点魔法伤害，（+75% 法术强度）。",
        "original": "伊芙琳短暂进入不可被选取状态并大肆残杀她面前区域内的敌人，然后向后位移一大段距离。",
        "flavor": "伊芙琳释放她的恶魔能量，造成大量伤害、变为不可被选取状态并向后传送"
      }
    }
  },
  "twitch": {
    "id": "twitch",
    "alias": "Twitch",
    "name": "图奇",
    "title": "瘟疫之源",
    "region": "祖安",
    "roles": [
      "marksman",
      "assassin"
    ],
    "roleName": "射手 · 刺客",
    "difficulty": 6,
    "tags": [
      "护盾",
      "爆发"
    ],
    "blurb": "虽然出身只是一只瘟疫老鼠，但图奇却靠热情成为了一位污秽的鉴赏家，他可不介意弄脏自己的爪子。他使用一把炼金动力十字弩瞄准皮城人的镀金心脏，发誓要让这些生活在上层都市的人们知道他们真实的自我究竟有多么肮脏。他总是鬼鬼祟祟蹑手蹑脚，不是在地沟区翻来翻去，就是在别的地方深挖人类的垃圾堆，寻找被丢弃的宝藏……或者是一块发霉的三明治。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/twitch.png",
    "splash": "assets/splash/twitch.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 98,
      "mp": 300,
      "mpLv": 40,
      "hpRegen": 3.75,
      "hpRegenLv": 0.6,
      "mpRegen": 7.25,
      "mpRegenLv": 0.7,
      "ad": 59,
      "adLv": 0,
      "armor": 27,
      "armorLv": 4,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.679,
      "asLv": 3,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "死亡毒液",
      "icon": "assets/passives/twitch.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "图奇的攻击会使目标感染死亡毒液%i:OnHit% 攻击特效，每秒造成真实伤害。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "埋伏",
        "icon": "assets/abilities/twitch_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "guard",
        "shield": {
          "base": [
            50,
            60,
            70,
            80,
            90
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "energy",
            "amount": 1
          },
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "为自身提供 <b>90</b> 点护盾，回复 <b>1</b> 点能量，抽 <b>1</b> 张牌。",
        "original": "图奇进入伪装状态，持续一段短暂的时间并且移动速度得到提升。当离开伪装状态后，图奇会暂时获得攻击速度加成。当一名身上带有【死亡毒液】的敌方英雄死亡时，此技能的冷却时间会重置。",
        "flavor": "图奇进入伪装状态，持续一段短暂的时间并且移动速度得到提升"
      },
      "W": {
        "key": "W",
        "name": "剧毒之桶",
        "icon": "assets/abilities/twitch_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "utility",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层迟滞。",
        "original": "图奇扔出一个毒性之桶来引爆一个区域，对区域内的敌人造成减速效果，并对他们施加死亡毒液效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "毒性爆发",
        "icon": "assets/abilities/twitch_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            15,
            20,
            25,
            30,
            35
          ],
          "ad": 0.35,
          "type": "physical"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>64</b> 点物理伤害，（+35% 攻击力），施加 <b>1</b> 层中毒。",
        "original": "图奇引爆他那卑劣的毒素，对已中毒的敌人进行更为深远的蹂躏。",
        "flavor": "图奇引爆他那卑劣的毒素，对已中毒的敌人进行更为深远的蹂躏"
      },
      "R": {
        "key": "R",
        "name": "火力全开",
        "icon": "assets/abilities/twitch_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            30,
            45,
            60
          ],
          "type": "physical"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>54</b> 点物理伤害。",
        "original": "图奇让十字弩火力全开，快速地朝他面前射出强力且射程极远的穿刺箭头，穿透沿途的所有敌人。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "karthus": {
    "id": "karthus",
    "alias": "Karthus",
    "name": "卡尔萨斯",
    "title": "死亡颂唱者",
    "region": "暗影岛",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 7,
    "tags": [
      "治疗",
      "法术"
    ],
    "blurb": "卡尔萨斯是湮灭的使者，是不死的亡灵。从来都是未见其恐怖身影，先闻其鬼魅挽歌。活着的人惧怕那些永世不得超生的亡灵，但卡尔萨斯却在亡灵的存在中只看到了美丽和纯洁，这是生与死的完美融合。当卡尔萨斯从暗影岛获得新生的时候，他决心要担任不死亡灵的使徒，把死亡的欣喜带给所有凡人。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/karthus.png",
    "splash": "assets/splash/karthus.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 110,
      "mp": 467,
      "mpLv": 31,
      "hpRegen": 6.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 46,
      "adLv": 0,
      "armor": 21,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 2.11,
      "ms": 335,
      "range": 450,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "死亡契约",
      "icon": "assets/passives/karthus.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "在死亡时，卡尔萨斯会化为一个灵体，能够继续施放技能。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "荒芜",
        "icon": "assets/abilities/karthus_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          25,
          30,
          35,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            59,
            78,
            97,
            116
          ],
          "ap": 0.35,
          "type": "magic"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>91</b> 点魔法伤害，（+35% 法术强度）。",
        "original": "卡尔萨斯在目标区域释放一次有延迟的爆炸魔法，对区域内的所有敌人造成伤害。对孤立无援的敌人造成提升过的伤害。",
        "flavor": "对孤立无援的敌人造成提升过的伤害"
      },
      "W": {
        "key": "W",
        "name": "痛苦之墙",
        "icon": "assets/abilities/karthus_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "utility",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "施加 <b>1</b> 层迟滞，抽 <b>1</b> 张牌。",
        "original": "卡尔萨斯创造一道可通过的魔能之墙。所有穿过墙体的敌方单位都会被暂时降低移动速度和魔法抗性。",
        "flavor": "卡尔萨斯创造一道可通过的魔能之墙"
      },
      "E": {
        "key": "E",
        "name": "亵渎",
        "icon": "assets/abilities/karthus_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          42,
          54,
          66,
          78
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            50,
            70,
            90,
            110
          ],
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>65</b> 点魔法伤害，（+20% 法术强度），为自身回复 <b>83</b> 点生命。",
        "original": "卡尔萨斯被动地从他的猎物那里窃取法力，每杀死一个敌人就会获得法力。卡尔萨斯也可以转化这种力量，用猎物的灵魂环绕自身，对附近的敌人造成伤害，但会急速消耗他自己的法力。",
        "flavor": "卡尔萨斯被动地从他的猎物那里窃取法力，每杀死一个敌人就会获得法力"
      },
      "R": {
        "key": "R",
        "name": "安魂曲",
        "icon": "assets/abilities/karthus_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            350,
            500
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>300</b> 点魔法伤害，无视距离。",
        "original": "安魂曲：对所有敌方英雄造成魔法伤害。",
        "flavor": "在引导3秒后，卡尔萨斯就会对所有敌方英雄造成伤害"
      }
    }
  },
  "chogath": {
    "id": "chogath",
    "alias": "Chogath",
    "name": "科加斯",
    "title": "虚空恐惧",
    "region": "虚空",
    "roles": [
      "tank",
      "mage"
    ],
    "roleName": "坦克 · 法师",
    "difficulty": 5,
    "tags": [
      "多段",
      "真实伤害",
      "法术",
      "重装"
    ],
    "blurb": "自从科加斯出现在符文之地烈日照射之下的那一刻起，它就被永不餍足的饥饿所驱使。虚空吞噬一切生命的欲望完美地体现在科加斯的身上，它复杂的生物构造能够迅速将物质转化为身体的成长，不仅会增加肌肉的质量和密度，还能让外壳变得有如钻石般坚硬。当单纯的体型增长已经不能满足它时，这只虚空生物就会将多余的物质形成锋利的骨刺吐出体外，刺穿猎物，为稍后的盛宴进行准备。",
    "quote": "",
    "color": "#c79bff",
    "color2": "#452a63",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/chogath.png",
    "splash": "assets/splash/chogath.jpg",
    "stats": {
      "hp": 644,
      "hpLv": 94,
      "mp": 270,
      "mpLv": 60,
      "hpRegen": 9,
      "hpRegenLv": 0.85,
      "mpRegen": 7.2,
      "mpRegenLv": 0.45,
      "ad": 69,
      "adLv": 0,
      "armor": 38,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.658,
      "asLv": 1.44,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "肉食者",
      "icon": "assets/passives/chogath.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "当科加斯杀死一个单位时，他会回复生命值和法力值。回复的数值会随着科加斯的等级而提升。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "破裂",
        "icon": "assets/abilities/chogath_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            140,
            200,
            260,
            320
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>198</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "使目标地面破裂，将敌人抛向空中，造成伤害并减速。",
        "flavor": "使目标地面破裂，将敌人抛向空中，造成伤害并减速"
      },
      "W": {
        "key": "W",
        "name": "野性尖叫",
        "icon": "assets/abilities/chogath_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            130,
            180,
            230,
            280
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "silence",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>182</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层沉默。",
        "original": "科加斯向面前锥形区域施放恐怖声波，造成魔法伤害并沉默数秒。",
        "flavor": "科加斯向面前锥形区域施放恐怖声波，造成魔法伤害并沉默数秒"
      },
      "E": {
        "key": "E",
        "name": "恐惧之刺",
        "icon": "assets/abilities/chogath_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            40,
            60,
            80,
            100
          ],
          "ap": 0.3,
          "hp": 0.025,
          "type": "magic",
          "hits": 3
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>81</b> 点魔法伤害，共 <b>3</b> 段，（+30% 法术强度 + 3% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "科加斯的攻击会释放致命的尖刺，伤害并减速面前所有的敌人。",
        "flavor": "科加斯的攻击会释放致命的尖刺，伤害并减速面前所有的敌人"
      },
      "R": {
        "key": "R",
        "name": "盛宴",
        "icon": "assets/abilities/chogath_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            300,
            475,
            650
          ],
          "ap": 0.5,
          "hp": 0.1,
          "type": "true"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>683</b> 点真实伤害，（+50% 法术强度 + 10% 最大生命）。",
        "original": "吞噬一个敌方单位，造成高额真实伤害。若目标被吞噬致死，科加斯就会长大，提高最大生命值。",
        "flavor": "吞噬一个敌方单位，造成高额真实伤害"
      }
    }
  },
  "amumu": {
    "id": "amumu",
    "alias": "Amumu",
    "name": "阿木木",
    "title": "殇之木乃伊",
    "region": "恕瑞玛",
    "roles": [
      "tank",
      "support"
    ],
    "roleName": "坦克 · 辅助",
    "difficulty": 3,
    "tags": [
      "重装",
      "辅助"
    ],
    "blurb": "在远古的恕瑞玛，有一个孤独而又忧郁的灵魂，阿木木。他在世间游荡，只为找到一个朋友。他遭受了一种远古的巫术诅咒，注定忍受永世的孤单——因为他的喜爱便是毁灭，被他触碰就意味着死亡。所有自称见过阿木木的人都说他是一具活生生的死尸，身材矮小，通体捆绑着青灰色的绷带。世人围绕阿木木编造了许多神话故事、民间传说和史诗传奇。这些故事世代传颂，以至于再也没人能分得清哪些是真相，哪些是幻想。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/amumu.png",
    "splash": "assets/splash/amumu.jpg",
    "stats": {
      "hp": 685,
      "hpLv": 94,
      "mp": 285,
      "mpLv": 40,
      "hpRegen": 9,
      "hpRegenLv": 0.85,
      "mpRegen": 7.4,
      "mpRegenLv": 0.55,
      "ad": 57,
      "adLv": 0,
      "armor": 33,
      "armorLv": 4,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.736,
      "asLv": 2.18,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "诅咒之触",
      "icon": "assets/passives/amumu.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "阿木木的普通攻击会诅咒他的敌人，使敌人会从即将到来的魔法伤害中承受额外真实伤害。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "绷带牵引",
        "icon": "assets/abilities/amumu_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            95,
            120,
            145,
            170
          ],
          "ap": 0.85,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>172</b> 点魔法伤害，（+85% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "阿木木向目标投掷粘稠的绷带，将自己拉向目标，并对目标造成伤害和眩晕效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "绝望光环",
        "icon": "assets/abilities/amumu_W.png",
        "cost": 8,
        "manaCosts": [
          8,
          8,
          8,
          8,
          8
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            5,
            5,
            5,
            5
          ],
          "ap": 0.005,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>9</b> 点魔法伤害，（+1% 法术强度），回复 <b>1</b> 点能量。",
        "original": "附近的敌人陷入绝望，每秒损失一定百分比的最大生命值并刷新身上的诅咒效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "阿木木的愤怒",
        "icon": "assets/abilities/amumu_E.png",
        "cost": 35,
        "manaCosts": [
          35,
          35,
          35,
          35,
          35
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            95,
            125,
            155,
            185
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>144</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "永久减少阿木木所受的物理伤害。主动施放时，阿木木可以发泄他的怒火，对周围的敌人造成伤害。阿木木每被攻击一次，该技能的冷却时间就会缩短。",
        "flavor": "永久减少阿木木所受的物理伤害"
      },
      "R": {
        "key": "R",
        "name": "木乃伊之咒",
        "icon": "assets/abilities/amumu_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          150,
          200
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>200</b> 点魔法伤害，并晕眩 <b>1</b> 回合。",
        "original": "阿木木用绷带将附近敌方单位通通缠住，对他们施加诅咒效果，并造成伤害和晕眩效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "rammus": {
    "id": "rammus",
    "alias": "Rammus",
    "name": "拉莫斯",
    "title": "披甲龙龟",
    "region": "恕瑞玛",
    "roles": [
      "tank"
    ],
    "roleName": "坦克",
    "difficulty": 5,
    "tags": [
      "控制",
      "重装"
    ],
    "blurb": "许多人对其崇拜敬仰，少数人对其嗤之以鼻，但所有人都对其一无所知。奇怪而有趣的生物拉莫斯就是一个谜团。他全身覆盖尖刺硬壳，人们对他的出身来历的猜测层出不穷——有人说他是半神，有人说他是神谕者，有人说他只是普通的野兽，遭遇了魔法的影响而发生彻底变异。无论真相如何，拉莫斯始终都默不作声，而且不会为任何人停留，永远都在沙漠中奔走游荡。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/rammus.png",
    "splash": "assets/splash/rammus.jpg",
    "stats": {
      "hp": 645,
      "hpLv": 100,
      "mp": 310,
      "mpLv": 33,
      "hpRegen": 8,
      "hpRegenLv": 0.55,
      "mpRegen": 7.85,
      "mpRegenLv": 0.5,
      "ad": 65,
      "adLv": 0,
      "armor": 35,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.7,
      "asLv": 2.215,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "锥刺甲壳",
      "icon": "assets/passives/rammus.png",
      "desc": "战斗开始时获得额外抗性。",
      "original": "拉莫斯获得额外攻击力，受益于他的护甲和魔法抗性。",
      "mods": {
        "armor": 8,
        "mr": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "动力冲刺",
        "icon": "assets/abilities/rammus_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            110,
            140,
            170,
            200
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>198</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "拉莫斯缩成球状冲击目标，造成魔法伤害并减速目标。",
        "flavor": "拉莫斯缩成球状冲击目标，造成魔法伤害并减速目标"
      },
      "W": {
        "key": "W",
        "name": "尖刺防御",
        "icon": "assets/abilities/rammus_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>196</b> 点物理伤害，（+60% 攻击力）。",
        "original": "拉莫斯进入防御状态，极大提高护甲值和魔法抗性，并回敬伤害给那些攻击他的敌人。",
        "flavor": "再次施放：拉莫斯提前结束这个技能"
      },
      "E": {
        "key": "E",
        "name": "狂乱嘲讽",
        "icon": "assets/abilities/rammus_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "control",
        "effects": [
          {
            "type": "status",
            "status": "taunt",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层嘲讽。",
        "original": "拉莫斯嘲讽一个敌方英雄或野怪，强制目标鲁莽地攻击自己。",
        "flavor": "拉莫斯嘲讽一个敌方英雄或野怪，强制目标鲁莽地攻击自己"
      },
      "R": {
        "key": "R",
        "name": "冲天猛撞",
        "icon": "assets/abilities/rammus_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            175,
            250
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>212</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "拉莫斯跃到空中然后朝着目标位置猛撞，对敌人造成魔法伤害和减速效果。如果拉莫斯在【动力冲刺】状态下施放，那么拉莫斯还会击飞区域中心的敌人们。",
        "flavor": "拉莫斯跃到空中然后朝着目标位置猛撞，对敌人造成魔法伤害和减速效果"
      }
    }
  },
  "anivia": {
    "id": "anivia",
    "alias": "Anivia",
    "name": "艾尼维亚",
    "title": "冰晶凤凰",
    "region": "弗雷尔卓德",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 10,
    "tags": [
      "护盾",
      "法术"
    ],
    "blurb": "艾尼维亚是一个充满仁慈的飞禽形态灵体，曾经历过无数次诞生、死亡与重生的轮回，始终眷顾着弗雷尔卓德。她是生于凛冽冰风中的半神，可以操控冰雪的元素之力，阻挡那些胆敢侵犯她家园的人。艾尼维亚指引并保护着北方贫瘠土地上的人类部落，而这些人类也将她奉为希望的象征和重大变革的预兆。她的每一次奋战都不遗余力，因为她知道，自己的记忆将会超越牺牲，长久地留存，而她也将在崭新的明天中重生。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/anivia.png",
    "splash": "assets/splash/anivia.jpg",
    "stats": {
      "hp": 550,
      "hpLv": 92,
      "mp": 495,
      "mpLv": 45,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 51,
      "adLv": 0,
      "armor": 19,
      "armorLv": 4.1,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 1.68,
      "ms": 325,
      "range": 600,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "寒霜涅槃",
      "icon": "assets/passives/anivia.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "在受到致命伤害后，艾尼维亚将化身为凤凰蛋，然后满血复活。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "寒冰闪耀",
        "icon": "assets/abilities/anivia_Q.png",
        "cost": 80,
        "manaCosts": [
          80,
          85,
          90,
          95,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            70,
            90,
            110,
            130
          ],
          "ap": 0.25,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>104</b> 点魔法伤害，（+25% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "艾尼维亚挥动翅膀聚集空气，制造一枚冰晶向目标区域施放，冰冻并伤害路径上的所有敌人。当冰晶爆裂时，它会晕眩并伤害一定范围内的所有敌人。",
        "flavor": "当冰晶爆裂时，它会晕眩并伤害一定范围内的所有敌人"
      },
      "W": {
        "key": "W",
        "name": "寒冰屏障",
        "icon": "assets/abilities/anivia_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "guard",
        "shield": {
          "base": [
            70,
            85,
            100,
            115,
            130
          ],
          "ap": 0.15,
          "target": "self"
        },
        "desc": "为自身提供 <b>134</b> 点护盾。",
        "original": "艾尼维亚利用空气中的湿气，召唤出一道不可穿越的冰之墙来阻挡所有移动。该墙持续很短一段时间后就会融化。",
        "flavor": "艾尼维亚利用空气中的湿气，召唤出一道不可穿越的冰之墙来阻挡所有移动"
      },
      "E": {
        "key": "E",
        "name": "霜寒刺骨",
        "icon": "assets/abilities/anivia_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ap": 0.55,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>120</b> 点魔法伤害，（+55% 法术强度）。",
        "original": "艾尼维亚扇动双翅，朝她的目标喷射出一股刺骨的强风，造成伤害。如果目标近期已被【Q寒冰闪耀】所命中或被一个完全形成的【R冰川风暴】所伤害，那么将会受到该技能双倍的伤害。",
        "flavor": "艾尼维亚扇动双翅，朝她的目标喷射出一股刺骨的强风，造成伤害"
      },
      "R": {
        "key": "R",
        "name": "冰川风暴",
        "icon": "assets/abilities/anivia_R.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            15,
            23,
            30
          ],
          "ap": 0.062,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>30</b> 点魔法伤害，（+6% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "艾尼维亚召唤出一朵夹杂着冰块和冰雹的雨云，对敌人造成伤害，并使其减速。",
        "flavor": "艾尼维亚召唤出一朵夹杂着冰块和冰雹的雨云，对敌人造成伤害，并使其减速"
      }
    }
  },
  "shaco": {
    "id": "shaco",
    "alias": "Shaco",
    "name": "萨科",
    "title": "恶魔小丑",
    "region": "符文之地",
    "roles": [
      "assassin"
    ],
    "roleName": "刺客",
    "difficulty": 9,
    "tags": [
      "控制",
      "爆发"
    ],
    "blurb": "很久以前有人为一个孤独的小王子制作了一个玩物，一只附有魔法的提线人偶，它就是如今那个以杀人和破坏取乐的萨科。由于黑魔法的腐化，再加上痛失爱主，曾经友善的人偶如今只能在折磨灵魂制造苦痛的时候才能感到愉悦。小孩子的玩具和简单的戏法在他手中都有了致命的效果。而且，他觉得自己的血腥“游戏”滑稽至极——如果有谁在死寂的夜里听到了阴森的窃笑，或许那就是恶魔小丑看中了他们，作为自己新的玩物。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/shaco.png",
    "splash": "assets/splash/shaco.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 99,
      "mp": 297,
      "mpLv": 40,
      "hpRegen": 8.5,
      "hpRegenLv": 0.55,
      "mpRegen": 6,
      "mpRegenLv": 0.35,
      "ad": 63,
      "adLv": 0,
      "armor": 30,
      "armorLv": 4,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.694,
      "asLv": 3,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "背刺",
      "icon": "assets/passives/shaco.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "在目标的背后时，萨科的普攻和【E双面毒刃】会造成额外伤害。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "欺诈魔术",
        "icon": "assets/abilities/shaco_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            25,
            35,
            45,
            55,
            65
          ],
          "ad": 0.65,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>119</b> 点物理伤害，（+65% 攻击力）。",
        "original": "萨科进入隐形状态并传送到目标位置。他在隐形状态下的第一次普攻将获得增强，造成额外伤害并在目标背后攻击时必定会暴击。",
        "flavor": "萨科进入隐形状态并传送到目标位置"
      },
      "W": {
        "key": "W",
        "name": "惊吓魔盒",
        "icon": "assets/abilities/shaco_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          65,
          60,
          55,
          50
        ],
        "type": "control",
        "dmg": {
          "base": [
            10,
            15,
            20,
            25,
            30
          ],
          "ap": 0.12,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "对目标造成 <b>24</b> 点魔法伤害，（+12% 法术强度），施加 <b>1</b> 层恐惧。",
        "original": "萨科丢出一个隐形且会动的惊吓魔盒。在触发时，盒子会恐惧附近的敌人，然后对其进行攻击。",
        "flavor": "萨科丢出一个隐形且会动的惊吓魔盒"
      },
      "E": {
        "key": "E",
        "name": "双面毒刃",
        "icon": "assets/abilities/shaco_E.png",
        "cost": 75,
        "manaCosts": [
          75,
          75,
          75,
          75,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            95,
            120,
            145,
            170
          ],
          "ad": 0.8,
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>249</b> 点魔法伤害，（+80% 攻击力 + 60% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层中毒。",
        "original": "萨科的毒刃在命中时会被动地使目标中毒，减少目标的移动速度。他可以将毒刃扔向目标，造成伤害和中毒效果。扔出的毒刃会对生命值低于30%的目标造成额外伤害。",
        "flavor": "萨科的毒刃在命中时会被动地使目标中毒，减少目标的移动速度"
      },
      "R": {
        "key": "R",
        "name": "幻像",
        "icon": "assets/abilities/shaco_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            225,
            300
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>308</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层恐惧。",
        "original": "萨科在身边制造一个自己的幻像，幻像能够攻击周围的敌人（对防御塔造成较少伤害）。在死亡时爆炸，它会爆炸，生成三个小型惊吓魔盒并对附近的敌人造成伤害。",
        "flavor": "在死亡时爆炸，它会爆炸，生成三个小型惊吓魔盒并对附近的敌人造成伤害"
      }
    }
  },
  "drmundo": {
    "id": "drmundo",
    "alias": "DrMundo",
    "name": "蒙多医生",
    "title": "祖安狂人",
    "region": "祖安",
    "roles": [
      "tank",
      "fighter"
    ],
    "roleName": "坦克 · 战士",
    "difficulty": 5,
    "tags": [
      "治疗",
      "重装"
    ],
    "blurb": "精神与认知彻底崩坏、杀人的欲望永不满足、浑身皮肤紫得发黑，这就是蒙多医生，这就是祖安人在漆黑的夜里不敢出门的原因。如今的他自封为一名医生，但在以前，他是祖安最臭名昭著的疯人院里的病人。在“治愈”疯人院里的全体工作人员后，蒙多医生在过去收治他的空病房里搭起了手术台，有模有样地还原起他当年亲历的各种非人实验。蒙多医生的药柜里装满了瓶瓶罐罐，脑子里却丝毫没有半点医学知识。随着他把药剂一针针注入体内，他的外貌也变得愈发丑陋骇人，把误入他办公室周围的“病人”吓得魂飞胆散。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/drmundo.png",
    "splash": "assets/splash/drmundo.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 103,
      "mp": 0,
      "mpLv": 0,
      "hpRegen": 7,
      "hpRegenLv": 0.5,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 61,
      "adLv": 0,
      "armor": 32,
      "armorLv": 4.5,
      "mr": 29,
      "mrLv": 2.3,
      "as": 0.67,
      "asLv": 3.3,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "想去哪就去哪",
      "icon": "assets/passives/drmundo.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "蒙多医生抵抗他受到的第一个定身效果，但会失去生命值并在附近掉落一罐化学药剂。蒙多医生可移动到化学药剂上来拾取它，从而回复生命值并缩短这个技能的冷却时间。蒙多医生也会显著提升生命回复。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "病毒屠刀",
        "icon": "assets/abilities/drmundo_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "hp": 0.12,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>138</b> 点魔法伤害，（+12% 最大生命），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "蒙多医生掷出一把沾染病菌的骨锯，对命中的第一个敌人造成基于其当前生命值的魔法伤害和减速效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "电击疗法",
        "icon": "assets/abilities/drmundo_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            35,
            50,
            65,
            80
          ],
          "hp": 0.07,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>117</b> 点魔法伤害，（+7% 最大生命），为自身回复 <b>83</b> 点生命。",
        "original": "蒙多医生电击他自己，对附近的敌人们造成持续伤害并储存他受到的一部分伤害。在持续时间结束时或再次施放时，蒙多医生会对附近的敌人们造成一次爆发伤害。如果这个效果命中了一名敌人，那么蒙多医生会回复一部分已储存的伤害值。",
        "flavor": "如果这个效果命中了一名敌人，那么蒙多医生会回复一部分已储存的伤害值"
      },
      "E": {
        "key": "E",
        "name": "大力行医",
        "icon": "assets/abilities/drmundo_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "hp": 0.02,
          "type": "physical"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>23</b> 点物理伤害，（+2% 最大生命）。",
        "original": "被动 - 蒙多医生获得额外攻击力，数额会基于他的最大生命值而提升。主动 - 蒙多医生用他的“医用”手提包猛砸一个敌人，造成基于他已损失生命值的额外伤害。如果这个敌人被击杀，那么还会被拍飞，对途经的所有敌人造成伤害。",
        "flavor": "被动 - 蒙多医生获得额外攻击力，数额会基于他的最大生命值而提升"
      },
      "R": {
        "key": "R",
        "name": "极限剂量",
        "icon": "assets/abilities/drmundo_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "heal": {
          "base": [
            40,
            40,
            60
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身回复 <b>72</b> 点生命，抽 <b>1</b> 张牌。",
        "original": "蒙多医生给自己注入化学药剂，立刻治疗他的一部分已损失生命值。随后他会获得移动速度并在一段长周期内持续回复自身一部分最大生命值。",
        "flavor": "蒙多医生给自己注入化学药剂，立刻治疗他的一部分已损失生命值"
      }
    }
  },
  "sona": {
    "id": "sona",
    "alias": "Sona",
    "name": "娑娜",
    "title": "琴瑟仙女",
    "region": "德玛西亚",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 4,
    "tags": [
      "护盾",
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "作为德玛西亚一流的琴师，娑娜唯一的语言就是“叆华”优美的和声与多变的曲调。抚琴的才华让她深得上流社会的宠爱，不过也有人怀疑娑娜如魔咒一般的迷人的旋律，其实是在施放魔法——而这在德玛西亚可是大忌。对此娑娜始终一言不发，但她最亲密的盟友却能完全理解她。娑娜指间流淌的和声，不仅能够安抚受伤的盟友，还能打击掉以轻心的敌人。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/sona.png",
    "splash": "assets/splash/sona.jpg",
    "stats": {
      "hp": 550,
      "hpLv": 91,
      "mp": 340,
      "mpLv": 45,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 11.5,
      "mpRegenLv": 0.4,
      "ad": 49,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.644,
      "asLv": 2.3,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "能量和弦",
      "icon": "assets/passives/sona.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "渐入佳音：娑娜在出色地使用她的技能时，会获得非终极技能的技能急速，直到达到上限为止。在达到上限之后，后续的成功使用将转而缩短她终极技能的冷却时间。能量和弦：每施放若干次技能，娑娜的下次攻击将造成额外魔法伤害并基于最新激活的基础技能施加一个额外效果。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "英勇赞美诗",
        "icon": "assets/abilities/sona_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            85,
            120,
            155,
            190
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>112</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "娑娜弹奏英勇赞美诗，弹出音波，对附近的两名敌人造成魔法伤害，优先选取英雄和野怪为目标。娑娜会暂时获得一个光环，为附近友军的下一次攻击提供额外魔法伤害。",
        "flavor": "娑娜会暂时获得一个光环，为附近友军的下一次攻击提供额外魔法伤害"
      },
      "W": {
        "key": "W",
        "name": "坚毅咏叹调",
        "icon": "assets/abilities/sona_W.png",
        "cost": 80,
        "manaCosts": [
          80,
          85,
          90,
          95,
          100
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            45,
            65,
            85,
            105
          ],
          "ap": 0.25,
          "target": "lowestAlly"
        },
        "heal": {
          "base": [
            40,
            45,
            60,
            75,
            90
          ],
          "ap": 0.3,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军提供 <b>95</b> 点护盾，为生命最低的友军回复 <b>88</b> 点生命。",
        "original": "娑娜弹奏坚毅咏叹调，弹出保护性的旋律，治疗娑娜和附近的一个受伤的友军。娑娜会暂时获得一个光环，为附近的友军提供一层护盾。",
        "flavor": "娑娜弹奏坚毅咏叹调，弹出保护性的旋律，治疗娑娜和附近的一个受伤的友军"
      },
      "E": {
        "key": "E",
        "name": "迅捷奏鸣曲",
        "icon": "assets/abilities/sona_E.png",
        "cost": 65,
        "manaCosts": [
          65,
          65,
          65,
          65,
          65
        ],
        "type": "utility",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "施加 <b>1</b> 层迟滞，抽 <b>1</b> 张牌。",
        "original": "娑娜弹奏迅捷奏鸣曲，为她自己提供移动速度加成。娑娜会暂时获得一个光环，为进入区域的友方英雄提供移动速度加成。",
        "flavor": "娑娜弹奏迅捷奏鸣曲，为她自己提供移动速度加成"
      },
      "R": {
        "key": "R",
        "name": "狂舞终乐章",
        "icon": "assets/abilities/sona_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>297</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "娑娜弹奏她的终极和弦，对敌方英雄造成魔法伤害，并晕眩他们，强制他们开始跳舞。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "kassadin": {
    "id": "kassadin",
    "alias": "Kassadin",
    "name": "卡萨丁",
    "title": "虚空行者",
    "region": "虚空",
    "roles": [
      "assassin",
      "mage"
    ],
    "roleName": "刺客 · 法师",
    "difficulty": 8,
    "tags": [
      "护盾",
      "治疗",
      "法术",
      "爆发"
    ],
    "blurb": "在世界上最黑暗的地方，卡萨丁切出了一道燃烧的裂口，他知道自己已经时日无多。他曾是恕瑞玛地区的向导和冒险家，后来选择在恕瑞玛南方平静的部落中安家落户——直到那一天，他的村庄被虚空吞噬。卡萨丁发誓要报仇雪恨，于是整合了许多秘法器物和禁忌之术，以便应对前方的险阻。最后，卡萨丁动身前往艾卡西亚的废土，准备面对任何虚空的造物，寻找那位自封的先知，玛尔扎哈。",
    "quote": "",
    "color": "#c79bff",
    "color2": "#452a63",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/kassadin.png",
    "splash": "assets/splash/kassadin.jpg",
    "stats": {
      "hp": 646,
      "hpLv": 113,
      "mp": 400,
      "mpLv": 87,
      "hpRegen": 6,
      "hpRegenLv": 0.5,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 59,
      "adLv": 0,
      "armor": 21,
      "armorLv": 4,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.64,
      "asLv": 3.7,
      "ms": 335,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "虚空之石",
      "icon": "assets/passives/kassadin.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "卡萨丁所受的魔法伤害减少，并无视单位的碰撞体积。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "虚无法球",
        "icon": "assets/abilities/kassadin_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            95,
            125,
            155,
            185
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            80,
            110,
            140,
            170,
            200
          ],
          "ap": 0.3,
          "target": "self"
        },
        "desc": "对目标造成 <b>149</b> 点魔法伤害，（+60% 法术强度），为自身提供 <b>160</b> 点护盾。",
        "original": "卡萨丁向目标发射虚空能量法球，造成伤害并打断目标的技能引导。满溢的能量会在他身边环绕，提供一个可吸收魔法伤害的临时护盾。",
        "flavor": "卡萨丁向目标发射虚空能量法球，造成伤害并打断目标的技能引导"
      },
      "W": {
        "key": "W",
        "name": "虚空之刃",
        "icon": "assets/abilities/kassadin_W.png",
        "cost": 1,
        "manaCosts": [
          1,
          1,
          1,
          1,
          1
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+50% 法术强度），为自身回复 <b>83</b> 点生命。",
        "original": "被动：卡萨丁的普通攻击会造成额外魔法伤害。主动：卡萨丁的下次普通攻击会造成显著的额外魔法伤害并回复法力值。",
        "flavor": "被动：卡萨丁的普通攻击会造成额外魔法伤害"
      },
      "E": {
        "key": "E",
        "name": "能量脉冲",
        "icon": "assets/abilities/kassadin_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>143</b> 点魔法伤害，（+65% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "附近有单位施放法术技能时，卡萨丁将吸收能量，当充能完毕后，吸收的能量可转化为脉冲，对面前锥形区域内敌人造成伤害并减速。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "虚空行走",
        "icon": "assets/abilities/kassadin_R.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            70,
            90,
            110
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "卡萨丁传送到附近区域，对区域内的敌方单位造成伤害。 在一段时间内连续施放虚空行走技能会消耗更多的法力值，但也会造成额外伤害。",
        "flavor": "卡萨丁传送到附近区域，对区域内的敌方单位造成伤害"
      }
    }
  },
  "irelia": {
    "id": "irelia",
    "alias": "Irelia",
    "name": "艾瑞莉娅",
    "title": "刀锋舞者",
    "region": "艾欧尼亚",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 5,
    "tags": [
      "治疗",
      "爆发"
    ],
    "blurb": "诺克萨斯对艾欧尼亚的占领催生了许多英雄，但没有谁像来自纳沃利的艾瑞莉娅一般令人意外。她将家乡的古老舞艺化为战技，以精心修习的优雅身姿操控着致命的刀阵。在向众人证明了自己的战斗实力后，这位刀锋舞者被推举为反抗军的领袖和首脑，为守卫家园奋斗至今。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/irelia.png",
    "splash": "assets/splash/irelia.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 115,
      "mp": 350,
      "mpLv": 50,
      "hpRegen": 3.5,
      "hpRegenLv": 0.85,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 65,
      "adLv": 0,
      "armor": 36,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 2.05,
      "as": 0.656,
      "asLv": 2.5,
      "ms": 335,
      "range": 200,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "艾欧尼亚热诚",
      "icon": "assets/passives/irelia.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "当艾瑞莉娅用技能命中敌人时，她会获得可叠加的攻击速度加成。这个效果在满层时还会为艾瑞莉娅提供攻击附伤。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "利刃冲击",
        "icon": "assets/abilities/irelia_Q.png",
        "cost": 15,
        "manaCosts": [
          15,
          15,
          15,
          15,
          15
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            25,
            45,
            65,
            85
          ],
          "ad": 0.7,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            40
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>91</b> 点物理伤害，（+70% 攻击力），为自身回复 <b>72</b> 点生命，回复 <b>1</b> 点能量。",
        "original": "艾瑞莉娅向前突进以打击她的目标，并治疗自身。如果目标被标记或死于利刃冲击，那么它的冷却时间会刷新。",
        "flavor": "艾瑞莉娅向前突进以打击她的目标，并治疗自身"
      },
      "W": {
        "key": "W",
        "name": "距破之舞",
        "icon": "assets/abilities/irelia_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            20,
            30,
            40,
            50
          ],
          "ad": 0.4,
          "ap": 0.4,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>86</b> 点物理伤害，（+40% 攻击力 + 40% 法术强度）。",
        "original": "艾瑞莉娅开始蓄力以进行一次打击，蓄力越久则打击造成的伤害越多。在蓄力期间她所受的物理伤害降低。",
        "flavor": "艾瑞莉娅开始蓄力以进行一次打击，蓄力越久则打击造成的伤害越多"
      },
      "E": {
        "key": "E",
        "name": "比翼双刃",
        "icon": "assets/abilities/irelia_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            110,
            150,
            190,
            230
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>169</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "艾瑞莉娅放出两柄相互聚拢的利刃。利刃之间被击中的敌人会受到伤害、晕眩效果并被标记。",
        "flavor": "艾瑞莉娅放出两柄相互聚拢的利刃"
      },
      "R": {
        "key": "R",
        "name": "先锋之刃",
        "icon": "assets/abilities/irelia_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            125,
            200,
            275
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>263</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "艾瑞莉娅发射庞大数量的利刃，它们会在命中一名敌方英雄时向外爆开。被利刃命中的敌人会受到伤害并被标记。然后利刃会形成一道刃墙，在敌人穿过时造成伤害、和减速效果。",
        "flavor": "艾瑞莉娅发射庞大数量的利刃，它们会在命中一名敌方英雄时向外爆开"
      }
    }
  },
  "janna": {
    "id": "janna",
    "alias": "Janna",
    "name": "迦娜",
    "title": "风暴之怒",
    "region": "祖安",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 7,
    "tags": [
      "控制",
      "护盾",
      "治疗",
      "法术"
    ],
    "blurb": "风暴是她的武器，符文之地是她的家园。神秘的迦娜是风元素的精灵，保护着祖安城内无依无靠的人们。有人相信她的诞生是源于符文之地水手们的祈愿，他们会祈祷友善的风伴他们渡过险恶的海域，战胜无情的风暴。后来她的眷顾和庇护被召唤到了祖安深处，在那里，迦娜成为了无助之人的希望灯塔。没人知道她会在何时何地出现，但大多数时候，她的到来都意味着援手。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/janna.png",
    "splash": "assets/splash/janna.jpg",
    "stats": {
      "hp": 570,
      "hpLv": 90,
      "mp": 360,
      "mpLv": 50,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 11.5,
      "mpRegenLv": 0.4,
      "ad": 47,
      "adLv": 0,
      "armor": 28,
      "armorLv": 4.5,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 3,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "顺风而行",
      "icon": "assets/passives/janna.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "迦娜的友军在朝她移动时获得移动速度。迦娜的普攻和【和风守护】会附带一部分额外移动速度的额外魔法伤害。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "飓风呼啸",
        "icon": "assets/abilities/janna_Q.png",
        "cost": 90,
        "manaCosts": [
          90,
          95,
          100,
          105,
          110
        ],
        "type": "control",
        "dmg": {
          "base": [
            10,
            15,
            20,
            25,
            30
          ],
          "ap": 0.1,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>23</b> 点魔法伤害，（+10% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "迦娜改变气压和温度，在目标区域召唤小型风暴，风暴体积随时间增大。她可以再次施放该技能来释放风暴。风暴会朝向施放方向飞行，对沿途的所有单位造成伤害和击飞效果。",
        "flavor": "迦娜改变气压和温度，在目标区域召唤小型风暴，风暴体积随时间增大"
      },
      "W": {
        "key": "W",
        "name": "和风守护",
        "icon": "assets/abilities/janna_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            85,
            115,
            145,
            175
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>126</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "迦娜召唤出一个空气元素灵体，来被动地提升她的移动速度，并使她能够穿越单位。她也可以主动激活这个技能，来对一个敌人造成伤害和减速效果。",
        "flavor": "她也可以主动激活这个技能，来对一个敌人造成伤害和减速效果"
      },
      "E": {
        "key": "E",
        "name": "风暴之眼",
        "icon": "assets/abilities/janna_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "guard",
        "shield": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.55,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为生命最低的友军提供 <b>174</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "迦娜制造出一阵防御性的气旋，来为目标友军或防御塔吸收即将到来的伤害，并提高目标的攻击力。",
        "flavor": "在护盾存在时，该友军目标获得@TotalAD@攻击力"
      },
      "R": {
        "key": "R",
        "name": "复苏季风",
        "icon": "assets/abilities/janna_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "heal": {
          "base": [
            300,
            330,
            330
          ],
          "ap": 1.5,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "为生命最低的友军回复 <b>621</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "迦娜召唤魔法风暴围绕自己，将敌人击退。在风暴平息后，当技能仍处在激活状态时，和风将治疗附近的友军。",
        "flavor": "迦娜召唤魔法风暴围绕自己，将敌人击退"
      }
    }
  },
  "gangplank": {
    "id": "gangplank",
    "alias": "Gangplank",
    "name": "普朗克",
    "title": "海洋之灾",
    "region": "比尔吉沃特",
    "roles": [
      "fighter"
    ],
    "roleName": "战士",
    "difficulty": 9,
    "tags": [
      "治疗"
    ],
    "blurb": "诡计多端、心狠手辣的普朗克是被废黜的强盗之王，他令人恐惧的名号广达远至。他一度是港口城市比尔吉沃特的统治者。虽然现在他的威权已经不再，但人们相信这只会让他变得更加可怖。普朗克若是知道有人要从他手中抢走比尔吉沃特，必然会大肆血洗这座城市。而如今有了火枪、弯刀，还有一桶桶的火药，他决心要夺回自己失去的东西。",
    "quote": "",
    "color": "#7fe0c8",
    "color2": "#1f4a4a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/gangplank.png",
    "splash": "assets/splash/gangplank.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 114,
      "mp": 280,
      "mpLv": 60,
      "hpRegen": 6,
      "hpRegenLv": 0.6,
      "mpRegen": 8,
      "mpRegenLv": 0.7,
      "ad": 64,
      "adLv": 0,
      "armor": 31,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.658,
      "asLv": 3.2,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "烈火审讯",
      "icon": "assets/passives/gangplank.png",
      "desc": "攻击力 <b>+6</b>、最大生命 <b>+40</b>。",
      "original": "每过几秒，普朗克的近战攻击就会让他的对手着火。",
      "mods": {
        "ad": 6,
        "hp": 40
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "枪火谈判",
        "icon": "assets/abilities/gangplank_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          45,
          40,
          35,
          30
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "攻击目标，每击杀一个敌方单位时都会掠夺金币。",
        "flavor": "攻击目标，每击杀一个敌方单位时都会掠夺金币"
      },
      "W": {
        "key": "W",
        "name": "坏血病疗法",
        "icon": "assets/abilities/gangplank_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "guard",
        "heal": {
          "base": [
            45,
            70,
            95,
            120,
            145
          ],
          "ap": 0.9,
          "hp": 0.13,
          "target": "self"
        },
        "desc": "为自身回复 <b>130</b> 点生命。",
        "original": "吃掉柑橘类水果，来移除控制效果并回复生命值。",
        "flavor": "吃掉柑橘类水果，来移除控制效果并回复生命值"
      },
      "E": {
        "key": "E",
        "name": "火药桶",
        "icon": "assets/abilities/gangplank_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            105,
            135,
            165,
            195
          ],
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>135</b> 点物理伤害，施加 <b>1</b> 层迟滞。",
        "original": "普朗克在目标区域为一个火药桶开盖。如果他攻击火药桶，那么火药桶会爆炸，将这次攻击的伤害传播到范围内的敌人身上，并将他们减速。",
        "flavor": "普朗克在目标区域为一个火药桶开盖"
      },
      "R": {
        "key": "R",
        "name": "加农炮幕",
        "icon": "assets/abilities/gangplank_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            365,
            639,
            913
          ],
          "ap": 1.154,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>719</b> 点魔法伤害，（+115% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "普朗克给他的船发信号，来轰炸一个区域，伤害并减速敌人。",
        "flavor": "普朗克给他的船发信号，来轰炸一个区域，伤害并减速敌人"
      }
    }
  },
  "corki": {
    "id": "corki",
    "alias": "Corki",
    "name": "库奇",
    "title": "英勇投弹手",
    "region": "班德尔城",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 6,
    "tags": [
      "持续伤害",
      "法术"
    ],
    "blurb": "约德尔飞行员库奇的最爱有二：一是飞行，二是自己英俊的小胡子，排名不分先后。离开班德尔城以后，他在皮尔特沃夫安家，自此爱上了这里奇异壮观的各式机器。他决定投身于飞行装置的开发事业，带领着一群老练飞行员组成了一支空中防御力量——“尖啸之蛇”。如今库奇临危不乱地在第二故乡的空域戒备巡逻，他还从没见过有什么问题，是一轮导弹齐射不能解决的。",
    "quote": "",
    "color": "#ffb3d4",
    "color2": "#6a3352",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/corki.png",
    "splash": "assets/splash/corki.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 100,
      "mp": 350,
      "mpLv": 40,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 7.4,
      "mpRegenLv": 0.7,
      "ad": 52,
      "adLv": 0,
      "armor": 27,
      "armorLv": 4.5,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.644,
      "asLv": 2.8,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "海克斯科技军备",
      "icon": "assets/passives/corki.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "库奇普通攻击的一部分伤害会转化为真实伤害。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "磷光炸弹",
        "icon": "assets/abilities/corki_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            120,
            170,
            220,
            270
          ],
          "ad": 1.2,
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>292</b> 点魔法伤害，（+120% 攻击力 + 100% 法术强度）。",
        "original": "库奇向目标区域发射一枚闪光弹，对范围内的敌人造成魔法伤害。这个技能还会暂时让目标区域附近的非隐形的单位和英雄现形。",
        "flavor": "库奇向目标区域发射一枚闪光弹，对范围内的敌人造成魔法伤害"
      },
      "W": {
        "key": "W",
        "name": "瓦尔基里俯冲",
        "icon": "assets/abilities/corki_W.png",
        "cost": 80,
        "manaCosts": [
          80,
          85,
          90,
          95,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            141,
            194,
            247,
            300,
            353
          ],
          "ad": 1.27,
          "ap": 1.058,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>430</b> 点魔法伤害，（+127% 攻击力 + 106% 法术强度），施加 <b>1</b> 层灼烧。",
        "original": "库奇飞行一小段距离，同时投下炸弹。炸弹会制造出一条毁灭与死亡的路径，对留在路径中的敌人造成伤害。",
        "flavor": "库奇飞行一小段距离，同时投下炸弹"
      },
      "E": {
        "key": "E",
        "name": "格林机枪",
        "icon": "assets/abilities/corki_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            130,
            180,
            230,
            280
          ],
          "ad": 1.8,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>312</b> 点物理伤害，（+180% 攻击力）。",
        "original": "库奇使用格林机枪扫射他面前锥形范围内的敌人，造成伤害并降低敌人护甲和魔法抗性。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "火箭轰击",
        "icon": "assets/abilities/corki_R.png",
        "cost": 35,
        "manaCosts": [
          35,
          35,
          35
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            90,
            170,
            250
          ],
          "ad": 0.8,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>237</b> 点物理伤害，（+80% 攻击力）。",
        "original": "库奇朝着他的目标地点发射一枚导弹。导弹会在命中第一个敌人后爆炸，并对目标周围单位造成伤害。库奇每隔一段时间就会挂载一枚导弹，最多挂载7枚。每发射2枚导弹后，下一次就会发射超级导弹，造成额外伤害。",
        "flavor": "库奇朝着他的目标地点发射一枚导弹"
      }
    }
  },
  "karma": {
    "id": "karma",
    "alias": "Karma",
    "name": "卡尔玛",
    "title": "天启者",
    "region": "艾欧尼亚",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 5,
    "tags": [
      "护盾",
      "治疗",
      "持续伤害",
      "法术"
    ],
    "blurb": "要说哪位英雄能代表艾欧尼亚的精神传统，没有谁比卡尔玛更合适。作为一个经历过无数次转世的古老灵魂，她的每次新生都会继承以前的全部记忆，同时也会获得常人无法理解的力量。在最近这一世遭遇危难之时，卡尔玛倾尽全力地引领她的人民，她知道，要想获得和平与和谐，就必须付出重大代价——对她自己是如此，对她深爱的土地亦是如此。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/karma.png",
    "splash": "assets/splash/karma.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 109,
      "mp": 374,
      "mpLv": 40,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 13,
      "mpRegenLv": 0.8,
      "ad": 49,
      "adLv": 0,
      "armor": 28,
      "armorLv": 5,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 2.3,
      "ms": 335,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "聚能之炎",
      "icon": "assets/passives/karma.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "卡尔玛的伤害型技能将缩短梵咒的冷却时间。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "心灵烈焰",
        "icon": "assets/abilities/karma_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          50,
          60,
          70,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            110,
            160,
            210,
            260
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>146</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>2</b> 层灼烧。",
        "original": "卡尔玛向前方发射一枚灵能法球。这枚法球会在命中第一个敌人时爆炸，并造成伤害。梵咒增效：除爆炸之外，梵咒还会提升她的心灵烈焰的破坏力，同时创造出一个火环，火环会在短暂的延时后造成伤害。",
        "flavor": "卡尔玛向前方发射一枚灵能法球"
      },
      "W": {
        "key": "W",
        "name": "坚定不移",
        "icon": "assets/abilities/karma_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            65,
            90,
            115,
            140
          ],
          "ap": 0.45,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>96</b> 点魔法伤害，（+45% 法术强度），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层定身。",
        "original": "卡尔玛在她和目标敌人之间产生一条灵链，同时造成伤害，并使目标暴露。如果灵链在一段时间内没有被破坏，那么目标敌人就会被束缚在原地并再次受到伤害。梵咒增效：卡尔玛强化灵链，治疗自身并延长禁锢时长。",
        "flavor": "卡尔玛在她和目标敌人之间产生一条灵链，同时造成伤害，并使目标暴露"
      },
      "E": {
        "key": "E",
        "name": "鼓舞",
        "icon": "assets/abilities/karma_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "guard",
        "shield": {
          "base": [
            80,
            130,
            180,
            230,
            260
          ],
          "ap": 0.6,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为生命最低的友军提供 <b>176</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "卡尔玛召唤一个防御性的护盾来吸收即将到来的伤害，并为目标友军提升移动速度。梵咒增效：能量从目标处向外辐射，强化初始护盾，并对附近的友方英雄施加鼓舞效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "梵咒",
        "icon": "assets/abilities/karma_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "shield": {
          "base": [
            45,
            52,
            64
          ],
          "ap": 0.25,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为生命最低的友军提供 <b>95</b> 点护盾，施加 <b>1</b> 层定身，施加 <b>1</b> 层灼烧，抽 <b>1</b> 张牌。",
        "original": "卡尔玛的下个技能会获得强化，造成额外特效。梵咒在1级时就可以使用，并且不需要投入技能点。",
        "flavor": "卡尔玛的下个技能会获得强化，造成额外特效"
      }
    }
  },
  "taric": {
    "id": "taric",
    "alias": "Taric",
    "name": "塔里克",
    "title": "瓦洛兰之盾",
    "region": "巨神峰",
    "roles": [
      "support",
      "tank"
    ],
    "roleName": "辅助 · 坦克",
    "difficulty": 3,
    "tags": [
      "护盾",
      "治疗",
      "重装",
      "辅助"
    ],
    "blurb": "塔里克是保护者星灵，用超乎寻常的力量守护着符文之地的生命、仁爱以及万物之美。塔里克由于渎职而被放逐，离开了祖国德玛西亚，前去攀登巨神峰寻找救赎，但他找到的却是来自星界的更高层的召唤。现在的塔里克与古代巨神族的神力相融合，以瓦洛兰之盾的身份，永不疲倦地警惕着阴险狡诈的虚空腐化之力。",
    "quote": "",
    "color": "#ffd9a0",
    "color2": "#6a4a2a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/taric.png",
    "splash": "assets/splash/taric.jpg",
    "stats": {
      "hp": 645,
      "hpLv": 99,
      "mp": 300,
      "mpLv": 60,
      "hpRegen": 6,
      "hpRegenLv": 0.5,
      "mpRegen": 8.5,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 40,
      "armorLv": 4.3,
      "mr": 28,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2,
      "ms": 340,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "正气凌人",
      "icon": "assets/passives/taric.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "每次施放技能会强化塔里克的下2次普攻，以造成额外魔法伤害，使他的基础技能的冷却时间减少，并且可以快速地连续攻击。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "星光之触",
        "icon": "assets/abilities/taric_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "guard",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军回复 <b>83</b> 点生命。",
        "original": "基于已储存的充能来治疗附近的友方英雄。【正气凌人】的强化普攻会为这个技能提供一层充能。",
        "flavor": "基于已储存的充能来治疗附近的友方英雄"
      },
      "W": {
        "key": "W",
        "name": "坚毅壁垒",
        "icon": "assets/abilities/taric_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            45,
            45,
            45,
            45
          ],
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军提供 <b>81</b> 点护盾。",
        "original": "被动提升塔里克和带有【坚毅壁垒】效果的友方英雄的护甲。主动施放会为一名友方英雄提供护盾和【坚毅壁垒】效果，只要该英雄呆在塔里克身边，【坚毅壁垒】效果会一直持续。塔里克的技能也会从带有【坚毅壁垒】效果的友方英雄身上施放。",
        "flavor": "被动提升塔里克和带有【坚毅壁垒】效果的友方英雄的护甲"
      },
      "E": {
        "key": "E",
        "name": "炫光",
        "icon": "assets/abilities/taric_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            90,
            130,
            170,
            210,
            250
          ],
          "ap": 0.5,
          "armor": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>225</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "塔里克准备施放一束星光，在短暂的延迟后，会对敌人造成魔法伤害和晕眩效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "宇宙之辉",
        "icon": "assets/abilities/taric_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "shield": {
          "base": [
            70,
            85,
            100
          ],
          "ap": 0.15,
          "target": "self"
        },
        "desc": "为自身提供 <b>134</b> 点护盾。",
        "original": "在短暂的延迟后，放射一道宇宙能量到附近的友方英雄身上，让他们免疫伤害一段时间。",
        "flavor": "塔里克召唤来自天堂的保护"
      }
    }
  },
  "veigar": {
    "id": "veigar",
    "alias": "Veigar",
    "name": "维迦",
    "title": "邪恶小法师",
    "region": "班德尔城",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 7,
    "tags": [
      "控制",
      "法术"
    ],
    "blurb": "维迦是热衷于黑暗巫术的大师。几乎没有哪个凡人敢碰的恐怖力量，他却能敞开怀抱。作为拥有自由精神的班德尔城居民，他渴望突破约德尔魔法的边界，于是转而研究那些被隐藏数千年的秘法文字。现在他已经变成了一个偏执的生物，对宇宙的奥秘无限向往。人们总会低估维迦的力量。虽然维迦发自心底地觉得自己是邪恶的，不过他的一些心底的原则也的确会让人质疑他的深层动机。",
    "quote": "",
    "color": "#ffb3d4",
    "color2": "#6a3352",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/veigar.png",
    "splash": "assets/splash/veigar.jpg",
    "stats": {
      "hp": 580,
      "hpLv": 108,
      "mp": 490,
      "mpLv": 26,
      "hpRegen": 6.5,
      "hpRegenLv": 0.6,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 52,
      "adLv": 0,
      "armor": 18,
      "armorLv": 5.2,
      "mr": 32,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 2.24,
      "ms": 340,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "超凡邪力",
      "icon": "assets/passives/veigar.png",
      "desc": "每次击杀永久获得 <b>8</b> 点法术强度（本场战斗）。",
      "original": "维迦是最强大的恶魔，甚至能对符文之地之心发起攻击——并且他只会越来越强大！用技能攻击一名敌人、击杀单位或拆毁防御塔都会为维迦永久提升法术强度加成。",
      "mods": {
        "apPerKill": 8
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "黑暗祭祀",
        "icon": "assets/abilities/veigar_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          35,
          40,
          45,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>171</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "维迦释放一束黑暗能量，对最先被命中的两个敌人造成魔法伤害。被这个能量束所击杀的单位，会永久地为维迦提供一些法术强度。",
        "flavor": "维迦释放一束黑暗能量，对最先被命中的两个敌人造成魔法伤害"
      },
      "W": {
        "key": "W",
        "name": "黑暗物质",
        "icon": "assets/abilities/veigar_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            85,
            140,
            195,
            250,
            305
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>185</b> 点魔法伤害，（+60% 法术强度）。",
        "original": "维迦召唤一大团黑暗物质轰击目标区域，落地造成魔法伤害。【超凡邪力】的层数会缩短这个技能的冷却时间。",
        "flavor": "维迦召唤一大团黑暗物质轰击目标区域，落地造成魔法伤害"
      },
      "E": {
        "key": "E",
        "name": "扭曲空间",
        "icon": "assets/abilities/veigar_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "control",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层晕眩。",
        "original": "维迦扭曲空间的边缘，创造一个牢笼来使途径的敌人晕眩。",
        "flavor": "维迦扭曲空间的边缘，创造一个牢笼来使途径的敌人晕眩"
      },
      "R": {
        "key": "R",
        "name": "能量爆裂",
        "icon": "assets/abilities/veigar_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            175,
            250,
            325
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>350</b> 点魔法伤害，（+65% 法术强度）。",
        "original": "引爆目标敌方英雄，造成大量魔法伤害，并基于目标已损失生命值提升伤害。",
        "flavor": "引爆目标敌方英雄，造成大量魔法伤害，并基于目标已损失生命值提升伤害"
      }
    }
  },
  "trundle": {
    "id": "trundle",
    "alias": "Trundle",
    "name": "特朗德尔",
    "title": "巨魔之王",
    "region": "弗雷尔卓德",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 5,
    "tags": [
      "治疗",
      "重装"
    ],
    "blurb": "特朗德尔是一个粗鄙且狡猾的巨魔，性格非常顽劣。没有什么东西不能被他打到屈服认输，甚至是弗雷尔卓德本身。他的领土意识极强，任何进入他领地的蠢蛋都会被他追杀。巨大的臻冰棍棒随时伺候。他会让敌人感到刺骨寒冷，并且用锯齿状的冰柱刺穿他们，最后在他们血溅冰原的时候放声大笑。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/trundle.png",
    "splash": "assets/splash/trundle.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 110,
      "mp": 340,
      "mpLv": 45,
      "hpRegen": 6,
      "hpRegenLv": 0.75,
      "mpRegen": 7.5,
      "mpRegenLv": 0.6,
      "ad": 68,
      "adLv": 0,
      "armor": 37,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.67,
      "asLv": 2.9,
      "ms": 350,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "国王的贡品",
      "icon": "assets/passives/trundle.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "每当附近有一个敌方单位死亡，特朗德尔都会获得相当于其一部分最大生命值的治疗效果。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "利齿撕咬",
        "icon": "assets/abilities/trundle_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            30,
            50,
            70,
            90
          ],
          "ad": 0.15,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>36</b> 点物理伤害，（+15% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "特朗德尔撕咬敌方，造成伤害，并暂时减少敌人的移动速度，削弱敌人的攻击力。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "冰封领域",
        "icon": "assets/abilities/trundle_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "guard",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身回复 <b>83</b> 点生命，抽 <b>1</b> 张牌。",
        "original": "特朗德尔将目标区域变成他的领土，增加自己在该区域的攻击速度、移动速度，并且会从所有治疗手段中获得额外治疗效果。",
        "flavor": "特朗德尔冻结一个区域@Duration@秒"
      },
      "E": {
        "key": "E",
        "name": "寒冰之柱",
        "icon": "assets/abilities/trundle_E.png",
        "cost": 75,
        "manaCosts": [
          75,
          75,
          75,
          75,
          75
        ],
        "type": "utility",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩，抽 <b>1</b> 张牌。",
        "original": "特朗德尔在目标地点召唤寒冰之柱，令敌人无法通过，并减缓附近敌方单位的移动速度。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "强权至上",
        "icon": "assets/abilities/trundle_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            0,
            0,
            0
          ],
          "ap": 0.02,
          "hp": 0.12,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>141</b> 点魔法伤害，（+2% 法术强度 + 12% 最大生命）。",
        "original": "特朗德尔直接偷取目标的一部分生命值、大量的护甲和魔抗。在接下来的4秒里，特朗德尔将继续偷取双倍的等量的生命值、护甲值和魔抗。",
        "flavor": "特朗德尔直接偷取目标的一部分生命值、大量的护甲和魔抗"
      }
    }
  },
  "swain": {
    "id": "swain",
    "alias": "Swain",
    "name": "斯维因",
    "title": "诺克萨斯统领",
    "region": "诺克萨斯",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 8,
    "tags": [
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "杰里柯·斯维因是诺克萨斯高瞻远瞩的统治者，执掌一个独尊力量的扩张主义国度。虽然他曾在艾欧尼亚战争中被击倒并留下残疾，失去了左臂，但他却成功用无情的决心掌控了整个帝国……也获得了一只新的恶魔之手。现在，斯维因在前线亲自指挥，对抗着只有他才能看到的压境黑暗——只有他才能通过黑影般的渡鸦窥见周围死尸的秘密。在献祭与秘密的漩涡中，最惊天的秘密是，真正的敌人来自内部。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/swain.png",
    "splash": "assets/splash/swain.jpg",
    "stats": {
      "hp": 595,
      "hpLv": 99,
      "mp": 400,
      "mpLv": 29,
      "hpRegen": 3,
      "hpRegenLv": 0.5,
      "mpRegen": 10,
      "mpRegenLv": 0.8,
      "ad": 58,
      "adLv": 0,
      "armor": 23,
      "armorLv": 4.7,
      "mr": 34,
      "mrLv": 1.55,
      "as": 0.625,
      "asLv": 2.11,
      "ms": 330,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "狂食鸦群",
      "icon": "assets/passives/swain.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命。",
      "original": "斯维因的鸦群会收集魂屑来治疗斯维因并永久提升他的最大生命值。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "解脱之触",
        "icon": "assets/abilities/swain_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ap": 0.45,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>132</b> 点魔法伤害，（+45% 法术强度）。",
        "original": "斯维因释放多道恶魔之力，这种力量可以穿透命中的目标。被一道以上的恶魔之力所命中的敌人，会受到基于恶魔之力数量的更多伤害。",
        "flavor": "斯维因释放多道恶魔之力，这种力量可以穿透命中的目标"
      },
      "W": {
        "key": "W",
        "name": "帝国视界",
        "icon": "assets/abilities/swain_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>158</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "斯维因睁开恶魔之眼来对敌人造成伤害和减速效果。在命中敌方英雄时会使该英雄显形，并为斯维因提供一片魂屑。",
        "flavor": "斯维因睁开恶魔之眼来对敌人造成伤害和减速效果"
      },
      "E": {
        "key": "E",
        "name": "永不复行",
        "icon": "assets/abilities/swain_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>182</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层定身。",
        "original": "斯维因释放一道恶魔之手向前击出。手臂随后会返回至斯维因处，并禁锢它命中的敌人。斯维因之后可以选择将所有被禁锢的英雄们拉拽得更靠近他。这个技能在【恶魔升华】期间会有一个更短的冷却时间。",
        "flavor": "斯维因释放一道恶魔之手向前击出"
      },
      "R": {
        "key": "R",
        "name": "恶魔升华",
        "icon": "assets/abilities/swain_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            8,
            13,
            18
          ],
          "ap": 0.025,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            40
          ],
          "ap": 0.025,
          "hp": 0.007,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>16</b> 点魔法伤害，（+3% 法术强度），为自身回复 <b>73</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "斯维因变身为恶魔并从附近的敌方英雄、小兵和中立野怪身上汲取生命值。斯维因能施放【恶魔耀光】来用一道魂焰新星残害并减速附近的敌人们。这个形态可以在斯维因汲取敌方英雄时无限持续。",
        "flavor": "斯维因变身为恶魔并从附近的敌方英雄、小兵和中立野怪身上汲取生命值"
      }
    }
  },
  "caitlyn": {
    "id": "caitlyn",
    "alias": "Caitlyn",
    "name": "凯特琳",
    "title": "皮城女警",
    "region": "皮尔特沃夫",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 6,
    "tags": [
      "控制"
    ],
    "blurb": "凯特琳被誉为皮尔特沃夫最顶尖的和平卫士，同时也是让这座城市真正摆脱地下隐秘犯罪的最有希望的人选。她经常和蔚联手执行任务，以冷静和沉着弥补自己搭档的鲁莽天性。虽然她的海克斯科技步枪独一无二，但凯特琳最强大的武器其实是她过人的智谋，总是能设下天罗地网，迎接任何傻到敢在进步之城作案的不法之徒。",
    "quote": "",
    "color": "#8fd4ff",
    "color2": "#2b566d",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/caitlyn.png",
    "splash": "assets/splash/caitlyn.jpg",
    "stats": {
      "hp": 580,
      "hpLv": 107,
      "mp": 315,
      "mpLv": 40,
      "hpRegen": 3.5,
      "hpRegenLv": 0.55,
      "mpRegen": 7.4,
      "mpRegenLv": 0.7,
      "ad": 62,
      "adLv": 0,
      "armor": 27,
      "armorLv": 4.7,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.681,
      "asLv": 4,
      "ms": 325,
      "range": 650,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "爆头",
      "icon": "assets/passives/caitlyn.png",
      "desc": "暴击几率 <b>+15%</b>、暴击伤害 <b>+10%</b>。",
      "original": "每进行几次基础攻击，对中了她的陷阱或绳网的单位进行攻击时，凯特琳就会造成一次【爆头】效果，造成随暴击几率增长的额外伤害。在对中了陷阱或绳网的目标进行攻击时，凯特琳的【爆头】攻击距离翻倍。",
      "mods": {
        "crit": 15,
        "critDmg": 10
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "和平使者",
        "icon": "assets/abilities/caitlyn_Q.png",
        "cost": 55,
        "manaCosts": [
          55,
          60,
          65,
          70,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            90,
            130,
            170,
            210
          ],
          "ad": 1.25,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>230</b> 点物理伤害，（+125% 攻击力）。",
        "original": "凯特琳加速转动步枪，1秒后进行穿透射击，造成物理伤害（目标身后的单位受到较少伤害）。",
        "flavor": "被约德尔诱捕器显形的敌人总会受到全额伤害"
      },
      "W": {
        "key": "W",
        "name": "约德尔诱捕器",
        "icon": "assets/abilities/caitlyn_W.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "control",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层定身。",
        "original": "凯特琳设下一个陷阱，这个陷阱在被敌方英雄踩中时，会使该英雄显形并被束缚1.5秒，并为凯特琳提供一次强化版的爆头。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "90口径绳网",
        "icon": "assets/abilities/caitlyn_E.png",
        "cost": 75,
        "manaCosts": [
          75,
          75,
          75,
          75,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            130,
            180,
            230,
            280
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>187</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "凯特琳朝目标放出一张网，对其减速，并对凯特琳造成一定的反冲效果。",
        "flavor": "凯特琳朝目标放出一张网，对其减速，并对凯特琳造成一定的反冲效果"
      },
      "R": {
        "key": "R",
        "name": "让子弹飞",
        "icon": "assets/abilities/caitlyn_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            300,
            475,
            650
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>652</b> 点物理伤害，（+100% 攻击力）。",
        "original": "凯特琳精心准备完美一击，拥有超远射程并对单个目标造成巨大伤害。敌方英雄能为友军拦截子弹。",
        "flavor": "凯特琳精心准备完美一击，拥有超远射程并对单个目标造成巨大伤害"
      }
    }
  },
  "blitzcrank": {
    "id": "blitzcrank",
    "alias": "Blitzcrank",
    "name": "布里茨",
    "title": "蒸汽机器人",
    "region": "祖安",
    "roles": [
      "tank",
      "support"
    ],
    "roleName": "坦克 · 辅助",
    "difficulty": 4,
    "tags": [
      "护盾",
      "重装",
      "辅助"
    ],
    "blurb": "布里茨是来自祖安的一个巨大的、几乎坚不可摧的机械体，最初被制造出来的目的是为了处理有毒废料。然而他觉得自己存在的意义太过狭隘，于是就改装了自己的形态，以便更好地效力于地沟区的孱弱人群。布里茨无私地使用自己的力量和钢铁之躯保护其他人，伸出长长的机械援手，或者发出能量脉冲，制服任何带来麻烦的人。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/blitzcrank.png",
    "splash": "assets/splash/blitzcrank.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 109,
      "mp": 267,
      "mpLv": 40,
      "hpRegen": 7.5,
      "hpRegenLv": 0.75,
      "mpRegen": 8.5,
      "mpRegenLv": 0.8,
      "ad": 62,
      "adLv": 0,
      "armor": 37,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 1.13,
      "ms": 325,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "法力屏障",
      "icon": "assets/passives/blitzcrank.png",
      "desc": "战斗开始时获得 <b>44</b> 点护盾。",
      "original": "布里茨在血量过低时会获得一层基于它法力值的护盾。",
      "mods": {
        "startShield": 44
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "机械飞爪",
        "icon": "assets/abilities/blitzcrank_Q.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100,
          100,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            110,
            160,
            210,
            260,
            310
          ],
          "ap": 1.2,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "造成 <b>150</b> 点魔法伤害，并将目标拉向自己、晕眩 <b>1</b> 回合。",
        "original": "布里茨发射它的右手，来抓取碰到的第一个敌人，在对敌人造成伤害的同时，还会将这名敌人拉到它的面前。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "过载运转",
        "icon": "assets/abilities/blitzcrank_W.png",
        "cost": 75,
        "manaCosts": [
          75,
          75,
          75,
          75,
          75
        ],
        "type": "utility",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "施加 <b>1</b> 层迟滞，抽 <b>1</b> 张牌。",
        "original": "布里茨对自己进行了超级充电，它的攻击速度和移动速度得到了显著提升。它会在效果结束后暂时减速。",
        "flavor": "布里茨对自己进行了超级充电，它的攻击速度和移动速度得到了显著提升"
      },
      "E": {
        "key": "E",
        "name": "能量铁拳",
        "icon": "assets/abilities/blitzcrank_E.png",
        "cost": 25,
        "manaCosts": [
          25,
          25,
          25,
          25,
          25
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>175</b> 点物理伤害，（+60% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "布里茨为机械手臂充能，下次攻击造成双倍伤害并击飞目标。",
        "flavor": "布里茨为机械手臂充能，下次攻击造成双倍伤害并击飞目标"
      },
      "R": {
        "key": "R",
        "name": "静电力场",
        "icon": "assets/abilities/blitzcrank_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            50,
            100,
            150
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64
          ],
          "ap": 0.25,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "silence",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>106</b> 点魔法伤害，（+30% 法术强度），为自身提供 <b>95</b> 点护盾，施加 <b>1</b> 层沉默。",
        "original": "被布里茨攻击过的敌人会被标记并在1秒后受到闪电伤害。此外，布里茨可以主动激活这个技能来移除附近敌人们的护盾、对他们造成伤害并暂时沉默他们。",
        "flavor": "被布里茨攻击过的敌人会被标记并在1秒后受到闪电伤害"
      }
    }
  },
  "malphite": {
    "id": "malphite",
    "alias": "Malphite",
    "name": "墨菲特",
    "title": "熔岩巨兽",
    "region": "以绪塔尔",
    "roles": [
      "tank",
      "mage"
    ],
    "roleName": "坦克 · 法师",
    "difficulty": 2,
    "tags": [
      "护盾",
      "法术",
      "重装"
    ],
    "blurb": "墨菲特是一个庞大的岩石生物，为了给混乱的世界赐予秩序而不懈奋斗。他诞生之初的身份只是一个石仆，侍奉着一块超乎凡人理解、名为“独石”的石碑。他用万钧元素之力维护独石，最终却还是失败了。在那场大毁灭中，墨菲特成了唯一的幸存者。如今他忍受着符文之地的脆弱凡人以及他们流水一般多变的性情，想尽办法在世间寻找一个新的立足之地，让自己不愧这世上最后一个岩石生物之名。",
    "quote": "",
    "color": "#a6e38a",
    "color2": "#2f5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/malphite.png",
    "splash": "assets/splash/malphite.jpg",
    "stats": {
      "hp": 665,
      "hpLv": 104,
      "mp": 280,
      "mpLv": 60,
      "hpRegen": 7,
      "hpRegenLv": 0.55,
      "mpRegen": 7.3,
      "mpRegenLv": 0.55,
      "ad": 62,
      "adLv": 0,
      "armor": 40,
      "armorLv": 4.95,
      "mr": 28,
      "mrLv": 2.05,
      "as": 0.736,
      "asLv": 3.4,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "花岗岩护盾",
      "icon": "assets/passives/malphite.png",
      "desc": "战斗开始时获得 <b>47</b> 点护盾。",
      "original": "墨菲特被岩石护盾保护，最多吸收10%最大生命值的伤害，若数秒内墨菲特未受到攻击，护盾将重置。",
      "mods": {
        "startShield": 47
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "地震碎片",
        "icon": "assets/abilities/malphite_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            120,
            170,
            220,
            270
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>158</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "墨菲特发出一块大地碎片穿过他敌人处的地面，在碰撞时造成伤害并且偷取移动速度3秒。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "雷霆拍击",
        "icon": "assets/abilities/malphite_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          35,
          40,
          45,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            15,
            25,
            35,
            45,
            55
          ],
          "ap": 0.3,
          "armor": 0.15,
          "type": "physical"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "desc": "对目标造成 <b>54</b> 点物理伤害，（+30% 法术强度），为自身提供 <b>95</b> 点护盾。",
        "original": "墨菲特的攻击蕴含着如此惊人的力道以至于它引发了一次音爆。在接下来的数秒里，他的攻击会在他面前引发余波。",
        "flavor": "墨菲特的攻击蕴含着如此惊人的力道以至于它引发了一次音爆"
      },
      "E": {
        "key": "E",
        "name": "大地震颤",
        "icon": "assets/abilities/malphite_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            110,
            150,
            190,
            230
          ],
          "ap": 0.6,
          "armor": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>187</b> 点魔法伤害，（+60% 法术强度）。",
        "original": "墨菲特锤击地面，放射出冲击波对目标造成基于他护甲值的魔法伤害，同时暂时降低目标攻击速度。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "势不可挡",
        "icon": "assets/abilities/malphite_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>260</b> 点魔法伤害，并击飞 <b>1</b> 回合。",
        "original": "墨菲特自身高速冲向一个区域，对区域内的敌人们造成伤害和击飞效果。",
        "flavor": "墨菲特自身高速冲向一个区域，对区域内的敌人们造成伤害和击飞效果"
      }
    }
  },
  "katarina": {
    "id": "katarina",
    "alias": "Katarina",
    "name": "卡特琳娜",
    "title": "不祥之刃",
    "region": "诺克萨斯",
    "roles": [
      "assassin",
      "mage"
    ],
    "roleName": "刺客 · 法师",
    "difficulty": 8,
    "tags": [
      "法术",
      "爆发"
    ],
    "blurb": "果断坚决、心狠手辣，卡特琳娜是诺克萨斯的顶尖刺客。作为传奇将军杜·克卡奥的长女，她凭借出其不意的迅猛刺杀很快声名鹊起。强烈的野心曾经驱使她挑战重兵把守的暗杀目标，甚至不惜冒险让友军暴露在危险中。不过无论是怎样的任务，卡特琳娜都会毫不迟疑地在锯刃匕首的风暴中履行自己的使命。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/katarina.png",
    "splash": "assets/splash/katarina.jpg",
    "stats": {
      "hp": 672,
      "hpLv": 108,
      "mp": 0,
      "mpLv": 0,
      "hpRegen": 7.5,
      "hpRegenLv": 0.7,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 58,
      "adLv": 0,
      "armor": 32,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.658,
      "asLv": 2.74,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "贪婪",
      "icon": "assets/passives/katarina.png",
      "desc": "任意敌人阵亡时，回复 <b>2</b> 点能量并抽 <b>1</b> 张牌。",
      "original": "每当一名在过去3秒被卡特琳娜所伤害的敌方英雄阵亡时，卡特琳娜的技能的冷却时间就会显著减少。如果卡特琳娜拾起一把匕首，她会用它来斩击附近的所有敌人以造成魔法伤害。",
      "mods": {},
      "triggers": [
        {
          "on": "allyKill",
          "effects": [
            {
              "type": "energy",
              "amount": 2
            },
            {
              "type": "draw",
              "amount": 1
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "弹射之刃",
        "icon": "assets/abilities/katarina_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            115,
            150,
            185,
            220
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>166</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "卡特琳娜朝敌人扔出一把匕首，匕首会弹射到附近敌人身上，然后落到地面上。",
        "flavor": "卡特琳娜朝敌人扔出一把匕首，匕首会弹射到附近敌人身上，然后落到地面上"
      },
      "W": {
        "key": "W",
        "name": "伺机待发",
        "icon": "assets/abilities/katarina_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "卡特琳娜获得爆发性的移动速度加成，同时投掷一把匕首到她正上方的空中。",
        "flavor": "卡特琳娜获得爆发性的移动速度加成，同时投掷一把匕首到她正上方的空中"
      },
      "E": {
        "key": "E",
        "name": "瞬步",
        "icon": "assets/abilities/katarina_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            30,
            40,
            50,
            60
          ],
          "ad": 0.4,
          "ap": 0.25,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>91</b> 点魔法伤害，（+40% 攻击力 + 25% 法术强度）。",
        "original": "卡特琳娜立刻闪烁到目标处，如果目标是敌人，则她会对目标造成伤害，否则会对距她最近的敌人造成伤害。",
        "flavor": "卡特琳娜在眨眼间闪烁到目标友军、敌人、或匕首处"
      },
      "R": {
        "key": "R",
        "name": "死亡莲华",
        "icon": "assets/abilities/katarina_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            0,
            0,
            0
          ],
          "ad": 0.16,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>17</b> 点魔法伤害，（+16% 攻击力）。",
        "original": "卡特琳娜化身为一道剑刃飓风，以无与伦比的速度对周围最多三个敌方英雄造成巨量魔法伤害。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "nocturne": {
    "id": "nocturne",
    "alias": "Nocturne",
    "name": "魔腾",
    "title": "永恒梦魇",
    "region": "符文之地",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 4,
    "tags": [
      "护盾",
      "爆发"
    ],
    "blurb": "将一切有知觉的脑海中萦绕的噩梦提取出来，进而融合成一个恶魔般的实体，这就是被人称为魔腾的存在，它已成为一种纯粹邪恶的原始力量。它的外形捉摸不定，一团无面的黑影中睁着一双冰冷的眼睛，身体两侧是一对形状恐怖的刀刃。魔腾摆脱了精神领域的束缚，进入了梦醒后的凡尘世界，寻觅那些在真正的黑暗中疯长的恐惧，作为自己的食粮。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/nocturne.png",
    "splash": "assets/splash/nocturne.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 109,
      "mp": 275,
      "mpLv": 35,
      "hpRegen": 7,
      "hpRegenLv": 0.75,
      "mpRegen": 7,
      "mpRegenLv": 0.45,
      "ad": 62,
      "adLv": 0,
      "armor": 36,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 1.55,
      "as": 0.721,
      "asLv": 2.7,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "暗影之刃",
      "icon": "assets/passives/nocturne.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "每过数秒，魔腾的下次攻击就会对附近敌人造成额外物理伤害，并治疗自己。魔腾的普通攻击会减少该技能的冷却时间。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "梦魇之径",
        "icon": "assets/abilities/nocturne_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            110,
            155,
            200,
            245
          ],
          "ad": 0.85,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>212</b> 点物理伤害，（+85% 攻击力）。",
        "original": "魔腾扔出一把暗影之刃，对敌人造成伤害并留下幽灵影径，并使受到伤害的敌方英雄也留下幽灵影径。在影径上时，魔腾无视任何碰撞体积，并且他的移动速度和攻击力也会得到提高。",
        "flavor": "被击中的敌方英雄们也会留下一条影径"
      },
      "W": {
        "key": "W",
        "name": "黑暗庇护",
        "icon": "assets/abilities/nocturne_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "desc": "为自身提供 <b>95</b> 点护盾。",
        "original": "魔腾强化他的刀刃，被动地提升他的攻击速度。主动激活此技能，将使魔腾融入黑影中，同时产生一个能够抵挡掉敌方单个技能的魔法护盾。若抵挡成功，则被动的攻速加成效果将提升至两倍。",
        "flavor": "魔腾强化他的刀刃，被动地提升他的攻击速度"
      },
      "E": {
        "key": "E",
        "name": "无言恐惧",
        "icon": "assets/abilities/nocturne_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            125,
            170,
            215,
            260
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>198</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层恐惧。",
        "original": "魔腾将梦魇植入目标的大脑之中，持续对目标造成伤害。并且如果在该技能持续时间结束后，目标仍未脱离该技能的范围，那么目标会被恐惧。",
        "flavor": "魔腾将梦魇植入目标的大脑之中，持续对目标造成伤害"
      },
      "R": {
        "key": "R",
        "name": "鬼影重重",
        "icon": "assets/abilities/nocturne_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            275,
            400
          ],
          "ad": 1.2,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>404</b> 点物理伤害，（+120% 攻击力）。",
        "original": "魔腾减少所有敌方英雄的视野范围，并在此过程中移除敌方英雄的友军的视野。魔腾能够借机突进到附近的敌方英雄身边。",
        "flavor": "魔腾减少所有敌方英雄的视野范围，并在此过程中移除敌方英雄的友军的视野"
      }
    }
  },
  "maokai": {
    "id": "maokai",
    "alias": "Maokai",
    "name": "茂凯",
    "title": "扭曲树精",
    "region": "暗影岛",
    "roles": [
      "tank",
      "support"
    ],
    "roleName": "坦克 · 辅助",
    "difficulty": 3,
    "tags": [
      "重装",
      "辅助"
    ],
    "blurb": "茂凯是一只内心暴怒外形魁梧的树精，不知疲倦地对抗暗影岛的骇人异象。一场魔法灾变摧毁了他的家园，同时也将他变成一股复仇的力量，使他免遭不死诅咒的，全靠他芯中灌注融合的生命之水。曾经的茂凯是一只平和的自然之灵，而现在的他则一直在暴怒地战斗，只为了将不死的灾祸逐出暗影岛，让他的家园重归往日的秀美。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/maokai.png",
    "splash": "assets/splash/maokai.jpg",
    "stats": {
      "hp": 665,
      "hpLv": 109,
      "mp": 375,
      "mpLv": 43,
      "hpRegen": 5,
      "hpRegenLv": 0.75,
      "mpRegen": 6,
      "mpRegenLv": 0.6,
      "ad": 64,
      "adLv": 0,
      "armor": 35,
      "armorLv": 5.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.8,
      "asLv": 2.125,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "吸元秘术",
      "icon": "assets/passives/maokai.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "茂凯的普通攻击也会治疗自身并造成额外伤害，此效果拥有一个中等的冷却时间。每当茂凯施放一次技能或被一个敌方技能击中时，这个冷却时间都会缩短。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "荆棘重击",
        "icon": "assets/abilities/maokai_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            110,
            155,
            200,
            245
          ],
          "ap": 0.4,
          "hp": 0.02,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>163</b> 点魔法伤害，（+40% 法术强度 + 2% 最大生命），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "茂凯用一记冲击波击退附近的敌人，造成魔法伤害和减速效果。",
        "flavor": "茂凯用一记冲击波击退附近的敌人，造成魔法伤害和减速效果"
      },
      "W": {
        "key": "W",
        "name": "扭曲突刺",
        "icon": "assets/abilities/maokai_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>130</b> 点魔法伤害，（+40% 法术强度），施加 <b>1</b> 层定身。",
        "original": "茂凯扭曲为一团移动根须，不可被选取并且向目标突进。在抵达后，他会禁锢住目标。",
        "flavor": "茂凯扭曲为一团移动根须，不可被选取并且向目标突进"
      },
      "E": {
        "key": "E",
        "name": "树苗投掷",
        "icon": "assets/abilities/maokai_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ap": 0.25,
          "hp": 0.05,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>163</b> 点魔法伤害，（+25% 法术强度 + 5% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "茂凯投出一颗树苗去目标地区戒备。在草丛中更加有效。",
        "flavor": "茂凯投出一颗树苗去目标地区戒备"
      },
      "R": {
        "key": "R",
        "name": "自然之握",
        "icon": "assets/abilities/maokai_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            225,
            300
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>311</b> 点魔法伤害，（+75% 法术强度），施加 <b>1</b> 层定身。",
        "original": "茂凯召唤一道荆棘和尖刺灌木组成的巨墙缓慢向前行进，对沿途的敌人造成伤害和禁锢效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "renekton": {
    "id": "renekton",
    "alias": "Renekton",
    "name": "雷克顿",
    "title": "荒漠屠夫",
    "region": "恕瑞玛",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 3,
    "tags": [
      "多段",
      "护盾",
      "治疗",
      "重装"
    ],
    "blurb": "雷克顿是一位来自恕瑞玛炙热沙漠中的面目可怖、野蛮狂怒的飞升者。他曾经是帝国最受尊敬的战士，带领恕瑞玛的军队取得过无数次胜利。然而，在帝国陨落以后，雷克顿被困在了沙漠之下，慢慢地，在世界变迁的同时，雷克顿丧失了理智。现在他重获自由，但却被一个执念吞噬：找到并杀死他的哥哥内瑟斯，因为疯狂之中的他坚信内瑟斯是害他经受数百年黑暗束缚的罪魁祸首。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/renekton.png",
    "splash": "assets/splash/renekton.jpg",
    "stats": {
      "hp": 660,
      "hpLv": 111,
      "mp": 100,
      "mpLv": 0,
      "hpRegen": 8,
      "hpRegenLv": 0.75,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 69,
      "adLv": 0,
      "armor": 35,
      "armorLv": 5.2,
      "mr": 28,
      "mrLv": 2.05,
      "as": 0.665,
      "asLv": 2.75,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "怒之领域",
      "icon": "assets/passives/renekton.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "雷克顿的攻击会产生【怒气】，在它的生命值较低时产生更多【怒气】。【怒气】可以强化他的基础技能，使它们具有额外效果。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "巨鳄狂袭",
        "icon": "assets/abilities/renekton_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "target": "self"
        },
        "desc": "对目标造成 <b>232</b> 点物理伤害，（+100% 攻击力），为自身回复 <b>90</b> 点生命。",
        "original": "雷克顿挥动他的武器，对周围所有目标造成中等水平物理伤害，并根据造成的伤害来治疗自己。如果他有50点以上怒气，那么此技能的伤害和治疗效果会得到提升。",
        "flavor": "如果他有50点以上怒气，那么此技能的伤害和治疗效果会得到提升"
      },
      "W": {
        "key": "W",
        "name": "冷酷捕猎",
        "icon": "assets/abilities/renekton_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            40,
            70,
            100,
            130
          ],
          "ad": 1.5,
          "type": "physical",
          "hits": 3
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>204</b> 点物理伤害，共 <b>3</b> 段，（+150% 攻击力），为自身提供 <b>95</b> 点护盾，施加 <b>1</b> 层晕眩。",
        "original": "雷克顿两次挥击目标，对其造成中等水平物理伤害并晕眩其0.75秒。如果雷克顿有50点以上怒气，他会三次挥击目标，摧毁目标身上的伤害护盾，对其造成高额物理伤害，并晕眩其1.5秒。",
        "flavor": "雷克顿两次挥击目标，对其造成中等水平物理伤害并晕眩其0.75秒"
      },
      "E": {
        "key": "E",
        "name": "横冲直撞",
        "icon": "assets/abilities/renekton_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            70,
            100,
            130,
            160
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>184</b> 点物理伤害，（+90% 攻击力）。",
        "original": "雷克顿冲向前方，对沿途的敌人造成伤害。如果雷克顿有50点以上怒气，就会造成额外伤害，并减少沿途敌人的护甲值。",
        "flavor": "雷克顿冲向前方，对沿途的敌人造成伤害"
      },
      "R": {
        "key": "R",
        "name": "终极统治",
        "icon": "assets/abilities/renekton_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            288,
            719,
            1150
          ],
          "ad": 1.135,
          "ap": 1.135,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>721</b> 点魔法伤害，（+114% 攻击力 + 114% 法术强度）。",
        "original": "雷克顿转换为暴君形态，获得额外生命值，并对周围敌人造成伤害。此形态的雷克顿定时获得怒气。",
        "flavor": "雷克顿转换为暴君形态，获得额外生命值，并对周围敌人造成伤害"
      }
    }
  },
  "jarvaniv": {
    "id": "jarvaniv",
    "alias": "JarvanIV",
    "name": "嘉文四世",
    "title": "德玛西亚皇子",
    "region": "德玛西亚",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 5,
    "tags": [
      "护盾",
      "重装"
    ],
    "blurb": "皇子嘉文四世身负王家血脉，极有可能便是德玛西亚的下一任国王。他自小被寄予厚望，有朝一日能够成为德玛西亚的楷模，可如此沉重的负担却令他的心中充满了挣扎。在战场上，他英勇无畏的气势和一往无前的决心鼓舞着全军上下，显现出身为人主的真实才干。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/jarvaniv.png",
    "splash": "assets/splash/jarvaniv.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 104,
      "mp": 300,
      "mpLv": 55,
      "hpRegen": 8,
      "hpRegenLv": 0.7,
      "mpRegen": 6.5,
      "mpRegenLv": 0.45,
      "ad": 64,
      "adLv": 0,
      "armor": 36,
      "armorLv": 4.6,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.658,
      "asLv": 2.5,
      "ms": 340,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "战争律动",
      "icon": "assets/passives/jarvaniv.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "嘉文四世对一名敌人发起的第一次普攻会造成基于目标当前生命值的额外物理伤害。这个效果在数秒内无法重复作用于同一目标。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "巨龙撞击",
        "icon": "assets/abilities/jarvaniv_Q.png",
        "cost": 45,
        "manaCosts": [
          45,
          50,
          55,
          60,
          65
        ],
        "type": "attack",
        "dmg": {
          "base": [
            90,
            130,
            170,
            210,
            250
          ],
          "ad": 1.45,
          "type": "physical"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>329</b> 点物理伤害，（+145% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "嘉文四世的长矛穿透敌人，对沿途的敌人造成物理伤害和护甲击碎效果。如果嘉文四世该技能指向德邦军旗，那么他将会被导向军旗，并击飞沿途所有敌人。",
        "flavor": "嘉文四世的长矛穿透敌人，对沿途的敌人造成物理伤害和护甲击碎效果"
      },
      "W": {
        "key": "W",
        "name": "黄金圣盾",
        "icon": "assets/abilities/jarvaniv_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "guard",
        "shield": {
          "base": [
            60,
            80,
            100,
            120,
            140
          ],
          "ad": 0.7,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "为自身提供 <b>108</b> 点护盾，施加 <b>1</b> 层迟滞。",
        "original": "嘉文四世召唤古德玛西亚国王保护自己，护盾吸收伤害并减速附近敌人。",
        "flavor": "嘉文四世召唤古德玛西亚国王保护自己，护盾吸收伤害并减速附近敌人"
      },
      "E": {
        "key": "E",
        "name": "德邦军旗",
        "icon": "assets/abilities/jarvaniv_E.png",
        "cost": 55,
        "manaCosts": [
          55,
          55,
          55,
          55,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>187</b> 点魔法伤害，（+80% 法术强度）。",
        "original": "嘉文四世携带着德玛西亚的骄傲，能被动地给予他额外的攻击速度。激活德邦军旗会使嘉文四世放置一面德玛西亚军旗，在军旗的着陆点造成魔法伤害，并强化军旗附近的队友们的攻击速度。",
        "flavor": "嘉文四世携带着德玛西亚的骄傲，能被动地给予他额外的攻击速度"
      },
      "R": {
        "key": "R",
        "name": "天崩地裂",
        "icon": "assets/abilities/jarvaniv_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            325,
            450
          ],
          "ad": 1.8,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>567</b> 点物理伤害，（+180% 攻击力）。",
        "original": "嘉文四世勇猛地跃向目标敌方英雄，对其造成物理伤害，并在敌人周围形成环形障碍，持续数秒。在嘉文四世着陆时，目标附近的敌人也会受到伤害。",
        "flavor": "在嘉文四世着陆时，目标附近的敌人也会受到伤害"
      }
    }
  },
  "elise": {
    "id": "elise",
    "alias": "Elise",
    "name": "伊莉丝",
    "title": "蜘蛛女皇",
    "region": "暗影岛",
    "roles": [
      "assassin",
      "mage"
    ],
    "roleName": "刺客 · 法师",
    "difficulty": 9,
    "tags": [
      "控制",
      "治疗",
      "法术",
      "爆发"
    ],
    "blurb": "诺克萨斯帝国最古老城市的地下深处，有一处不见天日的禁地，这是夺命的掠食者伊莉丝的宫殿。当她还是一个凡人的时候，她是曾经显赫一时的家族女主人，但是自从被一个卑鄙的半神咬伤之后，她就化身成了美丽的不死异类，一个形似蜘蛛的生物，用蛛网诱捕毫无防备的猎物。为了永葆青春，伊莉丝现在喜欢捕食那些无戒心、无信仰的人，而这世上也鲜少有人能够抗拒她的诱惑。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/elise.png",
    "splash": "assets/splash/elise.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 109,
      "mp": 324,
      "mpLv": 50,
      "hpRegen": 5.5,
      "hpRegenLv": 0.6,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 30,
      "armorLv": 4.5,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 1.75,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "蜘蛛女皇",
      "icon": "assets/passives/elise.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命。",
      "original": "人类形态：每当伊莉丝的技能命中一名敌人时，就会有一只小蜘蛛准备就绪。蜘蛛形态：普攻造成额外魔法伤害并回复自身生命值。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "神经毒素 / 剧毒之蜇",
        "icon": "assets/abilities/elise_Q.png",
        "cost": 80,
        "manaCosts": [
          80,
          85,
          90,
          95,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            70,
            100,
            130,
            160
          ],
          "ap": 0.04,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>74</b> 点魔法伤害，（+4% 法术强度），施加 <b>1</b> 层中毒。",
        "original": "人类形态：根据目标的当前生命值来造成伤害。蜘蛛形态：戳刺目标，并根据目标已损失的生命值来造成伤害。",
        "flavor": "人类形态：根据目标的当前生命值来造成伤害"
      },
      "W": {
        "key": "W",
        "name": "自爆蜘蛛 / 掠行狂暴",
        "icon": "assets/abilities/elise_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            100,
            140,
            180,
            220
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>149</b> 点魔法伤害，（+75% 法术强度）。",
        "original": "人类形态：召唤一个注满毒液的小蜘蛛，并在靠近目标时爆炸。蜘蛛形态：伊莉丝和她的小蜘蛛们获得攻击速度加成。",
        "flavor": "人类形态：召唤一个注满毒液的小蜘蛛，并在靠近目标时爆炸"
      },
      "E": {
        "key": "E",
        "name": "结茧 / 盘丝",
        "icon": "assets/abilities/elise_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "control",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "人类形态：将命中的第一个敌人晕眩，如敌方未处于潜行状态则将其暴露在己方视野中。蜘蛛形态：伊莉丝和她的小蜘蛛们拉升至半空中，随后降落到目标敌人身上。在降落到目标敌方处时，伊莉丝的来自蜘蛛形态的额外伤害和治疗效果都会提升。",
        "flavor": "蜘蛛形态：伊莉丝和她的小蜘蛛们拉升至半空中，随后降落到目标敌人身上"
      },
      "R": {
        "key": "R",
        "name": "蜘蛛形态",
        "icon": "assets/abilities/elise_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "draw",
            "amount": 2
          },
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "抽 <b>2</b> 张牌，获得 <b>162</b> 点护盾。",
        "original": "变成一只凶恶的蜘蛛，减少攻击距离，但获得移动速度加成、一套全新技能并且会有一群小蜘蛛来攻击她的敌人。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "orianna": {
    "id": "orianna",
    "alias": "Orianna",
    "name": "奥莉安娜",
    "title": "发条魔灵",
    "region": "皮尔特沃夫",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 7,
    "tags": [
      "护盾",
      "法术",
      "辅助"
    ],
    "blurb": "对一切充满好奇的奥莉安娜也曾拥有过血肉之躯，现在却成了一具全身上下都由发条和齿轮构成的科技奇观。祖安下层地区的一次事故，间接导致奥莉安娜身染重病。她日渐衰竭的身体必须被一个接着一个地替换为精密的人造器官，直至全身上下再也没有一丝人类肉体的痕迹。她给自己制作了一枚奇妙的铜球，它既是伙伴，也是保镖。值得庆幸的是，这个女孩如今可以自由地探索壮观的皮尔特沃夫，以及更遥远的地方了。",
    "quote": "",
    "color": "#8fd4ff",
    "color2": "#2b566d",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/orianna.png",
    "splash": "assets/splash/orianna.jpg",
    "stats": {
      "hp": 565,
      "hpLv": 110,
      "mp": 418,
      "mpLv": 25,
      "hpRegen": 7,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 44,
      "adLv": 0,
      "armor": 20,
      "armorLv": 4.2,
      "mr": 26,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 3.5,
      "ms": 325,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "发条协奏",
      "icon": "assets/passives/orianna.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "奥莉安娜的攻击会造成额外魔法伤害。这个伤害可在奥莉安娜对相同目标进行更多次攻击后提升。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "指令：攻击",
        "icon": "assets/abilities/orianna_Q.png",
        "cost": 35,
        "manaCosts": [
          35,
          35,
          35,
          35,
          35
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ap": 0.55,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>138</b> 点魔法伤害，（+55% 法术强度）。",
        "original": "奥莉安娜指挥她的魔偶，朝目标区域发射，对沿途目标造成魔法伤害（对后续目标伤害递减）。指令结束后魔偶会停在目标区域。",
        "flavor": "指令结束后魔偶会停在目标区域"
      },
      "W": {
        "key": "W",
        "name": "指令：杂音",
        "icon": "assets/abilities/orianna_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            120,
            170,
            220,
            270
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>164</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "奥莉安娜指挥她的魔偶，释放能量脉冲，造成魔法伤害，并产生一个加速友军、减速敌军的能量场。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "指令：防卫",
        "icon": "assets/abilities/orianna_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            55,
            90,
            125,
            160,
            195
          ],
          "ap": 0.45,
          "target": "lowestAlly"
        },
        "desc": "对目标造成 <b>124</b> 点魔法伤害，（+30% 法术强度），为生命最低的友军提供 <b>123</b> 点护盾。",
        "original": "奥莉安娜指挥她的魔偶，依附于友军英雄身上，保护他们并对经过的敌人造成魔法伤害。此外，魔偶还会对依附的友军增加额外护甲和魔法抗性。",
        "flavor": "此外，魔偶还会对依附的友军增加额外护甲和魔法抗性"
      },
      "R": {
        "key": "R",
        "name": "指令：冲击波",
        "icon": "assets/abilities/orianna_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            250,
            400,
            550
          ],
          "ap": 0.95,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>501</b> 点魔法伤害，（+95% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "奥莉安娜指挥她的魔偶，释放一股冲击波，对周围敌军造成魔法伤害并在短暂延迟后将他们拉向魔偶。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "monkeyking": {
    "id": "monkeyking",
    "alias": "MonkeyKing",
    "name": "孙悟空",
    "title": "齐天大圣",
    "region": "艾欧尼亚",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 3,
    "tags": [
      "护盾",
      "重装"
    ],
    "blurb": "悟空是一个瓦斯塔亚族的机灵鬼，用自己的力量、灵敏和机智迷惑对手并抢得先机。机缘巧合让他结识了一位剑客并与之成为一生的挚友，这位剑客被人称作易大师。后来，悟空就成为了古老武术门派“无极”的最后一位弟子。如今，附魔长棍傍身的悟空，目标是让艾欧尼亚免遭崩溃的命运。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/monkeyking.png",
    "splash": "assets/splash/monkeyking.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 99,
      "mp": 330,
      "mpLv": 65,
      "hpRegen": 5.5,
      "hpRegenLv": 0.65,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 66,
      "adLv": 0,
      "armor": 31,
      "armorLv": 4.7,
      "mr": 28,
      "mrLv": 2.05,
      "as": 0.69,
      "asLv": 3,
      "ms": 340,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "金刚不坏",
      "icon": "assets/passives/monkeyking.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命；战斗开始时获得额外抗性。",
      "original": "孙悟空在与英雄或野怪战斗时，会获得可叠加的护甲和最大生命值回复。",
      "mods": {
        "healOnAttack": 11,
        "armor": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "粉碎打击",
        "icon": "assets/abilities/monkeyking_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            45,
            70,
            95,
            120
          ],
          "ad": 0.55,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>101</b> 点物理伤害，（+55% 攻击力）。",
        "original": "孙悟空的下次攻击获得额外距离，造成额外伤害，并暂时减少敌人的护甲。",
        "flavor": "孙悟空的下次攻击获得额外距离，造成额外伤害，并暂时减少敌人的护甲"
      },
      "W": {
        "key": "W",
        "name": "真假猴王",
        "icon": "assets/abilities/monkeyking_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          55,
          50,
          45,
          40
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            50,
            60,
            70,
            80
          ],
          "target": "self"
        },
        "desc": "为自身提供 <b>81</b> 点护盾。",
        "original": "孙悟空变为隐形状态并朝着一个方向突进，同时留下一个会攻击附近敌人的分身。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "腾云突击",
        "icon": "assets/abilities/monkeyking_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          35,
          40,
          45,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            110,
            140,
            170,
            200
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>198</b> 点魔法伤害，（+100% 法术强度）。",
        "original": "孙悟空突进至一名目标敌人处，并放出幻象来攻击他目标附近的敌人，同时对每个被击中的敌人造成伤害。",
        "flavor": "每个被击中的敌人会受到@TotalDamage@魔法伤害"
      },
      "R": {
        "key": "R",
        "name": "大闹天宫",
        "icon": "assets/abilities/monkeyking_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            0,
            0,
            0
          ],
          "ad": 1.8,
          "hp": 0.08,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>302</b> 点物理伤害，（+180% 攻击力 + 8% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "孙悟空伸展金箍棒不断旋转，并获得移动速度。击中敌人时会造成伤害和击飞效果。",
        "flavor": "孙悟空伸展金箍棒不断旋转，并获得移动速度"
      }
    }
  },
  "brand": {
    "id": "brand",
    "alias": "Brand",
    "name": "布兰德",
    "title": "复仇焰魂",
    "region": "符文之地",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 4,
    "tags": [
      "多段",
      "持续伤害",
      "法术",
      "辅助"
    ],
    "blurb": "基根·诺和曾经是一名普通弗雷尔卓德部族居民，现在则变成了另一种生物，布兰德。他的身世警醒着后人，被更强大的力量所诱惑会带来什么后果。基根为了追寻传说中的世界符文，背叛了自己的同伴并将符文据为己有，就在那一瞬间，这个人彻底消失了。他的灵魂被彻底燃尽，他的身躯成为了活体烈焰的容器，如今，布兰德游荡在瓦洛兰，寻觅着其他的符文。他曾遭受的苦难，凡人活上十几辈子也未必能够经历，而他发誓此仇必报。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/brand.png",
    "splash": "assets/splash/brand.jpg",
    "stats": {
      "hp": 570,
      "hpLv": 105,
      "mp": 469,
      "mpLv": 21,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 11,
      "mpRegenLv": 0.6,
      "ad": 57,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.681,
      "asLv": 2,
      "ms": 340,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "炽热之焰",
      "icon": "assets/passives/brand.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命；参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "布兰德的技能会对他的目标施加【烈焰焚身】效果，在4秒里持续造成伤害，最多可叠加3次。如果布兰德击杀了身上带有【烈焰焚身】的敌人，那么他会回复法力值。当【炽热之焰】在一名英雄或大型野怪身上叠至满层时，它会变得不稳定。它会在2秒内爆炸，在目标附近的区域施加法术特效并造成大量伤害。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "火焰烙印",
        "icon": "assets/abilities/brand_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>161</b> 点魔法伤害，（+65% 法术强度），施加 <b>1</b> 层晕眩，施加 <b>1</b> 层灼烧。",
        "original": "布兰德向前方放出一团可造成魔法伤害的火球。如果目标带有【烈焰焚身】效果，那么【Q火焰烙印】将使目标晕眩。",
        "flavor": "布兰德向前方放出一团可造成魔法伤害的火球"
      },
      "W": {
        "key": "W",
        "name": "烈焰之柱",
        "icon": "assets/abilities/brand_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            120,
            165,
            210,
            255
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>167</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层灼烧。",
        "original": "在短暂的延迟后，布兰德会在目标区域创造一根烈焰之柱，来对范围内的敌方单位造成魔法伤害。带有【烈焰焚身】效果的单位会额外受到25%伤害。",
        "flavor": "带有【烈焰焚身】效果的单位会额外受到25%伤害"
      },
      "E": {
        "key": "E",
        "name": "烈火燃烧",
        "icon": "assets/abilities/brand_E.png",
        "cost": 90,
        "manaCosts": [
          90,
          90,
          90,
          90,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            80,
            105,
            130,
            155
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>131</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层灼烧。",
        "original": "布兰德在目标身上引发一阵强力的爆裂至附近的敌人处，造成魔法伤害。如果目标带有【烈焰焚身】效果，那么【E烈火燃烧】的扩散距离翻倍。",
        "flavor": "布兰德在目标身上引发一阵强力的爆裂至附近的敌人处，造成魔法伤害"
      },
      "R": {
        "key": "R",
        "name": "烈焰风暴",
        "icon": "assets/abilities/brand_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            175,
            250
          ],
          "ap": 0.25,
          "type": "magic",
          "hits": 5
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>194</b> 点魔法伤害，共 <b>5</b> 段，（+25% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层灼烧。",
        "original": "布兰德释放一颗破坏力极强的火焰之种，火焰之种会在布兰德和附近敌人之间弹跳至多5次，每次弹跳时对敌人造成魔法伤害。弹跳会优先以带有即将满层的【炽热之焰】效果的英雄为目标。如果目标带有【烈焰焚身】效果，那么【R烈焰风暴】将使目标短暂减速。",
        "flavor": "弹跳会优先以带有即将满层的【炽热之焰】效果的英雄为目标"
      }
    }
  },
  "leesin": {
    "id": "leesin",
    "alias": "LeeSin",
    "name": "李青",
    "title": "盲僧",
    "region": "艾欧尼亚",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 6,
    "tags": [
      "护盾",
      "爆发"
    ],
    "blurb": "李青是艾欧尼亚古老武术的大师，讲原则、重信义的他能将神龙之灵的精粹运用自如，助他面对任何挑战。虽然这位武僧多年前便已双目失明，但他依然献出自己的全部力量，用生命捍卫家园，抵御任何试图打破艾欧尼亚神圣均衡之人。所有因他安静冥想的举止而掉以轻心的敌人，都将尝到他燃烧的拳头和炽烈的回旋踢。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/leesin.png",
    "splash": "assets/splash/leesin.jpg",
    "stats": {
      "hp": 645,
      "hpLv": 108,
      "mp": 200,
      "mpLv": 0,
      "hpRegen": 7.5,
      "hpRegenLv": 0.7,
      "mpRegen": 50,
      "mpRegenLv": 0,
      "ad": 66,
      "adLv": 0,
      "armor": 36,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.651,
      "asLv": 3,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "疾风骤雨",
      "icon": "assets/passives/leesin.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "在李青使用一次技能后，他的下两次攻击会获得攻速加成，且回复能量。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "天音波/回音击",
        "icon": "assets/abilities/leesin_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            80,
            105,
            130,
            155
          ],
          "ad": 1.15,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>236</b> 点物理伤害，（+115% 攻击力）。",
        "original": "天音波：李青发出刺耳的声波定位敌人，对首个敌人造成物理伤害。如果天音波击中敌人，李青在接下来3秒可施放回音击。回音击：李青冲向被天音波击中的敌人，造成基于该目标已损失生命值的物理伤害。",
        "flavor": "天音波：李青发出刺耳的声波定位敌人，对首个敌人造成物理伤害"
      },
      "W": {
        "key": "W",
        "name": "金钟罩/铁布衫",
        "icon": "assets/abilities/leesin_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "guard",
        "shield": {
          "base": [
            70,
            115,
            160,
            205,
            250
          ],
          "ap": 0.8,
          "target": "self"
        },
        "desc": "为自身提供 <b>169</b> 点护盾。",
        "original": "金钟罩：李青冲向目标友军，为他自身提供护盾值。如果该友军是一名英雄，则也会获得护盾值。在使用【金钟罩】后，李青可以施放【铁布衫】。铁布衫：李青艰苦卓绝的训练让他能在战斗中激发潜能。李青获得全能吸血。",
        "flavor": "金钟罩：李青冲向目标友军，为他自身提供护盾值"
      },
      "E": {
        "key": "E",
        "name": "天雷破/摧筋断骨",
        "icon": "assets/abilities/leesin_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            35,
            60,
            85,
            110,
            135
          ],
          "ad": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>182</b> 点魔法伤害，（+100% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "天雷破：李青猛击地面，施放冲击波，造成魔法伤害并使命中的敌方单位显形。如果天雷破命中了一名敌人，那么李青可以施放【摧筋断骨】。摧筋断骨：李青致残被天雷破给伤害到的敌人，减少其移动速度。持续期间受影响单位的移动速度会逐渐恢复正常。",
        "flavor": "天雷破：李青猛击地面，施放冲击波，造成魔法伤害并使命中的敌方单位显形"
      },
      "R": {
        "key": "R",
        "name": "猛龙摆尾",
        "icon": "assets/abilities/leesin_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            175,
            400,
            625
          ],
          "ad": 1.8,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>529</b> 点物理伤害，（+180% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "李青用强力的回旋踢击退敌方英雄，对目标以及被目标撞到的任何敌人造成物理伤害。 被目标撞到的敌人会被短暂击飞。这项技艺是春哥教他的，不过李青不能将玩家的英雄踢到地图外面去。",
        "flavor": "被目标撞到的敌人会被短暂击飞"
      }
    }
  },
  "vayne": {
    "id": "vayne",
    "alias": "Vayne",
    "name": "薇恩",
    "title": "暗夜猎手",
    "region": "德玛西亚",
    "roles": [
      "marksman",
      "assassin"
    ],
    "roleName": "射手 · 刺客",
    "difficulty": 8,
    "tags": [
      "多段",
      "真实伤害",
      "爆发"
    ],
    "blurb": "来自德玛西亚的肖娜·薇恩是一位无情的怪物猎手，终其一生，都在寻找杀害她全家的恶魔。她的手臂上装着十字弩，心中燃烧着熊熊的复仇怒火，总是从暗影中射出圣银弩箭的风暴。只有在杀死那些为黑暗魔法所控制的人和生物时，薇恩才能感受到真正的愉悦。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/vayne.png",
    "splash": "assets/splash/vayne.jpg",
    "stats": {
      "hp": 580,
      "hpLv": 98,
      "mp": 232,
      "mpLv": 35,
      "hpRegen": 5.5,
      "hpRegenLv": 0.4,
      "mpRegen": 7,
      "mpRegenLv": 0.4,
      "ad": 60,
      "adLv": 0,
      "armor": 23,
      "armorLv": 4.6,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.658,
      "asLv": 2.8,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "暗夜猎手",
      "icon": "assets/passives/vayne.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "薇恩毫不留情的猎杀世间邪恶，向附近敌方英雄移动时会获得移动速度。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "闪避突袭",
        "icon": "assets/abilities/vayne_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.75,
          "ap": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>108</b> 点物理伤害，（+75% 攻击力 + 50% 法术强度）。",
        "original": "薇恩进行翻滚，并小心地填充她的下一发射击。她的下次攻击造成额外伤害。",
        "flavor": "薇恩进行翻滚，并小心地填充她的下一发射击"
      },
      "W": {
        "key": "W",
        "name": "圣银弩箭",
        "icon": "assets/abilities/vayne_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "hp": 0.06,
          "type": "true",
          "hits": 3
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>63</b> 点真实伤害，共 <b>3</b> 段，（+6% 最大生命），施加 <b>1</b> 层中毒。",
        "original": "薇恩用稀有金属制作弩箭，让邪恶敌人中毒。对同一目标的第3次攻击或技能施放会对其造成额外真实伤害，数值相当于目标最大生命值的一定百分比。",
        "flavor": "薇恩用稀有金属制作弩箭，让邪恶敌人中毒"
      },
      "E": {
        "key": "E",
        "name": "恶魔审判",
        "icon": "assets/abilities/vayne_E.png",
        "cost": 90,
        "manaCosts": [
          90,
          90,
          90,
          90,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            85,
            120,
            155,
            190
          ],
          "ad": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>144</b> 点物理伤害，（+50% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "薇恩从背部展开一张重弩，并且朝她的目标发射一根巨型弩箭，将目标击退并造成伤害。如果目标与地形产生碰撞，那么目标会被贯穿，对其造成额外伤害和晕眩效果。",
        "flavor": "如果目标与地形产生碰撞，那么目标会被贯穿，对其造成额外伤害和晕眩效果"
      },
      "R": {
        "key": "R",
        "name": "终极时刻",
        "icon": "assets/abilities/vayne_R.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "draw",
            "amount": 2
          },
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "抽 <b>2</b> 张牌，获得 <b>162</b> 点护盾。",
        "original": "薇恩准备进行史诗般的对决，她的攻击力得到提高，能在闪避突袭期间进入隐形状态，闪避突袭的冷却时间缩短，并且暗夜猎手（被动）提供更多移动速度。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "rumble": {
    "id": "rumble",
    "alias": "Rumble",
    "name": "兰博",
    "title": "机械公敌",
    "region": "班德尔城",
    "roles": [
      "fighter",
      "mage"
    ],
    "roleName": "战士 · 法师",
    "difficulty": 10,
    "tags": [
      "护盾",
      "持续伤害",
      "法术"
    ],
    "blurb": "兰博是一个有脾气的约德尔青年发明家。他仅用自己的双手和一堆废铁，就造出了一架巨大的机甲，上面还搭载了电击鱼叉和燃烧火箭弹等超常规武器。虽然其他人可能对他的垃圾场发明嗤之以鼻，但兰博根本不在乎——毕竟，喷出铄金之火的枪口，在他自己手里。",
    "quote": "",
    "color": "#ffb3d4",
    "color2": "#6a3352",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/rumble.png",
    "splash": "assets/splash/rumble.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 105,
      "mp": 150,
      "mpLv": 0,
      "hpRegen": 7,
      "hpRegenLv": 0.6,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 64,
      "adLv": 0,
      "armor": 36,
      "armorLv": 4.7,
      "mr": 28,
      "mrLv": 1.55,
      "as": 0.644,
      "asLv": 1.85,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "机械重组",
      "icon": "assets/passives/rumble.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "兰博的技能都能使其获得热量。当兰博的热量达到50%时，他会处于危险温度状态，所有基础技能都会获得额外效果。当热量达到100%时，他会进入过热状态，获得额外的攻击速度并让他的普通攻击造成额外伤害，但也会让他在数秒内无法施放技能。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "纵火盛宴",
        "icon": "assets/abilities/rumble_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ap": 1.1,
          "hp": 0.06,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>237</b> 点魔法伤害，（+110% 法术强度 + 6% 最大生命），施加 <b>2</b> 层灼烧。",
        "original": "兰博朝敌人放火，每秒对前方锥形范围内的敌人造成伤害，持续3秒。在危险温度时，兰博增加对其造成的伤害。",
        "flavor": "兰博朝敌人放火，每秒对前方锥形范围内的敌人造成伤害，持续3秒"
      },
      "W": {
        "key": "W",
        "name": "破碎护盾",
        "icon": "assets/abilities/rumble_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            55,
            85,
            115,
            145
          ],
          "ap": 0.3,
          "hp": 0.04,
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>97</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "兰博制造一个护盾，保护自己免受伤害，并短时间内增加移动速度。在危险温度时，兰博增加护盾强度和速度加成。",
        "flavor": "兰博制造一个护盾，保护自己免受伤害，并短时间内增加移动速度"
      },
      "E": {
        "key": "E",
        "name": "电子鱼叉",
        "icon": "assets/abilities/rumble_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            80,
            105,
            130,
            155
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>126</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "兰博发射一把鱼叉，对敌人造成魔法伤害、减速效果和魔法抗性击碎效果。兰博可同时持有2发鱼叉。在危险温度时，兰博增加其伤害和减速百分比。",
        "flavor": "兰博发射一把鱼叉，对敌人造成魔法伤害、减速效果和魔法抗性击碎效果"
      },
      "R": {
        "key": "R",
        "name": "恒温灼烧",
        "icon": "assets/abilities/rumble_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            70,
            105,
            140
          ],
          "ap": 0.175,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>135</b> 点魔法伤害，（+18% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>2</b> 层灼烧。",
        "original": "兰博朝目标区域发射火箭，形成一堵火焰之墙，对范围内的敌人造成伤害并减速。",
        "flavor": "兰博可以在施放这个技能时，通过点击并拖拽来控制燃烧小径的方向"
      }
    }
  },
  "cassiopeia": {
    "id": "cassiopeia",
    "alias": "Cassiopeia",
    "name": "卡西奥佩娅",
    "title": "魔蛇之拥",
    "region": "诺克萨斯",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 10,
    "tags": [
      "治疗",
      "法术"
    ],
    "blurb": "卡西奥佩娅是个夺命的生物，决心要操纵其他人屈服于自己的阴险意志之下。身为诺克萨斯贵族杜·克卡奥家族的最年轻、最漂亮的女儿，她冒险深入恕瑞玛古代墓穴找寻远古的力量。在墓穴中，她被恐怖的墓穴守卫咬中，在毒液的作用下变成了毒蛇外形的掠食者。狡猾而敏捷的卡西奥佩娅如今在夜幕的掩护下蜿蜒滑行，用阴森的凝视让敌人石化。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/cassiopeia.png",
    "splash": "assets/splash/cassiopeia.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 98,
      "mp": 450,
      "mpLv": 40,
      "hpRegen": 5.5,
      "hpRegenLv": 0.5,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 53,
      "adLv": 0,
      "armor": 18,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 1.3,
      "as": 0.647,
      "asLv": 1.5,
      "ms": 335,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "优雅蛇行",
      "icon": "assets/passives/cassiopeia.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "卡西奥佩娅身上的所有移动速度加成效率变得更多。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "瘟毒爆炸",
        "icon": "assets/abilities/cassiopeia_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            110,
            145,
            180,
            215
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>170</b> 点魔法伤害，（+65% 法术强度），施加 <b>1</b> 层中毒。",
        "original": "在短暂的延迟后，卡西奥佩娅用毒素引爆一片区域，并且如果命中了一名敌方英雄，就会获得移动速度加成。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "剧毒迷雾",
        "icon": "assets/abilities/cassiopeia_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            100,
            125,
            150,
            175,
            200
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>207</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层中毒。",
        "original": "卡西奥佩娅释放出若干团毒云，对经过毒云的敌人造成减速效果、缚地效果和轻量伤害。被缚地的敌人无法使用位移技能。",
        "flavor": "被缚地的敌人无法使用位移技能"
      },
      "E": {
        "key": "E",
        "name": "双生毒牙",
        "icon": "assets/abilities/cassiopeia_E.png",
        "cost": 45,
        "manaCosts": [
          45,
          45,
          45,
          45,
          45
        ],
        "type": "attack",
        "dmg": {
          "base": [
            52,
            56,
            60,
            64,
            68
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            40
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "poison",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>129</b> 点魔法伤害，（+65% 法术强度），为自身回复 <b>72</b> 点生命，施加 <b>1</b> 层中毒。",
        "original": "卡西奥佩娅释放一次攻击，可对中毒的目标造成额外伤害并且基于实际伤害值为她提供治疗效果。如果目标死于这次攻击，卡西奥佩娅会回复法力值。",
        "flavor": "如果目标死于这次攻击，卡西奥佩娅会回复法力值"
      },
      "R": {
        "key": "R",
        "name": "石化凝视",
        "icon": "assets/abilities/cassiopeia_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>297</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "卡西奥佩娅从眼中放出一团魔法能量，对她前方的任何面对她的敌人造成晕眩效果并对其它背对她的敌人造成减速效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "skarner": {
    "id": "skarner",
    "alias": "Skarner",
    "name": "斯卡纳",
    "title": "上古领主",
    "region": "以绪塔尔",
    "roles": [
      "tank",
      "fighter"
    ],
    "roleName": "坦克 · 战士",
    "difficulty": 5,
    "tags": [
      "多段",
      "护盾",
      "重装"
    ],
    "blurb": "作为以绪塔尔统治阶层——育恩塔尔的初创成员之一，古老而庞大的壳人斯卡纳在这里深受景仰。他一心致力于保护这个国度免受外界所害，为此，斯卡纳栖息在以绪奥肯地下的密室中，聆听着大地的震动，只为了觉察潜在的威胁。但随着育恩塔尔越来越多的成员开始质疑他们与世隔离的做法，斯卡纳也变得越发偏执和猜疑。为了保护以绪塔尔和他的人民，他愿意不惜一切代价——无论这个代价意味着什么。",
    "quote": "",
    "color": "#a6e38a",
    "color2": "#2f5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/skarner.png",
    "splash": "assets/splash/skarner.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 110,
      "mp": 320,
      "mpLv": 40,
      "hpRegen": 7.5,
      "hpRegenLv": 0.75,
      "mpRegen": 7.2,
      "mpRegenLv": 0.75,
      "ad": 63,
      "adLv": 0,
      "armor": 33,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2,
      "ms": 335,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "战栗",
      "icon": "assets/passives/skarner.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "斯卡纳的普通攻击、撼地、擎天和毒刺贯体都会施加战栗效果。在满层战栗时，敌人们会在其持续期间内受到最大生命值魔法伤害。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "撼地 / 擎天",
        "icon": "assets/abilities/skarner_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            60,
            90,
            120,
            150
          ],
          "ad": 1.8,
          "hp": 0.09,
          "type": "physical",
          "hits": 3
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>360</b> 点物理伤害，共 <b>3</b> 段，（+180% 攻击力 + 9% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "斯卡纳从地面掘出一块巨石来强化他的普攻，这块巨石可作为飞弹投掷。",
        "flavor": "斯卡纳从地面掘出一块巨石来强化他的普攻，这块巨石可作为飞弹投掷"
      },
      "W": {
        "key": "W",
        "name": "震地壁垒",
        "icon": "assets/abilities/skarner_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            70,
            90,
            110,
            130
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>133</b> 点魔法伤害，（+80% 法术强度），为自身提供 <b>95</b> 点护盾，施加 <b>1</b> 层迟滞。",
        "original": "斯卡纳获得一个护盾并生成一阵地震，地震的冲击波会伤害并减速敌人们。",
        "flavor": "斯卡纳获得一个护盾并生成一阵地震，地震的冲击波会伤害并减速敌人们"
      },
      "E": {
        "key": "E",
        "name": "以绪塔尔冲击",
        "icon": "assets/abilities/skarner_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            60,
            90,
            120,
            150
          ],
          "hp": 0.06,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>122</b> 点物理伤害，（+6% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "斯卡纳向前冲锋并穿过地形。如果他撞击到一个英雄或大型野怪，则可将其猛推到他命中的下一个墙体上，造成伤害和晕眩效果。",
        "flavor": "斯卡纳向前冲锋并穿过地形"
      },
      "R": {
        "key": "R",
        "name": "毒刺贯体",
        "icon": "assets/abilities/skarner_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>324</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "斯卡纳向前甩出他的尾巴，以压制敌方英雄们。一旦被压制，猎物们就会在斯卡纳移动时被拖行。",
        "flavor": "斯卡纳向前甩出他的尾巴，以压制敌方英雄们"
      }
    }
  },
  "heimerdinger": {
    "id": "heimerdinger",
    "alias": "Heimerdinger",
    "name": "黑默丁格",
    "title": "大发明家",
    "region": "皮尔特沃夫",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 8,
    "tags": [
      "多段",
      "法术",
      "辅助"
    ],
    "blurb": "古怪的塞西尔·B·黑默丁格教授是这个世界有史以来最具创新精神、最受人尊崇的发明家之一。他是皮城议会中资历最深的成员，这座城市无穷无尽地追求进步，既带来了善果，也种下了恶因，而教授早已将这一切尽收眼底。无论如何，这位才华横溢的科学家和教师始终都会不遗余力地利用先端发明来改善人们的生活。",
    "quote": "",
    "color": "#8fd4ff",
    "color2": "#2b566d",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/heimerdinger.png",
    "splash": "assets/splash/heimerdinger.jpg",
    "stats": {
      "hp": 558,
      "hpLv": 105,
      "mp": 385,
      "mpLv": 20,
      "hpRegen": 7,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 56,
      "adLv": 0,
      "armor": 19,
      "armorLv": 4.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 1.36,
      "ms": 340,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "海克斯科技亲和",
      "icon": "assets/passives/heimerdinger.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "在友方防御塔和由黑默丁格部署的炮台附近时，获得移动速度加成。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "H-28 G 进化炮台",
        "icon": "assets/abilities/heimerdinger_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "cleanse"
          }
        ],
        "desc": "对目标造成 <b>135</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "黑默丁格放置一座快速开火的加农炮台，它还配有一个次级穿透光束发射器（炮台对防御塔造成一半伤害）。",
        "flavor": "黑默丁格构建一座炮台来攻击附近的敌人们"
      },
      "W": {
        "key": "W",
        "name": "海克斯科技微型导弹",
        "icon": "assets/abilities/heimerdinger_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            60,
            80,
            100,
            120
          ],
          "ap": 0.48,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>98</b> 点魔法伤害，（+48% 法术强度）。",
        "original": "黑默丁格以鼠标悬停处为焦点，发射数枚长程导弹。",
        "flavor": "黑默丁格以鼠标悬停处为焦点，发射数枚长程导弹"
      },
      "E": {
        "key": "E",
        "name": "CH-2电子风暴手雷",
        "icon": "assets/abilities/heimerdinger_E.png",
        "cost": 85,
        "manaCosts": [
          85,
          85,
          85,
          85,
          85
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            100,
            140,
            180,
            220
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>140</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "黑默丁格朝一个位置掷出一颗手雷，来对敌方单位造成伤害，并对被它直接命中的敌人造成晕眩效果，且对附近单位造成减速效果。",
        "flavor": "区域中心的敌人们还会被晕眩@StunDuration@秒"
      },
      "R": {
        "key": "R",
        "name": "升级！！！",
        "icon": "assets/abilities/heimerdinger_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ap": 0.75,
          "type": "magic",
          "hits": 3
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "cleanse"
          }
        ],
        "desc": "对目标造成 <b>365</b> 点魔法伤害，共 <b>3</b> 段，（+75% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "黑默丁格通过发明进行一次技术升级，使他的下一个技能拥有强化效果。",
        "flavor": "黑默丁格通过发明进行一次技术升级，使他的下一个技能拥有强化效果"
      }
    }
  },
  "nasus": {
    "id": "nasus",
    "alias": "Nasus",
    "name": "内瑟斯",
    "title": "沙漠死神",
    "region": "恕瑞玛",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 6,
    "tags": [
      "持续伤害",
      "重装"
    ],
    "blurb": "内瑟斯是一位庄严威武的犬首人身飞升者，在古代恕瑞玛帝国时期，是被沙漠子民敬仰为半神的英雄人物。作为知识的守护者和无双的战术家，他用高绝的智慧引导着古代恕瑞玛帝国在数百年间走向了繁荣伟大。帝国陨落以后，他开始了自我放逐，成为了人们口中缥缈的传说。现在，恕瑞玛古城已经再一次崛起，他也随之回归，并决心绝不让它再度陨落。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/nasus.png",
    "splash": "assets/splash/nasus.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 104,
      "mp": 326,
      "mpLv": 62,
      "hpRegen": 9,
      "hpRegenLv": 0.9,
      "mpRegen": 7.45,
      "mpRegenLv": 0.5,
      "ad": 67,
      "adLv": 0,
      "armor": 34,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.638,
      "asLv": 3.48,
      "ms": 350,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "吞噬灵魂",
      "icon": "assets/passives/nasus.png",
      "desc": "每次击杀永久获得 <b>6</b> 攻击力与 <b>30</b> 最大生命（本场战斗）。",
      "original": "内瑟斯吸取敌人的生命能量，从而获得生命偷取加成。",
      "mods": {
        "healOnAttack": 12,
        "adPerKill": 6,
        "hpPerKill": 30
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "汲魂痛击",
        "icon": "assets/abilities/nasus_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            35,
            55,
            75,
            95,
            115
          ],
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>63</b> 点物理伤害。",
        "original": "内瑟斯对敌人施放汲魂痛击造成伤害，如果敌人死于汲魂痛击，则永久增加下次汲魂痛击的伤害。",
        "flavor": "内瑟斯的下次攻击造成@TotalDamage@物理伤害"
      },
      "W": {
        "key": "W",
        "name": "枯萎",
        "icon": "assets/abilities/nasus_W.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "utility",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "施加 <b>1</b> 层迟滞，抽 <b>1</b> 张牌。",
        "original": "内瑟斯使一名敌方英雄衰老，持续减少其移动速度和攻击速度。",
        "flavor": "内瑟斯使一名敌方英雄衰老，持续减少其移动速度和攻击速度"
      },
      "E": {
        "key": "E",
        "name": "灵魂烈焰",
        "icon": "assets/abilities/nasus_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            80,
            110,
            140,
            170
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>122</b> 点魔法伤害，（+60% 法术强度），施加 <b>2</b> 层灼烧。",
        "original": "内瑟斯在目标区域施放灵魂烈焰，伤害并削弱敌人。",
        "flavor": "内瑟斯在目标区域施放灵魂烈焰，伤害并削弱敌人"
      },
      "R": {
        "key": "R",
        "name": "死神降临",
        "icon": "assets/abilities/nasus_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            0,
            0,
            0
          ],
          "ap": 0.15,
          "hp": 0.12,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>149</b> 点魔法伤害，（+15% 法术强度 + 12% 最大生命）。",
        "original": "内瑟斯释放一个具有强大魔力的沙漠风暴来侵袭身边的敌人。当风暴肆虐期间，他会获得额外生命值、额外攻击距离，伤害附近的敌人，汲魂痛击会拥有较短冷却时间，并获得额外的护甲和魔法抗性。",
        "flavor": "内瑟斯释放一个具有强大魔力的沙漠风暴来侵袭身边的敌人"
      }
    }
  },
  "nidalee": {
    "id": "nidalee",
    "alias": "Nidalee",
    "name": "奈德丽",
    "title": "狂野女猎手",
    "region": "以绪塔尔",
    "roles": [
      "assassin",
      "mage"
    ],
    "roleName": "刺客 · 法师",
    "difficulty": 8,
    "tags": [
      "治疗",
      "法术",
      "爆发"
    ],
    "blurb": "在密林深处长大的奈德丽是一位追猎大师，她可以变换形态，成为一只凶猛的美洲狮。她既不是真正的人类，也不是真正的野兽，但她会用精心布置的陷阱和灵活自如的标枪，凶狠地捍卫自己的领地不被任何人侵犯。她会先打击猎物的行动能力，然后再以大猫的形态上前扑杀。只有很少数人曾侥幸逃脱并活下来讲述一个狂野女猎手的故事，讲述她锐利的猎手本能，以及更加锐利的爪子。",
    "quote": "",
    "color": "#a6e38a",
    "color2": "#2f5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/nidalee.png",
    "splash": "assets/splash/nidalee.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 109,
      "mp": 295,
      "mpLv": 45,
      "hpRegen": 6,
      "hpRegenLv": 0.6,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 58,
      "adLv": 0,
      "armor": 32,
      "armorLv": 5,
      "mr": 30,
      "mrLv": 1.45,
      "as": 0.638,
      "asLv": 3.22,
      "ms": 335,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "寻觅",
      "icon": "assets/passives/nidalee.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "在穿越草丛进行移动时，奈德丽的移动速度会提升10%，持续2秒，并在朝着1400码内的出现在己方视野内的敌方英雄进行移动时，移动速度加成会提升至30%。在【Q标枪投掷】或【W丛林伏击】对敌方英雄或野怪造成伤害后，奈德丽会开始捕猎目标英雄，提供其真实视野，持续4秒。在此期间，奈德丽获得10%移动速度加成（在她朝着被捕猎的目标移动时，这个加成会提升至30%）并且她的【Q推倒】和【W…",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "标枪投掷 / 推倒",
        "icon": "assets/abilities/nidalee_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            90,
            110,
            130,
            150
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "人类形态下，奈德丽向她的目标投掷标枪，飞行中击中目标造成伤害。美洲狮形态下，她的下一次攻击会试图对目标造成致命伤害，目标的生命值越低，造成的伤害越大。",
        "flavor": "人类形态下，奈德丽向她的目标投掷标枪，飞行中击中目标造成伤害"
      },
      "W": {
        "key": "W",
        "name": "丛林伏击 / 猛扑",
        "icon": "assets/abilities/nidalee_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          35,
          40,
          45,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            80,
            120,
            160,
            200
          ],
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>83</b> 点魔法伤害，（+20% 法术强度）。",
        "original": "人类形态下， 奈德丽会对指定位置放置一个陷阱，踩中陷阱的单位的视野将会被暴露给奈德丽，并持续受到伤害。美洲狮形态下，她会猛扑向目标，落地时造成伤害。",
        "flavor": "美洲狮形态下，她会猛扑向目标，落地时造成伤害"
      },
      "E": {
        "key": "E",
        "name": "野性奔腾 / 挥击",
        "icon": "assets/abilities/nidalee_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "guard",
        "heal": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ap": 0.35,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军回复 <b>109</b> 点生命。",
        "original": "人类形态下，奈德丽引导美洲狮的灵魂以治疗友方单位，并且短暂提升他们的攻击速度。美洲狮形态下，她迅速的挥爪攻击她面前的敌人。",
        "flavor": "美洲狮形态下，她迅速的挥爪攻击她面前的敌人"
      },
      "R": {
        "key": "R",
        "name": "美洲狮形态",
        "icon": "assets/abilities/nidalee_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "获得 <b>162</b> 点护盾。",
        "original": "奈德丽转变成美洲狮形态，获得全新技能。",
        "flavor": "奈德丽转变成美洲狮形态，获得全新技能"
      }
    }
  },
  "udyr": {
    "id": "udyr",
    "alias": "Udyr",
    "name": "乌迪尔",
    "title": "兽灵行者",
    "region": "弗雷尔卓德",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 7,
    "tags": [
      "控制",
      "护盾",
      "治疗",
      "重装"
    ],
    "blurb": "身为最强大的兽灵行者，乌迪尔能够与弗雷尔卓德的一切灵体交流。他能感知它们的欲求，也能引导它们的超然力量，融入自己野性十足的战斗。乌迪尔追求的是内心的平衡，这样他的意志才不会在众灵的喧嚣中迷失，但他同时也在追求外在的平衡，因为弗雷尔卓德的神秘大地必须依靠争斗与冲突来获得滋养。乌迪尔十分明白，为了防止弗雷尔卓德陷入看似和平实则僵滞，牺牲在所难免。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/udyr.png",
    "splash": "assets/splash/udyr.jpg",
    "stats": {
      "hp": 664,
      "hpLv": 92,
      "mp": 271,
      "mpLv": 50,
      "hpRegen": 6,
      "hpRegenLv": 0.75,
      "mpRegen": 7.5,
      "mpRegenLv": 0.45,
      "ad": 62,
      "adLv": 0,
      "armor": 31,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.65,
      "asLv": 3,
      "ms": 350,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "众灵纽带",
      "icon": "assets/passives/udyr.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "乌迪尔的四个基础技能会让他在四种姿态之间来回转换，并且再次施放同一技能会带来终极技能助益。此外，在使用一个技能后，乌迪尔的下两次攻击获得攻击速度。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "狂暴爪击",
        "icon": "assets/abilities/udyr_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.08,
          "hp": 0.06,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>81</b> 点魔法伤害，（+8% 攻击力 + 6% 最大生命）。",
        "original": "乌迪尔获得攻击速度加成并且他的下两次攻击造成额外的物理伤害。再次施放：获得更多攻击速度加成，并且下两次攻击会召唤闪电打击目标。",
        "flavor": "乌迪尔获得攻击速度加成并且他的下两次攻击造成额外的物理伤害"
      },
      "W": {
        "key": "W",
        "name": "坚铁甲胄",
        "icon": "assets/abilities/udyr_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            60,
            75,
            90,
            105
          ],
          "ap": 0.4,
          "hp": 0.02,
          "target": "self"
        },
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            40
          ],
          "ap": 0.325,
          "hp": 0.04,
          "target": "self"
        },
        "desc": "为自身提供 <b>103</b> 点护盾，为自身回复 <b>90</b> 点生命。",
        "original": "乌迪尔获得护盾，并且下两次攻击会回复生命值。再次施放：获得更厚的护盾并且在接下来的若干秒内持续获得基于最大生命值的治疗效果。",
        "flavor": "乌迪尔获得护盾，并且下两次攻击会回复生命值"
      },
      "E": {
        "key": "E",
        "name": "踏火蛮冲",
        "icon": "assets/abilities/udyr_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "control",
        "shield": {
          "base": [
            70,
            85,
            100,
            115,
            130
          ],
          "ap": 0.15,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>134</b> 点护盾，施加 <b>1</b> 层晕眩，抽 <b>1</b> 张牌。",
        "original": "乌迪尔获得移动速度并且他对每个目标打出的第一次攻击将造成晕眩。再次施放：获得更多移动速度并在若干秒里免疫定身效果。",
        "flavor": "乌迪尔获得移动速度并且他对每个目标打出的第一次攻击将造成晕眩"
      },
      "R": {
        "key": "R",
        "name": "极凌飓风",
        "icon": "assets/abilities/udyr_R.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            80,
            136,
            192
          ],
          "ap": 1.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>220</b> 点魔法伤害，（+140% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "乌迪尔召唤冰川风暴环绕自身，对附近的敌人造成伤害和减速。再次施放：强化并释放风暴，让风暴追踪敌人并造成额外伤害。",
        "flavor": "乌迪尔召唤冰川风暴环绕自身，对附近的敌人造成伤害和减速"
      }
    }
  },
  "poppy": {
    "id": "poppy",
    "alias": "Poppy",
    "name": "波比",
    "title": "圣锤之毅",
    "region": "德玛西亚",
    "roles": [
      "tank",
      "fighter"
    ],
    "roleName": "坦克 · 战士",
    "difficulty": 6,
    "tags": [
      "重装"
    ],
    "blurb": "符文之地从来都不缺勇敢的英雄，但很少有谁能像波比一样坚毅。她一直带着奥伦的传奇圣锤，哪怕锤柄立起来有两个她那么高。这位意志坚决的约德尔人在无数个岁月中一直都在秘密地寻找“德玛西亚的英雄”，也就是传说中这把战锤的最合适的主人。在找到他之前，波比肩负起战斗的使命，用旋风般的攻击打退王国的敌人。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/poppy.png",
    "splash": "assets/splash/poppy.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 110,
      "mp": 300,
      "mpLv": 45,
      "hpRegen": 9,
      "hpRegenLv": 0.8,
      "mpRegen": 7,
      "mpRegenLv": 0.7,
      "ad": 56,
      "adLv": 0,
      "armor": 35,
      "armorLv": 5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.658,
      "asLv": 2.5,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "钢铁大使",
      "icon": "assets/passives/poppy.png",
      "desc": "战斗开始时获得 <b>44</b> 点护盾。",
      "original": "波比扔出她的圆盾，圆盾会在命中目标后弹起。波比可以捡起圆盾来获得一个短暂的护盾效果。",
      "mods": {
        "startShield": 44
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "圣锤猛击",
        "icon": "assets/abilities/poppy_Q.png",
        "cost": 35,
        "manaCosts": [
          35,
          40,
          45,
          50,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            55,
            80,
            105,
            130
          ],
          "ad": 1.0,
          "hp": 0.09,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>254</b> 点物理伤害，（+100% 攻击力 + 9% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "波比挥舞她的铁锤，造成伤害并创造一个区域，这个区域会减速敌人并在一段时间后爆炸。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "坚定风采",
        "icon": "assets/abilities/poppy_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            110,
            150,
            190,
            230
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>164</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "波比被动获得护甲和魔法抗性。这个加成会在她生命值较低时得到提升。波比可以主动施放此技能来获得移动速度加成并中断附近敌人的突进。如果中断了一次突进，那么该敌人还会被减速和缚地。",
        "flavor": "波比被动获得护甲和魔法抗性"
      },
      "E": {
        "key": "E",
        "name": "英勇冲锋",
        "icon": "assets/abilities/poppy_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            60,
            80,
            100,
            120
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>132</b> 点物理伤害，（+60% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "波比冲向目标并把目标推后。如果目标被推到墙上，就会受到晕眩效果。",
        "flavor": "波比冲向目标并把目标推后"
      },
      "R": {
        "key": "R",
        "name": "持卫的裁决",
        "icon": "assets/abilities/poppy_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            150,
            200
          ],
          "ad": 0.45,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>225</b> 点物理伤害，（+45% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "波比引导一次能够把敌人击飞到远方的锤击。",
        "flavor": "波比引导一次能够把敌人击飞到远方的锤击"
      }
    }
  },
  "gragas": {
    "id": "gragas",
    "alias": "Gragas",
    "name": "古拉加斯",
    "title": "酒桶",
    "region": "弗雷尔卓德",
    "roles": [
      "fighter",
      "mage"
    ],
    "roleName": "战士 · 法师",
    "difficulty": 5,
    "tags": [
      "法术"
    ],
    "blurb": "古拉加斯，豪爽和豪横各占一半。他是位壮硕、粗鲁的酿造师，永远都在想方设法让每个人饮到酣畅淋漓。没人知道他从什么地方来，只知道他会在弗雷尔卓德纯净无暇的荒原上寻找神秘配料，完善他最新的调制配方。古拉加斯性子急、脾气倔，也是出了名的爱闹事，有他参与的斗殴事件大多以彻夜豪饮和桌椅散架收场。只要古拉加斯出现，随之而来的一定是狂欢和破坏——而且是严格按照这个顺序。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/gragas.png",
    "splash": "assets/splash/gragas.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 115,
      "mp": 400,
      "mpLv": 47,
      "hpRegen": 5.5,
      "hpRegenLv": 0.5,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 64,
      "adLv": 0,
      "armor": 38,
      "armorLv": 5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.675,
      "asLv": 2.05,
      "ms": 330,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "欢乐时光",
      "icon": "assets/passives/gragas.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "古拉加斯可周期性地使用一个技能来治疗自身。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "滚动酒桶",
        "icon": "assets/abilities/gragas_Q.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>187</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "古拉加斯将酒桶滚到目标地点，酒桶可以被主动引爆或在到达目标地点4秒后自行爆炸。爆炸的威力会随时间持续提升。被酒桶炸到的敌人，移动速度会被降低。",
        "flavor": "爆炸的威力会随时间持续提升"
      },
      "W": {
        "key": "W",
        "name": "醉酒狂暴",
        "icon": "assets/abilities/gragas_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            50,
            80,
            110,
            140
          ],
          "ap": 0.7,
          "hp": 0.07,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>154</b> 点魔法伤害，（+70% 法术强度 + 7% 最大生命）。",
        "original": "古拉加斯品尝他的最新佳酿，持续1秒。在喝完之后，他会变得喧闹且好斗，下次普通攻击会对附近的所有目标造成更多伤害，并且自身所受的伤害会降低。",
        "flavor": "古拉加斯品尝他的最新佳酿，持续1秒"
      },
      "E": {
        "key": "E",
        "name": "肉弹冲击",
        "icon": "assets/abilities/gragas_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            125,
            170,
            215,
            260
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>176</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "古拉加斯向目标区域冲锋，在撞上第一个敌人后，对附近的所有敌方单位造成伤害和晕眩效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "爆破酒桶",
        "icon": "assets/abilities/gragas_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>403</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "古拉加斯向目标区域投掷他的酒桶，对爆炸范围内的所有敌人造成伤害和击退效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "pantheon": {
    "id": "pantheon",
    "alias": "Pantheon",
    "name": "潘森",
    "title": "不屈之枪",
    "region": "巨神峰",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 4,
    "tags": [
      "控制",
      "爆发"
    ],
    "blurb": "曾被战争星灵附体的阿特瑞斯，在体内的天界力量被抹杀之时，便以凡人的身份活了下来。即便是那裂空摘星的一击，也无法让他屈服。在那不久以后，他学会了拥抱自身的凡性，以及凡性之中那股顽强的韧劲。如今的阿特瑞斯以潘森之名重生，与神性抗争，他坚不可摧的意志在战场上化为火焰，注入那些曾经属于星灵的武具中。",
    "quote": "",
    "color": "#ffd9a0",
    "color2": "#6a4a2a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/pantheon.png",
    "splash": "assets/splash/pantheon.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 109,
      "mp": 317,
      "mpLv": 31,
      "hpRegen": 6,
      "hpRegenLv": 0.65,
      "mpRegen": 7.35,
      "mpRegenLv": 0.45,
      "ad": 64,
      "adLv": 0,
      "armor": 40,
      "armorLv": 4.95,
      "mr": 28,
      "mrLv": 2.05,
      "as": 0.658,
      "asLv": 2.95,
      "ms": 345,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "矢志不退",
      "icon": "assets/passives/pantheon.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "在数次技能或攻击后，潘森的下一个技能会得到强化。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "贯星长枪",
        "icon": "assets/abilities/pantheon_Q.png",
        "cost": 25,
        "manaCosts": [
          25,
          25,
          25,
          25,
          25
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ad": 1.15,
          "ap": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>285</b> 点物理伤害，（+115% 攻击力 + 50% 法术强度）。",
        "original": "潘森朝着选定方向刺出或投掷他的长枪。",
        "flavor": "潘森朝着选定方向刺出或投掷他的长枪"
      },
      "W": {
        "key": "W",
        "name": "斗盾跃击",
        "icon": "assets/abilities/pantheon_W.png",
        "cost": 55,
        "manaCosts": [
          55,
          55,
          55,
          55,
          55
        ],
        "type": "control",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ap": 0.015,
          "hp": 0.064,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>76</b> 点物理伤害，（+2% 法术强度 + 6% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "潘森跃向一个目标，对其造成伤害和晕眩。",
        "flavor": "潘森跃向一个目标，对其造成伤害和晕眩"
      },
      "E": {
        "key": "E",
        "name": "神佑枪阵",
        "icon": "assets/abilities/pantheon_E.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            105,
            155,
            205,
            255
          ],
          "ad": 1.5,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>272</b> 点物理伤害，（+150% 攻击力）。",
        "original": "潘森架起他的圣盾，变得免疫来自前方的伤害，并快速地用他的长枪戳刺。",
        "flavor": "潘森架起他的圣盾，变得免疫来自前方的伤害，并快速地用他的长枪戳刺"
      },
      "R": {
        "key": "R",
        "name": "大荒星陨",
        "icon": "assets/abilities/pantheon_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            300,
            500,
            700
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>594</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "潘森屏气凝神然后跃至空中， 随后如流星一般落到选定的位置上。",
        "flavor": "潘森屏气凝神然后跃至空中， 随后如流星一般落到选定的位置上"
      }
    }
  },
  "ezreal": {
    "id": "ezreal",
    "alias": "Ezreal",
    "name": "伊泽瑞尔",
    "title": "探险家",
    "region": "皮尔特沃夫",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 7,
    "tags": [
      "法术"
    ],
    "blurb": "永远神采奕奕的冒险家伊泽瑞尔，拥有一种自己也不清楚因何而来的魔法天赋。他搜刮失落已久的古墓，触碰古老的诅咒，还总是举重若轻地挑战常人不可能完成的极限。他的勇气和壮举难以计数，总能随机应对一路上的各种状况——虽然一定程度上是因为他的小聪明，但更主要的是依赖于神秘的恕瑞玛护手——这件装备能在他的操控下射出破坏性的奥术爆弹。有一件事可以肯定——只要伊泽瑞尔出现，那么麻烦一定会接踵而至，虽迟不远，随时随地。",
    "quote": "",
    "color": "#8fd4ff",
    "color2": "#2b566d",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ezreal.png",
    "splash": "assets/splash/ezreal.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 102,
      "mp": 375,
      "mpLv": 70,
      "hpRegen": 4,
      "hpRegenLv": 0.65,
      "mpRegen": 8.5,
      "mpRegenLv": 1,
      "ad": 60,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.2,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.625,
      "asLv": 2.5,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "咒能高涨",
      "icon": "assets/passives/ezreal.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "伊泽瑞尔的任何技能在击中目标后，都会提升他的攻击速度（最多可叠加5次）。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "秘术射击",
        "icon": "assets/abilities/ezreal_Q.png",
        "cost": 28,
        "manaCosts": [
          28,
          31,
          34,
          37,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            45,
            70,
            95,
            120
          ],
          "ad": 1.3,
          "ap": 0.15,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>185</b> 点物理伤害，（+130% 攻击力 + 15% 法术强度）。",
        "original": "伊泽瑞尔发射一枚能量弹，如果它击中一个敌方单位，那么它将略微减少伊泽瑞尔所有技能的冷却时间。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "精华跃动",
        "icon": "assets/abilities/ezreal_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            135,
            190,
            245,
            300
          ],
          "ad": 1.0,
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>290</b> 点魔法伤害，（+100% 攻击力 + 70% 法术强度）。",
        "original": "伊泽瑞尔发射一个法球，法球会附着在命中的第一个敌方英雄或战略点上。如果伊泽瑞尔用技能或攻击命中一个法球时，会将它引爆来造成伤害。",
        "flavor": "伊泽瑞尔发射一个法球，法球会附着在命中的第一个敌方英雄或战略点上"
      },
      "E": {
        "key": "E",
        "name": "奥术跃迁",
        "icon": "assets/abilities/ezreal_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            130,
            180,
            230,
            280
          ],
          "ad": 0.5,
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>239</b> 点魔法伤害，（+50% 攻击力 + 75% 法术强度）。",
        "original": "伊泽瑞尔传送到附近的目标区域，并向最近的敌人发射一束自动寻敌的魔法箭。优先选择被【精华跃动】击中的敌人。",
        "flavor": "伊泽瑞尔传送到附近的目标区域，并向最近的敌人发射一束自动寻敌的魔法箭"
      },
      "R": {
        "key": "R",
        "name": "精准弹幕",
        "icon": "assets/abilities/ezreal_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            320,
            503,
            686
          ],
          "ad": 0.915,
          "ap": 0.824,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>719</b> 点魔法伤害，（+92% 攻击力 + 82% 法术强度）。",
        "original": "伊泽瑞尔蓄力然后向目标区域释放长程能量波，对穿过的敌人造成高额伤害（对小兵和非史诗级野怪的伤害会减少）。",
        "flavor": "伊泽瑞尔发射一道大型能量圆弧，造成@Damage@魔法伤害"
      }
    }
  },
  "mordekaiser": {
    "id": "mordekaiser",
    "alias": "Mordekaiser",
    "name": "莫德凯撒",
    "title": "铁铠冥魂",
    "region": "诺克萨斯",
    "roles": [
      "fighter",
      "mage"
    ],
    "roleName": "战士 · 法师",
    "difficulty": 4,
    "tags": [
      "护盾",
      "治疗",
      "法术"
    ],
    "blurb": "两度被杀，三度重生。莫德凯撒是一位来自远古纪元的残酷军阀，他使用死灵巫术将无数灵魂禁锢在永恒的奴役中。现在几乎无人记得他早期的那些征服战争，也无人知道他有多强大的力量，但也有一些古老的灵魂认得他，而他们一直都在担心有一天他会回来，同时统治生者和死者。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/mordekaiser.png",
    "splash": "assets/splash/mordekaiser.jpg",
    "stats": {
      "hp": 645,
      "hpLv": 104,
      "mp": 100,
      "mpLv": 0,
      "hpRegen": 5,
      "hpRegenLv": 0.75,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 61,
      "adLv": 0,
      "armor": 37,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 1,
      "ms": 335,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "黑暗起兮",
      "icon": "assets/passives/mordekaiser.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "莫德凯撒在对英雄或野怪打出3次攻击或技能之后获得一个强力的伤害光环和移动速度。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "破灭之锤",
        "icon": "assets/abilities/mordekaiser_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            3,
            5,
            8,
            11
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>38</b> 点魔法伤害，（+70% 法术强度）。",
        "original": "莫德凯撒用他的权杖猛砸地面，来对被击中的每个敌人造成伤害。在只命中单个敌人时，伤害会提升。",
        "flavor": "莫德凯撒用他的权杖猛砸地面，来对被击中的每个敌人造成伤害"
      },
      "W": {
        "key": "W",
        "name": "不坏之身",
        "icon": "assets/abilities/mordekaiser_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            45,
            45,
            45,
            45
          ],
          "target": "self"
        },
        "heal": {
          "base": [
            40,
            40,
            40,
            43,
            45
          ],
          "target": "self"
        },
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+50% 法术强度），为自身提供 <b>81</b> 点护盾，为自身回复 <b>72</b> 点生命。",
        "original": "莫德凯撒将他所造成和承受的伤害储存起来，以创造一个护盾。他可以消耗这个护盾来治疗自身。",
        "flavor": "莫德凯撒将他所造成和承受的伤害储存起来，以创造一个护盾"
      },
      "E": {
        "key": "E",
        "name": "断魂一扼",
        "icon": "assets/abilities/mordekaiser_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            75,
            90,
            105,
            120
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>130</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "莫德凯撒拉拽一个区域内的所有敌人",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "轮回绝境",
        "icon": "assets/abilities/mordekaiser_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "将目标拖入轮回绝境：造成 <b>250</b> 点魔法伤害，目标在 <b>2</b> 回合内无法被友军治疗，且莫德凯撒对其造成的伤害提高 <b>25%</b>。",
        "original": "轮回绝境：将一名敌人拖入冥界，偷取属性并在一对一中击败他。",
        "flavor": "莫德凯撒将自身和他的目标拖拽到一个异次元空间，并偷取目标的一部分属性",
        "special": "mordekaiser_realm"
      }
    }
  },
  "yorick": {
    "id": "yorick",
    "alias": "Yorick",
    "name": "约里克",
    "title": "牧魂人",
    "region": "暗影岛",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 6,
    "tags": [
      "护盾",
      "治疗",
      "重装"
    ],
    "blurb": "约里克所在的教团早已被世人忘却，而他是最后的幸存者，获得了操控死者的能力，这既是祝福也是诅咒。与他一同被困在暗影岛上的，只有逐渐腐败的尸体，还有他引到自己身边终日尖啸的怨灵。但在约里克怪异的举止下，却掩藏着一个崇高的目标：将他的家园从破败之咒中解救出来。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/yorick.png",
    "splash": "assets/splash/yorick.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 114,
      "mp": 300,
      "mpLv": 60,
      "hpRegen": 8,
      "hpRegenLv": 0.8,
      "mpRegen": 7.5,
      "mpRegenLv": 0.75,
      "ad": 62,
      "adLv": 0,
      "armor": 36,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2,
      "ms": 340,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "牧魂人",
      "icon": "assets/passives/yorick.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "受诅咒的部落：约里克可以召唤雾行者来蜂拥并攻击附近的敌人。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "临终仪式",
        "icon": "assets/abilities/yorick_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            55,
            80,
            105,
            130
          ],
          "ad": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            40
          ],
          "hp": 0.06,
          "target": "self"
        },
        "desc": "对目标造成 <b>110</b> 点物理伤害，（+50% 攻击力），为自身回复 <b>72</b> 点生命。",
        "original": "约里克的下次攻击造成额外伤害并治疗自身。如果目标是一个英雄或大型野怪或如果目标死亡，则会留下一个坟墓。",
        "flavor": "约里克的下次攻击造成额外伤害并治疗自身"
      },
      "W": {
        "key": "W",
        "name": "暗灵缠身",
        "icon": "assets/abilities/yorick_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "guard",
        "shield": {
          "base": [
            70,
            85,
            100,
            115,
            130
          ],
          "ap": 0.15,
          "target": "self"
        },
        "desc": "为自身提供 <b>134</b> 点护盾。",
        "original": "约里克在目标区域召唤一圈可破坏的暗灵之墙来阻挡敌方移动。",
        "flavor": "约里克在目标区域召唤一圈可破坏的暗灵之墙来阻挡敌方移动"
      },
      "E": {
        "key": "E",
        "name": "哀伤之雾",
        "icon": "assets/abilities/yorick_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ap": 0.03,
          "hp": 0.06,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>72</b> 点魔法伤害，（+3% 法术强度 + 6% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "约里克扔出一小团黑雾，对敌人造成护甲削减、伤害、减速效果并标记敌人。召唤物在朝着被标记的目标移动时会获得移动速度。",
        "flavor": "约里克扔出一小团黑雾，对敌人造成护甲削减、伤害、减速效果并标记敌人"
      },
      "R": {
        "key": "R",
        "name": "海屿悼词",
        "icon": "assets/abilities/yorick_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>424</b> 点物理伤害，（+90% 攻击力）。",
        "original": "约里克召唤迷雾室女，来让约里克的攻击对室女锁定的目标造成额外伤害。室女也会自动从死亡的敌人身上唤起雾行者。",
        "flavor": "约里克召唤迷雾室女，来让约里克的攻击对室女锁定的目标造成额外伤害"
      }
    }
  },
  "akali": {
    "id": "akali",
    "alias": "Akali",
    "name": "阿卡丽",
    "title": "离群之刺",
    "region": "艾欧尼亚",
    "roles": [
      "assassin"
    ],
    "roleName": "刺客",
    "difficulty": 7,
    "tags": [
      "爆发"
    ],
    "blurb": "无论是均衡教派的出身，还是暗影之拳的称号，都已被阿卡丽抛弃。如今的阿卡丽独来独往，随时可以成为一柄为同胞所需的夺命利器。她牢牢铭记着从宗师“慎”身上学来的一切，效忠并保护着艾欧尼亚，每次出手都必定会换来敌人的一条性命。她的出击或许悄然无声，但传达的信息却响亮无比：不听命于任何人的刺客，才最为可怕。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/akali.png",
    "splash": "assets/splash/akali.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 119,
      "mp": 200,
      "mpLv": 0,
      "hpRegen": 9,
      "hpRegenLv": 0.9,
      "mpRegen": 50,
      "mpRegenLv": 0,
      "ad": 62,
      "adLv": 0,
      "armor": 23,
      "armorLv": 4.7,
      "mr": 37,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 3.2,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "我流忍法！潜龙印",
      "icon": "assets/passives/akali.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "对一个英雄造成技能伤害时，会在其周围创造一个能量圆环。穿过该圆环时，会增强阿卡丽的下一个攻击的距离和伤害。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "我流奥义！寒影",
        "icon": "assets/abilities/akali_Q.png",
        "cost": 110,
        "manaCosts": [
          110,
          100,
          90,
          80,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            45,
            70,
            95,
            120,
            145
          ],
          "ad": 0.65,
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>186</b> 点魔法伤害，（+65% 攻击力 + 60% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "阿卡丽掷出五枚苦无，基于她的额外攻击力和法术强度来造成伤害，并造成减速效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "我流奥义！霞阵",
        "icon": "assets/abilities/akali_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "阿卡丽扔下一颗烟幕弹并暂时提供移动速度。在烟幕中时，阿卡丽会变为隐形状态并且不会被敌方的技能和攻击所选中。进行攻击或使用技能都将使阿卡丽短暂显形。",
        "flavor": "阿卡丽扔下一颗烟幕弹并暂时提供移动速度"
      },
      "E": {
        "key": "E",
        "name": "我流奥义！隼舞",
        "icon": "assets/abilities/akali_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            21,
            42,
            63,
            84,
            105
          ],
          "ad": 0.3,
          "ap": 0.33,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>89</b> 点魔法伤害，（+30% 攻击力 + 33% 法术强度）。",
        "original": "进行后空翻并向前掷出一枚手里剑，造成魔法伤害，并标记命中的第一个敌人或【我流奥义！霞阵】。再次施放可突进至被标记的目标处，并造成额外伤害。",
        "flavor": "再次施放可突进至被标记的目标处，并造成额外伤害"
      },
      "R": {
        "key": "R",
        "name": "我流秘奥义！表里杀缭乱",
        "icon": "assets/abilities/akali_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            110,
            220,
            330
          ],
          "ad": 0.5,
          "ap": 0.3,
          "type": "magic"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>270</b> 点魔法伤害，（+50% 攻击力 + 30% 法术强度）。",
        "original": "阿卡丽朝着一个方向跃出，伤害被她击中的敌人。再次施放：阿卡丽朝着一个方向突进，处决所有被她击中的敌人。",
        "flavor": "阿卡丽朝着一个方向跃出，伤害被她击中的敌人"
      }
    }
  },
  "kennen": {
    "id": "kennen",
    "alias": "Kennen",
    "name": "凯南",
    "title": "狂暴之心",
    "region": "艾欧尼亚",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 4,
    "tags": [
      "多段",
      "法术"
    ],
    "blurb": "凯南不仅是一位迅猛如雷电的艾欧尼亚执法者，还是均衡教派中唯一的约德尔人。虽然他身体小巧，浑身绒毛，但他能用风暴一般的手里剑和无限热情去迎击任何敌人的威胁。他和师父慎一起在精神领域巡逻，使用雷电的能量痛击敌人。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/kennen.png",
    "splash": "assets/splash/kennen.jpg",
    "stats": {
      "hp": 580,
      "hpLv": 98,
      "mp": 200,
      "mpLv": 0,
      "hpRegen": 5.5,
      "hpRegenLv": 0.65,
      "mpRegen": 50,
      "mpRegenLv": 0,
      "ad": 48,
      "adLv": 0,
      "armor": 29,
      "armorLv": 4.95,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 3.4,
      "ms": 335,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "【忍法！雷缚印】",
      "icon": "assets/passives/kennen.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "凯南在用他的技能命中同一敌方3次后，会将其晕眩。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "奥义！千鸟",
        "icon": "assets/abilities/kennen_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          55,
          50,
          45,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            125,
            175,
            225,
            275
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>176</b> 点魔法伤害，（+75% 法术强度）。",
        "original": "凯南向目标区域投掷手里剑，对第一个目标造成伤害并附加【忍法！雷缚印】。",
        "flavor": "凯南向目标区域投掷手里剑，对第一个目标造成伤害并附加【忍法！雷缚印】"
      },
      "W": {
        "key": "W",
        "name": "奥义！电刃",
        "icon": "assets/abilities/kennen_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            95,
            120,
            145,
            170
          ],
          "ap": 0.8,
          "type": "magic",
          "hits": 5
        },
        "target": "enemy",
        "desc": "对目标造成 <b>169</b> 点魔法伤害，共 <b>5</b> 段，（+80% 法术强度）。",
        "original": "凯南连续攻击附加额外伤害并对目标造成一层【忍法！雷缚印】，主动释放会对所有带有【忍法！雷缚印】的敌人造成闪电伤害，并额外附加一层【忍法！雷缚印】。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "奥义！雷铠",
        "icon": "assets/abilities/kennen_E.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>187</b> 点魔法伤害，（+80% 法术强度）。",
        "original": "凯南变身为一个闪电形态，高速移动并可以穿越单位。对碰到的所有敌人造成伤害并施加一层【忍法！雷缚印】。凯南会在进入这个形态时获得移动速度，并在离开时获得攻击速度。",
        "flavor": "凯南变身为一个闪电形态，高速移动并可以穿越单位"
      },
      "R": {
        "key": "R",
        "name": "秘奥义！万雷天牢引",
        "icon": "assets/abilities/kennen_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            300,
            563,
            825
          ],
          "ap": 1.6,
          "type": "magic"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>626</b> 点魔法伤害，（+160% 法术强度）。",
        "original": "凯南召唤出一团风暴，会对周围的所有敌方英雄造成魔法伤害。",
        "flavor": "凯南召唤出一团风暴，会对周围的所有敌方英雄造成魔法伤害"
      }
    }
  },
  "garen": {
    "id": "garen",
    "alias": "Garen",
    "name": "盖伦",
    "title": "德玛西亚之力",
    "region": "德玛西亚",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 5,
    "tags": [
      "护盾",
      "真实伤害",
      "重装"
    ],
    "blurb": "作为一名自豪而高贵的勇士，盖伦将自己当做无畏先锋中的普通一员参与战斗。他既受到同袍手足的爱戴，也受到敌人对手的尊敬——尤其作为尊贵的冕卫家族的子嗣，他被委以重任，守卫德玛西亚的疆土和理想。他身披抵御魔法的重甲，手持阔剑，时刻准备着用正义的钢铁风暴在战场上正面迎战一切操纵魔法的狂人。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/garen.png",
    "splash": "assets/splash/garen.jpg",
    "stats": {
      "hp": 690,
      "hpLv": 98,
      "mp": 0,
      "mpLv": 0,
      "hpRegen": 8,
      "hpRegenLv": 0.5,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 69,
      "adLv": 0,
      "armor": 38,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 1.55,
      "as": 0.625,
      "asLv": 3.65,
      "ms": 340,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "坚韧",
      "icon": "assets/passives/garen.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "如果盖伦近期没有受到伤害或者被敌方技能命中，那么他会每秒回复若干百分比的总生命值。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "致命打击",
        "icon": "assets/abilities/garen_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            60,
            90,
            120,
            150
          ],
          "ad": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "silence",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>116</b> 点物理伤害，（+50% 攻击力），施加 <b>1</b> 层沉默。",
        "original": "盖伦的移动速度获得爆发性提升，同时移除身上的所有减速效果。他的下次攻击将打击敌人的要害部位，造成额外伤害并将目标沉默。",
        "flavor": "盖伦的移动速度获得爆发性提升，同时移除身上的所有减速效果"
      },
      "W": {
        "key": "W",
        "name": "勇气",
        "icon": "assets/abilities/garen_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "guard",
        "shield": {
          "base": [
            65,
            85,
            105,
            125,
            145
          ],
          "hp": 0.18,
          "target": "self"
        },
        "desc": "为自身提供 <b>117</b> 点护盾。",
        "original": "盖伦被动地通过击杀敌人来提升护甲和魔法抗性。他也可以激活这个技能来暂时获得一层护盾和韧性，并在接下来的较长持续时间里获得较弱的伤害减免效果。",
        "flavor": "盖伦被动地通过击杀敌人来提升护甲和魔法抗性"
      },
      "E": {
        "key": "E",
        "name": "审判",
        "icon": "assets/abilities/garen_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            4,
            8,
            12,
            16,
            20
          ],
          "ad": 0.36,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>52</b> 点物理伤害，（+36% 攻击力）。",
        "original": "盖伦快速地旋转身体挥舞大剑，并对邻近敌人造成物理伤害。",
        "flavor": "盖伦快速地旋转身体挥舞大剑，并对邻近敌人造成物理伤害"
      },
      "R": {
        "key": "R",
        "name": "德玛西亚正义",
        "icon": "assets/abilities/garen_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            300,
            450
          ],
          "hp": 0.12,
          "type": "true"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>419</b> 点真实伤害，（+12% 最大生命）。",
        "original": "盖伦召唤德玛西亚之力，试图处决一名敌方英雄。",
        "flavor": "盖伦召唤德玛西亚之力，试图处决一名敌方英雄"
      }
    }
  },
  "leona": {
    "id": "leona",
    "alias": "Leona",
    "name": "蕾欧娜",
    "title": "曙光女神",
    "region": "巨神峰",
    "roles": [
      "tank",
      "support"
    ],
    "roleName": "坦克 · 辅助",
    "difficulty": 4,
    "tags": [
      "重装",
      "辅助"
    ],
    "blurb": "蕾欧娜是一名被灌注了烈阳之火的烈阳教派圣殿武士，用天顶之刃和破晓之盾守护着巨神峰。她的皮肤闪烁着星火，她体内天界星灵的力量透过她的双眼炯炯燃烧。蕾欧娜身披金色铠甲，背负着沉重的上古知识，为一些人带来启示，也为另一些人带去死亡。",
    "quote": "",
    "color": "#ffd9a0",
    "color2": "#6a4a2a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/leona.png",
    "splash": "assets/splash/leona.jpg",
    "stats": {
      "hp": 646,
      "hpLv": 101,
      "mp": 302,
      "mpLv": 40,
      "hpRegen": 8.5,
      "hpRegenLv": 0.85,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 60,
      "adLv": 0,
      "armor": 43,
      "armorLv": 4.8,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2.9,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "日光",
      "icon": "assets/passives/leona.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "技能会在敌人身上施加【日光】效果，持续1.5秒。在此期间，蕾欧娜友军对这些目标造成伤害时，会触发【日光】，使目标受到额外的魔法伤害。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "破晓之盾",
        "icon": "assets/abilities/leona_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          35,
          40,
          45,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            35,
            60,
            85,
            110
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>34</b> 点魔法伤害，（+30% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "蕾欧娜用盾进行下次普通攻击，造成额外魔法伤害并晕眩目标。",
        "flavor": "蕾欧娜用盾进行下次普通攻击，造成额外魔法伤害并晕眩目标"
      },
      "W": {
        "key": "W",
        "name": "日蚀",
        "icon": "assets/abilities/leona_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            85,
            115,
            145,
            175
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>121</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "蕾欧娜举起盾牌，提供伤害减免、护甲和魔法抗性。当持续时间首次结束时，如果附近有敌人，那么她会对其造成魔法伤害并延长效果的持续时间。",
        "flavor": "蕾欧娜举起盾牌，提供伤害减免、护甲和魔法抗性"
      },
      "E": {
        "key": "E",
        "name": "天顶之刃",
        "icon": "assets/abilities/leona_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            90,
            130,
            170,
            210
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "造成 <b>90</b> 点魔法伤害，并定身目标 <b>1</b> 回合。",
        "original": "蕾欧娜投掷一束日光，对直线上的所有敌人造成魔法伤害。当效果消失时，蕾欧娜会冲向最后一个被击中的敌人并使其无法移动。",
        "flavor": "蕾欧娜投掷一束日光，对直线上的所有敌人造成魔法伤害"
      },
      "R": {
        "key": "R",
        "name": "日炎耀斑",
        "icon": "assets/abilities/leona_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            225,
            300
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>313</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "蕾欧娜召唤一道太阳光束，对区域内的敌人造成伤害。区域中心的敌人会被晕眩，并且外围的敌人会被减速。",
        "flavor": "蕾欧娜召唤一道太阳光束，对区域内的敌人造成伤害"
      }
    }
  },
  "malzahar": {
    "id": "malzahar",
    "alias": "Malzahar",
    "name": "玛尔扎哈",
    "title": "虚空先知",
    "region": "虚空",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 6,
    "tags": [
      "治疗",
      "法术"
    ],
    "blurb": "玛尔扎哈是一名狂热的先知，将自己的全部奉献给一切生命的大一统。他坚信，近来新出现的虚空就是符文之地的救赎。在恕瑞玛的沙漠荒原上，他曾一度追随着脑海中的窃窃私语，一路来到古艾卡西亚。在这片废墟中，他窥见了虚空深处的黑暗核心，被赋予了新的力量和目标。玛尔扎哈现在视自己为迷途羔羊的牧人，将其他人带进畜栏，或是放出藏身地下的虚灵生物。",
    "quote": "",
    "color": "#c79bff",
    "color2": "#452a63",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/malzahar.png",
    "splash": "assets/splash/malzahar.jpg",
    "stats": {
      "hp": 580,
      "hpLv": 101,
      "mp": 375,
      "mpLv": 28,
      "hpRegen": 6,
      "hpRegenLv": 0.6,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 18,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 1.5,
      "ms": 335,
      "range": 500,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "虚空穿越",
      "icon": "assets/passives/malzahar.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "玛尔扎哈如果近期没有受到伤害或控制效果，就会获得巨幅伤害减免和免疫控制的效果，并且这个效果在受到伤害后还会残留一小段时间。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "虚空召唤",
        "icon": "assets/abilities/malzahar_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.55,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "silence",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>156</b> 点魔法伤害，（+55% 法术强度），施加 <b>1</b> 层沉默。",
        "original": "玛尔扎哈开启两扇通向虚空的传送门。在短暂的延迟后，两扇门之间会有虚空能量对流而过，造成魔法伤害并沉默敌方英雄。",
        "flavor": "玛尔扎哈开启两扇通向虚空的传送门"
      },
      "W": {
        "key": "W",
        "name": "虚空虫群",
        "icon": "assets/abilities/malzahar_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            9,
            12,
            16,
            19
          ],
          "ad": 0.4,
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>59</b> 点魔法伤害，（+40% 攻击力 + 20% 法术强度）。",
        "original": "玛尔扎哈召唤虚灵去攻击附近的敌人。",
        "flavor": "玛尔扎哈召唤虚灵去攻击附近的敌人"
      },
      "E": {
        "key": "E",
        "name": "煞星幻象",
        "icon": "assets/abilities/malzahar_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            115,
            150,
            185,
            220
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>187</b> 点魔法伤害，（+80% 法术强度），为自身回复 <b>83</b> 点生命，回复 <b>1</b> 点能量。",
        "original": "玛尔扎哈将目标的惨死幻象侵入目标的意识中，造成持续伤害。玛尔扎哈对目标使用其它技能时会刷新幻象的持续时间。如果目标在感染幻象期间死亡，那么幻象会传到附近的一个敌人身上，并且玛尔扎哈会回复法力值。玛尔扎哈的虚灵会优先攻击感染了幻象的单位。",
        "flavor": "玛尔扎哈将目标的惨死幻象侵入目标的意识中，造成持续伤害"
      },
      "R": {
        "key": "R",
        "name": "冥府之握",
        "icon": "assets/abilities/malzahar_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            125,
            200,
            275
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>268</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "玛尔扎哈引导虚空的精萃来把一名敌方英雄压制在一个充满伤害的负能量地带上。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "talon": {
    "id": "talon",
    "alias": "Talon",
    "name": "泰隆",
    "title": "刀锋之影",
    "region": "诺克萨斯",
    "roles": [
      "assassin"
    ],
    "roleName": "刺客",
    "difficulty": 7,
    "tags": [
      "治疗",
      "爆发"
    ],
    "blurb": "泰隆是黑暗中的匕首，是绝无仁慈的杀手，他出手前不会有任何警告，不会留任何退路，也不会引起任何警觉。泰隆在诺克萨斯的野蛮街巷中深深烙印了自己危险的名号，在这里他被迫为了生存而战斗、杀戮、偷窃。后来恶名昭彰的杜·克卡奥家族收养了他，现在他为帝国的指挥部贡献自己的夺命手段，暗杀敌人的领袖、军官和英雄，当然也包括任何得罪了最高长官们的诺克萨斯蠢货。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/talon.png",
    "splash": "assets/splash/talon.jpg",
    "stats": {
      "hp": 658,
      "hpLv": 109,
      "mp": 400,
      "mpLv": 37,
      "hpRegen": 8.5,
      "hpRegenLv": 0.75,
      "mpRegen": 7.6,
      "mpRegenLv": 0.8,
      "ad": 68,
      "adLv": 0,
      "armor": 30,
      "armorLv": 4.7,
      "mr": 36,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2.9,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "刀锋之末",
      "icon": "assets/passives/talon.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "泰隆的技能会创伤英雄和大型野怪，可叠加3层。当泰隆用普攻攻击一个带有3层创伤效果的目标时，目标会流血，受到重度的持续伤害。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "诺克萨斯式外交",
        "icon": "assets/abilities/talon_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            85,
            105,
            125,
            145
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>239</b> 点物理伤害，（+100% 攻击力），为自身回复 <b>83</b> 点生命。",
        "original": "泰隆戳刺目标单位。如果目标在近战距离之内，那么这次攻击会造成致命伤害。如果目标在近战距离之外，那么泰隆将会跃向他的目标然后戳刺目标。如果这个技能击杀了泰隆的目标，那么就会返还给泰隆一些生命值和冷却时间。",
        "flavor": "如果目标在近战距离之内，那么这次攻击会造成致命伤害"
      },
      "W": {
        "key": "W",
        "name": "斩草除根",
        "icon": "assets/abilities/talon_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            60,
            70,
            80,
            90
          ],
          "ad": 0.4,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>139</b> 点物理伤害，（+40% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "泰隆放出一排匕首，随后匕首会返回泰隆处，匕首每次穿过敌人时都会造成物理伤害。返程的匕首会造成额外伤害并使被命中的目标减速。",
        "flavor": "返程的匕首会造成额外伤害并使被命中的目标减速"
      },
      "E": {
        "key": "E",
        "name": "刺客之道",
        "icon": "assets/abilities/talon_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "泰隆翻越任何地形或建筑物，有一个最大距离。这个技能的冷却时间很短，但是需要很长一段时间后才能再次翻越已经翻越过的地形。",
        "flavor": "泰隆翻越任何地形或建筑物，有一个最大距离"
      },
      "R": {
        "key": "R",
        "name": "暗影突袭",
        "icon": "assets/abilities/talon_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            90,
            135,
            180
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>284</b> 点物理伤害，（+100% 攻击力）。",
        "original": "泰隆散出一圈刀刃并变为隐形状态，同时获得额外移动速度。当泰隆从隐形状态下现身时，刀刃会汇聚向泰隆处。刀刃的每段移动，都会让暗影突袭对被至少一枚刀刃命中的敌人造成物理伤害。",
        "flavor": "泰隆散出一圈刀刃并变为隐形状态，同时获得额外移动速度"
      }
    }
  },
  "riven": {
    "id": "riven",
    "alias": "Riven",
    "name": "锐雯",
    "title": "放逐之刃",
    "region": "诺克萨斯",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 8,
    "tags": [
      "多段",
      "护盾",
      "爆发"
    ],
    "blurb": "曾担任诺克萨斯军队剑士长的锐雯，正在那片她一度想要征服的土地上流浪。她在军中以无匹的信念和蛮悍的行事风格不断获得晋升，并得到一把传奇的符文之刃和属于自己的战团作为奖赏——然而在征战艾欧尼亚的前线上，锐雯对祖国的信仰遭到了考验。最终，信仰粉碎的锐雯，切断了与帝国的一切关联，在分崩离析的世界中找寻自己的归宿。即便谣言纷传，说诺克萨斯已经重铸……",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/riven.png",
    "splash": "assets/splash/riven.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 100,
      "mp": 0,
      "mpLv": 0,
      "hpRegen": 8.5,
      "hpRegenLv": 0.5,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 64,
      "adLv": 0,
      "armor": 33,
      "armorLv": 4.4,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 3.5,
      "ms": 340,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "符文之刃",
      "icon": "assets/passives/riven.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "锐雯的技能会为她的剑刃充能，并且她的普通攻击会消耗充能来造成额外伤害。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "折翼之舞",
        "icon": "assets/abilities/riven_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            45,
            75,
            105,
            135,
            165
          ],
          "ad": 0.65,
          "type": "physical",
          "hits": 2
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>156</b> 点物理伤害，共 <b>2</b> 段，（+65% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "锐雯斩出一套猛烈的剑式。在短时间内，这个技能最多可以重新激活3次，并且第三次会将周围的所有敌人击飞。",
        "flavor": "锐雯向前冲刺，造成@FirstSlashDamage@物理伤害"
      },
      "W": {
        "key": "W",
        "name": "震魂怒吼",
        "icon": "assets/abilities/riven_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            95,
            125,
            155,
            185
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>232</b> 点物理伤害，（+100% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "锐雯爆发斗气，对附近敌人造成伤害和晕眩效果。",
        "flavor": "锐雯爆发斗气，对附近敌人造成伤害和晕眩效果"
      },
      "E": {
        "key": "E",
        "name": "勇往直前",
        "icon": "assets/abilities/riven_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "guard",
        "shield": {
          "base": [
            70,
            95,
            120,
            145,
            170
          ],
          "ad": 1.1,
          "target": "self"
        },
        "desc": "为自身提供 <b>126</b> 点护盾。",
        "original": "锐雯向前冲锋一小段距离，并格挡即将到来的伤害。",
        "flavor": "锐雯向前冲锋一小段距离，并格挡即将到来的伤害"
      },
      "R": {
        "key": "R",
        "name": "放逐之锋",
        "icon": "assets/abilities/riven_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "获得 <b>162</b> 点护盾。",
        "original": "锐雯将能量灌入她那残破不堪的武器中，使攻击力和攻击范围都得到提高。在这段时间里，她还能使用一次疾风斩（一次强大的远程打击）。",
        "flavor": "锐雯将能量灌入她那残破不堪的武器中，使攻击力和攻击范围都得到提高"
      }
    }
  },
  "kogmaw": {
    "id": "kogmaw",
    "alias": "KogMaw",
    "name": "克格莫",
    "title": "深渊巨口",
    "region": "虚空",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 6,
    "tags": [
      "法术"
    ],
    "blurb": "从艾卡西亚废墟深处的腐败裂口中，克格莫喷着进食后的胀气走入了符文之地，它是一只好奇的生物，然而身上散发着腐烂的恶臭，血盆大口里淌着腐蚀性的粘液。这只特别的虚空生物需要用牙齿和口水去理解周围的事物。虽然克格莫并非本性邪恶，但它的天真无知同样很危险，因为它的无知往往预示着一场疯狂的暴食——并不是为了填饱肚子，而是为了满足它无尽的好奇。",
    "quote": "",
    "color": "#c79bff",
    "color2": "#452a63",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/kogmaw.png",
    "splash": "assets/splash/kogmaw.jpg",
    "stats": {
      "hp": 635,
      "hpLv": 99,
      "mp": 325,
      "mpLv": 40,
      "hpRegen": 3.75,
      "hpRegenLv": 0.55,
      "mpRegen": 8.75,
      "mpRegenLv": 0.7,
      "ad": 61,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.45,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.665,
      "asLv": 2.65,
      "ms": 330,
      "range": 500,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "来自艾卡西亚的惊喜",
      "icon": "assets/passives/kogmaw.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "在死后4秒，克格莫会爆炸，对周围的敌人造成真实伤害。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "腐蚀唾液",
        "icon": "assets/abilities/kogmaw_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            125,
            170,
            215,
            260
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>187</b> 点魔法伤害，（+80% 法术强度）。",
        "original": "克格莫发射一团腐蚀性物质，对目标造成魔法伤害，并暂时腐蚀目标的护甲和魔法抗性。克格莫还会获得额外攻速。",
        "flavor": "被动：克格莫获得@AttackSpeed*100@%攻击速度"
      },
      "W": {
        "key": "W",
        "name": "生化弹幕",
        "icon": "assets/abilities/kogmaw_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ap": 0.01,
          "hp": 0.03,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>35</b> 点魔法伤害，（+1% 法术强度 + 3% 最大生命）。",
        "original": "克格莫的攻击获得额外距离，并且能够对目标造成额外的魔法伤害，伤害值基于目标的最大生命值%i:OnHit% 攻击特效。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "虚空淤泥",
        "icon": "assets/abilities/kogmaw_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          55,
          70,
          85,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            110,
            150,
            190,
            230
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>161</b> 点魔法伤害，（+65% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "克格莫抛射出一团特殊的分泌物，对经过或停留在分泌物上的敌人造成伤害和减速效果。",
        "flavor": "软泥中的敌人们会被减速@SlowAmount@%"
      },
      "R": {
        "key": "R",
        "name": "活体大炮",
        "icon": "assets/abilities/kogmaw_R.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            140,
            180
          ],
          "ad": 0.75,
          "ap": 0.35,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>281</b> 点魔法伤害，（+75% 攻击力 + 35% 法术强度）。",
        "original": "克格莫发射一枚射程极远的活体炮弹，让被命中的敌人暴露在己方视野中，并对目标造成魔法伤害（对低血量目标的伤害会显著提升）。 在短时间内连续使用活体大炮，将消耗额外的法力值。",
        "flavor": "在短时间内连续使用活体大炮，将消耗额外的法力值"
      }
    }
  },
  "shen": {
    "id": "shen",
    "alias": "Shen",
    "name": "慎",
    "title": "暮光之眼",
    "region": "艾欧尼亚",
    "roles": [
      "tank"
    ],
    "roleName": "坦克",
    "difficulty": 4,
    "tags": [
      "护盾",
      "治疗",
      "重装"
    ],
    "blurb": "在隐秘的艾欧尼亚武装力量均衡教派中，慎是被尊为“暮光之眼”的领袖。他行走于精神领域和物质世界之间无人通晓的隐秘道路，力求超脱自身的情感、偏执以及自我。为了贯彻精神与物质之间的均衡，慎用一把钢刀和一把魂刃对抗任何可能威胁这一追求的人。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/shen.png",
    "splash": "assets/splash/shen.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 99,
      "mp": 400,
      "mpLv": 0,
      "hpRegen": 8.5,
      "hpRegenLv": 0.75,
      "mpRegen": 50,
      "mpRegenLv": 0,
      "ad": 64,
      "adLv": 0,
      "armor": 34,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.751,
      "asLv": 3,
      "ms": 340,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "忍法！气合盾",
      "icon": "assets/passives/shen.png",
      "desc": "战斗开始时获得 <b>44</b> 点护盾。",
      "original": "在施放一次技能后，慎会获得一层护盾。如果慎的技能对英雄产生作用，那么这个技能的冷却时间就会降低。",
      "mods": {
        "startShield": 44
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "奥义！暮临",
        "icon": "assets/abilities/shen_Q.png",
        "cost": 140,
        "manaCosts": [
          140,
          130,
          120,
          110,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            35,
            41,
            46,
            51
          ],
          "ap": 0.06,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>57</b> 点魔法伤害，（+6% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "慎召回他的魂刃并用它进行攻击，造成基于目标最大生命值的额外伤害。如果魂刃在召回途中与一个敌方英雄产生了碰撞，那么慎的魂刃攻击会获得极大强化，并且所有被碰撞的敌人在逃离慎的时候都会被减速。",
        "flavor": "慎召回他的魂刃并用它进行攻击，造成基于目标最大生命值的额外伤害"
      },
      "W": {
        "key": "W",
        "name": "奥义！魂佑",
        "icon": "assets/abilities/shen_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "guard",
        "shield": {
          "base": [
            70,
            85,
            100,
            115,
            130
          ],
          "ap": 0.15,
          "target": "self"
        },
        "desc": "为自身提供 <b>134</b> 点护盾。",
        "original": "当慎或友方英雄在魂刃附近时，魂刃会对原本要命中他们的攻击进行格挡。",
        "flavor": "当慎或友方英雄在魂刃附近时，魂刃会对原本要命中他们的攻击进行格挡"
      },
      "E": {
        "key": "E",
        "name": "奥义！影缚",
        "icon": "assets/abilities/shen_E.png",
        "cost": 150,
        "manaCosts": [
          150,
          150,
          150,
          150,
          150
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "hp": 0.12,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "taunt",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>240</b> 点物理伤害，（+12% 最大生命），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层嘲讽。",
        "original": "慎朝着一个方向冲刺，嘲讽沿途的敌人。",
        "flavor": "慎朝着一个方向冲刺，嘲讽沿途的敌人"
      },
      "R": {
        "key": "R",
        "name": "秘奥义！慈悲度魂落",
        "icon": "assets/abilities/shen_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "shield": {
          "base": [
            120,
            220,
            320
          ],
          "ap": 1.35,
          "hp": 0.15,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军提供 <b>289</b> 点护盾。",
        "original": "慎为目标友方英雄提供一层吸收伤害的护盾，然后很快传送到目标身旁。",
        "flavor": "慎为目标友方英雄提供一层吸收伤害的护盾，然后很快传送到目标身旁"
      }
    }
  },
  "lux": {
    "id": "lux",
    "alias": "Lux",
    "name": "拉克丝",
    "title": "光辉女郎",
    "region": "德玛西亚",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 5,
    "tags": [
      "护盾",
      "法术",
      "辅助"
    ],
    "blurb": "拉克丝全名拉克珊娜·冕卫，出身自德玛西亚颇有声望的冕卫家族。德玛西亚是一个将魔法视为禁忌的封闭国度，只要提及魔法，人们总是带着恐惧和怀疑。因此，拥有折光之力的拉克丝，在整个童年的成长过程中都担心被人发现而遭放逐，她一直强迫自己隐瞒力量，以保住家族的贵族地位。即便如此，拉克丝的乐观和顽强还是让她学会了拥抱自己独特的天赋。现在，她在暗地中使用这份能力为王国效力。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/lux.png",
    "splash": "assets/splash/lux.jpg",
    "stats": {
      "hp": 580,
      "hpLv": 99,
      "mp": 440,
      "mpLv": 23.5,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 9,
      "mpRegenLv": 0.8,
      "ad": 54,
      "adLv": 0,
      "armor": 21,
      "armorLv": 5.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.669,
      "asLv": 3,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "光芒四射",
      "icon": "assets/passives/lux.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "拉克丝的伤害类技能会对敌人施加【启明】效果，持续若干秒。拉克丝的下一次攻击将会消耗【启明】效果，来对目标造成额外魔法伤害（基于拉克丝等级）。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "光之束缚",
        "icon": "assets/abilities/lux_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>179</b> 点魔法伤害，（+65% 法术强度），施加 <b>1</b> 层定身。",
        "original": "拉克丝释放一个光球，束缚并伤害最多两个敌方单位。",
        "flavor": "拉克丝释放一个光球，束缚并伤害最多两个敌方单位"
      },
      "W": {
        "key": "W",
        "name": "曲光屏障",
        "icon": "assets/abilities/lux_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            55,
            70,
            85,
            100
          ],
          "ap": 0.4,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军提供 <b>103</b> 点护盾。",
        "original": "拉克丝掷出她的魔杖，魔杖所触及的友方单位会有光环环绕，保护他们免受敌方伤害。",
        "flavor": "随后它会折返，为它途经的友军提供等额的护盾"
      },
      "E": {
        "key": "E",
        "name": "透光奇点",
        "icon": "assets/abilities/lux_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          80,
          90,
          100,
          110
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            115,
            165,
            215,
            265
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>160</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "朝一个区域发射一个不规则的扭曲之光，减速附近敌人。拉克丝可以引爆它，对敌人造成区域性伤害。",
        "flavor": "朝一个区域发射一个不规则的扭曲之光，减速附近敌人"
      },
      "R": {
        "key": "R",
        "name": "终极闪光",
        "icon": "assets/abilities/lux_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            300,
            400,
            500
          ],
          "ap": 1.2,
          "type": "magic"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>605</b> 点魔法伤害，（+120% 法术强度）。",
        "original": "在积蓄能量之后，拉克丝发射一束光波，对该区域所有目标造成伤害。此外，该技能触发拉克丝的被动技能并刷新光芒四射减益的持续时间。",
        "flavor": "在积蓄能量之后，拉克丝发射一束光波，对该区域所有目标造成伤害"
      }
    }
  },
  "xerath": {
    "id": "xerath",
    "alias": "Xerath",
    "name": "泽拉斯",
    "title": "远古巫灵",
    "region": "恕瑞玛",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 8,
    "tags": [
      "法术",
      "辅助"
    ],
    "blurb": "泽拉斯是古代恕瑞玛的巫师，飞升以后的他变成了一种奥术能量体，在魔法石棺的碎片之中涌动。数千年来，他被囚禁在沙漠之下，但最近恕瑞玛的崛起却将他从远古的牢笼中解放出来。对权力的疯狂渴求驱使着他，想要夺回他认为属于自己的东西，并取代世界上这些自命不凡的文明，让自己成为唯一受膜拜的偶像，统一整个世界。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/xerath.png",
    "splash": "assets/splash/xerath.jpg",
    "stats": {
      "hp": 575,
      "hpLv": 106,
      "mp": 400,
      "mpLv": 22,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 6.85,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 22,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 1.36,
      "ms": 340,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "法力澎湃",
      "icon": "assets/passives/xerath.png",
      "desc": "参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "泽拉斯的普通攻击会周期性地恢复法力值。每当泽拉斯击杀了一个单位时，这个冷却时间就会缩短。",
      "mods": {},
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "奥能脉冲",
        "icon": "assets/abilities/xerath_Q.png",
        "cost": 80,
        "manaCosts": [
          80,
          90,
          100,
          110,
          120
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            115,
            155,
            195,
            235
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>184</b> 点魔法伤害，（+90% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "泽拉斯聚集能量，随后发射出一道射程很远的能量光束，对所有命中的目标造成魔法伤害。",
        "flavor": "开始蓄力：泽拉斯开始积蓄一次奥术光束，自身逐步减速，至多可达50%"
      },
      "W": {
        "key": "W",
        "name": "毁灭之眼",
        "icon": "assets/abilities/xerath_W.png",
        "cost": 80,
        "manaCosts": [
          80,
          90,
          100,
          110,
          120
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            85,
            120,
            155,
            190
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>125</b> 点魔法伤害，（+65% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "在目标区域降下奥术能量的弹幕，对一个区域内的所有敌人造成减速效果和魔法伤害。区域中心的目标会受到额外伤害和一个更强大的减速效果。",
        "flavor": "区域中心的目标会受到额外伤害和一个更强大的减速效果"
      },
      "E": {
        "key": "E",
        "name": "冲击法球",
        "icon": "assets/abilities/xerath_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 0.45,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>150</b> 点魔法伤害，（+45% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "对单个敌人造成魔法伤害和晕眩效果。",
        "flavor": "对单个敌人造成魔法伤害和晕眩效果"
      },
      "R": {
        "key": "R",
        "name": "奥术仪式",
        "icon": "assets/abilities/xerath_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            170,
            220,
            270
          ],
          "ap": 0.45,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>330</b> 点魔法伤害，（+45% 法术强度）。",
        "original": "泽拉斯将自己固定在一处魔力之源上，并获得数次远程施法的机会。",
        "flavor": "泽拉斯将自己固定在一处魔力之源上，并获得数次远程施法的机会"
      }
    }
  },
  "shyvana": {
    "id": "shyvana",
    "alias": "Shyvana",
    "name": "希瓦娜",
    "title": "龙血武姬",
    "region": "德玛西亚",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 4,
    "tags": [
      "护盾",
      "持续伤害",
      "重装"
    ],
    "blurb": "希瓦娜是一位迅猛的半龙人战士。她平时以人的形象出现，但也能以巨龙的身姿统治天空，用龙息烈焰焚尽敌人。作为皇子嘉文四世曾经的救命恩人，希瓦娜如今在皇子的卫队中效力。她兢兢业业，试图在多疑的德玛西亚人中求得接纳。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/shyvana.png",
    "splash": "assets/splash/shyvana.jpg",
    "stats": {
      "hp": 625,
      "hpLv": 95,
      "mp": 100,
      "mpLv": 0,
      "hpRegen": 7,
      "hpRegenLv": 0.65,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 62,
      "adLv": 0,
      "armor": 35,
      "armorLv": 4,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.638,
      "asLv": 2,
      "ms": 350,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "龙鳞铁衣",
      "icon": "assets/passives/shyvana.png",
      "desc": "参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "参与击杀敌方英雄、大型小兵和大型野怪后，希瓦娜会获得【龙鳞铁衣】层数，从而改进她的防御属性。",
      "mods": {},
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "焚焰打击",
        "icon": "assets/abilities/shyvana_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.2,
          "ap": 0.25,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>36</b> 点物理伤害，（+20% 攻击力 + 25% 法术强度）。",
        "original": "希瓦娜的下次攻击会打击目标和周围区域。这个技能可以再次施放。在【魔龙形态】下，它提供一次额外的再次施放，对单体目标造成巨额伤害。",
        "flavor": "希瓦娜的下次攻击会打击目标和周围区域"
      },
      "W": {
        "key": "W",
        "name": "烈火圣盾",
        "icon": "assets/abilities/shyvana_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            15,
            20,
            25,
            30
          ],
          "ad": 0.1,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>29</b> 点魔法伤害，（+10% 攻击力），为自身提供 <b>95</b> 点护盾，施加 <b>1</b> 层灼烧。",
        "original": "希瓦娜获得一个护盾和移动速度，并在短暂延迟后，她周围的区域会被引爆。在【魔龙形态】下，这次爆炸如果击中一个敌方英雄，则会治疗希瓦娜。",
        "flavor": "希瓦娜获得一个护盾和移动速度，并在短暂延迟后，她周围的区域会被引爆"
      },
      "E": {
        "key": "E",
        "name": "爆炎吐息",
        "icon": "assets/abilities/shyvana_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            85,
            125,
            165,
            205,
            245
          ],
          "ad": 0.5,
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>247</b> 点魔法伤害，（+50% 攻击力 + 70% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>2</b> 层灼烧。",
        "original": "希瓦娜发射一团火球，火球在击中一个大型目标时爆炸并将其减速。在【魔龙形态】下，它会穿过敌人并在击中大型目标时爆炸，还会留下一条烈焰轨迹。",
        "flavor": "希瓦娜发射一团火球，火球在击中一个大型目标时爆炸并将其减速"
      },
      "R": {
        "key": "R",
        "name": "魔龙降世",
        "icon": "assets/abilities/shyvana_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>324</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层恐惧。",
        "original": "希瓦娜变形成一头魔龙并向前跳跃来使途经的敌人们因恐惧而逃跑。在【魔龙形态】下，她的体型变得更大并且她的基础技能都会获得强化。",
        "flavor": "希瓦娜变形成一头魔龙并向前跳跃来使途经的敌人们因恐惧而逃跑"
      }
    }
  },
  "ahri": {
    "id": "ahri",
    "alias": "Ahri",
    "name": "阿狸",
    "title": "九尾妖狐",
    "region": "艾欧尼亚",
    "roles": [
      "mage",
      "assassin"
    ],
    "roleName": "法师 · 刺客",
    "difficulty": 5,
    "tags": [
      "多段",
      "法术",
      "爆发"
    ],
    "blurb": "天生就与精神领域的魔法相通的阿狸，顾名思义，是一名狐狸模样的瓦斯塔亚。她可以操纵猎物的情感，吞噬他们的精魄——他们生前的记忆与领悟化作碎片在她心中浮现。她曾是一名强大又任性的掠食者，但现在却一心在世间寻觅着先祖留下的残迹，同时努力地创造一份真正属于自己，而非取自他人的记忆。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ahri.png",
    "splash": "assets/splash/ahri.jpg",
    "stats": {
      "hp": 590,
      "hpLv": 104,
      "mp": 418,
      "mpLv": 25,
      "hpRegen": 2.5,
      "hpRegenLv": 0.6,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 53,
      "adLv": 0,
      "armor": 21,
      "armorLv": 4.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.668,
      "asLv": 2.2,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "摄魂夺魄",
      "icon": "assets/passives/ahri.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命；参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "在击杀9个小兵或野怪后，阿狸会治疗自身。在参与击杀一名敌方英雄后，阿狸会以一个更高的治疗效果来治疗自身。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "欺诈宝珠",
        "icon": "assets/abilities/ahri_Q.png",
        "cost": 55,
        "manaCosts": [
          55,
          65,
          75,
          85,
          95
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            130,
            180,
            230,
            280
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>198</b> 点魔法伤害，（+100% 法术强度）。",
        "original": "阿狸放出并收回她的宝珠，在放出时会沿途对敌人造成魔法伤害，在收回时则会沿途对敌人造成真实伤害。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "妖异狐火",
        "icon": "assets/abilities/ahri_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            64,
            96,
            128,
            160,
            192
          ],
          "ap": 0.64,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>150</b> 点魔法伤害，（+64% 法术强度）。",
        "original": "阿狸获得短暂的爆发性移动速度加成，并放出三团狐火，锁定附近的敌人进行攻击。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "魅惑妖术",
        "icon": "assets/abilities/ahri_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.85,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "charm",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>190</b> 点魔法伤害，（+85% 法术强度），施加 <b>1</b> 层魅惑。",
        "original": "阿狸献出红唇热吻，对命中的第一个敌人造成伤害并将目标魅惑，并且立刻终止目标的移动技能并使目标无恶意地走向她。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "灵魄突袭",
        "icon": "assets/abilities/ahri_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            60,
            90,
            120
          ],
          "ap": 0.35,
          "type": "magic",
          "hits": 2
        },
        "target": "enemy",
        "desc": "对目标造成 <b>127</b> 点魔法伤害，共 <b>2</b> 段，（+35% 法术强度）。",
        "original": "阿狸向前猛冲，并放出元气弹，对周围的数个敌人造成伤害。灵魄突袭在进入冷却阶段以前最多可被施放三次，并在参与击杀敌方英雄后获得额外的再次施放次数。",
        "flavor": "阿狸向前猛冲，并放出元气弹，对周围的数个敌人造成伤害"
      }
    }
  },
  "graves": {
    "id": "graves",
    "alias": "Graves",
    "name": "格雷福斯",
    "title": "法外狂徒",
    "region": "比尔吉沃特",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 3,
    "tags": [
      "通用"
    ],
    "blurb": "格雷福斯是一位鼎鼎有名的佣兵、赌徒和窃贼，但凡他所及的城邦或帝国，都在通缉悬赏他的人头。虽然他脾气暴躁，却很讲究黑道义气，他的双管散弹枪“命运”就常用于纠正背信弃义之事。几年前他和老搭档崔斯特冰释前嫌，如今二人一同在比尔吉沃特的地下黑道纷争中再次合作，如鱼得水。",
    "quote": "",
    "color": "#7fe0c8",
    "color2": "#1f4a4a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/graves.png",
    "splash": "assets/splash/graves.jpg",
    "stats": {
      "hp": 625,
      "hpLv": 106,
      "mp": 325,
      "mpLv": 40,
      "hpRegen": 8,
      "hpRegenLv": 0.7,
      "mpRegen": 8,
      "mpRegenLv": 0.7,
      "ad": 66,
      "adLv": 0,
      "armor": 33,
      "armorLv": 4.6,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.475,
      "asLv": 3,
      "ms": 340,
      "range": 425,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "新命运",
      "icon": "assets/passives/graves.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "格雷福斯的散弹枪拥有一些独特性能。他的弹药打光后就必须重新装弹。每次攻击会发射4颗弹丸，弹丸无法穿透单位。会击退被多颗弹丸命中的非英雄单位。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "穷途末路",
        "icon": "assets/abilities/graves_Q.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            45,
            65,
            85,
            105,
            125
          ],
          "ad": 0.8,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>176</b> 点物理伤害，（+80% 攻击力）。",
        "original": "格雷福斯发射一颗爆破性的榴弹，会在1秒后引爆，或是在碰到地形后立刻爆炸。",
        "flavor": "格雷福斯发射一个火药卷，造成@TotalDamage@物理伤害"
      },
      "W": {
        "key": "W",
        "name": "烟幕弹",
        "icon": "assets/abilities/graves_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            110,
            160,
            210,
            260
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>140</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "格雷福斯朝目标区域掷出一颗烟幕弹。如果敌人处在烟幕之中，则其视野会被降低。被烟幕弹的初始冲击所命中的敌人会受到魔法伤害并且移动速度会被短暂降低。",
        "flavor": "格雷福斯朝目标区域掷出一颗烟幕弹"
      },
      "E": {
        "key": "E",
        "name": "快速拔枪",
        "icon": "assets/abilities/graves_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>179</b> 点物理伤害，（+60% 攻击力），回复 <b>1</b> 点能量。",
        "original": "格雷福斯向前冲刺，获得一层持续数秒的护甲和魔法抗性加成。如果格雷福斯朝着一名敌方英雄冲刺，则会获得两层纯爷们效果。格雷福斯的每次未被闪避的普通攻击，都会减少这个技能的冷却时间并刷新该防御属性加成。",
        "flavor": "格雷福斯向前冲刺，获得一层持续数秒的护甲和魔法抗性加成"
      },
      "R": {
        "key": "R",
        "name": "终极爆弹",
        "icon": "assets/abilities/graves_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            275,
            425,
            575
          ],
          "ad": 1.5,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>673</b> 点物理伤害，（+150% 攻击力）。",
        "original": "格雷福斯射出一枚爆破弹，对它所命中的第一个敌人造成大量伤害。在命中一名英雄或者达到它的最大射程之后，爆弹会爆炸，并对锥形范围内的敌人造成伤害。",
        "flavor": "格雷福斯射出一枚爆破弹，对它所命中的第一个敌人造成大量伤害"
      }
    }
  },
  "fizz": {
    "id": "fizz",
    "alias": "Fizz",
    "name": "菲兹",
    "title": "潮汐海灵",
    "region": "符文之地",
    "roles": [
      "assassin",
      "fighter"
    ],
    "roleName": "刺客 · 战士",
    "difficulty": 6,
    "tags": [
      "持续伤害",
      "爆发"
    ],
    "blurb": "菲兹是一名水陆两栖的约德尔人，生活在比尔吉沃特周围的群礁之间。他经常把那些迷信的船长们献给大海的什一税捞上来物归原主。不过即使是最粗鲁的水手也知道不要招惹他，因为这里流传着的各种教训，都是因为低估了这个小鬼。经常有人误会他的行为只是海洋精灵的任性举动，而事实上他可以号令来自深渊的巨型猛兽，而且不管是盟友还是敌人他都喜欢捉弄。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/fizz.png",
    "splash": "assets/splash/fizz.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 106,
      "mp": 317,
      "mpLv": 52,
      "hpRegen": 8,
      "hpRegenLv": 0.7,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 58,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.6,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.658,
      "asLv": 3.1,
      "ms": 335,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "伶俐斗士",
      "icon": "assets/passives/fizz.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "菲兹在移动时可以穿过单位并且从所有来源处受到的伤害都会减少一个固定的数额。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "淘气打击",
        "icon": "assets/abilities/fizz_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            25,
            40,
            55,
            70
          ],
          "ap": 0.55,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>48</b> 点魔法伤害，（+55% 法术强度）。",
        "original": "菲兹穿过他的目标，造成魔法伤害，并施加攻击特效。",
        "flavor": "菲兹穿过他的目标，造成魔法伤害，并施加攻击特效"
      },
      "W": {
        "key": "W",
        "name": "海石三叉戟",
        "icon": "assets/abilities/fizz_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          40,
          50,
          60,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            30,
            40,
            50,
            60
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "bleed",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>52</b> 点魔法伤害，（+30% 法术强度），施加 <b>1</b> 层流血。",
        "original": "菲兹的攻击会让他的敌人们流血，同时造成持续数秒的魔法伤害。菲兹可以强化他的下次普攻来造成额外伤害，并在短时间内强化他的后续普攻。",
        "flavor": "菲兹的攻击会让他的敌人们流血，同时造成持续数秒的魔法伤害"
      },
      "E": {
        "key": "E",
        "name": "古灵/精怪",
        "icon": "assets/abilities/fizz_E.png",
        "cost": 75,
        "manaCosts": [
          75,
          80,
          85,
          90,
          95
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            130,
            180,
            230,
            280
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>193</b> 点魔法伤害，（+90% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "菲兹跳到空中，同时优雅地落在他的长矛上，变得不可被选取。在这个姿态下，菲兹可以选择原地着陆，也可以选择在着陆之前再跳一段距离。",
        "flavor": "菲兹跳到空中，同时优雅地落在他的长矛上，变得不可被选取"
      },
      "R": {
        "key": "R",
        "name": "巨鲨强袭",
        "icon": "assets/abilities/fizz_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>313</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "菲兹朝一个方向放出一条小鱼，小鱼会附身在第一个与它接触的敌方英雄身上，同时减速目标。在短暂的延迟之后，一条巨鲨就会破土而出，击飞目标并将目标附近的敌人震开。被命中的所有敌人都会受到魔法伤害和减速效果。",
        "flavor": "被命中的所有敌人都会受到魔法伤害和减速效果"
      }
    }
  },
  "volibear": {
    "id": "volibear",
    "alias": "Volibear",
    "name": "沃利贝尔",
    "title": "不灭狂雷",
    "region": "弗雷尔卓德",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 3,
    "tags": [
      "护盾",
      "治疗",
      "重装"
    ],
    "blurb": "对于那些敬畏旧神的人，沃利贝尔是风暴的实体化身。他充满怪力、野性和倔强的坚毅，早在凡人行走于弗雷尔卓德的冻土苔原之前，他就已经存在。这片土地由他和他的半神同胞们共同创造，是他要拼死保护的东西。人类的文明以及随之而来的软弱让他积怨已久，如今他为了旧习古道而战——要让这片土地回归野性，让鲜血畅流无阻。他渴望迎战任何反对者，亮出他的尖牙、利爪和雷霆般的压制力。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/volibear.png",
    "splash": "assets/splash/volibear.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 104,
      "mp": 350,
      "mpLv": 70,
      "hpRegen": 9,
      "hpRegenLv": 0.75,
      "mpRegen": 6.25,
      "mpRegenLv": 0.5,
      "ad": 65,
      "adLv": 0,
      "armor": 35,
      "armorLv": 5.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2,
      "ms": 340,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "狂雷渐起",
      "icon": "assets/passives/volibear.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "沃利贝尔的攻击和技能会提供攻击速度，并且最终使他的攻击对附近的敌人们造成额外魔法伤害。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "擂首一击",
        "icon": "assets/abilities/volibear_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            30,
            50,
            70,
            90
          ],
          "ad": 1.2,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>158</b> 点物理伤害，（+120% 攻击力），施加 <b>1</b> 层晕眩，回复 <b>1</b> 点能量。",
        "original": "沃利贝尔在朝着敌人时会获得移动速度，并且会对他攻击的第一个敌人造成晕眩和伤害。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "暴怒撕咬",
        "icon": "assets/abilities/volibear_W.png",
        "cost": 20,
        "manaCosts": [
          20,
          25,
          30,
          35,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            30,
            55,
            80,
            105
          ],
          "ad": 1.0,
          "hp": 0.06,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            65,
            80
          ],
          "hp": 0.08,
          "target": "self"
        },
        "desc": "对目标造成 <b>196</b> 点物理伤害，（+100% 攻击力 + 6% 最大生命），为自身回复 <b>72</b> 点生命。",
        "original": "沃利贝尔伤害一名敌人，施加攻击特效并将其标记。对相同目标再次施放这个技能，会造成额外伤害并治疗沃利贝尔。",
        "flavor": "沃利贝尔伤害一名敌人，施加攻击特效并将其标记"
      },
      "E": {
        "key": "E",
        "name": "霹天雳地",
        "icon": "assets/abilities/volibear_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            110,
            140,
            170,
            200
          ],
          "ap": 0.8,
          "hp": 0.11,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>316</b> 点魔法伤害，（+80% 法术强度 + 11% 最大生命），为自身提供 <b>95</b> 点护盾，施加 <b>1</b> 层迟滞。",
        "original": "沃利贝尔在目标区域召唤一道闪电箭，对其中的敌人造成魔法伤害和减速效果，并且如果沃利贝尔在闪电落点区域内，他还会获得一层护盾。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "天声震落",
        "icon": "assets/abilities/volibear_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            264,
            440,
            616
          ],
          "ad": 1.584,
          "ap": 1.1,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>720</b> 点物理伤害，（+158% 攻击力 + 110% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "沃利贝尔跃向一个目标区域，对他身下的敌人们造成伤害和减速效果，同时获得额外生命值。在他着陆时，附近的敌方防御塔也会暂时失效。",
        "flavor": "在他着陆时，附近的敌方防御塔也会暂时失效"
      }
    }
  },
  "rengar": {
    "id": "rengar",
    "alias": "Rengar",
    "name": "雷恩加尔",
    "title": "傲之追猎者",
    "region": "以绪塔尔",
    "roles": [
      "assassin",
      "fighter"
    ],
    "roleName": "刺客 · 战士",
    "difficulty": 8,
    "tags": [
      "治疗",
      "爆发"
    ],
    "blurb": "瓦斯塔亚人雷恩加尔是一名声名远扬、凶悍无比的猎手，一生都在追寻猎杀危险生物时的快感。他走遍整个世界，只为寻找那些最可怕的野兽——尤其是卡兹克。那头来自虚空的怪物曾弄瞎了他的一只眼睛。雷恩加尔追寻猎物，不为捕食也不为荣耀，只是为了纯粹的猎杀所带来的暴力之美。",
    "quote": "",
    "color": "#a6e38a",
    "color2": "#2f5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/rengar.png",
    "splash": "assets/splash/rengar.jpg",
    "stats": {
      "hp": 590,
      "hpLv": 104,
      "mp": 4,
      "mpLv": 0,
      "hpRegen": 6,
      "hpRegenLv": 0.5,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 68,
      "adLv": 0,
      "armor": 34,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.667,
      "asLv": 3,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "无形掠食者",
      "icon": "assets/passives/rengar.png",
      "desc": "参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "在草丛时，雷恩加尔的普通攻击会让他跳跃至目标敌人身边。雷恩加尔在每次施放技能时会生成残暴值。在满残暴值时，他的下一个技能会得到强化。击杀敌方英雄会在雷恩加尔的骨齿项链上新增战利品奖励，从而提供额外攻击力。",
      "mods": {},
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "残忍无情",
        "icon": "assets/abilities/rengar_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            60,
            90,
            120,
            150
          ],
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>54</b> 点物理伤害。",
        "original": "雷恩加尔的下次攻击会蛮横地戳刺他的目标来造成额外伤害。残暴效果：造成更多伤害，并且他会获得攻击速度加成。",
        "flavor": "雷恩加尔的下次攻击会蛮横地戳刺他的目标来造成额外伤害"
      },
      "W": {
        "key": "W",
        "name": "战争咆哮",
        "icon": "assets/abilities/rengar_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            80,
            110,
            140,
            170
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "cleanse"
          }
        ],
        "desc": "对目标造成 <b>133</b> 点魔法伤害，（+80% 法术强度），为自身回复 <b>83</b> 点生命。",
        "original": "雷恩加尔发出一声战争咆哮，对敌人造成伤害并基于近期受到的伤害回复生命值。残暴效果：额外移除控制效果。",
        "flavor": "残暴效果：额外移除控制效果"
      },
      "E": {
        "key": "E",
        "name": "套索打击",
        "icon": "assets/abilities/rengar_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            100,
            145,
            190,
            235
          ],
          "ad": 0.8,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>197</b> 点物理伤害，（+80% 攻击力），施加 <b>1</b> 层定身。",
        "original": "雷恩加尔扔出一个套索，套索在命中第一个敌人后，会暂时降低这名敌人的移动速度。残暴效果：对目标造成禁锢效果。",
        "flavor": "残暴效果：对目标造成禁锢效果"
      },
      "R": {
        "key": "R",
        "name": "狩猎律动",
        "icon": "assets/abilities/rengar_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "对目标造成 <b>434</b> 点物理伤害，（+90% 攻击力）。",
        "original": "雷恩加尔激活他的掠食者本能，伪装自身并感知附近极大范围内的距他最近的敌方英雄。在狩猎律动期间，他会获得移动速度加成，他的下次攻击将使他即使不在草丛内也可以进行跳跃，并且会减少目标的护甲。",
        "flavor": "被动：雷恩加尔在伪装状态下也能进行跃击"
      }
    }
  },
  "varus": {
    "id": "varus",
    "alias": "Varus",
    "name": "韦鲁斯",
    "title": "惩戒之箭",
    "region": "艾欧尼亚",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 2,
    "tags": [
      "治疗",
      "法术"
    ],
    "blurb": "韦鲁斯是古老暗裔的一员。身为一名冷血杀手，他酷爱用箭矢戏弄敌人——先让他们失心发疯，再了结他们的性命。韦鲁斯俊美非常，虽然他在大暗裔战争结束后便遭囚禁，却在几百年后成功逃脱，并寄宿于用两位艾欧尼亚猎人再造的血肉之躯中。这两位猎人无意之间释放了韦鲁斯，从此便背上了那把蕴含着韦鲁斯精魄的长弓。如今重获自由的韦鲁斯，开始残酷地报复那些囚禁他的人，但他体内纠缠的两个凡人灵魂却在阻挠他的每一步。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/varus.png",
    "splash": "assets/splash/varus.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 105,
      "mp": 320,
      "mpLv": 40,
      "hpRegen": 3.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 59,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.658,
      "asLv": 3.5,
      "ms": 330,
      "range": 575,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "复仇之欲",
      "icon": "assets/passives/varus.png",
      "desc": "参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "每完成一次击杀或助攻，韦鲁斯就会暂时获得攻击速度、攻击力和法术强度。如果敌人是个英雄，则这个加成的幅度会更大。",
      "mods": {},
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "穿刺之箭",
        "icon": "assets/abilities/varus_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            107,
            153,
            200,
            247
          ],
          "ad": 0.867,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>200</b> 点物理伤害，（+87% 攻击力），施加 <b>2</b> 层迟滞。",
        "original": "韦鲁斯开始蓄力，随后进行一次远距离的强力射击，蓄力时间越长，伤害越高。",
        "flavor": "韦鲁斯开始蓄力，随后进行一次远距离的强力射击，蓄力时间越长，伤害越高"
      },
      "W": {
        "key": "W",
        "name": "枯萎箭袋",
        "icon": "assets/abilities/varus_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ap": 0.015,
          "hp": 0.03,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>33</b> 点魔法伤害，（+2% 法术强度 + 3% 最大生命）。",
        "original": "被动：韦鲁斯的普通攻击会造成额外的伤害，并附加枯萎效果。韦鲁斯的其它技能会引爆枯萎效果，造成基于目标最大生命值的魔法伤害。主动：韦鲁斯增强他的下一个【穿刺之箭】。",
        "flavor": "被动：韦鲁斯的普通攻击会造成额外的伤害，并附加枯萎效果"
      },
      "E": {
        "key": "E",
        "name": "恶灵箭雨",
        "icon": "assets/abilities/varus_E.png",
        "cost": 90,
        "manaCosts": [
          90,
          90,
          90,
          90,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            100,
            140,
            180,
            220
          ],
          "ad": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>214</b> 点魔法伤害，（+100% 攻击力），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "韦鲁斯射出一阵箭雨，造成物理伤害并污染地面。被污染的地面将会减慢敌人的移动速度，并降低他们的自我治疗效果和回复效果。",
        "flavor": "韦鲁斯射出一阵箭雨，造成物理伤害并污染地面"
      },
      "R": {
        "key": "R",
        "name": "腐败锁链",
        "icon": "assets/abilities/varus_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>324</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层定身。",
        "original": "韦鲁斯投掷出一个腐败藤蔓，来禁锢命中的第一个敌方英雄，随后向附近没有被感染的英雄蔓延，并在碰到后将他们也禁锢。",
        "flavor": "被禁锢的敌人们会在此期间持续获得@PassiveStacks@层枯萎"
      }
    }
  },
  "nautilus": {
    "id": "nautilus",
    "alias": "Nautilus",
    "name": "诺提勒斯",
    "title": "深海泰坦",
    "region": "比尔吉沃特",
    "roles": [
      "tank",
      "support"
    ],
    "roleName": "坦克 · 辅助",
    "difficulty": 6,
    "tags": [
      "护盾",
      "重装",
      "辅助"
    ],
    "blurb": "早在比尔吉沃特立起第一座码头的时候，就有一个孤独的传说。身着铁甲的巨人诺提勒斯在蓝焰岛附近的黑暗水域中徘徊。他心里记恨着一桩不可原谅的背叛，毫无预警地出手。他甩动巨大的船锚，拯救落难的可怜虫，或是将贪婪的人拖进末日。据说，没有缴“比尔吉沃特什一税”的人就是他的目标。他会带着他们和自己一起沉入波涛——相当于一个铁板钉钉的提醒，没人能逃脱深海的制裁。",
    "quote": "",
    "color": "#7fe0c8",
    "color2": "#1f4a4a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/nautilus.png",
    "splash": "assets/splash/nautilus.jpg",
    "stats": {
      "hp": 646,
      "hpLv": 100,
      "mp": 400,
      "mpLv": 47,
      "hpRegen": 8.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8.65,
      "mpRegenLv": 0.5,
      "ad": 58,
      "adLv": 0,
      "armor": 39,
      "armorLv": 4.95,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.706,
      "asLv": 1,
      "ms": 325,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "排山倒海",
      "icon": "assets/passives/nautilus.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "诺提勒斯对一名目标发起的第一次攻击会造成提升过的物理伤害并将其暂时禁锢。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "疏通航道",
        "icon": "assets/abilities/nautilus_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            85,
            130,
            175,
            220,
            265
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>202</b> 点魔法伤害，（+90% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "诺提勒斯向前抛出他的船锚。在与敌人碰撞后，船锚会将目标与诺提勒斯拉到一起，并造成魔法伤害。与地形碰撞时会将诺提勒斯拉向它。",
        "flavor": "诺提勒斯向前抛出他的船锚"
      },
      "W": {
        "key": "W",
        "name": "泰坦之怒",
        "icon": "assets/abilities/nautilus_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            40,
            50,
            60,
            70
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            50,
            60,
            70,
            80,
            90
          ],
          "hp": 0.08,
          "target": "self"
        },
        "desc": "对目标造成 <b>76</b> 点魔法伤害，（+40% 法术强度），为自身提供 <b>90</b> 点护盾。",
        "original": "诺提勒斯获得一个临时护盾。当护盾存在时，他的攻击会对目标及目标周围的敌人造成持续伤害。",
        "flavor": "诺提勒斯获得一个临时护盾"
      },
      "E": {
        "key": "E",
        "name": "暗流涌动",
        "icon": "assets/abilities/nautilus_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            90,
            125,
            160,
            195
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>126</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "诺提勒斯在他身边生成3道爆炸波纹。每道爆炸波纹都会伤害并减速敌人。",
        "flavor": "诺提勒斯在他身边生成3道爆炸波纹"
      },
      "R": {
        "key": "R",
        "name": "深海冲击",
        "icon": "assets/abilities/nautilus_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            125,
            175,
            225
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>247</b> 点魔法伤害，（+40% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "诺提勒斯将一束冲击波打进土里，来追击敌方目标。这束冲击波会撕裂它上面的地表，将敌人震到半空中。当它命中目标时，冲击波会喷发，将他的目标震到半空中，并使目标晕眩。",
        "flavor": "诺提勒斯将一束冲击波打进土里，来追击敌方目标"
      }
    }
  },
  "viktor": {
    "id": "viktor",
    "alias": "Viktor",
    "name": "维克托",
    "title": "奥术先驱",
    "region": "祖安",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 9,
    "tags": [
      "控制",
      "护盾",
      "法术"
    ],
    "blurb": "完成了生物机械进化的维克托，已经彻底实现了自己的光荣进化，成为了追随者们心中的救世主。他坚信抹去情感即可终结一切痛苦，为了实现这一目标，他牺牲了自己的人性。如今，他希望将海克斯核心推广到世界各个角落，就算世人无法理解其中的好处，他也势在必行。毕竟，对这名奥术之主来说，暴力只是这道终极公式中一个不可或缺的变量。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/viktor.png",
    "splash": "assets/splash/viktor.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 105,
      "mp": 405,
      "mpLv": 45,
      "hpRegen": 8,
      "hpRegenLv": 0.65,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 53,
      "adLv": 0,
      "armor": 23,
      "armorLv": 4.4,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 2.11,
      "ms": 330,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "光荣进化",
      "icon": "assets/passives/viktor.png",
      "desc": "参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "维克托会在击杀一名敌人后获得海克斯碎片。每获得100个海克斯碎片，维克托将永久强化一个主动技能。升级完所有基础技能后，他可以再收集100个海克斯碎片，用来强化自己的终极技能。",
      "mods": {},
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "虹吸能量",
        "icon": "assets/abilities/viktor_Q.png",
        "cost": 45,
        "manaCosts": [
          45,
          50,
          55,
          60,
          65
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            75,
            90,
            105,
            120
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "desc": "对目标造成 <b>130</b> 点魔法伤害，（+40% 法术强度），为自身提供 <b>95</b> 点护盾。",
        "original": "维克托引爆一个敌方单位，造成魔法伤害，同时获得一道护盾，并强化自己的下次普通攻击。增强：虹吸能量的护盾提升60%，并且维克托在施放这个技能后获得额外移动速度加成。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "重力场",
        "icon": "assets/abilities/viktor_W.png",
        "cost": 65,
        "manaCosts": [
          65,
          65,
          65,
          65,
          65
        ],
        "type": "control",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层晕眩。",
        "original": "维克托放出一个重型引力场装置，使半径范围内的敌人减速。在力场中驻留时间过长的敌人会遭到晕眩。增强：维克托的技能会对命中的敌人施加一个减速效果。",
        "flavor": "维克托放出一个重型引力场装置，使半径范围内的敌人减速"
      },
      "E": {
        "key": "E",
        "name": "海克斯射线",
        "icon": "assets/abilities/viktor_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            110,
            150,
            190,
            230
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "维克托用自己的生物机械臂发射一束海克斯射线，沿一条直线在战场上切割，对沿途敌人造成伤害。增强：一道爆炸会跟随海克斯射线的轨迹，造成魔法伤害。",
        "flavor": "增强：一道爆炸会跟随海克斯射线的轨迹，造成魔法伤害"
      },
      "R": {
        "key": "R",
        "name": "奥术风暴",
        "icon": "assets/abilities/viktor_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            175,
            250
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>207</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "维克托在场上召唤一道奥术风暴，对敌人造成魔法伤害并打断敌人的引导。之后风暴会周期性对附近所有敌人造成魔法伤害，且可以被维克托重新导向。增强：奥术风暴的移动速度提升25%，每有英雄在受到风暴伤害后阵亡，风暴就会扩大，持续时间也会延长。",
        "flavor": "维克托在场上召唤一道奥术风暴，对敌人造成魔法伤害并打断敌人的引导"
      }
    }
  },
  "sejuani": {
    "id": "sejuani",
    "alias": "Sejuani",
    "name": "瑟庄妮",
    "title": "北地之怒",
    "region": "弗雷尔卓德",
    "roles": [
      "tank"
    ],
    "roleName": "坦克",
    "difficulty": 4,
    "tags": [
      "多段",
      "重装"
    ],
    "blurb": "瑟庄妮是凛冬之爪部族的战母。继承了寒冰血脉的她残忍无情，带领的部族也是弗雷尔卓德土地上最令人闻风丧胆的。她的部族的生存，是一场旷日持久的、毫无希望的对抗元素之力的战斗，迫使他们劫掠诺克萨斯人、德玛西亚人，还有阿瓦罗萨部族等等，以便渡过残酷的凛冬。瑟庄妮在最危险的战斗中身先士卒，骑着居瓦斯克野猪“钢鬃”冲在最前方，用她臻冰打造的链枷让敌人粉身碎骨。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/sejuani.png",
    "splash": "assets/splash/sejuani.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 114,
      "mp": 400,
      "mpLv": 40,
      "hpRegen": 8.5,
      "hpRegenLv": 1,
      "mpRegen": 7,
      "mpRegenLv": 0.7,
      "ad": 66,
      "adLv": 0,
      "armor": 34,
      "armorLv": 5.45,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.688,
      "asLv": 3.5,
      "ms": 340,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "北地之怒",
      "icon": "assets/passives/sejuani.png",
      "desc": "战斗开始时获得额外抗性；普通攻击施加 <b>1</b> 层迟滞。",
      "original": "在脱离战斗后，瑟庄妮会获得冰霜护甲，冰川护甲可提供护甲、魔法抗性和免疫减速。当瑟庄妮受到伤害后，冰霜护甲会存留一小段时间。瑟庄妮可以伤害一名被晕眩的敌人来击碎它，从而造成巨量魔法伤害。",
      "mods": {
        "armor": 8,
        "mr": 8
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "slow",
              "stacks": 1,
              "target": "enemy"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "极寒突袭",
        "icon": "assets/abilities/sejuani_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            90,
            140,
            190,
            240,
            290
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>194</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "瑟庄妮向前冲锋，将敌人击飞至空中。冲锋会在命中一名敌方英雄后停止。",
        "flavor": "瑟庄妮向前冲锋，将敌人击飞至空中"
      },
      "W": {
        "key": "W",
        "name": "凛冬之怒",
        "icon": "assets/abilities/sejuani_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            15,
            25,
            35,
            45
          ],
          "ap": 0.2,
          "hp": 0.04,
          "type": "physical",
          "hits": 2
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>65</b> 点物理伤害，共 <b>2</b> 段，（+20% 法术强度 + 4% 最大生命），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "瑟庄妮两次挥舞她的链枷，造成伤害、减速敌人并施加霜冻层数。",
        "flavor": "瑟庄妮两次挥舞她的链枷，造成伤害、减速敌人并施加霜冻层数"
      },
      "E": {
        "key": "E",
        "name": "永冻领域",
        "icon": "assets/abilities/sejuani_E.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            105,
            155,
            205,
            255
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>131</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "瑟庄妮冻结并晕眩一名叠满了霜冻层数的敌方英雄。",
        "flavor": "瑟庄妮冻结并晕眩一名叠满了霜冻层数的敌方英雄"
      },
      "R": {
        "key": "R",
        "name": "极冰寒狱",
        "icon": "assets/abilities/sejuani_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            125,
            150,
            175
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>247</b> 点魔法伤害，（+40% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "瑟庄妮投出她的套索来冻结并击晕命中的第一名敌方英雄，并创造一次冰风暴来减速其它敌人。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "fiora": {
    "id": "fiora",
    "alias": "Fiora",
    "name": "菲奥娜",
    "title": "无双剑姬",
    "region": "德玛西亚",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 3,
    "tags": [
      "治疗",
      "真实伤害",
      "爆发"
    ],
    "blurb": "菲奥娜是全瓦洛兰最可怕的决斗家。与她雷厉风行、狡黠聪慧的性格一起闻名于世的，还有她舞弄蓝钢佩剑时的矫健身姿。菲奥娜出生在德玛西亚王国的劳伦特家族，她从父亲的手中接管了家业，并在一场丑闻风波中拯救了岌岌可危的家族。如今，虽然劳伦特家族的威望已不复从前，但菲奥娜仍在一直不懈地努力着，希望重振家族荣光，让劳伦特这个名字重回德玛西亚名望贵族之列。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/fiora.png",
    "splash": "assets/splash/fiora.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 105,
      "mp": 300,
      "mpLv": 60,
      "hpRegen": 8.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.7,
      "ad": 66,
      "adLv": 0,
      "armor": 33,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.69,
      "asLv": 3.2,
      "ms": 345,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "决斗之舞",
      "icon": "assets/passives/fiora.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命；攻击速度 <b>+8%</b>。",
      "original": "菲奥娜已在这名英雄身上发现了一处破绽。如果她命中了这处破绽，她就会回复生命值并获得移动速度。",
      "mods": {
        "healOnAttack": 11,
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "破空斩",
        "icon": "assets/abilities/fiora_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            80,
            90,
            100,
            110
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>233</b> 点物理伤害，（+90% 攻击力）。",
        "original": "菲奥娜向一个方向冲刺，并刺击一个附近的敌人，造成物理伤害并施加攻击特效。",
        "flavor": "这次打击会优先攻击破绽和将被此打击击杀的单位"
      },
      "W": {
        "key": "W",
        "name": "劳伦特心眼刀",
        "icon": "assets/abilities/fiora_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            110,
            150,
            190,
            230,
            270
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>252</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "菲奥娜在短时间内对所有即将到来的伤害和限制效果进行招架，然后朝着一个方向进行刺击。这个刺击会减速命中的第一个敌方英雄，如果菲奥娜用这个技能格挡掉一个禁锢类效果，那么刺击会造成晕眩效果而非减速效果。",
        "flavor": "如果菲奥娜招架掉一个定身效果，那么被刺击的敌人会被晕眩而非减速"
      },
      "E": {
        "key": "E",
        "name": "夺命连刺",
        "icon": "assets/abilities/fiora_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "utility",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层迟滞。",
        "original": "菲奥娜的下两次攻击将获得攻击速度加成。第一次攻击会使目标减速，而第二次攻击必定会产生暴击。",
        "flavor": "菲奥娜的下两次攻击将获得攻击速度加成"
      },
      "R": {
        "key": "R",
        "name": "无双挑战",
        "icon": "assets/abilities/fiora_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ap": 0.75,
          "type": "true"
        },
        "target": "enemy",
        "heal": {
          "base": [
            75,
            100,
            125
          ],
          "ad": 0.6,
          "target": "lowestAlly"
        },
        "desc": "对目标造成 <b>365</b> 点真实伤害，（+75% 法术强度），为生命最低的友军回复 <b>135</b> 点生命。",
        "original": "菲奥娜显示出一个敌方英雄身上的所有四处破绽，并在目标附近时获得移动速度加成。如果菲奥娜命中了所有四处破绽，或者目标在死前至少被命中了一处破绽，那么菲奥娜和范围内的友军就会在接下来的几秒里持续获得治疗效果。",
        "flavor": "被动：决斗之舞移动速度加成提升至@PercentMS*100@%"
      }
    }
  },
  "ziggs": {
    "id": "ziggs",
    "alias": "Ziggs",
    "name": "吉格斯",
    "title": "爆破鬼才",
    "region": "祖安",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 4,
    "tags": [
      "法术"
    ],
    "blurb": "炸弹越大越好，引线越短越好——约德尔人吉格斯简直就是天生的爆炸狂人。他曾是皮尔特沃夫一位发明家的助手，因为千篇一律的生活过于无聊，而与一个名叫金克丝的蓝发小疯子交上了朋友。在那疯狂的皮城一夜后，吉格斯接受了金克丝的建议，搬到了祖安，更加自由地探索那些令自己着迷的东西。对爆炸无尽追逐的吉格斯，一直是炼金男爵之流和可怜的普通市民共同忌惮的人物。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ziggs.png",
    "splash": "assets/splash/ziggs.jpg",
    "stats": {
      "hp": 606,
      "hpLv": 106,
      "mp": 480,
      "mpLv": 23.5,
      "hpRegen": 6.5,
      "hpRegenLv": 0.6,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 21,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.656,
      "asLv": 2,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "一触即发",
      "icon": "assets/passives/ziggs.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "每过一段时间，吉格斯的下次普通攻击就会造成额外的魔法伤害。这个冷却时间会在吉格斯每用一次技能时得到减少。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "弹跳炸弹",
        "icon": "assets/abilities/ziggs_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            85,
            135,
            185,
            235,
            285
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>188</b> 点魔法伤害，（+65% 法术强度）。",
        "original": "吉格斯扔出一个会弹跳的炸弹，对敌人造成魔法伤害。",
        "flavor": "吉格斯扔出一个会弹跳的炸弹，对敌人造成魔法伤害"
      },
      "W": {
        "key": "W",
        "name": "定点爆破",
        "icon": "assets/abilities/ziggs_W.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "吉格斯扔出一个炸药包，会在一段延迟后爆炸，或者在再次施放该技能后爆炸。爆炸会对敌人造成魔法伤害，并将他们击退。吉格斯也会被击退，但不会受到伤害。吉格斯可以用这个技能来爆破敌方摇摇欲坠的防御塔。",
        "flavor": "吉格斯扔出一个炸药包，会在一段延迟后爆炸，或者在再次施放该技能后爆炸"
      },
      "E": {
        "key": "E",
        "name": "海克斯爆破雷区",
        "icon": "assets/abilities/ziggs_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          80,
          90,
          100,
          110
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            70,
            110,
            150,
            190
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>70</b> 点魔法伤害，（+30% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "吉格斯布下敌人一踩就炸的感应雷区，对踩中地雷的敌人造成魔法伤害和减速效果。对相同目标的后续爆炸将造成较少伤害。",
        "flavor": "对相同目标的后续爆炸将造成较少伤害"
      },
      "R": {
        "key": "R",
        "name": "科学的地狱火炮",
        "icon": "assets/abilities/ziggs_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ap": 0.733,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>400</b> 点魔法伤害，（+73% 法术强度）。",
        "original": "吉格斯部署他的尖端发明，科学的地狱火炮，将它推送一段极远的距离。在主要爆炸区域里的敌人会比在其它爆炸区域里的敌人受到更多的伤害。",
        "flavor": "吉格斯部署他的尖端发明，科学的地狱火炮，将它推送一段极远的距离"
      }
    }
  },
  "lulu": {
    "id": "lulu",
    "alias": "Lulu",
    "name": "璐璐",
    "title": "仙灵女巫",
    "region": "班德尔城",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 5,
    "tags": [
      "护盾",
      "法术",
      "辅助"
    ],
    "blurb": "璐璐是一位约德尔女巫，最著名的能力是操纵梦境般的幻觉和召唤各种奇异的小动物。在小仙灵皮克斯的陪伴下，璐璐在符文之地上四处云游。她会突发奇想地重塑现实，改变世界的本质结构，改造这个平凡的物质领域中任何让她感觉是限制的东西。虽然其他人对她的魔法颇有微词，往好听了说是一种异象，往难听了说是一种危害。但是璐璐始终认为，一点魔力的启发对任何人都没有坏处。",
    "quote": "",
    "color": "#ffb3d4",
    "color2": "#6a3352",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/lulu.png",
    "splash": "assets/splash/lulu.jpg",
    "stats": {
      "hp": 565,
      "hpLv": 92,
      "mp": 350,
      "mpLv": 55,
      "hpRegen": 6,
      "hpRegenLv": 0.6,
      "mpRegen": 11,
      "mpRegenLv": 0.6,
      "ad": 47,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.6,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 2.25,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "皮克斯，仙灵伙伴",
      "icon": "assets/passives/lulu.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "每当皮克斯正在跟随的英雄进行攻击时，皮克斯就会发射魔法飞弹。这些飞弹会自动寻敌，但也会被其它单位所拦截。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "闪耀长枪",
        "icon": "assets/abilities/lulu_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            95,
            130,
            165,
            200
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>135</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "璐璐和皮克斯各自发射一个穿刺飞弹，对命中的所有敌人造成伤害和重度减速效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "奇思妙想",
        "icon": "assets/abilities/lulu_W.png",
        "cost": 65,
        "manaCosts": [
          65,
          65,
          65,
          65,
          65
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "如果对友军施放，会暂时增加目标友军的攻击速度和移动速度。如果对敌人施放，会将一名敌方英雄变成可爱的动物，使其无法攻击或施法。",
        "flavor": "如果对友军施放，会暂时增加目标友军的攻击速度和移动速度"
      },
      "E": {
        "key": "E",
        "name": "帮忙，皮克斯！",
        "icon": "assets/abilities/lulu_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.55,
          "target": "lowestAlly"
        },
        "desc": "对目标造成 <b>171</b> 点魔法伤害，（+50% 法术强度），为生命最低的友军提供 <b>174</b> 点护盾。",
        "original": "如果对友军施放，会命令皮克斯跳到一名友军身上进行保护，之后会跟随并协助目标（而不是璐璐）进行攻击。如果对敌人施放，皮克斯会跳到敌人身上造成伤害，之后会跟随并提供目标的视野。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "狂野生长",
        "icon": "assets/abilities/lulu_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "施加 <b>1</b> 层晕眩，获得 <b>162</b> 点护盾。",
        "original": "璐璐让她的友军变大，击飞目标附近的敌人，同时为她的友军提供大量生命值加成。接下来的数秒内，该友军会获得一个减少附近敌人速度的光环。",
        "flavor": "接下来的数秒内，该友军会获得一个减少附近敌人速度的光环"
      }
    }
  },
  "draven": {
    "id": "draven",
    "alias": "Draven",
    "name": "德莱文",
    "title": "荣耀行刑官",
    "region": "诺克萨斯",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 8,
    "tags": [
      "护盾"
    ],
    "blurb": "在诺克萨斯，有一种战士被称为“清算人”。他们在竞技场里互相厮杀，以鲜血作为赌注进行力量的考验，不过没有任何人能像德莱文那样受人追捧。曾经参过军的他，发现竞技场的观众们尤为喜爱他的耀武扬威和刻意表演，还有他挥舞飞斧时的无匹技艺。这种出神入化的斧技所带来的赞叹令他上瘾，德莱文发誓要不惜代价打败一切对手，以此确保自己的名字在帝国之中永世传唱。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/draven.png",
    "splash": "assets/splash/draven.jpg",
    "stats": {
      "hp": 675,
      "hpLv": 104,
      "mp": 361,
      "mpLv": 39,
      "hpRegen": 3.75,
      "hpRegenLv": 0.7,
      "mpRegen": 8.05,
      "mpRegenLv": 0.65,
      "ad": 64,
      "adLv": 0,
      "armor": 29,
      "armorLv": 4.5,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.679,
      "asLv": 2.7,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "德莱文联盟",
      "icon": "assets/passives/draven.png",
      "desc": "参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "在接住一把旋转飞斧或者击杀了一个小兵、野怪或防御塔后，德莱文会从他的粉丝那里获得崇拜效果。击杀一名敌方英雄会为德莱文提供额外赏金，赏金的多少取决于他拥有多少层崇拜效果。",
      "mods": {},
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "旋转飞斧",
        "icon": "assets/abilities/draven_Q.png",
        "cost": 45,
        "manaCosts": [
          45,
          45,
          45,
          45,
          45
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            45,
            50,
            55,
            60
          ],
          "ad": 0.75,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>158</b> 点物理伤害，（+75% 攻击力）。",
        "original": "德莱文的下次攻击会造成额外物理伤害。这个斧头将会从目标身上弹到高空。如果德莱文接住了它，那么会立刻准备好下一发旋转飞斧。德莱文可以同时拥有2发旋转飞斧。",
        "flavor": "德莱文的下次攻击会造成额外物理伤害"
      },
      "W": {
        "key": "W",
        "name": "血性冲刺",
        "icon": "assets/abilities/draven_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          35,
          30,
          25,
          20
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            50,
            60,
            70,
            80
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "energy",
            "amount": 1
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>81</b> 点护盾，回复 <b>1</b> 点能量，抽 <b>1</b> 张牌。",
        "original": "德莱文获得移动速度和攻击速度加成。移动速度加成在持续时间过后会急剧下降。在接到一把旋转飞斧后，血性冲刺会立刻冷却完毕。",
        "flavor": "德莱文获得移动速度和攻击速度加成"
      },
      "E": {
        "key": "E",
        "name": "开道利斧",
        "icon": "assets/abilities/draven_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            110,
            145,
            180,
            215
          ],
          "ad": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>193</b> 点物理伤害，（+50% 攻击力），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "德莱文扔出他的斧头，对命中的目标造成物理伤害，并将他们击退至一边。被命中的目标会受到减速效果。",
        "flavor": "德莱文扔出他的斧头，对命中的目标造成物理伤害，并将他们击退至一边"
      },
      "R": {
        "key": "R",
        "name": "冷血追命",
        "icon": "assets/abilities/draven_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            175,
            275,
            375
          ],
          "ad": 1.1,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>442</b> 点物理伤害，（+110% 攻击力）。",
        "original": "德莱文掷出两柄大斧，对命中的每个单位造成物理伤害。在命中一名敌方英雄后，大斧会缓慢地调转方向，并回到德莱文身边。在斧头正在向外飞的时候，德莱文可以激活该技能来让斧头早点飞回来。每命中一个单位，伤害值就会减少。在斧头调转方向时，伤害值会重置。会处决那些生命值低于德莱文崇拜层数的敌人们。",
        "flavor": "德莱文掷出两柄大斧，对命中的每个单位造成物理伤害"
      }
    }
  },
  "hecarim": {
    "id": "hecarim",
    "alias": "Hecarim",
    "name": "赫卡里姆",
    "title": "战争之影",
    "region": "暗影岛",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 6,
    "tags": [
      "治疗",
      "重装"
    ],
    "blurb": "赫卡里姆是人与兽的幽灵混合体，身上的诅咒让他只能永世不停地践踏生者的灵魂。在福光岛被暗影吞噬之际，这位高傲的骑士被破败之咒的毁灭能量彻底湮没——连同他的骑兵团和他们胯下的坐骑。现在，符文之地上只要是有黑雾出现的地方，就会有赫卡里姆率军冲锋的鬼影，他们肆虐雀跃，用铁蹄践踏着脚下的幽魂。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/hecarim.png",
    "splash": "assets/splash/hecarim.jpg",
    "stats": {
      "hp": 625,
      "hpLv": 106,
      "mp": 280,
      "mpLv": 40,
      "hpRegen": 7,
      "hpRegenLv": 0.75,
      "mpRegen": 7,
      "mpRegenLv": 0.8,
      "ad": 66,
      "adLv": 0,
      "armor": 32,
      "armorLv": 5.45,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.67,
      "asLv": 2.5,
      "ms": 345,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "征战之路",
      "icon": "assets/passives/hecarim.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "赫卡里姆获得相当于他一部分额外移动速度的攻击力加成。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "暴走",
        "icon": "assets/abilities/hecarim_Q.png",
        "cost": 28,
        "manaCosts": [
          28,
          26,
          24,
          22,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>215</b> 点物理伤害，（+90% 攻击力）。",
        "original": "赫卡里姆猛劈周围的敌人，同时造成物理伤害。如果这个技能对至少一名敌人造成伤害，那么赫卡里姆会提升【暴走】的伤害并为随后施放的【暴走】缩短冷却时间。",
        "flavor": "赫卡里姆猛劈周围的敌人，同时造成物理伤害"
      },
      "W": {
        "key": "W",
        "name": "恐惧之灵",
        "icon": "assets/abilities/hecarim_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            100,
            150,
            200,
            250,
            300
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            120,
            150,
            180,
            210,
            240
          ],
          "target": "self"
        },
        "desc": "对目标造成 <b>234</b> 点魔法伤害，（+100% 法术强度），为自身回复 <b>216</b> 点生命。",
        "original": "赫卡里姆获得护甲和魔抗。赫卡里姆对附近敌人造成魔法伤害，并基于敌人所受的伤害来恢复生命值。",
        "flavor": "赫卡里姆对附近敌人造成魔法伤害，并基于敌人所受的伤害来恢复生命值"
      },
      "E": {
        "key": "E",
        "name": "毁灭冲锋",
        "icon": "assets/abilities/hecarim_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            45,
            60,
            75,
            90
          ],
          "ad": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>113</b> 点物理伤害，（+50% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "赫卡里姆获得不断提升的移动速度加成并且移动时可以无视单位的碰撞体积。他的下一次攻击将会击退目标，并且造成额外物理伤害，伤害值基于他在激活该技能后所移动的距离。",
        "flavor": "赫卡里姆获得不断提升的移动速度加成并且移动时可以无视单位的碰撞体积"
      },
      "R": {
        "key": "R",
        "name": "暗影冲击",
        "icon": "assets/abilities/hecarim_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>324</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层恐惧。",
        "original": "赫卡里姆召唤幽魂骑兵向前冲锋，对一条直线上的敌人造成魔法伤害。赫卡里姆会在完成他的冲锋时发出一道冲击波，来使周围的敌人惊慌失措地逃命。",
        "flavor": "赫卡里姆召唤幽魂骑兵向前冲锋，对一条直线上的敌人造成魔法伤害"
      }
    }
  },
  "khazix": {
    "id": "khazix",
    "alias": "Khazix",
    "name": "卡兹克",
    "title": "虚空掠夺者",
    "region": "虚空",
    "roles": [
      "assassin"
    ],
    "roleName": "刺客",
    "difficulty": 6,
    "tags": [
      "治疗",
      "爆发"
    ],
    "blurb": "虚空在成长，虚空在进化——在众多虚空生物中，没有谁能比卡兹克更完美体现这一特性。进化让这种恐怖的能力不断变异，求生的本能让它不断弑杀强者，只要遇到障碍，它就会进化出新的、更有效的方法反杀猎物。最初卡兹克只是一头愚钝的野兽，但随着智力与形态的不断进化，现在它已学会了提前计划狩猎行动，甚至懂得在猎物心中制造最真实的恐惧。",
    "quote": "",
    "color": "#c79bff",
    "color2": "#452a63",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/khazix.png",
    "splash": "assets/splash/khazix.jpg",
    "stats": {
      "hp": 643,
      "hpLv": 99,
      "mp": 327,
      "mpLv": 40,
      "hpRegen": 7.5,
      "hpRegenLv": 0.75,
      "mpRegen": 7.59,
      "mpRegenLv": 0.5,
      "ad": 60,
      "adLv": 0,
      "armor": 32,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.668,
      "asLv": 2.7,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "无形威胁",
      "icon": "assets/passives/khazix.png",
      "desc": "普通攻击施加 <b>1</b> 层迟滞。",
      "original": "附近陷入孤立无援状态的敌人会被标记出来。卡兹克的技能会与孤立无援的目标产生交互作用。当卡兹克没有被敌方队伍所看见时，他会获得无形威胁，使他的下次对敌方英雄发动的普通攻击造成额外魔法伤害，并使目标减速数秒。",
      "mods": {},
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "slow",
              "stacks": 1,
              "target": "enemy"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "品尝恐惧",
        "icon": "assets/abilities/khazix_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            105,
            130,
            155,
            180
          ],
          "ad": 1.1,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>263</b> 点物理伤害，（+110% 攻击力），施加 <b>1</b> 层恐惧。",
        "original": "对目标造成物理伤害。对孤立无援的目标造成的伤害会提高。如果他选择进化收割利爪的话，这个技能会在对抗孤立无援的目标时返还一部分冷却时间。卡兹克也会提升他的普通攻击和品尝恐惧的距离。",
        "flavor": "对孤立无援的目标造成的伤害会提高"
      },
      "W": {
        "key": "W",
        "name": "虚空突刺",
        "icon": "assets/abilities/khazix_W.png",
        "cost": 55,
        "manaCosts": [
          55,
          60,
          65,
          70,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            85,
            115,
            145,
            175,
            205
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            55,
            75,
            95,
            115,
            135
          ],
          "ap": 0.5,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>261</b> 点物理伤害，（+100% 攻击力），为自身回复 <b>126</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "卡兹克发射爆炸性的尖刺，对命中的敌人造成物理伤害。卡兹克如果在爆炸范围内，则会回复生命值。如果他选择进化刺鞘的话，虚空突刺现在会呈锥形发射三个尖刺，减速被命中的敌人并使被命中的敌方英雄显形2秒。孤立无援的目标会被减速额外的幅度。",
        "flavor": "卡兹克发射爆炸性的尖刺，对命中的敌人造成物理伤害"
      },
      "E": {
        "key": "E",
        "name": "跃击",
        "icon": "assets/abilities/khazix_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            100,
            135,
            170,
            205
          ],
          "ad": 0.4,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>160</b> 点物理伤害，（+40% 攻击力），回复 <b>1</b> 点能量。",
        "original": "卡兹克跳跃至一个区域，在着陆时造成物理伤害。如果他选择进化虫翼的话，【跃击】的距离会提升并在击杀和助攻时重置冷却时间。",
        "flavor": "卡兹克跳跃至一个区域，在着陆时造成物理伤害"
      },
      "R": {
        "key": "R",
        "name": "虚空来袭",
        "icon": "assets/abilities/khazix_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 2
          },
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "施加 <b>1</b> 层恐惧，抽 <b>2</b> 张牌，获得 <b>162</b> 点护盾。",
        "original": "每升一级此技能都会允许卡兹克进化他的一项技能，给予该技能独特的附加效果。在激活【虚空来袭】时，会使卡兹克变成隐形状态，触发无形威胁并提升移动速度。如果他选择进化动态遮蔽的话，【虚空来袭】获得已提升的隐形持续时间，以及一次额外的使用次数。",
        "flavor": "卡兹克可以在@RecastWindow@秒内再次施放这个技能"
      }
    }
  },
  "darius": {
    "id": "darius",
    "alias": "Darius",
    "name": "德莱厄斯",
    "title": "诺克萨斯之手",
    "region": "诺克萨斯",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 2,
    "tags": [
      "控制",
      "治疗",
      "真实伤害",
      "持续伤害"
    ],
    "blurb": "若要论谁才是诺克萨斯武力的象征，帝国上下没有人能比德莱厄斯这名久经沙场的指挥官更加适合。他劈开无数敌人的身躯——其中也不乏诺克萨斯人，终从一名无名小卒逐渐成长为如今的诺克萨斯之手。他从不怀疑自己执行的公义，也从不在举起战斧后迟疑。作为崔法利军团的领导者，德莱厄斯绝不会对任何敌人手下留情。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/darius.png",
    "splash": "assets/splash/darius.jpg",
    "stats": {
      "hp": 652,
      "hpLv": 114,
      "mp": 263,
      "mpLv": 58,
      "hpRegen": 10,
      "hpRegenLv": 0.95,
      "mpRegen": 6.6,
      "mpRegenLv": 0.35,
      "ad": 64,
      "adLv": 0,
      "armor": 37,
      "armorLv": 5.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 1,
      "ms": 340,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "出血",
      "icon": "assets/passives/darius.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "德莱厄斯的攻击和伤害技能会导致敌人流血，在5秒里持续造成物理伤害，最多叠加5次。在他的目标达到最大层数后，德莱厄斯会进入激怒状态并获得巨额攻击力。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "大杀四方",
        "icon": "assets/abilities/darius_Q.png",
        "cost": 25,
        "manaCosts": [
          25,
          30,
          35,
          40,
          45
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            80,
            110,
            140,
            170
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "bleed",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "vulnerable",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>205</b> 点物理伤害，（+100% 攻击力），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层流血，施加 <b>1</b> 层易伤。",
        "original": "德莱厄斯蓄力然后将他的斧头挥舞成一个大圈。被斧刃击中的敌人会比被斧柄击中的敌人受到更多伤害。德莱厄斯会基于被斧刃击中的敌方英雄或大型野怪的数量来获得治疗效果。",
        "flavor": "德莱厄斯蓄力然后将他的斧头挥舞成一个大圈"
      },
      "W": {
        "key": "W",
        "name": "致残打击",
        "icon": "assets/abilities/darius_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.4,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "bleed",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>46</b> 点物理伤害，（+40% 攻击力），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层流血。",
        "original": "德莱厄斯的下一次攻击会打向敌人的大动脉。在目标流血不止的同时，目标的移动速度也会被减缓。",
        "flavor": "德莱厄斯的下一次攻击会打向敌人的大动脉"
      },
      "E": {
        "key": "E",
        "name": "无情铁手",
        "icon": "assets/abilities/darius_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          60,
          50,
          40,
          30
        ],
        "type": "control",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层晕眩。",
        "original": "德莱厄斯磨利他的巨斧，被动地让他的物理伤害无视目标一部分护甲。在主动施放时，德莱厄斯会用斧头上的钩子横扫他的敌人，并将他们拉到德莱厄斯身边。",
        "flavor": "德莱厄斯磨利他的巨斧，被动地让他的物理伤害无视目标一部分护甲"
      },
      "R": {
        "key": "R",
        "name": "诺克萨斯断头台",
        "icon": "assets/abilities/darius_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            125,
            250,
            375
          ],
          "ad": 0.75,
          "type": "true"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "bleed",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "造成 <b>214</b> 点真实伤害；目标每有 <b>1</b> 层流血，此牌伤害提高 <b>20%</b>；若目标生命低于 <b>25%</b> 则直接处决。",
        "original": "跳向一名敌人造成真实伤害，目标每层出血使伤害提高，击杀后可在短时间内再次施放。",
        "flavor": "德莱厄斯跃向目标英雄并进行致命打击，造成真实伤害",
        "special": "darius_execute"
      }
    }
  },
  "jayce": {
    "id": "jayce",
    "alias": "Jayce",
    "name": "杰斯",
    "title": "未来守护者",
    "region": "皮尔特沃夫",
    "roles": [
      "fighter",
      "marksman"
    ],
    "roleName": "战士 · 射手",
    "difficulty": 7,
    "tags": [
      "治疗"
    ],
    "blurb": "杰斯·塔利斯是一位杰出的发明家，他与好友维克托一起，在海克斯科技领域取得了开创性的重大发现。整个皮尔特沃夫都对他赞誉有加，他也一直努力让自己配得上“进化者”的称号，但迎合他人的期望却也经常让他身心俱疲。正因如此，杰斯开始意识到，他的发明进一步加深了皮城和祖安之间的裂痕。他高举起海克斯科技变形锤，决意守护城市的未来。",
    "quote": "",
    "color": "#8fd4ff",
    "color2": "#2b566d",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/jayce.png",
    "splash": "assets/splash/jayce.jpg",
    "stats": {
      "hp": 590,
      "hpLv": 109,
      "mp": 375,
      "mpLv": 45,
      "hpRegen": 6,
      "hpRegenLv": 0.6,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 59,
      "adLv": 0,
      "armor": 22,
      "armorLv": 5,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 3,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "海克斯科技电容",
      "icon": "assets/passives/jayce.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "每当杰斯切换武器时，他会获得短暂持续的移动速度加成。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "苍穹之跃 / 电能震荡",
        "icon": "assets/abilities/jayce_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            105,
            150,
            195,
            240
          ],
          "ad": 1.35,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>251</b> 点物理伤害，（+135% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "锤形态：跳向一个敌人，对敌人造成物理伤害和减速效果。 炮形态：发射一团电球，在命中一名敌人或者到达最大射程后爆炸，对命中的敌人造成物理伤害。",
        "flavor": "锤形态：跳向一个敌人，对敌人造成物理伤害和减速效果"
      },
      "W": {
        "key": "W",
        "name": "闪电领域 / 超能电荷",
        "icon": "assets/abilities/jayce_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            140,
            200,
            260,
            320,
            380
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>306</b> 点魔法伤害，（+100% 法术强度），为自身回复 <b>83</b> 点生命。",
        "original": "锤形态：被动：每次攻击回复法力。主动：创造一个闪电领域，在数秒内对附近的敌人造成伤害。炮形态：杰斯的活力暴涨，将攻击速度提升至最大值，此效果在若干次攻击后消失。",
        "flavor": "锤形态：被动：每次攻击回复法力"
      },
      "E": {
        "key": "E",
        "name": "雷霆一击 / 加速之门",
        "icon": "assets/abilities/jayce_E.png",
        "cost": 55,
        "manaCosts": [
          55,
          55,
          55,
          55,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 1.0,
          "hp": 0.08,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>191</b> 点魔法伤害，（+100% 攻击力 + 8% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "锤形态：对一个敌人造成魔法伤害，并将目标击退一小段距离。炮形态：展开一个加速之门，所有穿过它的友军英雄都会得到移动速度加成。如果电能震荡穿过这个门发射，那么它的弹道速度和射程都会得到提高，并且伤害会提升。",
        "flavor": "锤形态：对一个敌人造成魔法伤害，并将目标击退一小段距离"
      },
      "R": {
        "key": "R",
        "name": "墨丘利之炮 / 墨丘利之锤",
        "icon": "assets/abilities/jayce_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>420</b> 点物理伤害，（+90% 攻击力）。",
        "original": "锤形态：将墨丘利之锤变成墨丘利之炮，获得新的技能和远程攻击能力。切换至这个形态后的第一下攻击将会减少目标的护甲和魔法抗性。炮形态：将墨丘利之炮变成墨丘利之锤，获得新的技能和护甲与魔法抗性加成，切换至这个形态后的第一下攻击将会造成额外的魔法伤害。",
        "flavor": "锤形态：将墨丘利之锤变成墨丘利之炮，获得新的技能和远程攻击能力"
      }
    }
  },
  "lissandra": {
    "id": "lissandra",
    "alias": "Lissandra",
    "name": "丽桑卓",
    "title": "冰霜女巫",
    "region": "弗雷尔卓德",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 6,
    "tags": [
      "治疗",
      "法术"
    ],
    "blurb": "丽桑卓的魔法将纯净的冰霜之力扭曲为某种黑暗而可怕的东西。她的黯冰之力不仅能冻结一切，还能将任何反抗之人刺穿并粉碎。在北部终日惊惶的居民中，人们只知道她是“冰霜女巫”。但事实却更为邪恶：丽桑卓是自然世界的腐化者，她的阴谋是要让全世界都进入到彻骨寒冷的冰河世纪。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/lissandra.png",
    "splash": "assets/splash/lissandra.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 110,
      "mp": 475,
      "mpLv": 30,
      "hpRegen": 7,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.4,
      "ad": 55,
      "adLv": 0,
      "armor": 22,
      "armorLv": 4.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.656,
      "asLv": 1.5,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "冰脉驱役",
      "icon": "assets/passives/lissandra.png",
      "desc": "攻击速度 <b>+8%</b>；参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "当一名敌方英雄在丽桑卓附近阵亡时，该英雄会变成一个冰封奴仆。冰封奴仆会寻找活着的敌人，使身边敌人的移动速度减少。在一段延迟后，冰封奴仆会从极度冰寒中粉碎，对附近目标造成魔法伤害。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "寒冰碎片",
        "icon": "assets/abilities/lissandra_Q.png",
        "cost": 55,
        "manaCosts": [
          55,
          60,
          65,
          70,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            115,
            150,
            185,
            220
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>185</b> 点魔法伤害，（+75% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "掷出一杆冰矛，冰矛会在命中敌人时碎裂，造成魔法伤害和减速效果。碎裂会穿过目标，对被冰矛命中的其他敌人造成等量伤害。",
        "flavor": "掷出一杆冰矛，冰矛会在命中敌人时碎裂，造成魔法伤害和减速效果"
      },
      "W": {
        "key": "W",
        "name": "冰霜之环",
        "icon": "assets/abilities/lissandra_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>164</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层定身。",
        "original": "将周围的敌人冻在原地，造成魔法伤害和束缚效果。",
        "flavor": "将周围的敌人冻在原地，造成魔法伤害和束缚效果"
      },
      "E": {
        "key": "E",
        "name": "冰川之径",
        "icon": "assets/abilities/lissandra_E.png",
        "cost": 80,
        "manaCosts": [
          80,
          85,
          90,
          95,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>158</b> 点魔法伤害，（+60% 法术强度）。",
        "original": "丽桑卓召唤一个寒冰魔爪来造成魔法伤害。再次激活这个技能，可以让丽桑卓传送到寒冰魔爪的当前位置上。",
        "flavor": "丽桑卓召唤一个寒冰魔爪来造成魔法伤害"
      },
      "R": {
        "key": "R",
        "name": "冰封陵墓",
        "icon": "assets/abilities/lissandra_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            40
          ],
          "ap": 0.055,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>311</b> 点魔法伤害，（+75% 法术强度），为自身回复 <b>75</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "如果对敌方英雄施放，那么会冻结目标，对目标造成晕眩效果，如果对丽桑卓自己施放，那么她会暂时用暗黑之冰裹住自己，治疗自身并免疫任何伤害且不可被选取，但也无法进行任何动作。暗黑之冰可以从目标处放射寒芒对敌人造成魔法伤害和减速效果。",
        "flavor": "暗黑之冰可以从目标处放射寒芒对敌人造成魔法伤害和减速效果"
      }
    }
  },
  "diana": {
    "id": "diana",
    "alias": "Diana",
    "name": "黛安娜",
    "title": "皎月女神",
    "region": "巨神峰",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 4,
    "tags": [
      "护盾",
      "爆发"
    ],
    "blurb": "永远都佩着她的月刃的黛安娜 ，是皎月教派的武士，但这个教派在巨神峰附近几乎已经销声匿迹。身着闪烁冬夜寒雪之光铠甲的黛安娜，在巨神峰之巅与星灵精魄相融，如今的她已不再是一个单纯的凡人，而是皎月神力的凡间化身。她努力抗争命运，寻找着神的启示，以及自己的力量与存在对于这个世界的意义。",
    "quote": "",
    "color": "#ffd9a0",
    "color2": "#6a4a2a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/diana.png",
    "splash": "assets/splash/diana.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 109,
      "mp": 375,
      "mpLv": 25,
      "hpRegen": 6.5,
      "hpRegenLv": 0.85,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 57,
      "adLv": 0,
      "armor": 31,
      "armorLv": 4.3,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2,
      "ms": 345,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "月银之刃",
      "icon": "assets/passives/diana.png",
      "desc": "每打出第 <b>3</b> 张牌获得护盾与能量。",
      "original": "每第三次攻击就会溅射周围的敌人，造成额外的魔法伤害。在施放一个技能后，黛安娜获得持续5秒的攻击速度。",
      "mods": {},
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "self"
            },
            {
              "type": "energy",
              "amount": 1
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "新月打击",
        "icon": "assets/abilities/diana_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "对目标造成 <b>164</b> 点魔法伤害，（+70% 法术强度）。",
        "original": "释放一道月能光束，对弧形范围内的敌人造成伤害。会对命中的敌人施加月光效果，如果中了月光效果的敌人不在潜行状态下，就会暴露在己方视野中3秒。",
        "flavor": "释放一道月能光束，对弧形范围内的敌人造成伤害"
      },
      "W": {
        "key": "W",
        "name": "苍白之瀑",
        "icon": "assets/abilities/diana_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            96,
            132,
            168,
            204
          ],
          "ap": 0.54,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            60,
            75,
            90,
            105
          ],
          "ap": 0.3,
          "hp": 0.09,
          "target": "self"
        },
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>137</b> 点魔法伤害，（+54% 法术强度），为自身提供 <b>97</b> 点护盾，回复 <b>1</b> 点能量。",
        "original": "黛安娜召出三颗护体法球，在命中敌人后爆炸，对一个区域内的敌人造成范围伤害。她也会获得一层吸收伤害的护盾。护盾的生命值会在她的第三颗法球爆炸后得到提升。",
        "flavor": "她也会获得一层吸收伤害的护盾"
      },
      "E": {
        "key": "E",
        "name": "月神冲刺",
        "icon": "assets/abilities/diana_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            70,
            90,
            110,
            130
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>122</b> 点魔法伤害，（+60% 法术强度），回复 <b>1</b> 点能量。",
        "original": "成为复仇之月的活化身，冲向一名敌人并造成魔法伤害。【月神冲刺】在冲达一名被施加了【月光】效果的敌人时，会没有冷却时间。所有其它的敌人都将移除掉身上的【月光】效果，无论他们是否是【月神冲刺】的目标。",
        "flavor": "成为复仇之月的活化身，冲向一名敌人并造成魔法伤害"
      },
      "R": {
        "key": "R",
        "name": "月之降临",
        "icon": "assets/abilities/diana_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>392</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "黛安娜将附近所有敌人显形并拉拽到身边，然后使他们减速。如果黛安娜将1个或以上的敌方英雄拉拽到身边，那么月光会在短暂延迟后倾注在她身上，在她附近的一个区域内造成魔法伤害，每拉拽一个额外目标就会使这个伤害提升。",
        "flavor": "黛安娜将附近所有敌人显形并拉拽到身边，然后使他们减速"
      }
    }
  },
  "quinn": {
    "id": "quinn",
    "alias": "Quinn",
    "name": "奎因",
    "title": "德玛西亚之翼",
    "region": "德玛西亚",
    "roles": [
      "marksman",
      "assassin"
    ],
    "roleName": "射手 · 刺客",
    "difficulty": 5,
    "tags": [
      "爆发"
    ],
    "blurb": "奎因是德玛西亚的游骑兵精锐，经常深入敌国腹地执行危险的任务，她和她的传奇巨鹰华洛之间存在着一种牢不可破的纽带。很多时候，他们的对手死到临头也没意识到，自己面对着的这位德玛西亚英雄，并不是在孤军奋战。战斗中的奎因灵巧敏捷，十字弓例无虚发，而华洛则会从空中标记隐蔽的敌人。两者之间默契的配合造就了战场上一对致命凶狠的搭档。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/quinn.png",
    "splash": "assets/splash/quinn.jpg",
    "stats": {
      "hp": 565,
      "hpLv": 107,
      "mp": 269,
      "mpLv": 35,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 7,
      "mpRegenLv": 0.4,
      "ad": 59,
      "adLv": 0,
      "armor": 28,
      "armorLv": 4.7,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.668,
      "asLv": 3.1,
      "ms": 330,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "侵扰",
      "icon": "assets/passives/quinn.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "华洛，奎因的德玛西亚鹰，会周期性地用侵扰标记敌人。奎因对侵扰目标的第一次普攻将造成额外物理伤害。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "炫目攻势",
        "icon": "assets/abilities/quinn_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            40,
            60,
            80,
            100
          ],
          "ad": 0.8,
          "ap": 0.5,
          "type": "physical"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>148</b> 点物理伤害，（+80% 攻击力 + 50% 法术强度）。",
        "original": "奎因唤出华洛，来标记一名敌人并遮蔽其视野，然后对目标附近区域内的所有敌人造成伤害。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "敏锐感知",
        "icon": "assets/abilities/quinn_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "在奎因攻击了一名侵扰目标后，被动地为奎因提供攻击速度和移动速度。主动激活可以让华洛显形附近的一大片区域。",
        "flavor": "在奎因攻击了一名侵扰目标后，被动地为奎因提供攻击速度和移动速度"
      },
      "E": {
        "key": "E",
        "name": "旋翔掠杀",
        "icon": "assets/abilities/quinn_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            65,
            90,
            115,
            140
          ],
          "ad": 0.2,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>93</b> 点物理伤害，（+20% 攻击力），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "奎因冲向一名敌人，造成物理伤害，并减少目标的移动速度。在接触到目标的同时，她会向后空翻，暂时打断目标的行动，并在接近她最大攻击距离的地方着陆。",
        "flavor": "奎因冲向一名敌人，造成物理伤害，并减少目标的移动速度"
      },
      "R": {
        "key": "R",
        "name": "深入敌后",
        "icon": "assets/abilities/quinn_R.png",
        "cost": 50,
        "manaCosts": [
          50,
          25,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>420</b> 点物理伤害，（+90% 攻击力）。",
        "original": "奎因和华洛联成一体并以极高的速度进行移动。在结束此技能时会施放【鹰翼天翔】，对附近的敌人造成伤害并用侵扰标记英雄们。",
        "flavor": "奎因和华洛联成一体并以极高的速度进行移动"
      }
    }
  },
  "syndra": {
    "id": "syndra",
    "alias": "Syndra",
    "name": "辛德拉",
    "title": "暗黑元首",
    "region": "艾欧尼亚",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 8,
    "tags": [
      "法术"
    ],
    "blurb": "辛德拉是一位令人胆寒的艾欧尼亚魔法师，操纵着难以置信的力量。她在孩童时期就因为狂暴而不受控制的魔法而让村庄的长老们深感不安。长老们把她送到外地接受严密的监管和训练，但她发现所谓的训练其实是对自己能力的限制。辛德拉将自己感受到的背叛与痛楚融入暗黑法球，并发誓消灭所有想要控制她的人。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/syndra.png",
    "splash": "assets/splash/syndra.jpg",
    "stats": {
      "hp": 583,
      "hpLv": 100,
      "mp": 480,
      "mpLv": 40,
      "hpRegen": 6.5,
      "hpRegenLv": 0.6,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 54,
      "adLv": 0,
      "armor": 25,
      "armorLv": 4,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 2,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "卓尔不凡",
      "icon": "assets/passives/syndra.png",
      "desc": "普通攻击施加 <b>1</b> 层迟滞。",
      "original": "辛德拉可通过提升等级和伤害敌人来收集【怒法碎晶】，用来使她的各技能获得强化。暗黑法球：辛德拉可以持有额外一层充能。驱使念力：额外真实伤害。弱者退散：提升宽度并减速所有目标。能量倾泻：处决低生命值的目标。",
      "mods": {},
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "slow",
              "stacks": 1,
              "target": "enemy"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "暗黑法球",
        "icon": "assets/abilities/syndra_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            110,
            145,
            180,
            215
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>167</b> 点魔法伤害，（+60% 法术强度）。",
        "original": "辛德拉幻化出一个造成魔法伤害的暗黑法球。法球会存留，并且被她的其它能力所操纵。",
        "flavor": "辛德拉幻化出一个造成魔法伤害的暗黑法球"
      },
      "W": {
        "key": "W",
        "name": "驱使念力",
        "icon": "assets/abilities/syndra_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>161</b> 点魔法伤害，（+65% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "辛德拉抓取并投掷一名敌方小兵或者暗黑法球，来对敌人造成魔法伤害，并减少他们的移动速度。",
        "flavor": "辛德拉抓取一颗暗黑法球、一个敌方小兵或一只非史诗级野怪"
      },
      "E": {
        "key": "E",
        "name": "弱者退散",
        "icon": "assets/abilities/syndra_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            95,
            130,
            165,
            200
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>140</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "辛德拉将敌人和暗黑法球击退，并造成魔法伤害。被暗黑法球命中的敌人会被晕眩。",
        "flavor": "辛德拉将敌人和暗黑法球击退，并造成魔法伤害"
      },
      "R": {
        "key": "R",
        "name": "能量倾泻",
        "icon": "assets/abilities/syndra_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            90,
            130,
            170
          ],
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>173</b> 点魔法伤害，（+20% 法术强度）。",
        "original": "辛德拉用她的所有暗黑法球来轰击一名敌方英雄。",
        "flavor": "辛德拉用她的所有暗黑法球来轰击一名敌方英雄"
      }
    }
  },
  "aurelionsol": {
    "id": "aurelionsol",
    "alias": "AurelionSol",
    "name": "奥瑞利安·索尔",
    "title": "铸星龙王",
    "region": "符文之地",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 7,
    "tags": [
      "法术"
    ],
    "blurb": "奥瑞利安·索尔曾创造了奇迹般的群星，在无垠的荒芜太空布下宏伟的恩典。如今祂却遭人设计，被迫服从于某个潜藏在深空中的帝国。为了重返铸星大道，奥瑞利安•索尔誓要夺回自由，哪怕召星降怒，倾覆众生。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/aurelionsol.png",
    "splash": "assets/splash/aurelionsol.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 90,
      "mp": 530,
      "mpLv": 40,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.75,
      "ad": 58,
      "adLv": 0,
      "armor": 22,
      "armorLv": 4,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 1.5,
      "ms": 340,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "星海焕然",
      "icon": "assets/passives/aurelionsol.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "奥瑞利安·索尔的伤害型技能会将敌人们化为星尘，星尘可用来永久增强他的每个技能。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "星河冲荡",
        "icon": "assets/abilities/aurelionsol_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          35,
          40,
          45,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            6,
            8,
            9,
            11,
            13
          ],
          "ap": 0.069,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>15</b> 点魔法伤害，（+7% 法术强度）。",
        "original": "奥瑞利安·索尔引导他的龙息若干秒，伤害首个命中的敌人并对附近的敌人们造成削减过的溅射伤害。龙息在一个敌人身上每直接引导一秒就会造成额外伤害，这个伤害可通过已收集的【星尘】来提升。如果目标是一名英雄，那么这个技能还会收集【星尘】。",
        "flavor": "如果目标是一名英雄，那么这个技能还会收集【星尘】"
      },
      "W": {
        "key": "W",
        "name": "星穹流丽",
        "icon": "assets/abilities/aurelionsol_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "奥瑞利安 · 索尔沿着目标方向飞越地形。在这个状态下，他可以施放其它技能。飞行期间，星河冲荡没有冷却时间，也没有最长蓄力时间，并且造成的伤害会提升。如果有敌方英雄因为奥瑞利安 · 索尔近期造成的伤害阵亡，星穹流丽的冷却时间会缩短。星尘会提升星穹流丽的最大飞行距离。",
        "flavor": "奥瑞利安 · 索尔沿着目标方向飞越地形"
      },
      "E": {
        "key": "E",
        "name": "星芒凝汇",
        "icon": "assets/abilities/aurelionsol_E.png",
        "cost": 90,
        "manaCosts": [
          90,
          90,
          90,
          90,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>122</b> 点魔法伤害，（+60% 法术强度）。",
        "original": "奥瑞利安·索尔召唤一个黑洞，对敌人们造成伤害并缓慢地将他们拉拽向黑洞的中心。每有一名敌人在黑洞中阵亡，以及一名敌方英雄在黑洞中每被困住一秒，这个技能都会提供【星尘】。黑洞的中心会处决低于一定百分比最大生命值的敌人。【星尘】会提升【星芒凝汇】的区域以及处决阈值。",
        "flavor": "黑洞的中心会处决低于一定百分比最大生命值的敌人"
      },
      "R": {
        "key": "R",
        "name": "星天落瀑",
        "icon": "assets/abilities/aurelionsol_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>311</b> 点魔法伤害，（+75% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "星落：奥瑞利安 · 索尔召唤一颗星辰坠落地面。这次冲击造成魔法伤害并眩晕敌人，并且每命中一个敌方英雄还会提供星尘。收集足够的星尘后，奥瑞利安·索尔的下一次星落将会升级为天瀑。天瀑：奥瑞利安 · 索尔从诸天拽下一颗巨大的星辰撞击地面，拥有提升过的冲击范围和提升过的伤害，并且会对敌人们造成击飞而非晕眩。随后会有一道冲击波从冲击范围的边缘散播出去，对命中的敌人们造成伤害和减速。星尘…",
        "flavor": "星落：奥瑞利安 · 索尔召唤一颗星辰坠落地面"
      }
    }
  },
  "kayn": {
    "id": "kayn",
    "alias": "Kayn",
    "name": "凯隐",
    "title": "影流之镰",
    "region": "艾欧尼亚",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 8,
    "tags": [
      "控制",
      "治疗",
      "爆发"
    ],
    "blurb": "悉达·凯隐是修行暗影魔法的天纵之才，他战斗的意义，是为了实现自己真正的命运——为了有朝一日能够率领影流教派，开创艾欧尼亚霸业的新世代。他挥舞着活体暗裔武器拉亚斯特，毫不在意它对自己身体与思想的腐化侵蚀。这样做只会有两种结局：要么，凯隐让这把武器屈服于自己的意志；要么，这把恶毒的刀刃将他彻底吞噬，为符文之地的毁灭奏响序曲。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/kayn.png",
    "splash": "assets/splash/kayn.jpg",
    "stats": {
      "hp": 655,
      "hpLv": 103,
      "mp": 410,
      "mpLv": 50,
      "hpRegen": 8,
      "hpRegenLv": 0.75,
      "mpRegen": 11.5,
      "mpRegenLv": 0.95,
      "ad": 68,
      "adLv": 0,
      "armor": 38,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.669,
      "asLv": 2.7,
      "ms": 340,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "暗裔魔镰",
      "icon": "assets/passives/kayn.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "凯隐使用的是一把上古神兵，并且一直都在与附在武器上的暗裔灵体拉亚斯特为了身体的控制权而战斗着。要么暗裔杀手将获胜，要么凯隐将统御拉亚斯特并变为影流刺客。暗裔杀手：治疗自身，数额相当于一部分对敌方英雄造成的技能伤害值。影流刺客：在与敌方英雄作战的最初几秒里，造成额外伤害。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "巨镰横扫",
        "icon": "assets/abilities/kayn_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            100,
            125,
            150,
            175
          ],
          "ad": 0.85,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>239</b> 点物理伤害，（+85% 攻击力）。",
        "original": "凯隐向前冲刺并打击附近的敌人。冲刺和打击都会造成伤害。",
        "flavor": "凯隐向前冲刺并打击附近的敌人"
      },
      "W": {
        "key": "W",
        "name": "利刃纵贯",
        "icon": "assets/abilities/kayn_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            85,
            130,
            175,
            220,
            265
          ],
          "ad": 1.1,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>288</b> 点物理伤害，（+110% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "凯隐伤害并减速一条直线上的敌人。",
        "flavor": "凯隐伤害并减速一条直线上的敌人"
      },
      "E": {
        "key": "E",
        "name": "掠影步",
        "icon": "assets/abilities/kayn_E.png",
        "cost": 90,
        "manaCosts": [
          90,
          90,
          90,
          90,
          90
        ],
        "type": "control",
        "heal": {
          "base": [
            90,
            100,
            110,
            120,
            130
          ],
          "ad": 0.45,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身回复 <b>162</b> 点生命，施加 <b>1</b> 层定身，抽 <b>1</b> 张牌。",
        "original": "凯隐可以穿越地形。",
        "flavor": "当他第一次进入地形时，他会治疗自身@TotalHealing@生命值"
      },
      "R": {
        "key": "R",
        "name": "裂舍影",
        "icon": "assets/abilities/kayn_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ad": 1.5,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>454</b> 点物理伤害，（+150% 攻击力），为自身回复 <b>83</b> 点生命。",
        "original": "凯隐隐藏在敌方身体内，在他破膛而出时造成巨量伤害。",
        "flavor": "凯隐隐藏在敌方身体内，在他破膛而出时造成巨量伤害"
      }
    }
  },
  "zoe": {
    "id": "zoe",
    "alias": "Zoe",
    "name": "佐伊",
    "title": "暮光星灵",
    "region": "巨神峰",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 5,
    "tags": [
      "护盾",
      "法术"
    ],
    "blurb": "调皮捣蛋、异想天开而且变化莫测，佐伊就是这一切的现实化身。作为巨神族的宇宙信使，她的出现就是惊天巨变的先兆。她甚至无需任何行为，只是单纯地出现在某个地方，就足以扭曲周围的奥术数学法则，从而扰乱现实的物理定律。有的时候还会带来浩劫与灾难，虽然她本身并无半点恶意。或许这就是为什么她对待自己的职责总是那么地漫不经心，给了她充足的时间用来玩游戏、捉弄凡人，或者自娱自乐。与佐伊的邂逅可能会给人带来欢乐与激励，但她的现身往往没这么简单，甚至常常意味着极大的危险。",
    "quote": "",
    "color": "#ffd9a0",
    "color2": "#6a4a2a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/zoe.png",
    "splash": "assets/splash/zoe.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 106,
      "mp": 425,
      "mpLv": 25,
      "hpRegen": 7.5,
      "hpRegenLv": 0.6,
      "mpRegen": 8,
      "mpRegenLv": 0.65,
      "ad": 58,
      "adLv": 0,
      "armor": 21,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 2.5,
      "ms": 340,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "烟火四射！",
      "icon": "assets/passives/zoe.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "佐伊在施放一次技能后的下次普攻会造成额外魔法伤害。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "飞星乱入！",
        "icon": "assets/abilities/zoe_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            7,
            10,
            12,
            15,
            17
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>45</b> 点魔法伤害，（+60% 法术强度）。",
        "original": "佐伊发射一个可在飞行途中由她重新导向的飞弹。飞弹在直线上飞行的路程越远，造成的伤害就会越高。",
        "flavor": "佐伊发射一个可在飞行途中由她重新导向的飞弹"
      },
      "W": {
        "key": "W",
        "name": "窃法巧手",
        "icon": "assets/abilities/zoe_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            105,
            135,
            165,
            195
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>157</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "佐伊可以拾取敌方在施放召唤师技能和主动型装备时产生的法术碎片，从而让她自己能够施放一次性的相应技能或效果。在她施放一次召唤师技能的同时，她会获得3颗飞弹来射向距她最近的目标。",
        "flavor": "在她施放一次召唤师技能的同时，她会获得3颗飞弹来射向距她最近的目标"
      },
      "E": {
        "key": "E",
        "name": "催眠气泡",
        "icon": "assets/abilities/zoe_E.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            110,
            150,
            190,
            230
          ],
          "ap": 0.45,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>150</b> 点魔法伤害，（+45% 法术强度），回复 <b>1</b> 点能量。",
        "original": "困倦使目标进入困倦状态，然后陷入昏睡。在昏睡状态下，目标的魔抗会被降低。打醒目标的第一个伤害来源会造成双倍伤害，但有封顶值。",
        "flavor": "困倦使目标进入困倦状态，然后陷入昏睡"
      },
      "R": {
        "key": "R",
        "name": "折返跃迁",
        "icon": "assets/abilities/zoe_R.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40
        ],
        "type": "ultimate",
        "shield": {
          "base": [
            45,
            50,
            60
          ],
          "target": "self"
        },
        "desc": "为自身提供 <b>81</b> 点护盾。",
        "original": "闪烁到附近的一个位置1秒。然后闪烁回去。",
        "flavor": "闪烁到附近的一个位置1秒"
      }
    }
  },
  "zyra": {
    "id": "zyra",
    "alias": "Zyra",
    "name": "婕拉",
    "title": "荆棘之兴",
    "region": "以绪塔尔",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 7,
    "tags": [
      "法术",
      "辅助"
    ],
    "blurb": "婕拉诞生于一次远古的巫术灾难，她是获得了实体形态的自然之怒，是拥有诱人外观的植物与人类的混合体。她的每一个脚步都在点燃新的生命。在她眼里，瓦洛兰的众多凡人都只不过供她播种的猎物，用夺命的尖刺杀死他们也是一件不值一提的小事。虽然她的真正目的还是个谜，但婕拉一直在世界上流浪，肆意放纵自己占领土地的欲望，同时扼杀自己领地上的所有其他生命。",
    "quote": "",
    "color": "#a6e38a",
    "color2": "#2f5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/zyra.png",
    "splash": "assets/splash/zyra.jpg",
    "stats": {
      "hp": 574,
      "hpLv": 93,
      "mp": 418,
      "mpLv": 25,
      "hpRegen": 5.5,
      "hpRegenLv": 0.5,
      "mpRegen": 7,
      "mpRegenLv": 0.8,
      "ad": 53,
      "adLv": 0,
      "armor": 29,
      "armorLv": 4.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.681,
      "asLv": 2.11,
      "ms": 340,
      "range": 575,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "荆棘花园",
      "icon": "assets/passives/zyra.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "种子会周期性地在婕拉身边生成，生成速度随等级提升。婕拉可通过在种子附近施放致命棘刺或缠绕之根来让种子长成为婕拉而战的植物。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "致命棘刺",
        "icon": "assets/abilities/zyra_Q.png",
        "cost": 55,
        "manaCosts": [
          55,
          55,
          55,
          55,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            100,
            140,
            180,
            220
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>143</b> 点魔法伤害，（+65% 法术强度）。",
        "original": "浓密的藤蔓在地面蔓延，并爆炸成棘刺，对范围内的敌人造成魔法伤害。如果在一颗种子附近施放，那么【Q致命棘刺】就会让种子长成一株荆棘喷射者，可对远处的敌人进行攻击。",
        "flavor": "浓密的藤蔓在地面蔓延，并爆炸成棘刺，对范围内的敌人造成魔法伤害"
      },
      "W": {
        "key": "W",
        "name": "狂野生长",
        "icon": "assets/abilities/zyra_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "婕拉播下一颗种子，最多持续60秒。在种子附近施放【Q致命棘刺】或【E缠绕之根】会让种子长成植物，与婕拉并肩作战。婕拉可以同时存有多个种子，并且击杀敌人会减少【W狂野生长】的充能时间。",
        "flavor": "婕拉播下一颗种子，最多持续60秒"
      },
      "E": {
        "key": "E",
        "name": "缠绕之根",
        "icon": "assets/abilities/zyra_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            95,
            130,
            165,
            200
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>140</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层定身。",
        "original": "婕拉朝前方放出贯穿地面的藤蔓来诱捕她的目标，藤蔓经过的敌人会受到伤害和束缚效果。如果在一颗种子附近施放，那么【E缠绕之根】就会让种子长成一株藤蔓鞭击者，可进行短程攻击并降低敌人的移动速度。",
        "flavor": "来自多个藤蔓鞭击者的减速可以至多叠加@MaxSlowStacks@次"
      },
      "R": {
        "key": "R",
        "name": "绞杀之藤",
        "icon": "assets/abilities/zyra_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            265,
            350
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>362</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "婕拉在目标区域召唤一个扭曲的密林，在蔓延时对区域内的所有敌人造成伤害，并在收缩时击飞区域内的所有敌人。密林内的植物会被进入激怒状态。",
        "flavor": "密林内的植物会被进入激怒状态"
      }
    }
  },
  "kaisa": {
    "id": "kaisa",
    "alias": "Kaisa",
    "name": "卡莎",
    "title": "虚空之女",
    "region": "虚空",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 6,
    "tags": [
      "护盾",
      "法术"
    ],
    "blurb": "在孩童时期就被虚空掠夺走的卡莎，凭着顽强的意志力活了下来。那些经历，让她成为了一位夺命猎手——或许有人会称她为“黑暗未来的使者”。如今，卡莎与一副活着的虚空生物甲壳形成了一种微妙的共生状态，但很快她就将面临一个重大的抉择：究竟是原谅那些称她为怪物的凡人，与之共同抵御虚空压境的黑暗……还是干脆忘记，放任虚空吞噬这个已将她抛弃的世界。",
    "quote": "",
    "color": "#c79bff",
    "color2": "#452a63",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/kaisa.png",
    "splash": "assets/splash/kaisa.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 102,
      "mp": 345,
      "mpLv": 40,
      "hpRegen": 4,
      "hpRegenLv": 0.55,
      "mpRegen": 8.2,
      "mpRegenLv": 0.7,
      "ad": 59,
      "adLv": 0,
      "armor": 25,
      "armorLv": 4.2,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.644,
      "asLv": 1.8,
      "ms": 335,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "体表活肤",
      "icon": "assets/passives/kaisa.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "卡莎的普通攻击会叠加电浆，造成不断提升的额外魔法伤害。友军的定身效果也可以帮忙叠加电浆。此外，卡莎可通过购买装备来升级她的基础技能，让它们拥有更多强大的属性。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "艾卡西亚暴雨",
        "icon": "assets/abilities/kaisa_Q.png",
        "cost": 55,
        "manaCosts": [
          55,
          55,
          55,
          55,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            90,
            124,
            158,
            191,
            225
          ],
          "ad": 1.238,
          "ap": 0.45,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>318</b> 点物理伤害，（+124% 攻击力 + 45% 法术强度）。",
        "original": "卡莎发射一大堆弹体来搜寻附近的目标。活体武器：这个技能得到升级，可发射更多弹体。",
        "flavor": "卡莎发射一大堆弹体来搜寻附近的目标"
      },
      "W": {
        "key": "W",
        "name": "虚空索敌",
        "icon": "assets/abilities/kaisa_W.png",
        "cost": 55,
        "manaCosts": [
          55,
          60,
          65,
          70,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            55,
            80,
            105,
            130
          ],
          "ad": 1.3,
          "ap": 0.45,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>216</b> 点魔法伤害，（+130% 攻击力 + 45% 法术强度）。",
        "original": "卡莎发射一束长程弹体，并用她的被动来标记敌人。活体武器：这个技能得到升级，可施加更多被动标记并在命中英雄时减少冷却时间。",
        "flavor": "卡莎发射一束长程弹体，并用她的被动来标记敌人"
      },
      "E": {
        "key": "E",
        "name": "极限超载",
        "icon": "assets/abilities/kaisa_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "卡莎暂时提升移动速度，随后提升攻击速度。活体武器：这个技能得到升级，可短暂提供隐形效果。",
        "flavor": "卡莎暂时提升移动速度，随后提升攻击速度"
      },
      "R": {
        "key": "R",
        "name": "猎手本能",
        "icon": "assets/abilities/kaisa_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "shield": {
          "base": [
            70,
            90,
            110
          ],
          "ad": 0.9,
          "ap": 1.2,
          "target": "self"
        },
        "desc": "为自身提供 <b>191</b> 点护盾。",
        "original": "卡莎突进到一个敌方英雄身边。",
        "flavor": "卡莎突进到一个敌方英雄身边"
      }
    }
  },
  "seraphine": {
    "id": "seraphine",
    "alias": "Seraphine",
    "name": "萨勒芬妮",
    "title": "星籁歌姬",
    "region": "皮尔特沃夫",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 2,
    "tags": [
      "护盾",
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "萨勒芬妮生在皮城，但父母都是祖安人。她能听到其他人的灵魂——整个世界都在对她唱歌，而她也回以自己的歌声。虽然她小的时候曾被这些声音压得不堪重负，但如今她从这些声音中汲取灵感，将混乱变为协奏。她为这对姊妹城市演唱，提醒这里的人们，他们并不孤单，他们凝聚起来会更强大，在她眼中，他们的潜力是无限的。",
    "quote": "",
    "color": "#8fd4ff",
    "color2": "#2b566d",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/seraphine.png",
    "splash": "assets/splash/seraphine.jpg",
    "stats": {
      "hp": 570,
      "hpLv": 95,
      "mp": 360,
      "mpLv": 40,
      "hpRegen": 6.5,
      "hpRegenLv": 0.6,
      "mpRegen": 11.5,
      "mpRegenLv": 0.95,
      "ad": 50,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.669,
      "asLv": 2,
      "ms": 330,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "星光漫射",
      "icon": "assets/passives/seraphine.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "萨勒芬妮施放的每第三个技能将进行双重施放。此外，施放技能时，附近的友军会为她的下一次普通攻击提供额外魔法伤害和攻击距离。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "清籁穿云",
        "icon": "assets/abilities/seraphine_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          70,
          80,
          90,
          100
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>135</b> 点魔法伤害，（+50% 法术强度）。",
        "original": "萨勒芬妮在一个区域内造成伤害。",
        "flavor": "萨勒芬妮在一个区域内造成伤害"
      },
      "W": {
        "key": "W",
        "name": "聚和心声",
        "icon": "assets/abilities/seraphine_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "guard",
        "shield": {
          "base": [
            60,
            80,
            100,
            120,
            140
          ],
          "ap": 0.2,
          "target": "self"
        },
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            40
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>119</b> 点护盾，为自身回复 <b>72</b> 点生命，抽 <b>1</b> 张牌。",
        "original": "萨勒芬妮为附近的友军提供护盾和急速。如果她身上已有护盾，那么还会治疗附近的友军。",
        "flavor": "萨勒芬妮为附近的友军提供护盾和急速"
      },
      "E": {
        "key": "E",
        "name": "增幅节拍",
        "icon": "assets/abilities/seraphine_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "萨勒芬妮对一条直线上的敌人们造成伤害和移动受损效果。",
        "flavor": "萨勒芬妮对一条直线上的敌人们造成伤害和移动受损效果"
      },
      "R": {
        "key": "R",
        "name": "炫音返场",
        "icon": "assets/abilities/seraphine_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            200,
            250
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "charm",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>292</b> 点魔法伤害，（+40% 法术强度），施加 <b>1</b> 层魅惑。",
        "original": "萨勒芬妮对命中的敌人们造成伤害和魅惑效果，会在每次命中友方英雄或敌方英雄时刷新距离。",
        "flavor": "友方英雄会获得满层的音符"
      }
    }
  },
  "gnar": {
    "id": "gnar",
    "alias": "Gnar",
    "name": "纳尔",
    "title": "迷失之牙",
    "region": "弗雷尔卓德",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 8,
    "tags": [
      "多段",
      "控制",
      "重装"
    ],
    "blurb": "纳尔是一个原始约德尔人，讨人喜爱的小个子突然发起脾气来，就会变成一头巨大的野兽，脑海中只剩下破坏的念头。纳尔被臻冰冻结了数千年，如今他重获自由。这个面目全非的世界，在他充满好奇的眼里处处都是新鲜奇妙。因为纳尔在危险中会特别兴奋，所以他会随便抓起任何东西丢向自己的敌人，无论是他的骨齿回力标，还是手边的大房子。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/gnar.png",
    "splash": "assets/splash/gnar.jpg",
    "stats": {
      "hp": 540,
      "hpLv": 79,
      "mp": 100,
      "mpLv": 0,
      "hpRegen": 4.5,
      "hpRegenLv": 1.25,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 60,
      "adLv": 0,
      "armor": 32,
      "armorLv": 3.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 6,
      "ms": 335,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "狂怒基因",
      "icon": "assets/passives/gnar.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "在战斗时，纳尔会产生怒气。在怒气到达最大值时，他的下一个技能将使他变形成巨型纳尔，获得强化的生存能力并能使用新的技能。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "投掷回力标 / 投掷顽石",
        "icon": "assets/abilities/gnar_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            45,
            85,
            125,
            165
          ],
          "ad": 1.25,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>144</b> 点物理伤害，（+125% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "纳尔扔出一个回力标，对敌人造成伤害和减速效果，直到开始折返为止。如果纳尔接住了折返的回力标，那么这个技能的冷却时间就会减少。巨型纳尔扔出一颗石头，石头会在命中第一个敌人后停下，对这个敌人附近的所有敌方单位造成伤害和减速效果。巨型纳尔可以通过拾取这颗石头来减少这个技能的冷却时间。",
        "flavor": "纳尔扔出一个回力标，对敌人造成伤害和减速效果，直到开始折返为止"
      },
      "W": {
        "key": "W",
        "name": "亢奋 /  痛殴",
        "icon": "assets/abilities/gnar_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "control",
        "dmg": {
          "base": [
            0,
            10,
            20,
            30,
            40
          ],
          "ap": 1.0,
          "hp": 0.06,
          "type": "magic",
          "hits": 3
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>112</b> 点魔法伤害，共 <b>3</b> 段，（+100% 法术强度 + 6% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "纳尔的攻击和施法会让他亢奋起来，造成额外伤害并为他提供移动速度加成。巨型纳尔已经过于暴怒，所以用不着亢奋了，因此他会用后脚暴跳，并猛击他面前的区域，使区域内的所有敌人晕眩。",
        "flavor": "纳尔的攻击和施法会让他亢奋起来，造成额外伤害并为他提供移动速度加成"
      },
      "E": {
        "key": "E",
        "name": "轻跳 / 猛踏",
        "icon": "assets/abilities/gnar_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            85,
            120,
            155,
            190
          ],
          "hp": 0.06,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>148</b> 点物理伤害，（+6% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "纳尔跳到一个区域，并在落到任何单位上后，弹跳到更远的区域。巨型纳尔体积太大，无法弹跳，但落地后会使地面震颤，对区域内的敌人造成伤害。",
        "flavor": "纳尔跳到一个区域，并在落到任何单位上后，弹跳到更远的区域"
      },
      "R": {
        "key": "R",
        "name": "呐啊！",
        "icon": "assets/abilities/gnar_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ad": 0.5,
          "ap": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>468</b> 点物理伤害，（+50% 攻击力 + 100% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "巨型纳尔将身边的所有东西都朝着一个选定的方向投掷，对他们造成伤害和减速效果。被投到墙上的敌人会被晕眩，并承受额外的伤害。",
        "flavor": "被投到墙上的敌人会被晕眩，并承受额外的伤害"
      }
    }
  },
  "zac": {
    "id": "zac",
    "alias": "Zac",
    "name": "扎克",
    "title": "生化魔人",
    "region": "祖安",
    "roles": [
      "tank",
      "fighter"
    ],
    "roleName": "坦克 · 战士",
    "difficulty": 8,
    "tags": [
      "多段",
      "重装"
    ],
    "blurb": "一滩泄漏的毒液，顺着炼金科技设施的裂缝流进了祖安的地沟区，在深处一个与世隔绝的坑洞里积成了一洼。出身虽然如此低微，但扎克却从一团蒙昧的黏液长成了一个有思想的实体，栖息在城里的管道中，偶尔露面，帮助那些无助的人，或是修缮祖安的各种公共设施。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/zac.png",
    "splash": "assets/splash/zac.jpg",
    "stats": {
      "hp": 685,
      "hpLv": 109,
      "mp": 0,
      "mpLv": 0,
      "hpRegen": 5,
      "hpRegenLv": 0.5,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 60,
      "adLv": 0,
      "armor": 33,
      "armorLv": 5.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.736,
      "asLv": 1.6,
      "ms": 340,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "细胞分裂",
      "icon": "assets/passives/zac.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命；战斗开始时获得额外抗性。",
      "original": "扎克每用技能命中一次敌人，自己的一小块粘液就会飞溅出去。扎克可以重新吸收这些粘液，来为自己回复生命值。在承受致命伤害时，扎克会分裂成四块细胞组织，并试图重新结合。如果在短时间后，仍然有细胞组织存活，那么他就会重生，重生时的生命值取决于存活的细胞组织数量。细胞组织会继承一部分扎克的最大生命值、护甲和魔法抗性。这个技能的冷却时间为5分钟。",
      "mods": {
        "healOnAttack": 12,
        "armor": 8,
        "mr": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "延伸打击",
        "icon": "assets/abilities/zac_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            55,
            70,
            85,
            100
          ],
          "ap": 0.3,
          "hp": 0.03,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>125</b> 点魔法伤害，（+30% 法术强度 + 3% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "扎克延伸他的双臂，捕获一个敌人。攻击一个不同的敌人将使他把两个目标投向彼此。",
        "flavor": "扎克延伸他的双臂，捕获一个敌人"
      },
      "W": {
        "key": "W",
        "name": "不稳定物质",
        "icon": "assets/abilities/zac_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            50,
            60,
            70,
            80
          ],
          "ap": 0.04,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>74</b> 点魔法伤害，（+4% 法术强度）。",
        "original": "扎克朝着附近的敌人进行喷溅，造成相当于目标一部分最大生命值的魔法伤害。",
        "flavor": "扎克朝着附近的敌人进行喷溅，造成相当于目标一部分最大生命值的魔法伤害"
      },
      "E": {
        "key": "E",
        "name": "橡筋弹弓",
        "icon": "assets/abilities/zac_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            105,
            150,
            195,
            240
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>151</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "扎克将手臂附在地上然后收缩，并将自己射向前方。",
        "flavor": "扎克将手臂附在地上然后收缩，并将自己射向前方"
      },
      "R": {
        "key": "R",
        "name": "动感弹球",
        "icon": "assets/abilities/zac_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            140,
            210,
            280
          ],
          "ap": 0.4,
          "type": "magic",
          "hits": 4
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>274</b> 点魔法伤害，共 <b>4</b> 段，（+40% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "扎克弹跳4次，对命中的敌人造成击飞和减速效果。",
        "flavor": "扎克弹跳4次，对命中的敌人造成击飞和减速效果"
      }
    }
  },
  "yasuo": {
    "id": "yasuo",
    "alias": "Yasuo",
    "name": "亚索",
    "title": "疾风剑豪",
    "region": "艾欧尼亚",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 10,
    "tags": [
      "护盾",
      "爆发"
    ],
    "blurb": "亚索是一个百折不屈的艾欧尼亚人，也是一名身手敏捷的御风剑客。这位生性自负的年轻人，被误认作杀害长老的凶手——无法自证清白的亚索因此出于自卫而出手杀死了自己的哥哥。之后，虽然长老死亡的真相已然大白，他的哥哥也已离奇重生，但亚索仍然无法原谅自己的所作所为。他将自己放逐于天涯，听任疾风指引着剑刃的方向。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/yasuo.png",
    "splash": "assets/splash/yasuo.jpg",
    "stats": {
      "hp": 590,
      "hpLv": 110,
      "mp": 100,
      "mpLv": 0,
      "hpRegen": 6.5,
      "hpRegenLv": 0.9,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 60,
      "adLv": 0,
      "armor": 32,
      "armorLv": 4.6,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.697,
      "asLv": 3.5,
      "ms": 345,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "浪客之道",
      "icon": "assets/passives/yasuo.png",
      "desc": "战斗开始时获得 <b>44</b> 点护盾；暴击几率 <b>+15%</b>、暴击伤害 <b>+10%</b>。",
      "original": "亚索的暴击几率提升。此外，亚索在移动时会为一层护盾攒能。护盾会在他受到来自英雄或野怪的伤害时触发。",
      "mods": {
        "startShield": 44,
        "crit": 15,
        "critDmg": 10
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "斩钢闪",
        "icon": "assets/abilities/yasuo_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            45,
            70,
            95,
            120
          ],
          "ad": 1.05,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "造成 <b>149</b> 点物理伤害。本场战斗中若连续第 <b>2</b> 次打出此牌，下一张【斩钢闪】化为旋风：额外击飞目标 <b>1</b> 回合。",
        "original": "向前出剑，造成物理伤害；积攒 2 层旋风烈斩后，下次斩钢闪会形成能击飞敌人的旋风。",
        "flavor": "向前出剑，呈直线造成伤害",
        "special": "yasuo_q_stack"
      },
      "W": {
        "key": "W",
        "name": "风之障壁",
        "icon": "assets/abilities/yasuo_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "guard",
        "shield": {
          "base": [
            70,
            85,
            100,
            115,
            130
          ],
          "ap": 0.15,
          "target": "self"
        },
        "desc": "为自身提供 <b>134</b> 点护盾。",
        "original": "形成一个持续4秒的气流之墙，来阻挡敌方的飞行道具。",
        "flavor": "形成一个持续4秒的气流之墙，来阻挡敌方的飞行道具"
      },
      "E": {
        "key": "E",
        "name": "踏前斩",
        "icon": "assets/abilities/yasuo_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            85,
            100,
            115,
            130
          ],
          "ad": 0.2,
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>180</b> 点魔法伤害，（+20% 攻击力 + 60% 法术强度）。",
        "original": "向目标敌人突进，造成魔法伤害。每次施法都会提升你的后续突进的伤害，直到抵达上限。在若干秒内无法对相同敌人重复施放。如果在突进的过程中施放斩钢闪，那么斩钢闪就会呈环状出剑。",
        "flavor": "向目标敌人突进，造成魔法伤害"
      },
      "R": {
        "key": "R",
        "name": "狂风绝息斩",
        "icon": "assets/abilities/yasuo_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            350,
            500
          ],
          "ad": 1.5,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>522</b> 点物理伤害，（+150% 攻击力）。",
        "original": "闪烁到一个浮空的敌方英雄身边，造成物理伤害，并使范围内的所有浮空的敌人滞留在空中。获得满额的剑意值，但会重置旋风烈斩的层数。在接下来的若干秒里，亚索的暴击会获得显著的额外护甲穿透加成值。",
        "flavor": "获得满额的剑意值，但会重置旋风烈斩的层数"
      }
    }
  },
  "velkoz": {
    "id": "velkoz",
    "alias": "Velkoz",
    "name": "维克兹",
    "title": "虚空之眼",
    "region": "虚空",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 8,
    "tags": [
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "人们不太确定维克兹是否是符文之地上出现的第一个虚空生物，但可以确定的是没有第二个虚空生物能超过他的残忍和精明。他的同类通常都会吞噬或者破坏周围的一切，然而维克兹却一直在仔细观察并研究这个物质世界，以及世界上这些奇怪的好战生物，寻找虚空可以利用的弱点。但维克兹绝不是个被动的观察者，他会用致命的电浆射线回击任何威胁，甚至还能扰动世界本身的基础构造。",
    "quote": "",
    "color": "#c79bff",
    "color2": "#452a63",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/velkoz.png",
    "splash": "assets/splash/velkoz.jpg",
    "stats": {
      "hp": 590,
      "hpLv": 102,
      "mp": 469,
      "mpLv": 21,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 22,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.643,
      "asLv": 1.59,
      "ms": 340,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "有机体解构",
      "icon": "assets/passives/velkoz.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "维克兹的技能会对命中的敌人施加有机体解构效果。如果累积到3层效果，敌人就会受到爆发性的真实伤害。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "等离子裂变",
        "icon": "assets/abilities/velkoz_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>193</b> 点魔法伤害，（+90% 法术强度），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "维克兹发射一束等离子，再次施放此技能或在命中一名敌人后，等离子束会一分为二。等离子束在命中时会造成伤害和减速效果。",
        "flavor": "等离子束在命中时会造成伤害和减速效果"
      },
      "W": {
        "key": "W",
        "name": "虚空裂隙",
        "icon": "assets/abilities/velkoz_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            50,
            70,
            90,
            110
          ],
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>65</b> 点魔法伤害，（+20% 法术强度），回复 <b>1</b> 点能量。",
        "original": "维克兹开启一道虚空裂隙，造成初始爆发伤害，并在短暂的延迟后爆炸，造成第二段爆发伤害。",
        "flavor": "维克兹打开一道虚空裂隙，造成@InitialDamage@魔法伤害"
      },
      "E": {
        "key": "E",
        "name": "构造分解",
        "icon": "assets/abilities/velkoz_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>142</b> 点魔法伤害，（+30% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "维克兹让一个区域爆炸，击飞敌人，并将近处的敌人略微击退。",
        "flavor": "维克兹让一个区域爆炸，击飞敌人，并将近处的敌人略微击退"
      },
      "R": {
        "key": "R",
        "name": "生命形态瓦解射线",
        "icon": "assets/abilities/velkoz_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            35,
            48,
            62
          ],
          "ap": 0.096,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>68</b> 点魔法伤害，（+10% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "维克兹释放一束被引导的光线跟随鼠标指针，可造成魔法伤害，持续2.5秒。【有机体解构】效果会研究敌方英雄，从而使他们受到真实伤害。",
        "flavor": "维克兹释放一束被引导的光线跟随鼠标指针，可造成魔法伤害，持续2.5秒"
      }
    }
  },
  "taliyah": {
    "id": "taliyah",
    "alias": "Taliyah",
    "name": "塔莉垭",
    "title": "岩雀",
    "region": "恕瑞玛",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 5,
    "tags": [
      "护盾",
      "法术",
      "辅助"
    ],
    "blurb": "塔莉垭是一位来自恕瑞玛的游牧民族的法师，孩子的好奇与大人的责任两股力量同时拉扯着她。她曾踏遍瓦洛兰的山山水水，只为寻得控制己身异能的法门，不过最近，她已经回到了故乡，保护生她养她的部族。有些人把她的温柔善意当做是懦弱的表现，最终也为自己的愚鲁付出了代价。塔莉垭青春稚嫩的举止背后，是一颗敢于移山填海的雄心，和一个堪能倾世的灵魂。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/taliyah.png",
    "splash": "assets/splash/taliyah.jpg",
    "stats": {
      "hp": 550,
      "hpLv": 104,
      "mp": 470,
      "mpLv": 30,
      "hpRegen": 6.5,
      "hpRegenLv": 0.65,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 58,
      "adLv": 0,
      "armor": 18,
      "armorLv": 4.7,
      "mr": 28,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 1.36,
      "ms": 330,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "浮石冲",
      "icon": "assets/passives/taliyah.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "塔莉垭在墙体附近时会获得移动速度。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "石穿",
        "icon": "assets/abilities/taliyah_Q.png",
        "cost": 55,
        "manaCosts": [
          55,
          60,
          65,
          70,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            56,
            75,
            93,
            112,
            130
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "weak",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>128</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层晕眩，施加 <b>1</b> 层虚弱。",
        "original": "塔莉垭朝目标方向扔出一串岩石，同时自身可自由移动。这个技能会在她脚下生成【掘石场】。如果塔莉垭在【掘石场】上使用【Q石穿】，她将消耗掉【掘石场】来投掷一颗更强大的岩石来减速敌人。",
        "flavor": "塔莉垭朝目标方向扔出一串岩石，同时自身可自由移动"
      },
      "W": {
        "key": "W",
        "name": "岩突",
        "icon": "assets/abilities/taliyah_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          30,
          20,
          10,
          0
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            50,
            60,
            70,
            80
          ],
          "target": "self"
        },
        "desc": "为自身提供 <b>81</b> 点护盾。",
        "original": "塔莉垭在目标区域引发岩突，并将区域内的敌人们扔向她所选的方向。",
        "flavor": "塔莉垭在目标区域引发岩突，并将区域内的敌人们扔向她所选的方向"
      },
      "E": {
        "key": "E",
        "name": "撒石阵",
        "icon": "assets/abilities/taliyah_E.png",
        "cost": 90,
        "manaCosts": [
          90,
          90,
          90,
          90,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            105,
            150,
            195,
            240
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>140</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "塔莉垭创造一个可减速的雷区。如果敌人在使用冲刺技能途径雷区或是被强制位移效果途经雷区，石雷就会爆炸并晕眩该敌人。",
        "flavor": "塔莉垭创造一个可减速的雷区"
      },
      "R": {
        "key": "R",
        "name": "墙幔",
        "icon": "assets/abilities/taliyah_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "施加 <b>1</b> 层定身，获得 <b>162</b> 点护盾。",
        "original": "塔莉垭创造出一个非常长的石墙，然后在石墙上冲浪。",
        "flavor": "塔莉垭创造出一个非常长的石墙，然后在石墙上冲浪"
      }
    }
  },
  "camille": {
    "id": "camille",
    "alias": "Camille",
    "name": "卡蜜尔",
    "title": "青钢影",
    "region": "皮尔特沃夫",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 4,
    "tags": [
      "治疗",
      "爆发"
    ],
    "blurb": "卡蜜尔是菲罗斯家族的首席密探，游走于法律失效的边缘地带，小心地维护着皮尔特沃夫与其治下的祖安，确保一切都能顺畅运转。在灵活而精准的卡密尔看来，任何浮皮潦草的技术都是必须被禁绝的丑陋行径。她的心智也如其身下的刀刃一般锐利，为了追求极致，她对自己进行了大幅度的海克斯人体增强手术。这也让很多人不禁怀疑，她根本就是一台纯粹的机器，而不是一个女人。",
    "quote": "",
    "color": "#8fd4ff",
    "color2": "#2b566d",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/camille.png",
    "splash": "assets/splash/camille.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 99,
      "mp": 375,
      "mpLv": 52,
      "hpRegen": 8.5,
      "hpRegenLv": 0.8,
      "mpRegen": 8.15,
      "mpRegenLv": 0.75,
      "ad": 68,
      "adLv": 0,
      "armor": 35,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.644,
      "asLv": 2.5,
      "ms": 340,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "适应性防御",
      "icon": "assets/passives/camille.png",
      "desc": "战斗开始时获得 <b>46</b> 点护盾。",
      "original": "对敌方英雄发起的普攻会基于该英雄的伤害类型（物理或魔法）提供一层专门吸收该类型伤害的护盾，护盾的生命值相当于卡蜜尔的一部分最大生命值，持续一小段时间。",
      "mods": {
        "startShield": 46
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "精准礼仪",
        "icon": "assets/abilities/camille_Q.png",
        "cost": 25,
        "manaCosts": [
          25,
          25,
          25,
          25,
          25
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>24</b> 点魔法伤害，（+20% 攻击力）。",
        "original": "卡蜜尔的下一次普通攻击会斩击敌人，造成额外物理伤害，并为自身提供短暂的爆发性移动速度加成。这个技能可以在释放后的短时间内再次施放，并且如果两次释放之间存在一定的间隔，那么第二段攻击会造成显著的额外伤害。",
        "flavor": "这个技能会在造成伤害时触发技能特效"
      },
      "W": {
        "key": "W",
        "name": "战术横扫",
        "icon": "assets/abilities/camille_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>163</b> 点物理伤害，（+60% 攻击力），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "卡蜜尔在短暂延迟后引爆一个锥形范围，并造成伤害。外沿的敌人会被减速并且受到额外伤害，同时还会治疗卡蜜尔。",
        "flavor": "卡蜜尔在短暂延迟后引爆一个锥形范围，并造成伤害"
      },
      "E": {
        "key": "E",
        "name": "钩索",
        "icon": "assets/abilities/camille_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>181</b> 点物理伤害，（+60% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "卡蜜尔将她自己拉向一个墙体，然后跳下并在落地时击飞敌方英雄。",
        "flavor": "卡蜜尔将她自己拉向一个墙体，然后跳下并在落地时击飞敌方英雄"
      },
      "R": {
        "key": "R",
        "name": "海克斯最后通牒",
        "icon": "assets/abilities/camille_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            0,
            0,
            0
          ],
          "hp": 0.04,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>47</b> 点魔法伤害，（+4% 最大生命）。",
        "original": "卡蜜尔冲向目标英雄，并将该英雄锚定在区域中。她对目标英雄发起的普攻还会造成额外的魔法伤害。",
        "flavor": "卡蜜尔冲向目标英雄，并将该英雄锚定在区域中"
      }
    }
  },
  "akshan": {
    "id": "akshan",
    "alias": "Akshan",
    "name": "阿克尚",
    "title": "影哨",
    "region": "恕瑞玛",
    "roles": [
      "marksman",
      "assassin"
    ],
    "roleName": "射手 · 刺客",
    "difficulty": 2,
    "tags": [
      "多段",
      "治疗",
      "爆发"
    ],
    "blurb": "面对天大的危险，阿克尚也只会轻轻挑起一边眉毛。他身手矫健，嫉恶如仇——而且显而易见，他对服饰兴趣不大。阿克尚非常善于潜行，能够避开敌人的耳目，出现在最令人出其不意的时机。他怀着强烈的正义感，带着一把可以逆转生死的传奇武器，在符文之地上主持公道，惩治邪祟。他以自己的生命践行着自己的信条：“不做混蛋。”",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/akshan.png",
    "splash": "assets/splash/akshan.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 107,
      "mp": 350,
      "mpLv": 40,
      "hpRegen": 3.75,
      "hpRegenLv": 0.65,
      "mpRegen": 8.2,
      "mpRegenLv": 0.7,
      "ad": 52,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.7,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.638,
      "asLv": 4,
      "ms": 330,
      "range": 500,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "无所不用",
      "icon": "assets/passives/akshan.png",
      "desc": "战斗开始时获得 <b>44</b> 点护盾；攻击速度 <b>+8%</b>；每打出第 <b>3</b> 张牌获得护盾与能量。",
      "original": "来自阿克尚攻击或技能的每第三次命中会造成额外伤害，并且如果目标是英雄还会为他提供一层护盾。在阿克尚攻击时，他会进行一次额外的射击，来造成较少伤害。如果他取消掉了这次额外射击，那么他会转而获得移动速度。",
      "mods": {
        "startShield": 44,
        "ms": 15,
        "asPct": 8
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "self"
            },
            {
              "type": "energy",
              "amount": 1
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "去而复还",
        "icon": "assets/abilities/akshan_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            25,
            45,
            65,
            85
          ],
          "ad": 0.8,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>84</b> 点物理伤害，（+80% 攻击力）。",
        "original": "阿克尚掷出一个回旋镖，在去程和返程时造成伤害，会在它每次命中一名敌人时延长它的距离。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "赴险夺人",
        "icon": "assets/abilities/akshan_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          30,
          20,
          10,
          0
        ],
        "type": "guard",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "为生命最低的友军回复 <b>83</b> 点生命，抽 <b>1</b> 张牌。",
        "original": "被动效果：敌方英雄在击杀了阿克尚的友方英雄时，会被标记为恶人。如果阿克尚击杀了一名恶人，那么他会复活被该恶人击杀的友方英雄，获得额外金币，并清除所有恶人标记。主动施放时，阿克尚会进入伪装状态并在朝着恶人移动时获得移动速度和法力回复。在离开草丛或墙体附近后，阿克尚会失去伪装状态。",
        "flavor": "被动效果：敌方英雄在击杀了阿克尚的友方英雄时，会被标记为恶人"
      },
      "E": {
        "key": "E",
        "name": "骄行荡寇",
        "icon": "assets/abilities/akshan_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            15,
            30,
            45,
            60,
            75
          ],
          "ad": 0.15,
          "type": "physical",
          "hits": 3
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>41</b> 点物理伤害，共 <b>3</b> 段，（+15% 攻击力），回复 <b>1</b> 点能量。",
        "original": "阿克尚发射一个钩爪来吸附住地形，然后围绕它进行摆荡，在摆荡时快速朝相距最近的敌人开火。他可以提前从绳索上荡下来，或在与一名敌方英雄或地形产生碰撞时落下。",
        "flavor": "他可以提前从绳索上荡下来，或在与一名敌方英雄或地形产生碰撞时落下"
      },
      "R": {
        "key": "R",
        "name": "恩怨相抵",
        "icon": "assets/abilities/akshan_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>408</b> 点物理伤害，（+90% 攻击力）。",
        "original": "阿克尚锁定一名敌方英雄并开始储存他的子弹。在释放时，他会发射所有已储存的子弹，对命中的第一个英雄、小兵或建筑物造成基于已损失生命值的伤害。",
        "flavor": "阿克尚锁定一名敌方英雄并开始储存他的子弹"
      }
    }
  },
  "belveth": {
    "id": "belveth",
    "alias": "Belveth",
    "name": "卑尔维斯",
    "title": "虚空女皇",
    "region": "虚空",
    "roles": [
      "fighter"
    ],
    "roleName": "战士",
    "difficulty": 10,
    "tags": [
      "控制",
      "真实伤害"
    ],
    "blurb": "一座被吞噬的城市，哺育了一位噩梦般的女皇。卑尔维斯就是符文之地的终结……也是她亲手规划的可怖现实的开端。地上世界无数世代的历史、知识和记忆驱使着她不知餍足地吞食所过之处的一切体验和情感。然而，区区一个世界完全不能满足她的胃口。卑尔维斯将眼光投向了虚空曾经的主人……",
    "quote": "",
    "color": "#c79bff",
    "color2": "#452a63",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/belveth.png",
    "splash": "assets/splash/belveth.jpg",
    "stats": {
      "hp": 580,
      "hpLv": 105,
      "mp": 45,
      "mpLv": 0,
      "hpRegen": 6,
      "hpRegenLv": 0.6,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 55,
      "adLv": 0,
      "armor": 28,
      "armorLv": 5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.67,
      "asLv": 0,
      "ms": 340,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "溶烛化紫 ",
      "icon": "assets/passives/belveth.png",
      "desc": "参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "每当卑尔维斯击杀大型小兵和野怪和英雄时，都会获得永久的额外攻速加成。她还会在使用一个技能后获得暂时的攻击速度加成。",
      "mods": {},
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "虚空激流",
        "icon": "assets/abilities/belveth_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            15,
            20,
            25,
            30
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>117</b> 点物理伤害，（+100% 攻击力）。",
        "original": "卑尔维斯朝选定方向进行突进，对途经的所有敌人造成伤害。",
        "flavor": "卑尔维斯朝选定方向进行突进，对途经的所有敌人造成伤害"
      },
      "W": {
        "key": "W",
        "name": "上觐沉渊",
        "icon": "assets/abilities/belveth_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            110,
            150,
            190,
            230
          ],
          "ad": 1.0,
          "ap": 1.25,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>293</b> 点魔法伤害，（+100% 攻击力 + 125% 法术强度），施加 <b>1</b> 层晕眩，回复 <b>1</b> 点能量。",
        "original": "卑尔维斯甩尾重击，对命中的敌人造成伤害、击飞和减速。",
        "flavor": "卑尔维斯甩尾重击，对命中的敌人造成伤害、击飞和减速"
      },
      "E": {
        "key": "E",
        "name": "搠面皇锋",
        "icon": "assets/abilities/belveth_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "control",
        "dmg": {
          "base": [
            6,
            7,
            8,
            9,
            10
          ],
          "ad": 0.08,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>19</b> 点物理伤害，（+8% 攻击力），施加 <b>1</b> 层定身。",
        "original": "卑尔维斯将她自身禁锢在原地，引导一阵切割风暴环绕自身，这个风暴会以生命值最低的敌人为目标并为她提供生命偷取和伤害减免。",
        "flavor": "使用另一个技能或再次施放这个技能会使这个技能提前结束"
      },
      "R": {
        "key": "R",
        "name": "万载豪筵",
        "icon": "assets/abilities/belveth_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            200,
            250
          ],
          "ap": 1.0,
          "hp": 0.12,
          "type": "true"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>449</b> 点真实伤害，（+100% 法术强度 + 12% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "卑尔维斯消耗【虚空珊瑚残片】，转化为她的真实形态并提升她的最大生命值、攻击距离、和攻击速度。消耗来自虚空史诗级野怪的【虚空珊瑚残片】将为她提供召唤【虚空鱼】的能量。",
        "flavor": "参与击杀英雄和野怪之后会留下一块【虚空珊瑚】"
      }
    }
  },
  "braum": {
    "id": "braum",
    "alias": "Braum",
    "name": "布隆",
    "title": "弗雷尔卓德之心",
    "region": "弗雷尔卓德",
    "roles": [
      "tank",
      "support"
    ],
    "roleName": "坦克 · 辅助",
    "difficulty": 3,
    "tags": [
      "护盾",
      "重装",
      "辅助"
    ],
    "blurb": "拥有大肌肉和大心脏的布隆，是一位受人爱戴的弗雷尔卓德英雄，在弗雷尔卓德北部的任何一家蜜酒坊里，都有人在这位传奇般的强壮英雄致敬。据说他曾在一夜之间扫平一整片橡树森林，还曾用拳头把一整座山打成碎石子。那抹小胡子勾勒出的笑容和布隆的肌肉一样夺目，他手持一扇附有魔法的秘库大门当盾牌，常年在北方的冻土上漫游，真诚友善地帮助着所有陷入危难之中的人。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/braum.png",
    "splash": "assets/splash/braum.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 112,
      "mp": 311,
      "mpLv": 45,
      "hpRegen": 8.5,
      "hpRegenLv": 1,
      "mpRegen": 7,
      "mpRegenLv": 0.8,
      "ad": 55,
      "adLv": 0,
      "armor": 35,
      "armorLv": 5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.644,
      "asLv": 3.5,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "震荡猛击",
      "icon": "assets/passives/braum.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "布隆的普通攻击会对目标施加震荡猛击效果。一旦施加了第一层震荡猛击，友军的普通攻击也会对目标叠加震荡猛击。在效果到达4层后，目标会被击晕并受到魔法伤害。在接下来的数秒里，布隆和友军无法再次对目标叠加震荡猛击的层数，但布隆的攻击会对目标造成额外魔法伤害。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "寒冬之咬",
        "icon": "assets/abilities/braum_Q.png",
        "cost": 45,
        "manaCosts": [
          45,
          50,
          55,
          60,
          65
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            125,
            175,
            225,
            275
          ],
          "hp": 0.025,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>162</b> 点魔法伤害，（+3% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "布隆驱动盾牌中的冷冻冰块，对敌人造成魔法伤害和减速效果。对目标施加一层震荡猛击。",
        "flavor": "布隆驱动盾牌中的冷冻冰块，对敌人造成魔法伤害和减速效果"
      },
      "W": {
        "key": "W",
        "name": "挺身而出",
        "icon": "assets/abilities/braum_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            50,
            60,
            70,
            80
          ],
          "target": "self"
        },
        "desc": "为自身提供 <b>81</b> 点护盾。",
        "original": "布隆跃向目标友军英雄或小兵。在抵达时，布隆和友军会暂时获得护甲和魔法抗性加成。",
        "flavor": "布隆跃向目标友军英雄或小兵"
      },
      "E": {
        "key": "E",
        "name": "坚不可摧",
        "icon": "assets/abilities/braum_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          35,
          40,
          45,
          50
        ],
        "type": "guard",
        "shield": {
          "base": [
            70,
            85,
            100,
            115,
            130
          ],
          "ap": 0.15,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "weak",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>134</b> 点护盾，施加 <b>1</b> 层虚弱，抽 <b>1</b> 张牌。",
        "original": "布隆朝一个方向举起盾牌，持续数秒，可以拦截所有敌方飞行道具，并将它们摧毁，但自身要承受这些飞行道具的伤害。在举盾后，布隆将使承受的第一次攻击变得完全无效，并降低来自这个方向的所有后续攻击的伤害。",
        "flavor": "布隆在举盾时获得@MoveSpeedPercent@%移动速度"
      },
      "R": {
        "key": "R",
        "name": "冰川裂隙",
        "icon": "assets/abilities/braum_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            300,
            450
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>302</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "布隆敲击地面，击飞他身边和前方一条直线上的所有敌人。此外，还会在前方的直线上留下一条能让敌方减速的裂隙。",
        "flavor": "布隆敲击地面，击飞他身边和前方一条直线上的所有敌人"
      }
    }
  },
  "jhin": {
    "id": "jhin",
    "alias": "Jhin",
    "name": "烬",
    "title": "戏命师",
    "region": "艾欧尼亚",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 6,
    "tags": [
      "多段",
      "法术"
    ],
    "blurb": "作为一名心思缜密的癫狂杀手，烬坚信如何让人直面死亡是一门精巧的艺术。他曾在艾欧尼亚的监狱中服刑，却因执政议会里涌动的暗流得到释放，最终成为权术斗争所利用的刺客。烬将手中的枪当成画笔，尽情地挥洒他所追求的残忍艺术，让受害者肝胆俱裂，令旁观者震悚难平。他在自己制作的阴森剧目里肆意取乐，让“恐怖”二字有了最合适不过的定义。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/jhin.png",
    "splash": "assets/splash/jhin.jpg",
    "stats": {
      "hp": 655,
      "hpLv": 107,
      "mp": 300,
      "mpLv": 50,
      "hpRegen": 3.75,
      "hpRegenLv": 0.55,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 61,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.7,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.625,
      "asLv": 0,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "低语",
      "icon": "assets/passives/jhin.png",
      "desc": "暴击几率 <b>+15%</b>、暴击伤害 <b>+10%</b>；攻击速度 <b>+8%</b>。",
      "original": "烬的手枪，“低语”，是一台精密的设备，用来造成出色的伤害。它会以一个固定的频率发射子弹，并且只能装四颗子弹。烬会将黑暗魔法注入最后一颗子弹，来让它产生暴击并造成额外斩杀伤害。当“低语”暴击时，它会为烬提供一个爆发性的移动速度加成。",
      "mods": {
        "crit": 15,
        "critDmg": 10,
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "曼舞手雷",
        "icon": "assets/abilities/jhin_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            44,
            69,
            94,
            119,
            144
          ],
          "ad": 0.44,
          "ap": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>160</b> 点物理伤害，（+44% 攻击力 + 60% 法术强度）。",
        "original": "烬朝敌人扔出一颗迷人的手雷。它最多可以命中四个目标，并在每次击杀单位后获得伤害提升。",
        "flavor": "烬朝敌人扔出一颗迷人的手雷"
      },
      "W": {
        "key": "W",
        "name": "致命华彩",
        "icon": "assets/abilities/jhin_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            95,
            130,
            165,
            200
          ],
          "ad": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>163</b> 点物理伤害，（+50% 攻击力），施加 <b>1</b> 层定身。",
        "original": "烬挥舞他的长枪，进行一次射程极远的射击。它可穿透小兵和野怪，但会在命中第一个敌方英雄后停下。如果目标最近踩到了烬的陷阱、承受过烬的伤害或被烬的队友给命中过，那么还会受到禁锢效果。",
        "flavor": "烬挥舞他的长枪，进行一次射程极远的射击"
      },
      "E": {
        "key": "E",
        "name": "万众倾倒",
        "icon": "assets/abilities/jhin_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            80,
            140,
            200,
            260
          ],
          "ad": 1.2,
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>222</b> 点魔法伤害，（+120% 攻击力 + 100% 法术强度），施加 <b>1</b> 层迟滞，回复 <b>1</b> 点能量。",
        "original": "烬放置一个隐形的莲花陷阱，陷阱会在敌人经过时绽放。它会减速附近的敌人，然后爆炸为一阵飘零的花瓣并对敌人造成伤害。绚葬之华 - 当烬击杀掉一名敌方英雄时，一个莲花陷阱将在该英雄的尸体附近爆炸。",
        "flavor": "烬放置一个隐形的莲花陷阱，陷阱会在敌人经过时绽放"
      },
      "R": {
        "key": "R",
        "name": "完美谢幕",
        "icon": "assets/abilities/jhin_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            64,
            128,
            192
          ],
          "ad": 0.25,
          "type": "physical",
          "hits": 4
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>143</b> 点物理伤害，共 <b>4</b> 段，（+25% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "烬开始引导，将“低语”切换成一个肩扛式重炮。它能够进行四次超级射击，超级射击的射程极远，可穿透小兵和野怪，但会在命中第一个敌方英雄后停下。“低语”会让命中的敌方单位怯场，也就是对它们造成减速效果和斩杀伤害。第四次射击是经过精心调制的，所以威力特别大，并且必定会造成暴击。",
        "flavor": "烬开始引导，将“低语”切换成一个肩扛式重炮"
      }
    }
  },
  "kindred": {
    "id": "kindred",
    "alias": "Kindred",
    "name": "千珏",
    "title": "永猎双子",
    "region": "符文之地",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 4,
    "tags": [
      "多段",
      "治疗"
    ],
    "blurb": "千珏，作为象征死亡的一对精魂，他们互相独立，却从未分离。对于坦然接受命运的人来说，羊灵的长弓可以痛快地送他们离开生者的乐园，而妄图逃脱宿命的人则由狼灵追捕，痛苦地倒在他有力的撕咬下。虽然在符文之地上到处是关于千珏的不同传言，但每个人在临终时都会看到死亡的真正面孔。至于是哪一面，完全出自个人的抉择。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/kindred.png",
    "splash": "assets/splash/kindred.jpg",
    "stats": {
      "hp": 595,
      "hpLv": 104,
      "mp": 300,
      "mpLv": 35,
      "hpRegen": 7,
      "hpRegenLv": 0.55,
      "mpRegen": 7,
      "mpRegenLv": 0.4,
      "ad": 65,
      "adLv": 0,
      "armor": 29,
      "armorLv": 4.7,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.625,
      "asLv": 3.5,
      "ms": 325,
      "range": 500,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "千珏之印",
      "icon": "assets/passives/kindred.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "千珏可以标记敌人进行狩猎。成功完成一次狩猎，将永久强化千珏的基础技能。每完成4次狩猎，还会提升千珏的普攻距离。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "乱箭之舞",
        "icon": "assets/abilities/kindred_Q.png",
        "cost": 35,
        "manaCosts": [
          35,
          35,
          35,
          35,
          35
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            65,
            90,
            115,
            140
          ],
          "ad": 0.75,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>160</b> 点物理伤害，（+75% 攻击力）。",
        "original": "千珏进行翻滚并朝附近的敌人射出最多三支箭矢。",
        "flavor": "千珏进行翻滚并朝附近的敌人射出最多三支箭矢"
      },
      "W": {
        "key": "W",
        "name": "狼灵狂热",
        "icon": "assets/abilities/kindred_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            25,
            30,
            35,
            40,
            45
          ],
          "ad": 0.2,
          "ap": 0.2,
          "hp": 0.015,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>95</b> 点魔法伤害，（+20% 攻击力 + 20% 法术强度 + 2% 最大生命），为自身回复 <b>83</b> 点生命。",
        "original": "狼灵狂化并攻击在他附近的敌人。羊灵通过攻击和移动来被动地积攒层数。当层数攒满时，羊灵的下次攻击将治愈生命值。",
        "flavor": "狼灵狂化并攻击在他附近的敌人"
      },
      "E": {
        "key": "E",
        "name": "横生惧意",
        "icon": "assets/abilities/kindred_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            110,
            140,
            170,
            200
          ],
          "ad": 1.0,
          "hp": 0.05,
          "type": "physical",
          "hits": 3
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>315</b> 点物理伤害，共 <b>3</b> 段，（+100% 攻击力 + 5% 最大生命），施加 <b>1</b> 层迟滞。",
        "original": "羊灵进行一发谨慎的定位射击，来使目标减速。如果羊灵又进行了两次攻击，那么她的第三次攻击会指挥狼灵扑向目标，对目标造成巨量伤害。",
        "flavor": "羊灵进行一发谨慎的定位射击，来使目标减速"
      },
      "R": {
        "key": "R",
        "name": "羊灵生息",
        "icon": "assets/abilities/kindred_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "heal": {
          "base": [
            225,
            300,
            330
          ],
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军回复 <b>405</b> 点生命。",
        "original": "羊灵让一块区域内的所有生灵都免受死亡。效果结束之前，谁都不会死去。效果结束时，所有单位都会获得治疗。",
        "flavor": "羊灵让一块区域内的所有生灵都免受死亡"
      }
    }
  },
  "zeri": {
    "id": "zeri",
    "alias": "Zeri",
    "name": "泽丽",
    "title": "祖安花火",
    "region": "祖安",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 6,
    "tags": [
      "护盾"
    ],
    "blurb": "泽丽是一个顽强固执、意志坚定的女孩。她出身自祖安的工人阶层，可以引导电能魔法来为自身和她特制的枪械充能。动荡难测的能量也是她内心情绪的写照，闪烁的火花反映出她轻快如电的生活态度。泽丽对他人抱有深切的同情，而来自家人和故乡的爱也伴随着她投身于每一场战斗。虽然这种迫切的渴望有时也会给她带来麻烦，但是泽丽毫不怀疑的是，为你的同胞奋起抗争，便一定能够一呼百应。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/zeri.png",
    "splash": "assets/splash/zeri.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 110,
      "mp": 250,
      "mpLv": 45,
      "hpRegen": 3.25,
      "hpRegenLv": 0.7,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 56,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.2,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.658,
      "asLv": 2,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "内能迁转",
      "icon": "assets/passives/zeri.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "泽丽的攻击造成魔法伤害并被视为技能。移动和施放【电火迸射】会将能量储存至泽丽的【火花背包】。在完全充能后，她的下次攻击将造成额外伤害。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "电火迸射",
        "icon": "assets/abilities/zeri_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            15,
            17,
            19,
            21,
            23
          ],
          "ad": 1.04,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>132</b> 点物理伤害，（+104% 攻击力）。",
        "original": "【电火迸射】连续发射7发子弹，对命中的首个敌人造成相当于攻击力的物理伤害。这个技能会被视为一次攻击。",
        "flavor": "这个技能会被视为一次攻击"
      },
      "W": {
        "key": "W",
        "name": "强穿激光",
        "icon": "assets/abilities/zeri_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            70,
            110,
            150,
            190
          ],
          "ad": 1.3,
          "ap": 0.25,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>199</b> 点魔法伤害，（+130% 攻击力 + 25% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "泽丽发射一道电能脉冲，来对首个命中的敌人造成减速和伤害。如果脉冲命中了一个墙体，那么它会延伸为一道长程激光。",
        "flavor": "泽丽发射一道电能脉冲，来对首个命中的敌人造成减速和伤害"
      },
      "E": {
        "key": "E",
        "name": "灿丽花火",
        "icon": "assets/abilities/zeri_E.png",
        "cost": 90,
        "manaCosts": [
          90,
          85,
          80,
          75,
          70
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            50,
            60,
            70,
            80
          ],
          "target": "self"
        },
        "desc": "为自身提供 <b>81</b> 点护盾。",
        "original": "泽丽冲刺一小段距离，并激发【电火迸射】，使其获得穿刺敌人的效果。她将在接触任何地形时进行翻越和滑行。",
        "flavor": "泽丽冲刺一小段距离，并激发【电火迸射】，使其获得穿刺敌人的效果"
      },
      "R": {
        "key": "R",
        "name": "超限爆闪",
        "icon": "assets/abilities/zeri_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            175,
            275,
            375
          ],
          "ad": 0.85,
          "ap": 1.1,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>460</b> 点魔法伤害，（+85% 攻击力 + 110% 法术强度）。",
        "original": "泽丽放出一道电能新星，并且自身进入超负荷状态，来获得伤害提升和可叠加的移动速度，并且这个状态可在她每次命中敌方英雄时刷新持续时间并变得更强。在超负荷状态下。【枪火迸射】会变成一个快速的3连发，并在敌人之间引发连锁闪电。",
        "flavor": "【枪火迸射】会变成一个快速的3连发，并在敌人之间引发连锁闪电"
      }
    }
  },
  "jinx": {
    "id": "jinx",
    "alias": "Jinx",
    "name": "金克丝",
    "title": "暴走萝莉",
    "region": "祖安",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 6,
    "tags": [
      "通用"
    ],
    "blurb": "金克丝是一名来自底城的罪犯，性情狂躁、冲动易怒。她虽被自己的过往所困扰，但这丝毫不妨碍她掀起混乱的风暴，从皮尔特沃夫一路席卷至祖安，到处留下她的专属印记。她利用自制的武器库大肆破坏，所经之处必留下五彩缤纷的爆炸与火光，她带来的种种骚乱，也唤醒了底层人民的抗争精神，激励他们奋起反抗。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/jinx.png",
    "splash": "assets/splash/jinx.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 105,
      "mp": 260,
      "mpLv": 50,
      "hpRegen": 3.75,
      "hpRegenLv": 0.5,
      "mpRegen": 6.7,
      "mpRegenLv": 1,
      "ad": 59,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.2,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.625,
      "asLv": 1,
      "ms": 325,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "罪恶快感",
      "icon": "assets/passives/jinx.png",
      "desc": "攻击速度 <b>+8%</b>；参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "金克丝每当参与击杀或摧毁一名英雄、一个史诗级野怪或一座建筑物后，她的移动速度和攻击速度就会得到显著提升。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "枪炮交响曲！",
        "icon": "assets/abilities/jinx_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>172</b> 点物理伤害，（+60% 攻击力）。",
        "original": "金克丝可以通过切换武器来改变普通攻击的方式。在用她的轻机枪“砰砰”攻击时，她的攻击速度会提升。在用她的火箭发射器“鱼骨头”攻击时，她的普通攻击会造成范围伤害，攻击距离提升，但会消耗法力值并且攻击得更慢。",
        "flavor": "金克丝可以通过切换武器来改变普通攻击的方式"
      },
      "W": {
        "key": "W",
        "name": "震荡电磁波！",
        "icon": "assets/abilities/jinx_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            60,
            110,
            160,
            210
          ],
          "ad": 1.4,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>167</b> 点物理伤害，（+140% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "金克丝使用她的震荡手枪“电磁器”来发射震荡波，让被命中的第一个敌人暴露在己方视野中（可使隐形英雄现形），并对其造成伤害和减速效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "嚼火者手雷！",
        "icon": "assets/abilities/jinx_E.png",
        "cost": 90,
        "manaCosts": [
          90,
          90,
          90,
          90,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            120,
            170,
            220,
            270
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>180</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层定身。",
        "original": "金克丝扔出一串陷阱手雷。手雷会在5秒后爆炸，让敌人着火。嚼火者手雷将会袭击路过的敌方英雄，并将他们束缚在原地。",
        "flavor": "手雷会在5秒后爆炸，让敌人着火"
      },
      "R": {
        "key": "R",
        "name": "超究极死神飞弹！",
        "icon": "assets/abilities/jinx_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            258,
            387,
            517
          ],
          "ad": 1.334,
          "hp": 0.103,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>719</b> 点物理伤害，（+133% 攻击力 + 10% 最大生命）。",
        "original": "金克丝发射一枚能够跨越整个地图的飞弹，并且飞行的时间越长，伤害值越高。飞弹会在命中一名敌方英雄后爆炸，对目标和目标附近的敌人造成伤害，且目标的生命值越低，所受的伤害值越高。",
        "flavor": "金克丝发射一枚能够跨越整个地图的飞弹，并且飞行的时间越长，伤害值越高"
      }
    }
  },
  "tahmkench": {
    "id": "tahmkench",
    "alias": "TahmKench",
    "name": "塔姆",
    "title": "河流之王",
    "region": "符文之地",
    "roles": [
      "tank",
      "support"
    ],
    "roleName": "坦克 · 辅助",
    "difficulty": 5,
    "tags": [
      "护盾",
      "治疗",
      "重装",
      "辅助"
    ],
    "blurb": "塔姆在历史上有许多不同的名字，他游历于符文之地的各条水道，用大意之人的悲惨喂养自己贪得无厌的食欲。虽然他的外表可能富有古怪的魅力和得意，但他在物质领域的漫游只是为了寻找毫无戒心的猎物。他的舌头像巨大的鞭子，即使是全副武装的重甲士兵也会被他从十几步以外的距离击晕，而如果跌入了他隆隆作响的肚子里，就相当于掉进了九死一生的绝命深渊。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/tahmkench.png",
    "splash": "assets/splash/tahmkench.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 103,
      "mp": 325,
      "mpLv": 50,
      "hpRegen": 6.5,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 1,
      "ad": 56,
      "adLv": 0,
      "armor": 39,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.658,
      "asLv": 2.5,
      "ms": 335,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "培养品味",
      "icon": "assets/passives/tahmkench.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "塔姆将他那庞大身躯的分量夹杂在他的攻击和技能中，从而使他能造成基于自身总生命值的额外伤害。对敌方英雄造成伤害时，塔姆可以在目标身上叠加培养品味的层数。当敌方英雄身上的层数到达3时，塔姆可以使用大快朵颐来吞噬这名敌方英雄。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "巨舌鞭笞",
        "icon": "assets/abilities/tahmkench_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          46,
          42,
          38,
          34
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            120,
            165,
            210,
            255
          ],
          "ap": 1.015,
          "hp": 0.04,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            40
          ],
          "hp": 0.05,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>236</b> 点魔法伤害，（+101% 法术强度 + 4% 最大生命），为自身回复 <b>72</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "塔姆用他的舌头进行猛击，对命中的第一个单位造成伤害和减速效果并在他命中一名敌方英雄时治疗自身。对敌方英雄施加一层培养品味效果。如果目标英雄已经被叠加了3层培养品味，那么该英雄还会被晕眩，并且层数会被消耗掉。",
        "flavor": "对敌方英雄施加一层培养品味效果"
      },
      "W": {
        "key": "W",
        "name": "深渊潜航",
        "icon": "assets/abilities/tahmkench_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          75,
          90,
          105,
          120
        ],
        "type": "attack",
        "dmg": {
          "base": [
            100,
            135,
            170,
            205,
            240
          ],
          "ap": 1.5,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>261</b> 点魔法伤害，（+150% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "下潜然后重新出现在目标位置，对一个区域内的所有敌人造成魔法伤害和击飞效果。",
        "flavor": "被吞噬的友方英雄能够被带着一起潜航（但总能够提前下船）"
      },
      "E": {
        "key": "E",
        "name": "厚实表皮",
        "icon": "assets/abilities/tahmkench_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            47
          ],
          "target": "self"
        },
        "desc": "为自身提供 <b>95</b> 点护盾，为自身回复 <b>72</b> 点生命。",
        "original": "被动：塔姆将他所受的一部分伤害储存起来，并在脱离战斗后基于已储存的伤害值来治疗自身。主动：将所有已储存的伤害值转化为一个临时的护盾。",
        "flavor": "主动：将所有已储存的伤害值转化为一个临时的护盾"
      },
      "R": {
        "key": "R",
        "name": "大快朵颐",
        "icon": "assets/abilities/tahmkench_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            330,
            330,
            330
          ],
          "ap": 1.0,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>365</b> 点魔法伤害，（+75% 法术强度），为自身提供 <b>648</b> 点护盾，施加 <b>1</b> 层迟滞。",
        "original": "塔姆吞噬一名英雄若干秒，如果该英雄是敌人则对其造成魔法伤害，如果该英雄是队友则为其提供护盾。",
        "flavor": "他可以再次施放这个技能来将其吐出"
      }
    }
  },
  "briar": {
    "id": "briar",
    "alias": "Briar",
    "name": "贝蕾亚",
    "title": "狂厄蔷薇",
    "region": "诺克萨斯",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 3,
    "tags": [
      "控制",
      "治疗",
      "爆发"
    ],
    "blurb": "身为黑色玫瑰实验失败的产物，贝蕾亚不受控制的嗜血欲必须使用一种特殊的囚枷进行压制，进而让她保持清醒的头脑。经过多年的监禁，这具活体武器突破了拘束，闯到了外面的世界。如今的她不受任何人的掌控，只遵循自己对知识与鲜血的渴望。如果遇到合适的机会，她将细细品味放纵的感觉，只不过嗜血的狂意一旦释放就很难压制。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/briar.png",
    "splash": "assets/splash/briar.jpg",
    "stats": {
      "hp": 625,
      "hpLv": 95,
      "mp": 0,
      "mpLv": 0,
      "hpRegen": 0,
      "hpRegenLv": 0,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 60,
      "adLv": 0,
      "armor": 30,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.644,
      "asLv": 2,
      "ms": 340,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "猩红诅咒",
      "icon": "assets/passives/briar.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "贝蕾亚的攻击与技能会造成可叠加的流血效果，同时基于这个效果的伤害治疗自身。她永远处于饥饿状态，会根据自己的已损失生命值获得更高的治疗，但缺乏自带的生命回复。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "冲头",
        "icon": "assets/abilities/briar_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ad": 0.8,
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>227</b> 点魔法伤害，（+80% 攻击力 + 60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "贝蕾亚跃向一个单位并用她的（痛苦之）脚镣命中敌人们，将他们晕眩并削减他们的护甲。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "血莽 / 噬击",
        "icon": "assets/abilities/briar_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "control",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "taunt",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>65</b> 点物理伤害，（+60% 攻击力），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层嘲讽。",
        "original": "贝蕾亚向前跳跃并击碎她的囚枷，进入一种【血莽】状态来使她无休止地追击相距最近的那个敌人（优先以英雄为目标）。在【血莽】状态下，她的攻击速度和移动速度获得提升，并且她的攻击会在她目标四周的一个区域内造成伤害。贝蕾亚可以在【血莽】状态下再次激活这个技能，来让她的下一次攻击噬咬她的目标，造成基于目标已损失生命值的额外伤害，并且基于她造成的伤害来为她提供治疗效果。",
        "flavor": "贝蕾亚可以再次施放这个技能来强化她的下一次攻击"
      },
      "E": {
        "key": "E",
        "name": "惊吼",
        "icon": "assets/abilities/briar_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            140,
            210,
            280,
            349,
            419
          ],
          "ad": 1.144,
          "ap": 1.017,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            40,
            40,
            40
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>430</b> 点魔法伤害，（+114% 攻击力 + 102% 法术强度），为自身回复 <b>72</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "贝蕾亚重新集中她的意志，移除【血莽】并将能量引导为一次强力吼叫，对敌人造成伤害和减速。在蓄力时，她获得伤害减免并回复一部分最大生命值。一次完全蓄力的吼叫会将敌人们击退，对那些与墙体碰撞的敌人造成额外伤害和晕眩。",
        "flavor": "在蓄力时，她获得伤害减免并回复一部分最大生命值"
      },
      "R": {
        "key": "R",
        "name": "毙除",
        "icon": "assets/abilities/briar_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ad": 0.5,
          "ap": 1.2,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>389</b> 点魔法伤害，（+50% 攻击力 + 120% 法术强度），施加 <b>1</b> 层恐惧。",
        "original": "贝蕾亚踢出她的囚枷中的血石，让被它命中的第一个英雄成为她的猎物。她随后会径直走向该目标，在抵达目标处时恐惧周围的其它敌人们，并进入一个彻底血狂的状态。她将追击她的猎物直至阵亡才罢休，获得【血莽】的助益以及额外的护甲、魔抗、生命偷取和移动速度。",
        "flavor": "贝蕾亚踢出她的囚枷中的血石，让被它命中的第一个英雄成为她的猎物"
      }
    }
  },
  "viego": {
    "id": "viego",
    "alias": "Viego",
    "name": "佛耶戈",
    "title": "破败之王",
    "region": "暗影岛",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 5,
    "tags": [
      "护盾",
      "治疗",
      "爆发"
    ],
    "blurb": "失落千年的王国之主——佛耶戈，为了让亡妻死而复生，引发了一场被后世称为“破败之咒”的魔灾，自己也不幸因此殒命。如今的佛耶戈已经变成了一个强大的幽魂，依然执着地迷恋着几百年前便已死去的王后。他号称破败之王，操纵着夺命的蚀魂夜，在符文之地上不懈地搜寻着，希望有朝一日能将她追回。无穷无尽的黑雾从他早已支离的心中涌出，扫除他面前的一切阻碍。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/viego.png",
    "splash": "assets/splash/viego.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 109,
      "mp": 10000,
      "mpLv": 0,
      "hpRegen": 7,
      "hpRegenLv": 0.7,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 57,
      "adLv": 0,
      "armor": 34,
      "armorLv": 4.6,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.658,
      "asLv": 2.75,
      "ms": 345,
      "range": 200,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "君命已决",
      "icon": "assets/passives/viego.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "倒在佛耶戈面前的敌方英雄们会变为幽魂。通过攻击一个幽魂，佛耶戈可以暂时夺取该英雄躯体的控制权，获得相当于他目标一部分最大生命值的治疗效果并获得该英雄的基础技能和装备的使用权。他会将其终极技能替换为他自己终极技能的一次免费施放。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "破败王剑",
        "icon": "assets/abilities/viego_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "hp": 0.02,
          "type": "physical"
        },
        "target": "allEnemies",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对所有敌人造成 <b>23</b> 点物理伤害，（+2% 最大生命），为自身回复 <b>83</b> 点生命。",
        "original": "佛耶戈的鬼魅之刃会在被动地在命中时造成额外的百分比当前生命值伤害攻击特效，并对近期被他用一个技能袭击过的敌人进行两次打击，同时窃取生命值。佛耶戈可以激活这个技能来向前刺出他的双手巨剑，穿刺他前方的所有敌人们。",
        "flavor": "佛耶戈可以激活这个技能来向前刺出他的双手巨剑，穿刺他前方的所有敌人们"
      },
      "W": {
        "key": "W",
        "name": "千载幽咽",
        "icon": "assets/abilities/viego_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            135,
            190,
            245,
            300
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>198</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "佛耶戈蓄力然后向前冲刺，并释放一个浓缩黑雾之球，来使命中的第一个敌人晕眩。",
        "flavor": "释放：佛耶戈向前冲刺并将已聚集的黑雾猛掷出去"
      },
      "E": {
        "key": "E",
        "name": "茫茫焦土",
        "icon": "assets/abilities/viego_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "guard",
        "shield": {
          "base": [
            50,
            60,
            70,
            80,
            90
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "为自身提供 <b>90</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "佛耶戈命令黑雾去萦绕并笼罩一块地形。佛耶戈可以如幽魂一般隐藏在黑雾中，获得【伪装】状态、移动速度和攻击速度。",
        "flavor": "佛耶戈命令黑雾去萦绕并笼罩一块地形"
      },
      "R": {
        "key": "R",
        "name": "痛贯天灵",
        "icon": "assets/abilities/viego_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            0,
            0,
            0
          ],
          "ad": 0.05,
          "hp": 0.12,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>141</b> 点物理伤害，（+5% 攻击力 + 12% 最大生命），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "佛耶戈传送到一个附近的位置并在抵达时处决一名敌方英雄，将其心脏击碎并在其周围引发一阵毁灭性的冲击波来击退其友军。",
        "flavor": "佛耶戈遗弃他当前占据的任一灵魂并传送"
      }
    }
  },
  "senna": {
    "id": "senna",
    "alias": "Senna",
    "name": "赛娜",
    "title": "涤魂圣枪",
    "region": "符文之地",
    "roles": [
      "support",
      "marksman"
    ],
    "roleName": "辅助 · 射手",
    "difficulty": 7,
    "tags": [
      "护盾",
      "治疗",
      "辅助"
    ],
    "blurb": "自幼便遭遇诅咒的赛娜，注定会被那些超自然的诡秘黑雾不断侵扰，后来她加入了神圣的“光明哨兵”教团，对黑雾发起了勇猛的反击。可惜，最后她却牺牲在战场上，灵魂则被囚禁在残忍的亡灵——锤石的灯笼中。身陷囹圄的赛娜并没有放弃希望，而是学会了利用黑雾的力量，把握机会重获新生，也因此被永远地改变了。如今的赛娜可以同时操纵黑暗和光明的力量，动用黑雾的力量来终结黑雾——圣石武器的每一发炮火，都能救赎黑雾中迷失的灵魂。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/senna.png",
    "splash": "assets/splash/senna.jpg",
    "stats": {
      "hp": 530,
      "hpLv": 89,
      "mp": 350,
      "mpLv": 45,
      "hpRegen": 3.5,
      "hpRegenLv": 0.55,
      "mpRegen": 11.5,
      "mpRegenLv": 0.7,
      "ad": 50,
      "adLv": 0,
      "armor": 25,
      "armorLv": 4,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.625,
      "asLv": 2.6,
      "ms": 330,
      "range": 600,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "赦除",
      "icon": "assets/passives/senna.png",
      "desc": "每次击杀永久获得 <b>4</b> 攻击力（本场战斗）。",
      "original": "当赛娜附近有单位死亡时，这些单位的灵魂会周期性地被黑雾所捕获。赛娜可以攻击这些灵魂来解脱他们，并吸收使他们困在死界的黑雾。黑雾会为她的圣枪提供燃料，提升她的攻击力、攻击距离和暴击几率。赛娜的圣物火炮需要更长的射击时间，造成额外伤害，并暂时为她提供她目标的一部分移动速度。",
      "mods": {
        "crit": 15,
        "critDmg": 10,
        "ms": 15,
        "asPct": 8,
        "adPerKill": 4
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "黑暗洞灭",
        "icon": "assets/abilities/senna_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          80,
          90,
          100,
          110
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            60,
            90,
            120,
            150
          ],
          "ad": 0.4,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            55,
            70,
            85,
            100
          ],
          "ad": 0.4,
          "ap": 0.6,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>90</b> 点物理伤害，（+40% 攻击力），为生命最低的友军回复 <b>104</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "赛娜从她的圣物火炮的双生炮管中射出一道光影相生之芒来洞穿一个目标，治疗友军并伤害敌人。",
        "flavor": "给友方英雄回复@TotalHeal@生命值"
      },
      "W": {
        "key": "W",
        "name": "无尽厮守",
        "icon": "assets/abilities/senna_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            115,
            160,
            205,
            250
          ],
          "ad": 0.7,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>189</b> 点物理伤害，（+70% 攻击力），施加 <b>1</b> 层定身。",
        "original": "赛娜向前发射一道黑雾。如果它命中了一名敌人，它就会饥渴地纠缠住该敌人，在短暂的延迟后对该敌人及其附近的单位造成禁锢效果。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "黑雾咒附",
        "icon": "assets/abilities/senna_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "guard",
        "shield": {
          "base": [
            50,
            60,
            70,
            80,
            90
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "为自身提供 <b>90</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "赛娜将她存在武器内的黑雾抽出，在她四周形成一团风暴，然后投身于黑暗并变成幽魂。进入黑雾区域的友军会变成伪装状态，并且在被黑雾笼罩时也会呈现出幽灵的外观。幽魂会获得移动速度提升，无法被选中，并且隐藏自身的身份。",
        "flavor": "幽魂会获得移动速度提升，无法被选中，并且隐藏自身的身份"
      },
      "R": {
        "key": "R",
        "name": "暗影燎原",
        "icon": "assets/abilities/senna_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            250,
            400,
            550
          ],
          "ad": 1.15,
          "ap": 0.7,
          "type": "physical"
        },
        "target": "enemy",
        "shield": {
          "base": [
            120,
            160,
            200
          ],
          "ap": 0.5,
          "target": "lowestAlly"
        },
        "desc": "对目标造成 <b>591</b> 点物理伤害，（+115% 攻击力 + 70% 法术强度），为生命最低的友军提供 <b>243</b> 点护盾。",
        "original": "赛娜召唤陨落哨兵们的圣石，将她的圣物火炮拆分成一座光与影的神圣阵列。她随后会发射一道不限距离的光束，来为命中的友军提供护盾，并对中心区域内的敌人造成伤害。",
        "flavor": "赛娜召唤陨落哨兵们的圣石，将她的圣物火炮拆分成一座光与影的神圣阵列"
      }
    }
  },
  "lucian": {
    "id": "lucian",
    "alias": "Lucian",
    "name": "卢锡安",
    "title": "圣枪游侠",
    "region": "符文之地",
    "roles": [
      "marksman",
      "assassin"
    ],
    "roleName": "射手 · 刺客",
    "difficulty": 6,
    "tags": [
      "护盾",
      "爆发"
    ],
    "blurb": "卢锡安是一名光明哨兵，他使用一对圣物手枪，冷酷无情地追猎世上的亡魂怨灵，誓将它们铲除殆尽。当亡灵锤石夺走他妻子的生命后，卢锡安便踏上了复仇之路。即便如今他的妻子已重获新生，卢锡安的怒火也依然没有平息。铁血又固执的卢锡安将不惜一切代价，对抗黑雾中那些亡故已久的怨灵，保护生者不受侵害。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/lucian.png",
    "splash": "assets/splash/lucian.jpg",
    "stats": {
      "hp": 641,
      "hpLv": 100,
      "mp": 320,
      "mpLv": 43,
      "hpRegen": 3.75,
      "hpRegenLv": 0.65,
      "mpRegen": 7,
      "mpRegenLv": 0.8,
      "ad": 60,
      "adLv": 0,
      "armor": 28,
      "armorLv": 4.2,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.638,
      "asLv": 2.5,
      "ms": 335,
      "range": 500,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "圣光银弹",
      "icon": "assets/passives/lucian.png",
      "desc": "每回合开始为生命最低的友军提供护盾；每次普通攻击回复 <b>12</b> 点生命。",
      "original": "每使用一个技能时，卢锡安的下次普通攻击都会连射2次。当卢锡安从另一位友军处获得治疗或护盾、或者有一名附近的敌方英雄被定身时，他的下2次普通攻击造成额外魔法伤害。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 21,
              "target": "lowestAlly"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "透体圣光",
        "icon": "assets/abilities/lucian_Q.png",
        "cost": 48,
        "manaCosts": [
          48,
          56,
          64,
          72,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            85,
            115,
            145,
            175,
            205
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>218</b> 点物理伤害，（+60% 攻击力）。",
        "original": "卢锡安射出一束穿透性的圣光穿过他的目标。",
        "flavor": "卢锡安射出一束穿透性的圣光穿过他的目标"
      },
      "W": {
        "key": "W",
        "name": "热诚烈弹",
        "icon": "assets/abilities/lucian_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            110,
            145,
            180,
            215
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>184</b> 点魔法伤害，（+90% 法术强度）。",
        "original": "卢锡安发射一个会呈星形爆炸的飞弹，标记并暂时显形敌人。在卢锡安攻击被标记的敌人时，会获得移动速度加成。",
        "flavor": "卢锡安发射一个会呈星形爆炸的飞弹，标记并暂时显形敌人"
      },
      "E": {
        "key": "E",
        "name": "冷酷追击",
        "icon": "assets/abilities/lucian_E.png",
        "cost": 32,
        "manaCosts": [
          32,
          24,
          16,
          8,
          0
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            50,
            60,
            70,
            80
          ],
          "target": "self"
        },
        "desc": "为自身提供 <b>81</b> 点护盾。",
        "original": "卢锡安冲刺一小段距离。【圣光银弹】的攻击会减少【冷酷追击】的冷却时间。",
        "flavor": "【圣光银弹】的攻击会减少【冷酷追击】的冷却时间"
      },
      "R": {
        "key": "R",
        "name": "圣枪洗礼",
        "icon": "assets/abilities/lucian_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            272,
            543,
            815
          ],
          "ad": 1.481,
          "ap": 1.317,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>721</b> 点物理伤害，（+148% 攻击力 + 132% 法术强度）。",
        "original": "卢锡安的武器释放出大量的子弹。",
        "flavor": "卢锡安的武器释放出大量的子弹"
      }
    }
  },
  "zed": {
    "id": "zed",
    "alias": "Zed",
    "name": "劫",
    "title": "影流之主",
    "region": "艾欧尼亚",
    "roles": [
      "assassin"
    ],
    "roleName": "刺客",
    "difficulty": 7,
    "tags": [
      "治疗",
      "爆发"
    ],
    "blurb": "作为影流教派的领袖，劫已彻底抛弃了仁慈与怜悯。他创立影流的目的，是将艾欧尼亚的魔法和传统武术融于实战之中，以驱逐诺克萨斯侵略者。在战争中，绝望指引他开启了神秘的暗影形态——这是一种恶灵魔法，虽然强大，但非常危险，且容易被腐化之力侵蚀。劫已完全掌握了这种禁忌之术，他用它来摧毁自己眼中的威胁、维护自己的国家以及自己的教派。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/zed.png",
    "splash": "assets/splash/zed.jpg",
    "stats": {
      "hp": 654,
      "hpLv": 99,
      "mp": 200,
      "mpLv": 0,
      "hpRegen": 7,
      "hpRegenLv": 0.65,
      "mpRegen": 50,
      "mpRegenLv": 0,
      "ad": 63,
      "adLv": 0,
      "armor": 32,
      "armorLv": 4.7,
      "mr": 29,
      "mrLv": 2.05,
      "as": 0.651,
      "asLv": 3.3,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "影忍法！灭魂劫",
      "icon": "assets/passives/zed.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "劫的普通攻击会对低生命值的目标造成额外魔法伤害。这个特效在数秒内只能对相同的敌方英雄生效一次。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "影奥义！诸刃",
        "icon": "assets/abilities/zed_Q.png",
        "cost": 75,
        "manaCosts": [
          75,
          70,
          65,
          60,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>257</b> 点物理伤害，（+100% 攻击力）。",
        "original": "劫和他的影分身一起将他们的手里剑向前方掷出。每支手里剑都会对命中的每个敌人造成伤害。",
        "flavor": "劫和他的影分身一起将他们的手里剑向前方掷出"
      },
      "W": {
        "key": "W",
        "name": "影奥义！分身",
        "icon": "assets/abilities/zed_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          35,
          30,
          25,
          20
        ],
        "type": "guard",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "为自身回复 <b>83</b> 点生命。",
        "original": "被动：当劫和他的影分身用相同技能击中一名敌方英雄时，劫会回复能量。每次施放技能只会回复一次能量。主动：劫的影分身向前突进，并在一个地方维持若干秒。再次激活此技能会让劫与这个影分身互换位置。",
        "flavor": "被动：当劫和他的影分身用相同技能击中一名敌方英雄时，劫会回复能量"
      },
      "E": {
        "key": "E",
        "name": "影奥义！鬼斩",
        "icon": "assets/abilities/zed_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            95,
            120,
            145,
            170
          ],
          "ad": 0.8,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>217</b> 点物理伤害，（+80% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "劫和他的影分身进行斩击，对附近的敌人造成伤害。被一个影分身的斩击命中的敌人们会被减速。",
        "flavor": "劫和他的影分身进行斩击，对附近的敌人造成伤害"
      },
      "R": {
        "key": "R",
        "name": "禁奥义！瞬狱影杀阵",
        "icon": "assets/abilities/zed_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            0,
            0,
            0
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>113</b> 点物理伤害，（+100% 攻击力）。",
        "original": "劫变为不可被选取状态并突进至一名敌方英雄，同时为目标施加死亡印记。在3秒后，印记将会爆炸，同时造成额外伤害，劫在印记激活期间造成的伤害越多，则此额外伤害越高。如果该英雄死于此技能期间，那么劫可以获得该英雄的一部分攻击力。",
        "flavor": "劫变为不可被选取状态并突进至一名敌方英雄，同时为目标施加死亡印记"
      }
    }
  },
  "kled": {
    "id": "kled",
    "alias": "Kled",
    "name": "克烈",
    "title": "暴怒骑士",
    "region": "诺克萨斯",
    "roles": [
      "fighter"
    ],
    "roleName": "战士",
    "difficulty": 7,
    "tags": [
      "多段",
      "护盾",
      "治疗"
    ],
    "blurb": "无畏而且无赖的约德尔人克烈是诺克萨斯的意志化身、帝国士兵的仰慕偶像、长官眼里的定时炸弹、贵族鄙夷的送死小卒。很多军士都说，克烈参与了有史以来军团所挑起的每一场征战，“获得”了军中的每一份头衔，而且从来没有却步于任何一次战斗。虽然传闻总是不可全信，但至少有一件事毋庸置疑：只要克烈骑着胆小的斯嘎尔冲进战场，他的战斗便是为了保住所拥有的一切……或是抢走他想要的一切。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/kled.png",
    "splash": "assets/splash/kled.jpg",
    "stats": {
      "hp": 410,
      "hpLv": 84,
      "mp": 100,
      "mpLv": 0,
      "hpRegen": 6,
      "hpRegenLv": 0.75,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 65,
      "adLv": 0,
      "armor": 35,
      "armorLv": 5.2,
      "mr": 28,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 3.5,
      "ms": 345,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "怯战蜥蜴斯嘎尔",
      "icon": "assets/passives/kled.png",
      "desc": "每次普通攻击回复 <b>9</b> 点生命。",
      "original": "克烈的可靠坐骑——斯嘎尔——会为他承受伤害。当斯嘎尔的生命值耗尽时，会导致克烈进入非骑乘状态。额外生命值属性只会施加给斯嘎尔。在非骑乘状态下时，克烈会更换若干技能并对英雄造成较少伤害。克烈可通过与敌人作战来回复斯嘎尔的勇气。在勇气到达满值时，克烈会骑着拥有部分生命值的斯嘎尔重回骑乘状态。",
      "mods": {
        "healOnAttack": 9
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "飞索捕熊器",
        "icon": "assets/abilities/kled_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            55,
            80,
            105,
            130
          ],
          "ad": 0.65,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>130</b> 点物理伤害，（+65% 攻击力），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "克烈投掷一个捕熊器，钩住一个敌人并造成伤害。如果短时间内牵引没有被打破，那么目标会受到额外物理伤害并被拽向克烈。当处于非骑乘状态下时，这个技能会被替换为【随身手枪】——一个远程枪击技能，可将克烈击退并回复勇气值。",
        "flavor": "克烈投掷一个捕熊器，钩住一个敌人并造成伤害"
      },
      "W": {
        "key": "W",
        "name": "暴烈秉性",
        "icon": "assets/abilities/kled_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            30,
            40,
            50,
            60
          ],
          "ad": 0.045,
          "type": "physical",
          "hits": 4
        },
        "target": "enemy",
        "desc": "对目标造成 <b>41</b> 点物理伤害，共 <b>4</b> 段，（+5% 攻击力）。",
        "original": "克烈获得持续4次攻击的巨幅攻速加成。第四次攻击会造成更多伤害。",
        "flavor": "克烈获得持续4次攻击的巨幅攻速加成"
      },
      "E": {
        "key": "E",
        "name": "比武",
        "icon": "assets/abilities/kled_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            35,
            60,
            85,
            110,
            135
          ],
          "ad": 0.65,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>139</b> 点物理伤害，（+65% 攻击力）。",
        "original": "克烈发起突进，造成物理伤害并短暂获得爆发性移速加成。克烈可以再次施放这个技能来回身突进，穿过初始目标，同时造成等额伤害。",
        "flavor": "克烈发起突进，造成物理伤害并短暂获得爆发性移速加成"
      },
      "R": {
        "key": "R",
        "name": "冲啊——！！",
        "icon": "assets/abilities/kled_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            0,
            0,
            0
          ],
          "ad": 0.04,
          "hp": 0.04,
          "type": "physical"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            45,
            45
          ],
          "ad": 0.3,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>34</b> 点物理伤害，（+4% 攻击力 + 4% 最大生命），为生命最低的友军提供 <b>81</b> 点护盾，施加 <b>1</b> 层晕眩。",
        "original": "克烈和斯嘎尔朝着一个位置发起冲锋，同时在身后留下一条提供加速效果的轨迹，并为自己构建一个护盾。斯嘎尔会在遭遇首个敌方英雄时将其锁定并发起撞击。",
        "flavor": "斯嘎尔会在遭遇首个敌方英雄时将其锁定并发起撞击"
      }
    }
  },
  "ekko": {
    "id": "ekko",
    "alias": "Ekko",
    "name": "艾克",
    "title": "时间刺客",
    "region": "祖安",
    "roles": [
      "assassin",
      "mage"
    ],
    "roleName": "刺客 · 法师",
    "difficulty": 8,
    "tags": [
      "护盾",
      "治疗",
      "法术",
      "爆发"
    ],
    "blurb": "艾克是一名来自祖安街头的奇才。他可以操纵时间，将任何处境扭转为对自己有利的局面。通过使用自己的发明——Z型驱动——他可以探索现实的其它平行分支，创造最完美的条件，将旁观者眼里的不可能之举变为可能，一击即中，屡试不爽。尽管艾克酷爱这种自由，但只要他在意的人身陷危险，他和野火帮一定会不顾一切地去保护他们。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ekko.png",
    "splash": "assets/splash/ekko.jpg",
    "stats": {
      "hp": 655,
      "hpLv": 99,
      "mp": 280,
      "mpLv": 70,
      "hpRegen": 9,
      "hpRegenLv": 0.9,
      "mpRegen": 7,
      "mpRegenLv": 0.8,
      "ad": 58,
      "adLv": 0,
      "armor": 32,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.688,
      "asLv": 3.3,
      "ms": 340,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "Z型驱动共振",
      "icon": "assets/passives/ekko.png",
      "desc": "攻击速度 <b>+8%</b>；每打出第 <b>3</b> 张牌获得护盾与能量。",
      "original": "每当艾克对相同目标施放第三次普攻或伤害性技能时，都会造成额外魔法伤害，并且如果目标是英雄，那么艾克还会获得爆发性的移动速度加成。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "self"
            },
            {
              "type": "energy",
              "amount": 1
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "时间卷曲器",
        "icon": "assets/abilities/ekko_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          50,
          60,
          70,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            95,
            110,
            125,
            140
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>160</b> 点魔法伤害，（+30% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "艾克扔出一个时光手雷，这个手雷会在命中一个敌方英雄后扩展为一个时间扭曲的力场，对场内的所有敌方单位造成伤害和减速效果。然后它会在短暂的延迟后返回到艾克手上，返回途中会对沿途的敌人造成伤害。",
        "flavor": "然后它会在短暂的延迟后返回到艾克手上，返回途中会对沿途的敌人造成伤害"
      },
      "W": {
        "key": "W",
        "name": "时光交错",
        "icon": "assets/abilities/ekko_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          35,
          40,
          45,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            100,
            120,
            140,
            160,
            180
          ],
          "ap": 1.5,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>153</b> 点魔法伤害，（+50% 法术强度），为自身提供 <b>261</b> 点护盾，施加 <b>1</b> 层晕眩。",
        "original": "艾克的普攻对低生命值的敌人造成额外魔法伤害。他可以施放【时光交错】来分离这条时间线，制造一个不稳定的异常时间点，这个时间点会在数秒后对范围内的敌人造成减速效果。如果艾克进入了这个异常时间点，那么他会获得护盾并让范围内的敌人因悬浮在时间中而陷入晕眩状态。",
        "flavor": "艾克的普攻对低生命值的敌人造成额外魔法伤害"
      },
      "E": {
        "key": "E",
        "name": "相位俯冲",
        "icon": "assets/abilities/ekko_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>112</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "艾克在为Z型驱动充能的同时灵巧地滚动。他的下次攻击将造成魔法伤害并扭曲时间，并让他传送到他的攻击目标旁。",
        "flavor": "艾克在为Z型驱动充能的同时灵巧地滚动"
      },
      "R": {
        "key": "R",
        "name": "时空断裂",
        "icon": "assets/abilities/ekko_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            350,
            500
          ],
          "ap": 1.6,
          "type": "magic"
        },
        "target": "allEnemies",
        "heal": {
          "base": [
            100,
            150,
            200
          ],
          "ap": 0.6,
          "hp": 0.03,
          "target": "self"
        },
        "desc": "回复本场战斗已损失生命的 <b>35%</b>，并对所有敌人造成 <b>150</b> 点魔法伤害。",
        "original": "时空断裂：回到过去，回复生命并对周围敌人造成伤害。",
        "flavor": "艾克打破他的时间线，变得不可被选取并回溯到一个更加有利的时间点上",
        "special": "ekko_rewind"
      }
    }
  },
  "qiyana": {
    "id": "qiyana",
    "alias": "Qiyana",
    "name": "奇亚娜",
    "title": "元素女皇",
    "region": "以绪塔尔",
    "roles": [
      "assassin"
    ],
    "roleName": "刺客",
    "difficulty": 8,
    "tags": [
      "爆发"
    ],
    "blurb": "在丛林都市以绪奥肯中，奇亚娜谋划着自己荣登育恩塔尔塔座的无情之路。作为父母的末位继承人，她以前无古人的元素魔法技艺，傲视所有挡在面前的人。这片大地服从着奇亚娜的每一道指令，她认为自己是以绪奥肯历史上最伟大的元素使——就凭这点，她理应执掌的不仅是一座城邦，而是一个帝国。",
    "quote": "",
    "color": "#a6e38a",
    "color2": "#2f5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/qiyana.png",
    "splash": "assets/splash/qiyana.jpg",
    "stats": {
      "hp": 590,
      "hpLv": 115,
      "mp": 375,
      "mpLv": 60,
      "hpRegen": 8,
      "hpRegenLv": 0.9,
      "mpRegen": 8,
      "mpRegenLv": 0.7,
      "ad": 64,
      "adLv": 0,
      "armor": 31,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.688,
      "asLv": 2.1,
      "ms": 335,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "凌人贵气",
      "icon": "assets/passives/qiyana.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "奇亚娜对每名敌人发起的第一次普攻或技能会造成额外伤害。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "元素之怒 / 以绪塔尔之锋",
        "icon": "assets/abilities/qiyana_Q.png",
        "cost": 35,
        "manaCosts": [
          35,
          35,
          35,
          35,
          35
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>212</b> 点物理伤害，（+90% 攻击力），施加 <b>1</b> 层定身。",
        "original": "奇亚娜挥舞她的武器，造成伤害和基于她元素的额外效果。",
        "flavor": "奇亚娜挥舞她的武器，造成伤害和基于她元素的额外效果"
      },
      "W": {
        "key": "W",
        "name": "方圆塑令",
        "icon": "assets/abilities/qiyana_W.png",
        "cost": 25,
        "manaCosts": [
          25,
          30,
          35,
          40,
          45
        ],
        "type": "attack",
        "dmg": {
          "base": [
            8,
            16,
            24,
            32,
            40
          ],
          "ad": 0.2,
          "ap": 0.45,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>62</b> 点魔法伤害，（+20% 攻击力 + 45% 法术强度），回复 <b>1</b> 点能量。",
        "original": "奇亚娜突进到一个位置并用一种元素为她的武器附魔。当武器有附魔时，她的攻击和技能会造成额外伤害。",
        "flavor": "奇亚娜突进到一个位置并用一种元素为她的武器附魔"
      },
      "E": {
        "key": "E",
        "name": "天纵之勇",
        "icon": "assets/abilities/qiyana_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            90,
            130,
            170,
            210
          ],
          "ad": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>148</b> 点物理伤害，（+50% 攻击力）。",
        "original": "奇亚娜突进至一名敌人处，并对其造成伤害。",
        "flavor": "奇亚娜突进至一名敌人处，并对其造成伤害"
      },
      "R": {
        "key": "R",
        "name": "惊才绝景",
        "icon": "assets/abilities/qiyana_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            200,
            300
          ],
          "ad": 1.25,
          "hp": 0.1,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>430</b> 点物理伤害，（+125% 攻击力 + 10% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "奇亚娜发出一道冲击波来引爆沿途命中的任何元素，对元素附近的敌人造成伤害和晕眩效果。",
        "flavor": "奇亚娜放出一道冲击波来击退敌人们并在它命中墙体时爆炸"
      }
    }
  },
  "vi": {
    "id": "vi",
    "alias": "Vi",
    "name": "蔚",
    "title": "皮城执法官",
    "region": "皮尔特沃夫",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 4,
    "tags": [
      "多段",
      "护盾",
      "爆发"
    ],
    "blurb": "在祖安的穷街陋巷长大的蔚，性格急躁、脾气火爆、凶神恶煞，对权威满心不屑。年少时，她常在上城惹是生非，也曾受过不公待遇，被关在静水监狱很长一段时间，这也造就了她机敏的性格和高超的生存本领。如今的她已经加入了皮城执法官的行列，从当初的破坏分子变成了和平维护者。无论是铜墙铁壁还是敌人，她手上那副强大的海克斯科技拳套都可以轻易将之击破。",
    "quote": "",
    "color": "#8fd4ff",
    "color2": "#2b566d",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/vi.png",
    "splash": "assets/splash/vi.jpg",
    "stats": {
      "hp": 655,
      "hpLv": 105,
      "mp": 295,
      "mpLv": 65,
      "hpRegen": 10,
      "hpRegenLv": 1,
      "mpRegen": 8,
      "mpRegenLv": 0.65,
      "ad": 61,
      "adLv": 0,
      "armor": 30,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.644,
      "asLv": 2,
      "ms": 340,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "爆裂护盾",
      "icon": "assets/passives/vi.png",
      "desc": "战斗开始时获得 <b>46</b> 点护盾。",
      "original": "蔚持续为护盾充能。护盾会在蔚的技能命中一名敌人后激活。",
      "mods": {
        "startShield": 46
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "强能冲拳",
        "icon": "assets/abilities/vi_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            45,
            70,
            95,
            120,
            145
          ],
          "ad": 0.8,
          "type": "physical"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 2,
            "target": "allEnemies"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>169</b> 点物理伤害，（+80% 攻击力），施加 <b>2</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "蔚对她的拳套进行充能，并且释放一记粉碎性的勾拳，同时带着她前冲。被她命中的敌人会被击退，同时会被施加一层爆弹重拳的效果。",
        "flavor": "蔚对她的拳套进行充能，并且释放一记粉碎性的勾拳，同时带着她前冲"
      },
      "W": {
        "key": "W",
        "name": "爆弹重拳",
        "icon": "assets/abilities/vi_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.029,
          "hp": 0.04,
          "type": "physical",
          "hits": 3
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "desc": "对目标造成 <b>50</b> 点物理伤害，共 <b>3</b> 段，（+3% 攻击力 + 4% 最大生命），为自身提供 <b>95</b> 点护盾。",
        "original": "蔚的出拳会打破她对手的护甲，造成额外伤害并为她提供额外攻击速度。",
        "flavor": "蔚的出拳会打破她对手的护甲，造成额外伤害并为她提供额外攻击速度"
      },
      "E": {
        "key": "E",
        "name": "透体之劲",
        "icon": "assets/abilities/vi_E.png",
        "cost": 26,
        "manaCosts": [
          26,
          32,
          38,
          44,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            15,
            30,
            45,
            60
          ],
          "ad": 1.2,
          "ap": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>186</b> 点物理伤害，（+120% 攻击力 + 100% 法术强度）。",
        "original": "蔚的下次攻击会爆裂，并透过她的目标，对目标身后的敌人造成伤害。",
        "flavor": "蔚的下次攻击会爆裂，并透过她的目标，对目标身后的敌人造成伤害"
      },
      "R": {
        "key": "R",
        "name": "天霸横空烈轰",
        "icon": "assets/abilities/vi_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            275,
            400
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>369</b> 点物理伤害，（+90% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "蔚撞向一名敌人，将途中的人击退到两边。当她接触到目标时，她会将目标击飞到空中，然后跳上去，将目标轰到地面上。",
        "flavor": "蔚撞向一名敌人，将途中的人击退到两边"
      }
    }
  },
  "aatrox": {
    "id": "aatrox",
    "alias": "Aatrox",
    "name": "亚托克斯",
    "title": "暗裔剑魔",
    "region": "符文之地",
    "roles": [
      "fighter"
    ],
    "roleName": "战士",
    "difficulty": 4,
    "tags": [
      "多段",
      "控制",
      "治疗"
    ],
    "blurb": "亚托克斯和他的同胞曾是为恕瑞玛对抗虚空的守护者一族。曾经满载荣誉的他们，却成了符文之地上更大的威胁，最后被人类设下的圈套所击败。在被囚禁数个世纪后，亚托克斯率先找到了重获自由的方法：他的精魂被封印在了那把神奇武器之中，而那些妄图挥舞它的愚昧之徒都会被他腐蚀、侵占。如今，他凭借偷来的身躯，以一种近似他曾经形态的凶残外表行走于符文之地，寻求着一次毁天灭地、迟来许久的复仇。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/aatrox.png",
    "splash": "assets/splash/aatrox.jpg",
    "stats": {
      "hp": 650,
      "hpLv": 114,
      "mp": 0,
      "mpLv": 0,
      "hpRegen": 3,
      "hpRegenLv": 0.5,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 60,
      "adLv": 0,
      "armor": 38,
      "armorLv": 4.8,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.651,
      "asLv": 2.5,
      "ms": 345,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "赐死剑气",
      "icon": "assets/passives/aatrox.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "每过一段时间，亚托克斯的下次普攻会造成额外魔法伤害，并治疗亚托克斯，治疗量基于目标的最大生命值。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "暗裔利刃",
        "icon": "assets/abilities/aatrox_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "control",
        "dmg": {
          "base": [
            10,
            25,
            40,
            55,
            70
          ],
          "ad": 0.6,
          "type": "physical",
          "hits": 2
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>83</b> 点物理伤害，共 <b>2</b> 段，（+60% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "亚托克斯向下猛砸他的巨剑，并造成物理伤害。他可以挥击三次，每次都有一个不同的范围效果。",
        "flavor": "亚托克斯向下猛砸他的巨剑，并造成物理伤害"
      },
      "W": {
        "key": "W",
        "name": "恶火束链",
        "icon": "assets/abilities/aatrox_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            30,
            40,
            50,
            60,
            70
          ],
          "ad": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>97</b> 点魔法伤害，（+40% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "亚托克斯猛砸地面，对命中的第一个敌人造成伤害。英雄和大型野怪需要快速离开被影响的区域，否则就会被拖拽到中心并再次受到伤害。",
        "flavor": "亚托克斯猛砸地面，对命中的第一个敌人造成伤害"
      },
      "E": {
        "key": "E",
        "name": "暗影冲决",
        "icon": "assets/abilities/aatrox_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>173</b> 点物理伤害，（+60% 攻击力），为自身回复 <b>83</b> 点生命。",
        "original": "被动效果：亚托克斯会在对敌方英雄造成伤害时治疗自身。主动效果：他会朝一个方向突进。",
        "flavor": "被动效果：亚托克斯会在对敌方英雄造成伤害时治疗自身"
      },
      "R": {
        "key": "R",
        "name": "大灭",
        "icon": "assets/abilities/aatrox_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "heal": {
          "base": [
            40,
            40,
            50
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "fear",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层恐惧，抽 <b>1</b> 张牌。",
        "original": "亚托克斯现出他的恶魔形态，恐惧附近的敌方小兵，并获得攻击力、治疗效果提升、以及移动速度。如果他参与了一次击杀，这个效果就会延长。",
        "flavor": "如果他参与了一次击杀，这个效果就会延长"
      }
    }
  },
  "nami": {
    "id": "nami",
    "alias": "Nami",
    "name": "娜美",
    "title": "唤潮鲛姬",
    "region": "符文之地",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 5,
    "tags": [
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "娜美是一名强大年轻的瓦斯塔亚海族。当鲛人族与巨神族自古订立的契约被打破，她是第一个离开海洋、踏上陆地的人。她别无选择，只能挺身而出担此重任，完成神圣的仪式以确保族人的安全。在这崭新时代的混乱浪潮中，娜美以无比的决心和无畏的斗志面对未知的明天，用手中的唤潮者之杖召唤来自海洋的力量。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/nami.png",
    "splash": "assets/splash/nami.jpg",
    "stats": {
      "hp": 560,
      "hpLv": 88,
      "mp": 365,
      "mpLv": 43,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 11.5,
      "mpRegenLv": 0.4,
      "ad": 54,
      "adLv": 0,
      "armor": 29,
      "armorLv": 5.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.644,
      "asLv": 2.61,
      "ms": 335,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "踏浪之行",
      "icon": "assets/passives/nami.png",
      "desc": "攻击速度 <b>+8%</b>。",
      "original": "每当娜美的技能命中友方英雄时，他们都会暂时获得移动速度加成。",
      "mods": {
        "ms": 15,
        "asPct": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "碧波之牢",
        "icon": "assets/abilities/nami_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            90,
            145,
            200,
            255,
            310
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>189</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "朝着目标区域放出一个泡泡，对命中的所有敌人造成伤害和晕眩效果。",
        "flavor": "朝着目标区域放出一个泡泡，对命中的所有敌人造成伤害和晕眩效果"
      },
      "W": {
        "key": "W",
        "name": "冲击之潮",
        "icon": "assets/abilities/nami_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            95,
            130,
            165,
            200
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            55,
            80,
            105,
            130,
            155
          ],
          "ap": 0.4,
          "target": "lowestAlly"
        },
        "desc": "对目标造成 <b>135</b> 点魔法伤害，（+50% 法术强度），为生命最低的友军回复 <b>121</b> 点生命。",
        "original": "释放一股在友方英雄和敌方英雄之间交替流动的水流，治疗友军并伤害敌军。",
        "flavor": "释放一股在友方英雄和敌方英雄之间交替流动的水流，治疗友军并伤害敌军"
      },
      "E": {
        "key": "E",
        "name": "唤潮之佑",
        "icon": "assets/abilities/nami_E.png",
        "cost": 55,
        "manaCosts": [
          55,
          60,
          65,
          70,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>140</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "短时间里强化一个友军英雄。友军的普通攻击和技能会对其目标造成额外伤害和减速效果。",
        "flavor": "短时间里强化一个友军英雄"
      },
      "R": {
        "key": "R",
        "name": "怒涛之啸",
        "icon": "assets/abilities/nami_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>302</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "召唤一阵巨大的怒涛，击飞、减速并伤害沿途的所有敌人。被怒涛命中的友方英雄会获得【踏浪之行】的双倍加速效果。",
        "flavor": "召唤一阵巨大的怒涛，击飞、减速并伤害沿途的所有敌人"
      }
    }
  },
  "azir": {
    "id": "azir",
    "alias": "Azir",
    "name": "阿兹尔",
    "title": "沙漠皇帝",
    "region": "恕瑞玛",
    "roles": [
      "mage",
      "marksman"
    ],
    "roleName": "法师 · 射手",
    "difficulty": 9,
    "tags": [
      "护盾",
      "法术"
    ],
    "blurb": "阿兹尔是上古时期恕瑞玛的一位凡人皇帝，一位站在不朽神话巅峰的自豪之人。但他的狂妄引来了旁人的背叛，在最伟大胜利降临的那一刻将他杀害。而现在，数千年后，他重获新生并成为了力量无边的飞升者。阿兹尔的城市已经从黄沙之下崛起，他要让恕瑞玛恢复曾经的荣光。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/azir.png",
    "splash": "assets/splash/azir.jpg",
    "stats": {
      "hp": 575,
      "hpLv": 108,
      "mp": 320,
      "mpLv": 50,
      "hpRegen": 7,
      "hpRegenLv": 0.75,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 56,
      "adLv": 0,
      "armor": 25,
      "armorLv": 5,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 5,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "恕瑞玛的传承",
      "icon": "assets/passives/azir.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "阿兹尔可以从友方或敌方防御塔的废墟中召唤太阳圆盘。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "狂沙猛攻",
        "icon": "assets/abilities/azir_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          80,
          90,
          100,
          110
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            80,
            100,
            120,
            140
          ],
          "ap": 0.35,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>127</b> 点魔法伤害，（+35% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "阿兹尔把所有黄沙士兵派往一个地点。黄沙士兵会对沿途的所有敌人造成魔法伤害，并施加持续1秒的减速效果。",
        "flavor": "阿兹尔把所有黄沙士兵派往一个地点"
      },
      "W": {
        "key": "W",
        "name": "沙兵现身",
        "icon": "assets/abilities/azir_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          35,
          30,
          25,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            3,
            5,
            8,
            11
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>22</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "阿兹尔召唤一个黄沙士兵来为他攻击附近的敌方单位。如果敌方单位在士兵的攻击距离内，那么士兵会代替阿兹尔进行普攻。士兵的攻击会对一条直线上的敌人造成魔法伤害。",
        "flavor": "阿兹尔召唤一个黄沙士兵来为他攻击附近的敌方单位"
      },
      "E": {
        "key": "E",
        "name": "流沙移形",
        "icon": "assets/abilities/azir_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            100,
            140,
            180,
            220
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            70,
            110,
            150,
            190,
            230
          ],
          "ap": 0.6,
          "target": "self"
        },
        "desc": "对目标造成 <b>130</b> 点魔法伤害，（+40% 法术强度），为自身提供 <b>158</b> 点护盾。",
        "original": "阿兹尔暂时套上一层护盾并冲向他的一个黄沙士兵，伤害敌人。如果他命中了一位敌方英雄，那么他就会准备好一个新的黄沙士兵并中断他的位移。",
        "flavor": "阿兹尔暂时套上一层护盾并冲向他的一个黄沙士兵，伤害敌人"
      },
      "R": {
        "key": "R",
        "name": "禁军之墙",
        "icon": "assets/abilities/azir_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            400,
            600
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>401</b> 点魔法伤害，（+75% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "阿兹尔召唤一道由禁军组成的人墙向前冲锋，对敌人造成伤害和击退效果。",
        "flavor": "阿兹尔召唤一道由禁军组成的人墙向前冲锋，对敌人造成伤害和击退效果"
      }
    }
  },
  "yuumi": {
    "id": "yuumi",
    "alias": "Yuumi",
    "name": "悠米",
    "title": "魔法猫咪",
    "region": "班德尔城",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 2,
    "tags": [
      "控制",
      "护盾",
      "治疗",
      "法术"
    ],
    "blurb": "作为一只来自班德尔城的魔法猫咪，悠米曾是一名约德尔魔女的守护灵，她的主人名叫诺拉。而当主人神秘消失以后，悠米就成为了《门扉魔典》的守护者，这是诺拉留下的一本有灵性的书，他们一起穿越书页中的传送门，共同寻找诺拉。渴望被宠爱的悠米在她的旅途中寻找着友善的同伴，为同伴们提供闪光护盾和坚决意志作为保护。虽然魔典竭尽全力让她把注意力留在最初的任务上，但悠米经常会被世俗的安逸所吸引，比如打盹和吃鱼。但安逸过后，她总是会回归自己的任务，找寻自己的朋友。",
    "quote": "",
    "color": "#ffb3d4",
    "color2": "#6a3352",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/yuumi.png",
    "splash": "assets/splash/yuumi.jpg",
    "stats": {
      "hp": 500,
      "hpLv": 69,
      "mp": 440,
      "mpLv": 45,
      "hpRegen": 5,
      "hpRegenLv": 0.55,
      "mpRegen": 10,
      "mpRegenLv": 0.4,
      "ad": 49,
      "adLv": 0,
      "armor": 25,
      "armorLv": 4.2,
      "mr": 25,
      "mrLv": 1.1,
      "as": 0.625,
      "asLv": 1,
      "ms": 330,
      "range": 425,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "猫的博爱",
      "icon": "assets/passives/yuumi.png",
      "desc": "每次普通攻击回复 <b>10</b> 点生命。",
      "original": "周期性地，当悠米用一个攻击或技能击中一个英雄时，她会为自身和她要附身的下一个友方英雄回复生命值。在附身于友方英雄时，悠米会与她的友方英雄们生成一个特殊羁绊。在附身于拥有最强羁绊的那名友方英雄时，悠米的各个技能会获得强化。",
      "mods": {
        "healOnAttack": 10
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "摸鱼飞弹",
        "icon": "assets/abilities/yuumi_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            95,
            130,
            165,
            200
          ],
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>119</b> 点魔法伤害，（+20% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "悠米发射一道飞弹，对命中的首个单位造成伤害和减速效果。如果它在到达目标之前至少飞行了1.35秒，那么还会造成额外伤害和强化减速效果。在附身于她的挚友身上时，将总造成强化减速效果并且为她的挚友提供额外附加伤害。在附身状态时，飞弹可以通过你的指针来控制。",
        "flavor": "悠米发射一道飞弹，对命中的首个单位造成伤害和减速效果"
      },
      "W": {
        "key": "W",
        "name": "悠米出动！",
        "icon": "assets/abilities/yuumi_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "control",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "为生命最低的友军提供 <b>95</b> 点护盾，施加 <b>1</b> 层定身。",
        "original": "悠米突进到一名目标友方英雄处，变得不可被选取（防御塔除外）。在附身于她的挚友身上时，她会获得治疗与护盾强度并为她的这名友军提供附加治疗效果。",
        "flavor": "悠米突进到一名目标友方英雄处，变得不可被选取（防御塔除外）"
      },
      "E": {
        "key": "E",
        "name": "旺盛精力",
        "icon": "assets/abilities/yuumi_E.png",
        "cost": 80,
        "manaCosts": [
          80,
          90,
          100,
          110,
          120
        ],
        "type": "guard",
        "shield": {
          "base": [
            65,
            90,
            115,
            140,
            165
          ],
          "ap": 0.3,
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>133</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "为悠米提供护盾值和一个爆发性的移动速度和攻击速度加成。如果她处于附身状态，那么她会将这个效果传给她附身的友方英雄。",
        "flavor": "为悠米提供护盾值和一个爆发性的移动速度和攻击速度加成"
      },
      "R": {
        "key": "R",
        "name": "魔典终章",
        "icon": "assets/abilities/yuumi_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            175,
            250,
            325
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64
          ],
          "ap": 0.25,
          "target": "lowestAlly"
        },
        "heal": {
          "base": [
            175,
            250,
            325
          ],
          "ap": 0.75,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>356</b> 点魔法伤害，（+75% 法术强度），为生命最低的友军提供 <b>95</b> 点护盾，为生命最低的友军回复 <b>356</b> 点生命，施加 <b>1</b> 层迟滞。",
        "original": "悠米引导5道波纹来伤害敌人并治疗友军。在引导时，悠米可以移动、附身并施放【旺盛精力】。在附身于她的挚友身上时，这个技能还会跟随她的鼠标。",
        "flavor": "悠米引导5道波纹来伤害敌人并治疗友军"
      }
    }
  },
  "samira": {
    "id": "samira",
    "alias": "Samira",
    "name": "莎弥拉",
    "title": "沙漠玫瑰",
    "region": "诺克萨斯",
    "roles": [
      "marksman",
      "assassin"
    ],
    "roleName": "射手 · 刺客",
    "difficulty": 6,
    "tags": [
      "爆发"
    ],
    "blurb": "莎弥拉以寸步不让的自信直视死亡，无论走到哪里都要寻找刺激。生于恕瑞玛的她在很小的时候就被摧毁了家园，后来受到了诺克萨斯的感召，在那里，她成为了英姿飒爽的孤胆女将，专门处理最高规格的凶险任务。莎弥拉使用黑火药双枪外加一把特殊制程工艺的大刀，她在生死存亡的关头尤为勇猛，以闪钢与烈焰终结任何拦路者。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/samira.png",
    "splash": "assets/splash/samira.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 108,
      "mp": 349,
      "mpLv": 38,
      "hpRegen": 3.25,
      "hpRegenLv": 0.55,
      "mpRegen": 8.2,
      "mpRegenLv": 0.7,
      "ad": 57,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.7,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.658,
      "asLv": 3.3,
      "ms": 335,
      "range": 500,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "悍勇本色",
      "icon": "assets/passives/samira.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "莎弥拉可通过用不同的技能或攻击命中敌人来构建一次连招。莎弥拉在近战距离的攻击会造成额外的魔法伤害。莎弥拉在对被定身的敌人进行攻击时，将冲刺到她的最大攻击距离处。如果该敌人已被击飞，她还会使其短暂保持击飞状态。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "交火",
        "icon": "assets/abilities/samira_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            5,
            10,
            15,
            20
          ],
          "ad": 0.95,
          "type": "physical"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>97</b> 点物理伤害，（+95% 攻击力）。",
        "original": "莎弥拉进行一次射击或斩击，造成伤害。如果在【狂飙】期间施放，那么会在完成时打击沿途的所有敌人。",
        "flavor": "莎弥拉进行一次射击或斩击，造成伤害"
      },
      "W": {
        "key": "W",
        "name": "锋旋",
        "icon": "assets/abilities/samira_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            70,
            100,
            130,
            160
          ],
          "ad": 1.2,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>195</b> 点物理伤害，（+120% 攻击力）。",
        "original": "莎弥拉斩击她的周围，对敌人造成伤害并摧毁敌人的飞行道具。",
        "flavor": "莎弥拉斩击她的周围，对敌人造成伤害并摧毁敌人的飞行道具"
      },
      "E": {
        "key": "E",
        "name": "狂飙",
        "icon": "assets/abilities/samira_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            60,
            70,
            80,
            90
          ],
          "ad": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>111</b> 点魔法伤害，（+20% 攻击力），回复 <b>1</b> 点能量。",
        "original": "莎弥拉冲刺并越过一名敌人（包含建筑物），斩击沿途的敌人并获得攻击速度。击杀一名敌方英雄会刷新这个技能的冷却时间。",
        "flavor": "莎弥拉冲刺并越过一名敌人（包含建筑物），斩击沿途的敌人并获得攻击速度"
      },
      "R": {
        "key": "R",
        "name": "炼狱扳机",
        "icon": "assets/abilities/samira_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            50,
            150,
            250
          ],
          "ad": 1.8,
          "type": "physical"
        },
        "target": "allEnemies",
        "desc": "对所有敌人造成 <b>275</b> 点物理伤害，（+180% 攻击力）。",
        "original": "莎弥拉的武器倾泻出大量的子弹，狂野地射击她周围的所有敌人。",
        "flavor": "莎弥拉的武器倾泻出大量的子弹，狂野地射击她周围的所有敌人"
      }
    }
  },
  "thresh": {
    "id": "thresh",
    "alias": "Thresh",
    "name": "锤石",
    "title": "魂锁典狱长",
    "region": "暗影岛",
    "roles": [
      "support",
      "tank"
    ],
    "roleName": "辅助 · 坦克",
    "difficulty": 7,
    "tags": [
      "护盾",
      "重装",
      "辅助"
    ],
    "blurb": "暴虐又狡猾的锤石是来自暗影岛的亡灵，野心勃勃、不知疲倦。他曾经是无数奥术秘藏的看守，在一种超越生死的力量下骨肉瓦解，而现在他则使用自己独创的钻心痛苦缓慢地折磨并击溃其他人，以此作为自己存在下去的手段。被他迫害的人需要承受远超死亡的痛苦，因为锤石会让他们的灵魂也饱尝剧痛，将他们的灵魂囚禁在自己的灯笼中，经受永世的折磨。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/thresh.png",
    "splash": "assets/splash/thresh.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 120,
      "mp": 274,
      "mpLv": 44,
      "hpRegen": 7,
      "hpRegenLv": 0.55,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 54,
      "adLv": 0,
      "armor": 33,
      "armorLv": 0,
      "mr": 30,
      "mrLv": 1.55,
      "as": 0.625,
      "asLv": 3.5,
      "ms": 330,
      "range": 450,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "地狱诅咒",
      "icon": "assets/passives/thresh.png",
      "desc": "每次击杀永久获得 <b>6</b> 护甲与 <b>4</b> 法术强度（本场战斗）。",
      "original": "锤石可以收割那些死在他身边的敌人们的灵魂，从而为他提供护甲和法术强度。",
      "mods": {
        "armor": 8,
        "armorPerKill": 6,
        "apPerKill": 4
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "死亡判决",
        "icon": "assets/abilities/thresh_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            100,
            150,
            200,
            250,
            300
          ],
          "ap": 0.9,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>229</b> 点魔法伤害，（+90% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "在激活时，锤石会绑住一名敌方目标，并将该目标拉向锤石。再次激活此技能，会将锤石拉向该目标。",
        "flavor": "在激活时，锤石会绑住一名敌方目标，并将该目标拉向锤石"
      },
      "W": {
        "key": "W",
        "name": "魂引之灯",
        "icon": "assets/abilities/thresh_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "guard",
        "shield": {
          "base": [
            50,
            70,
            90,
            110,
            130
          ],
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军提供 <b>90</b> 点护盾。",
        "original": "锤石扔出一个灯笼来为周围友军武装一层抵挡伤害的护盾。友军可以通过点击灯笼来冲到锤石身边。",
        "flavor": "锤石扔出一个灯笼来为周围友军武装一层抵挡伤害的护盾"
      },
      "E": {
        "key": "E",
        "name": "厄运钟摆",
        "icon": "assets/abilities/thresh_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            120,
            165,
            210,
            255
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>173</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "锤石会提升攻击伤害，攻击的间歇期越久伤害值越高。在激活此技能时，锤石会挥舞他的锁链，将命中的所有敌人带向锁链挥舞的方向。",
        "flavor": "锤石会提升攻击伤害，攻击的间歇期越久伤害值越高"
      },
      "R": {
        "key": "R",
        "name": "幽冥监牢",
        "icon": "assets/abilities/thresh_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            250,
            400,
            550
          ],
          "ap": 1.0,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>504</b> 点魔法伤害，（+100% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "构建一座监牢，其墙壁在被敌方单位打破时对该敌方单位造成伤害和减速效果。",
        "flavor": "构建一座监牢，其墙壁在被敌方单位打破时对该敌方单位造成伤害和减速效果"
      }
    }
  },
  "illaoi": {
    "id": "illaoi",
    "alias": "Illaoi",
    "name": "俄洛伊",
    "title": "海兽祭司",
    "region": "比尔吉沃特",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 4,
    "tags": [
      "重装"
    ],
    "blurb": "俄洛伊的体格强横无比，却唯独会在她的坚定信仰面前屈身。作为大海兽的先知，她挥舞着一个巨大的金色神像，将敌人的灵魂抽离体外，完全击毁他们对现实的感知。所有对“娜伽卡波洛丝的真者”发起挑战的人，很快就会发现，俄洛伊从来不单打独斗——蟒行群岛的神明会与她并肩作战。",
    "quote": "",
    "color": "#7fe0c8",
    "color2": "#1f4a4a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/illaoi.png",
    "splash": "assets/splash/illaoi.jpg",
    "stats": {
      "hp": 656,
      "hpLv": 115,
      "mp": 350,
      "mpLv": 50,
      "hpRegen": 9.5,
      "hpRegenLv": 0.8,
      "mpRegen": 7.5,
      "mpRegenLv": 0.75,
      "ad": 65,
      "adLv": 0,
      "armor": 35,
      "armorLv": 5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2.5,
      "ms": 350,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "古神先知",
      "icon": "assets/passives/illaoi.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "俄洛伊和她创造的躯壳会在附近的不可穿越的地形上生成触手。触手会挥向灵魂，躯壳，以及俄洛伊的【严酷训诫】的受害者们。触手会在命中敌人时造成物理伤害，如果命中目标是英雄还会治疗俄洛伊。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "触手猛击",
        "icon": "assets/abilities/illaoi_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>178</b> 点物理伤害，（+60% 攻击力）。",
        "original": "提升触手造成的伤害。在激活时，俄洛伊会挥出一条触手来造成物理伤害。",
        "flavor": "在激活时，俄洛伊会挥出一条触手来造成物理伤害"
      },
      "W": {
        "key": "W",
        "name": "严酷训诫",
        "icon": "assets/abilities/illaoi_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.04,
          "hp": 0.03,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>40</b> 点物理伤害，（+4% 攻击力 + 3% 最大生命）。",
        "original": "俄洛伊跃向她的目标，造成物理伤害并使附近的触手也挥向目标。",
        "flavor": "俄洛伊跃向她的目标，造成物理伤害并使附近的触手也挥向目标"
      },
      "E": {
        "key": "E",
        "name": "灵魂试炼",
        "icon": "assets/abilities/illaoi_E.png",
        "cost": 35,
        "manaCosts": [
          35,
          40,
          45,
          50,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.08,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>9</b> 点魔法伤害，（+8% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "俄洛伊把灵魂从一名敌人的肉身中扯出，强迫它站在她面前。 灵魂会将其所受的一部分伤害传递到本体上。如果灵魂被击杀，或者本体离灵魂过远，那么本体就会成为一个躯壳并且开始生成触手。",
        "flavor": "俄洛伊把灵魂从一名敌人的肉身中扯出，强迫它站在她面前"
      },
      "R": {
        "key": "R",
        "name": "过界信仰",
        "icon": "assets/abilities/illaoi_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ad": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>329</b> 点物理伤害，（+50% 攻击力）。",
        "original": "俄洛伊将她的神像砸在地上，对附近的敌人造成物理伤害。每命中一个敌人就会生成一条触手。",
        "flavor": "俄洛伊将她的神像砸在地上，对附近的敌人造成物理伤害"
      }
    }
  },
  "reksai": {
    "id": "reksai",
    "alias": "RekSai",
    "name": "雷克塞",
    "title": "虚空遁地兽",
    "region": "虚空",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 3,
    "tags": [
      "多段",
      "重装"
    ],
    "blurb": "作为食物链顶端的掠食者，残忍无情的虚空生物，雷克赛能够在地下挖掘隧道，偷袭并吞食毫无防备的猎物。她那永不满足的饥渴让曾经鼎盛一时的恕瑞玛帝国所在的地区满目疮痍。商人、贸易者和武装商队都会绕行百里，来躲开这些广袤的地区。一旦有人在遥远的地平线看到雷克赛，就等于看到自己葬身沙砾之下的命运。",
    "quote": "",
    "color": "#c79bff",
    "color2": "#452a63",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/reksai.png",
    "splash": "assets/splash/reksai.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 99,
      "mp": 100,
      "mpLv": 0,
      "hpRegen": 2.5,
      "hpRegenLv": 0.5,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 62,
      "adLv": 0,
      "armor": 35,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.667,
      "asLv": 2,
      "ms": 340,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "艾克塞之怒",
      "icon": "assets/passives/reksai.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命。",
      "original": "雷克塞可通过攻击和命中基础技能来生成怒气。她在位于地下时可消耗怒气来回复生命值。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "女王之怒 / 猎物搜寻",
        "icon": "assets/abilities/reksai_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 0.3,
          "type": "physical",
          "hits": 3
        },
        "target": "enemy",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>33</b> 点物理伤害，共 <b>3</b> 段，（+30% 攻击力），回复 <b>1</b> 点能量。",
        "original": "雷克塞的下3次普攻会对身边的敌人造成额外物理伤害。在地底时，雷克塞发射一道充满虚空能量的冲击波，对命中的敌人造成伤害并使其显形。",
        "flavor": "雷克塞的下3次普攻会对身边的敌人造成额外物理伤害"
      },
      "W": {
        "key": "W",
        "name": "遁地 / 破土而出",
        "icon": "assets/abilities/reksai_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>193</b> 点物理伤害，（+60% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "雷克塞遁入地下，提供新的技能并提升移动速度。她的视野距离会被降低并且无法进行普攻。在地底时，雷克塞可以施放破土而出，击飞并伤害身边的敌人。",
        "flavor": "雷克塞遁入地下，提供新的技能并提升移动速度"
      },
      "E": {
        "key": "E",
        "name": "狂野之噬 / 挖掘隧道",
        "icon": "assets/abilities/reksai_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ad": 1.0,
          "hp": 0.08,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>198</b> 点物理伤害，（+100% 攻击力 + 8% 最大生命）。",
        "original": "雷克塞噬咬她的目标，造成物理伤害，或是在满怒时造成额外真实伤害。在地底时，雷克塞挖掘出一个可重复使用、长期存在的隧道。敌人踩在任一入口上即可摧毁整条隧道。",
        "flavor": "雷克塞噬咬她的目标，造成物理伤害，或是在满怒时造成额外真实伤害"
      },
      "R": {
        "key": "R",
        "name": "虚空猛冲",
        "icon": "assets/abilities/reksai_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            300,
            450
          ],
          "ad": 1.0,
          "hp": 0.12,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>511</b> 点物理伤害，（+100% 攻击力 + 12% 最大生命）。",
        "original": "雷克塞对目标造成伤害即可将其标记。她可以激活这个技能，暂时变成不可被选取状态，并扑向一个被标记的目标，并基于其最大生命值造成大量伤害。",
        "flavor": "雷克塞对目标造成伤害即可将其标记"
      }
    }
  },
  "ivern": {
    "id": "ivern",
    "alias": "Ivern",
    "name": "艾翁",
    "title": "翠神",
    "region": "艾欧尼亚",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 7,
    "tags": [
      "多段",
      "护盾",
      "法术",
      "辅助"
    ],
    "blurb": "半人半树的艾翁•荆足常在符文之地的丛林中游荡，所经之处无不生机盎然。他知晓自然界的种种秘密，无论是飞禽走兽还是游鱼虫孑，都与他交谊深厚。在逍遥四野的途中，艾翁会向路遇的人传授奇特的智慧，或是培植丰茂的丛林。时不时地，他也会向口风不严的蝴蝶托付自己所知的秘密。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ivern.png",
    "splash": "assets/splash/ivern.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 99,
      "mp": 450,
      "mpLv": 60,
      "hpRegen": 7,
      "hpRegenLv": 0.85,
      "mpRegen": 6,
      "mpRegenLv": 0.75,
      "ad": 50,
      "adLv": 0,
      "armor": 27,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.644,
      "asLv": 3.4,
      "ms": 330,
      "range": 475,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "森林之友",
      "icon": "assets/passives/ivern.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "艾翁无法攻击非史诗野怪，也无法被非史诗野怪攻击。艾翁可以在野怪营地创造神奇的小植被，小植被可以持续成长。当小植被完全成长后，艾翁就可以送走野怪来获得金币和经验。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "根深敌固",
        "icon": "assets/abilities/ivern_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            125,
            170,
            215,
            260
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>182</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层定身。",
        "original": "艾翁召唤出一束荆棘，对命中的敌方单位造成伤害和禁锢效果。艾翁的友军可以突进到禁锢目标附近。",
        "flavor": "艾翁召唤出一束荆棘，对命中的敌方单位造成伤害和禁锢效果"
      },
      "W": {
        "key": "W",
        "name": "揠苗助攻",
        "icon": "assets/abilities/ivern_W.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            28,
            35,
            43,
            50
          ],
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>47</b> 点魔法伤害，（+20% 法术强度）。",
        "original": "在草丛中，艾翁和他附近友军们的攻击将造成额外魔法伤害。艾翁可以激活这个技能来创造一块草丛。",
        "flavor": "在草丛中，艾翁和他附近友军们的攻击将造成额外魔法伤害"
      },
      "E": {
        "key": "E",
        "name": "种豆得瓜",
        "icon": "assets/abilities/ivern_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            90,
            110,
            130,
            150
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            75,
            115,
            155,
            195,
            235
          ],
          "ap": 0.5,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>169</b> 点魔法伤害，（+80% 法术强度），为生命最低的友军提供 <b>162</b> 点护盾，施加 <b>1</b> 层迟滞，回复 <b>1</b> 点能量。",
        "original": "艾翁在一个友军身上放置一个护盾，护盾会在短暂延迟后爆炸，减速并伤害敌人。护盾值会在没有命中敌人时刷新。",
        "flavor": "护盾值会在没有命中敌人时刷新"
      },
      "R": {
        "key": "R",
        "name": "小菊！",
        "icon": "assets/abilities/ivern_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ap": 0.75,
          "type": "magic",
          "hits": 3
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>365</b> 点魔法伤害，共 <b>3</b> 段，（+75% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "艾翁召唤他的护卫好友小菊来与他并肩战斗。再次施放即可指挥小菊进行攻击或移动。",
        "flavor": "艾翁召唤他的护卫好友小菊来与他并肩战斗"
      }
    }
  },
  "kalista": {
    "id": "kalista",
    "alias": "Kalista",
    "name": "卡莉丝塔",
    "title": "复仇之矛",
    "region": "暗影岛",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 7,
    "tags": [
      "通用"
    ],
    "blurb": "卡莉丝塔是充满复仇怨念的幽灵，是不灭的复仇之魂，是召唤自暗影岛的噩梦，专门猎杀背信弃义之人。因遭人背叛而受害的人会以血泪盼望着复仇，但只有甘愿献上自己灵魂的人，才能获得卡莉丝塔的回应。所有被卡莉丝塔盯上的人都将不可避免地遭遇不幸，因为这位死亡猎手完成誓约的方式只有一种，那就是她灵魂标枪上的冷酷灵火。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/kalista.png",
    "splash": "assets/splash/kalista.jpg",
    "stats": {
      "hp": 560,
      "hpLv": 114,
      "mp": 300,
      "mpLv": 45,
      "hpRegen": 4,
      "hpRegenLv": 0.75,
      "mpRegen": 6.3,
      "mpRegenLv": 0.8,
      "ad": 57,
      "adLv": 0,
      "armor": 24,
      "armorLv": 5.2,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.694,
      "asLv": 4.5,
      "ms": 330,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "武术姿态",
      "icon": "assets/passives/kalista.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "如果卡莉丝塔在进行普攻或穿刺的同时被下达了移动指令，那么她会在发起进攻的同时朝着这个移动指令的方向位移小段距离。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "穿刺",
        "icon": "assets/abilities/kalista_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            75,
            140,
            205,
            270
          ],
          "ad": 1.05,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>126</b> 点物理伤害，（+105% 攻击力）。",
        "original": "扔出一个快速移动的长矛。长矛在击杀敌人后会继续飞行。",
        "flavor": "长矛在击杀敌人后会继续飞行"
      },
      "W": {
        "key": "W",
        "name": "哨兵",
        "icon": "assets/abilities/kalista_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "hp": 0.1,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>101</b> 点魔法伤害，（+10% 最大生命）。",
        "original": "在卡莉丝塔与誓约者一起攻击相同目标时提供额外伤害。激活此技能可以派出一个灵魂来侦查道路，将它面前的区域显示在玩家的视野内。",
        "flavor": "在卡莉丝塔与誓约者一起攻击相同目标时提供额外伤害"
      },
      "E": {
        "key": "E",
        "name": "撕裂",
        "icon": "assets/abilities/kalista_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            15,
            25,
            35,
            45
          ],
          "ad": 0.7,
          "ap": 0.2,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>92</b> 点物理伤害，（+70% 攻击力 + 20% 法术强度），施加 <b>1</b> 层迟滞，回复 <b>1</b> 点能量。",
        "original": "攻击时用长矛来刺穿目标。主动激活可以将长矛扯出，造成减速和逐步上升的伤害。",
        "flavor": "主动激活可以将长矛扯出，造成减速和逐步上升的伤害"
      },
      "R": {
        "key": "R",
        "name": "命运的召唤",
        "icon": "assets/abilities/kalista_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "施加 <b>1</b> 层晕眩，获得 <b>162</b> 点护盾。",
        "original": "卡莉丝塔传送一位友军到自己身边。该友军随后可以冲向一个地点，并击退命中的敌人。",
        "flavor": "卡莉丝塔传送一位友军到自己身边"
      }
    }
  },
  "bard": {
    "id": "bard",
    "alias": "Bard",
    "name": "巴德",
    "title": "星界游神",
    "region": "符文之地",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 9,
    "tags": [
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "巴德是星界彼端的旅者，是奇缘巧遇的使者。他艰难地维护着宇宙的平衡，从而让生命能够抵御无情的混乱。符文之地有许多人传唱关于他的歌谣，内容里流露出对他超凡本质的猜想，而所有这些歌谣都会提及同一件事：这位星界游荡者总是会被强大的魔法圣物所吸引。一群木灵欢唱乐团始终围绕在巴德身边充当小帮手，他的行为绝不会被误会带有任何恶意，因为他永远都是在为更大的良善尽职尽责，只不过他的方式不为常人理解。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/bard.png",
    "splash": "assets/splash/bard.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 103,
      "mp": 350,
      "mpLv": 50,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 6,
      "mpRegenLv": 0.45,
      "ad": 52,
      "adLv": 0,
      "armor": 32,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.658,
      "asLv": 2,
      "ms": 335,
      "range": 500,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "旅者的召唤",
      "icon": "assets/passives/bard.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命；攻击速度 <b>+8%</b>；普通攻击施加 <b>1</b> 层迟滞。",
      "original": "木灵：巴德吸引小型灵体来强化他的普攻以造成额外魔法伤害。当巴德收集到足够的调和之音时，这些木灵还会造成范围伤害并使命中的敌人减速。调和之音：远古的调和之音会随机出现，用来让巴德收集。这些调和之音会提供经验值，回复法力值，并提供脱战状态下的移动速度加成。",
      "mods": {
        "healOnAttack": 12,
        "ms": 15,
        "asPct": 8
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "slow",
              "stacks": 1,
              "target": "enemy"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "星界束缚",
        "icon": "assets/abilities/bard_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>187</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "巴德发射一束能量弹，减速命中的第一个敌人，并继续向前。如果能量弹命中墙体，它还会使首个目标晕眩；如果它命中了另一个敌人，那么它会让这两个敌人都晕眩。",
        "flavor": "巴德发射一束能量弹，减速命中的第一个敌人，并继续向前"
      },
      "W": {
        "key": "W",
        "name": "游神圣坛",
        "icon": "assets/abilities/bard_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "guard",
        "heal": {
          "base": [
            40,
            50,
            75,
            100,
            125
          ],
          "ap": 0.3,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为生命最低的友军回复 <b>88</b> 点生命，抽 <b>1</b> 张牌。",
        "original": "升起一座生命圣坛，圣坛会在短时间内持续充能，并在治疗和加速第一个接触它的友军后消失。",
        "flavor": "巴德最多可同时拥有@MaxPacks@座圣坛"
      },
      "E": {
        "key": "E",
        "name": "神奇旅程",
        "icon": "assets/abilities/bard_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "巴德在附近的地形上开启一道单向传送门。友军和敌军都可以使用传送门来穿过该地形。",
        "flavor": "巴德在附近的地形上开启一道单向传送门"
      },
      "R": {
        "key": "R",
        "name": "调和命运",
        "icon": "assets/abilities/bard_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "获得 <b>162</b> 点护盾。",
        "original": "巴德朝目标区域发射能量弧光，使区域内的所有单位、小兵、野怪和防御塔都暂时进入凝滞状态。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "rakan": {
    "id": "rakan",
    "alias": "Rakan",
    "name": "洛",
    "title": "幻翎",
    "region": "艾欧尼亚",
    "roles": [
      "support"
    ],
    "roleName": "辅助",
    "difficulty": 5,
    "tags": [
      "护盾",
      "治疗",
      "辅助"
    ],
    "blurb": "对洛特兰部落而言，瓦斯塔亚的洛是臭名远播的捣蛋鬼，同时也是有史以来最为出色的战舞舞者。他风流潇洒，魅力无穷，同时却令人难以捉摸。在艾欧尼亚高地的居民眼中，“洛”这个名字一旦出现，就一定会带来热闹非凡的节日庆典、热火朝天的狂欢派对和杂乱无章的音乐。很少人知道，这个精力充沛的浪荡子和叛逆的霞是一对儿，而他的一举一动就是为了全力配合她的行动。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/rakan.png",
    "splash": "assets/splash/rakan.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 99,
      "mp": 315,
      "mpLv": 50,
      "hpRegen": 5,
      "hpRegenLv": 0.5,
      "mpRegen": 8.75,
      "mpRegenLv": 0.5,
      "ad": 62,
      "adLv": 0,
      "armor": 30,
      "armorLv": 4.9,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.635,
      "asLv": 3,
      "ms": 335,
      "range": 300,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "异色羽裳",
      "icon": "assets/passives/rakan.png",
      "desc": "战斗开始时获得 <b>44</b> 点护盾。",
      "original": "洛会周期性地获得一层护盾。",
      "mods": {
        "startShield": 44
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "微光飞翎",
        "icon": "assets/abilities/rakan_Q.png",
        "cost": 45,
        "manaCosts": [
          45,
          45,
          45,
          45,
          45
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            115,
            160,
            205,
            250
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "lowestAlly"
        },
        "desc": "对目标造成 <b>164</b> 点魔法伤害，（+70% 法术强度），为生命最低的友军回复 <b>83</b> 点生命。",
        "original": "掷出一片神奇羽毛以造成魔法伤害。用在一名敌方英雄或史诗级野怪上时，会使洛有能力治疗他的友军。",
        "flavor": "掷出一片神奇羽毛以造成魔法伤害"
      },
      "W": {
        "key": "W",
        "name": "盛大登场",
        "icon": "assets/abilities/rakan_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            120,
            170,
            220,
            270
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>169</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "冲到一个位置，在到达时击飞附近的敌人。",
        "flavor": "冲到一个位置，在到达时击飞附近的敌人"
      },
      "E": {
        "key": "E",
        "name": "轻舞成双",
        "icon": "assets/abilities/rakan_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          45,
          50,
          55,
          60
        ],
        "type": "guard",
        "shield": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ap": 0.7,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军提供 <b>128</b> 点护盾。",
        "original": "飞向一名友方英雄，并提供给该英雄一层护盾。能在短时间内再次免费施放。",
        "flavor": "飞向一名友方英雄，并提供给该英雄一层护盾"
      },
      "R": {
        "key": "R",
        "name": "惊鸿过隙",
        "icon": "assets/abilities/rakan_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            200,
            300
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "charm",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>207</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层魅惑。",
        "original": "获得移动速度，对触碰到的敌人造成魅惑和魔法伤害。",
        "flavor": "获得移动速度，对触碰到的敌人造成魅惑和魔法伤害"
      }
    }
  },
  "xayah": {
    "id": "xayah",
    "alias": "Xayah",
    "name": "霞",
    "title": "逆羽",
    "region": "艾欧尼亚",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 5,
    "tags": [
      "通用"
    ],
    "blurb": "身为瓦斯塔亚的一名有志之士，霞意在掀起一场革命来拯救她的族群。她身法敏捷又慧心独具，凭借锋芒逼人的羽刃，扫除任何异己。霞与她的灵魂伴侣洛并肩作战，守护着他们日渐衰落的部族，韬光养晦，希望终有一天能率领全族重夺昔日荣光。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/xayah.png",
    "splash": "assets/splash/xayah.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 107,
      "mp": 340,
      "mpLv": 40,
      "hpRegen": 3.25,
      "hpRegenLv": 0.75,
      "mpRegen": 8.25,
      "mpRegenLv": 0.8,
      "ad": 60,
      "adLv": 0,
      "armor": 25,
      "armorLv": 4.2,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.658,
      "asLv": 3.9,
      "ms": 330,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "锐切",
      "icon": "assets/passives/xayah.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "在使用一次技能后，霞的下几次普攻将命中沿途的所有敌人，并各落下一根羽毛。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "双刃",
        "icon": "assets/abilities/xayah_Q.png",
        "cost": 35,
        "manaCosts": [
          35,
          35,
          35,
          35,
          35
        ],
        "type": "attack",
        "dmg": {
          "base": [
            90,
            120,
            150,
            180,
            210
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>270</b> 点物理伤害，（+100% 攻击力）。",
        "original": "霞扔出两把具有伤害的匕首，并掉落可供她召回的羽毛。",
        "flavor": "霞扔出两把具有伤害的匕首，并掉落可供她召回的羽毛"
      },
      "W": {
        "key": "W",
        "name": "致死羽衣",
        "icon": "assets/abilities/xayah_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          55,
          50,
          45,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>191</b> 点物理伤害，（+60% 攻击力）。",
        "original": "霞创造一道刀刃风暴，来提升她的攻击速度和伤害，并且如果她的攻击命中了敌人，还会提升她的移动速度。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "倒钩",
        "icon": "assets/abilities/xayah_E.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            55,
            65,
            75,
            85,
            95
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>164</b> 点物理伤害，（+60% 攻击力），施加 <b>1</b> 层定身。",
        "original": "霞唤回她之前掉落的所有羽毛，对敌人造成伤害和禁锢效果。",
        "flavor": "霞唤回她之前掉落的所有羽毛，对敌人造成伤害和禁锢效果"
      },
      "R": {
        "key": "R",
        "name": "暴风羽刃",
        "icon": "assets/abilities/xayah_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>468</b> 点物理伤害，（+100% 攻击力）。",
        "original": "霞跳向空中，变为不可被选取状态，然后扔出一排匕首，同时掉落可供她召回的羽毛。",
        "flavor": "霞跃向空中，变为不可被选取状态，持续1.5秒"
      }
    }
  },
  "ornn": {
    "id": "ornn",
    "alias": "Ornn",
    "name": "奥恩",
    "title": "山隐之焰",
    "region": "弗雷尔卓德",
    "roles": [
      "tank"
    ],
    "roleName": "坦克",
    "difficulty": 5,
    "tags": [
      "控制",
      "重装"
    ],
    "blurb": "奥恩是弗雷尔卓德的一位半神，主掌着锻造和工艺。他在名为炉乡的火山下的溶洞中凿出了一座雄伟的工坊，独自一人在里头干活。他摆弄着熔岩沸腾的坩埚，提炼矿石，打造出无与伦比的精良物件。当其他神灵——尤其是沃利贝尔，在大地上行走并且介入了凡间的事务时，奥恩就会出面，将这些鲁莽的家伙劝回各自的位置上。要么是用手里可靠的锤子，要么就是群山的烈火。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ornn.png",
    "splash": "assets/splash/ornn.jpg",
    "stats": {
      "hp": 660,
      "hpLv": 109,
      "mp": 341,
      "mpLv": 65,
      "hpRegen": 9,
      "hpRegenLv": 0.9,
      "mpRegen": 8,
      "mpRegenLv": 0.6,
      "ad": 69,
      "adLv": 0,
      "armor": 33,
      "armorLv": 5.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2,
      "ms": 335,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "活体锻炉",
      "icon": "assets/passives/ornn.png",
      "desc": "战斗开始时获得额外抗性。",
      "original": "奥恩可使所有来源的护甲和魔抗加成获得额外提升。奥恩可在地图的任意位置上花费金钱来锻造非消耗品的装备。此外，他能为他自己和友方英雄打造杰作武器。",
      "mods": {
        "armor": 8,
        "mr": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "火山突堑",
        "icon": "assets/abilities/ornn_Q.png",
        "cost": 45,
        "manaCosts": [
          45,
          45,
          45,
          45,
          45
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            45,
            70,
            95,
            120
          ],
          "ad": 1.1,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>173</b> 点物理伤害，（+110% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "奥恩猛砸地面，形成一道裂隙来伤害并减速被击中的敌人们。在一阵短暂的延迟后，一个熔岩之柱会在裂隙的终点处形成。",
        "flavor": "奥恩猛砸地面，形成一道裂隙来伤害并减速被击中的敌人们"
      },
      "W": {
        "key": "W",
        "name": "风箱炎息",
        "icon": "assets/abilities/ornn_W.png",
        "cost": 45,
        "manaCosts": [
          45,
          50,
          55,
          60,
          65
        ],
        "type": "control",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "hp": 0.12,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>143</b> 点魔法伤害，（+12% 最大生命），施加 <b>1</b> 层定身，施加 <b>1</b> 层晕眩。",
        "original": "奥恩向前进发，喷出炎息。被最后一阵炎息命中的敌人将变为易碎状态。",
        "flavor": "被最后一阵炎息命中的敌人将变为易碎状态"
      },
      "E": {
        "key": "E",
        "name": "炽烈冲锋",
        "icon": "assets/abilities/ornn_E.png",
        "cost": 35,
        "manaCosts": [
          35,
          40,
          45,
          50,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            125,
            170,
            215,
            260
          ],
          "armor": 0.4,
          "mr": 0.4,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>191</b> 点物理伤害，施加 <b>1</b> 层晕眩。",
        "original": "奥恩冲锋，对他途经的敌人造成伤害。如果奥恩在冲锋状态下与地形产生碰撞，那么这次碰撞就会在他四周生成一道冲击波，来对敌人造成伤害和击飞效果。",
        "flavor": "奥恩冲锋，对他途经的敌人造成伤害"
      },
      "R": {
        "key": "R",
        "name": "熔铸之神的召唤",
        "icon": "assets/abilities/ornn_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            125,
            175,
            225
          ],
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>236</b> 点魔法伤害，（+20% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "奥恩在目标位置召唤一个巨大的岩浆元素，岩浆元素会以逐渐提升的速度跑向奥恩。被岩浆元素途经的敌人会受到伤害、减速效果并被施加易碎效果。奥恩可以再次施放这个技能，以冲向岩浆元素，并在命中岩浆元素时重新导向岩浆元素，使岩浆元素可将途经的任何敌人击飞，造成等额的伤害并再次施加易碎效果。",
        "flavor": "被岩浆元素途经的敌人会受到伤害、减速效果并被施加易碎效果"
      }
    }
  },
  "sylas": {
    "id": "sylas",
    "alias": "Sylas",
    "name": "塞拉斯",
    "title": "解脱者",
    "region": "德玛西亚",
    "roles": [
      "mage",
      "assassin"
    ],
    "roleName": "法师 · 刺客",
    "difficulty": 5,
    "tags": [
      "治疗",
      "法术",
      "爆发"
    ],
    "blurb": "在小城边沟镇长大的塞拉斯，如今却成了德玛西亚雄都的黑暗面的代表人物。当他还是个男孩的时候，人人避之唯恐不及的搜魔人发现他拥有感知法师的能力，便将他控制起来，利用这种能力来对付塞拉斯的同类。逃出生天之后的塞拉斯现在是一个坚定的抗命者，他要借助法师的力量摧毁自己曾经侍奉过的王国。遭到放逐而前来追随他的法师也与日俱增。",
    "quote": "",
    "color": "#ffd98a",
    "color2": "#6b5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/sylas.png",
    "splash": "assets/splash/sylas.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 122,
      "mp": 400,
      "mpLv": 70,
      "hpRegen": 9,
      "hpRegenLv": 0.9,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 61,
      "adLv": 0,
      "armor": 29,
      "armorLv": 5.2,
      "mr": 32,
      "mrLv": 2.55,
      "as": 0.645,
      "asLv": 3.5,
      "ms": 340,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "破敌禁法",
      "icon": "assets/passives/sylas.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "在施放一次技能后，塞拉斯会储存一层【破敌禁法】效果。塞拉斯的普攻将消耗一层效果并环绕自身挥舞他的盈能锁链来对命中的敌人造成额外魔法伤害。当塞拉斯拥有一层【破敌禁法】效果时，他会获得攻击速度。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "锁链鞭击",
        "icon": "assets/abilities/sylas_Q.png",
        "cost": 55,
        "manaCosts": [
          55,
          55,
          55,
          55,
          55
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            60,
            80,
            100,
            120
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>94</b> 点魔法伤害，（+40% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "塞拉斯甩出他的锁链，锁链会在目标区域交叉，并对敌人造成伤害和减速效果。在一段延迟后，魔法能量将从交叉点迸发，造成伤害。",
        "flavor": "塞拉斯甩出他的锁链，锁链会在目标区域交叉，并对敌人造成伤害和减速效果"
      },
      "W": {
        "key": "W",
        "name": "弑君突刺",
        "icon": "assets/abilities/sylas_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            110,
            145,
            180,
            215
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            60,
            80,
            100
          ],
          "ap": 0.2,
          "hp": 0.05,
          "target": "self"
        },
        "desc": "对目标造成 <b>167</b> 点魔法伤害，（+60% 法术强度），为自身回复 <b>83</b> 点生命。",
        "original": "塞拉斯带着魔法之力跃向一名敌人，造成伤害，并且在对抗敌方英雄时治疗自身。",
        "flavor": "塞拉斯带着魔法之力跃向一名敌人，造成@MinDamage@魔法伤害"
      },
      "E": {
        "key": "E",
        "name": "潜掠/强掳",
        "icon": "assets/abilities/sylas_E.png",
        "cost": 65,
        "manaCosts": [
          65,
          65,
          65,
          65,
          65
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>135</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "塞拉斯突进至一个位置。塞拉斯可以再次施放来将他的锁链向一个方向挥出，将他自身拉向命中的第一个敌人。",
        "flavor": "塞拉斯快速突进至一个位置，并准备好一次再次施放，持续3.5秒"
      },
      "R": {
        "key": "R",
        "name": "其人之道",
        "icon": "assets/abilities/sylas_R.png",
        "cost": 75,
        "manaCosts": [
          75,
          75,
          75
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "获得 <b>162</b> 点护盾。",
        "original": "塞拉斯窃取一名敌人的终极技能，然后可以免费施放该技能。",
        "flavor": "塞拉斯窃取一名敌人的终极技能，然后可以免费施放该技能"
      }
    }
  },
  "neeko": {
    "id": "neeko",
    "alias": "Neeko",
    "name": "妮蔻",
    "title": "万花通灵",
    "region": "以绪塔尔",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 5,
    "tags": [
      "多段",
      "法术",
      "辅助"
    ],
    "blurb": "妮蔻来自一个早已迷失的瓦斯塔亚部落。她可以借用别人的外表来伪装自己，融入人群，甚至通过影响别人的情绪状态，一瞬间就能化敌为友。没人知道妮蔻到底在哪儿——或者到底是谁，但是想要为难她的人会立刻见识到她的本色，感受原始的精神魔法倾泻在自己身上的痛苦。",
    "quote": "",
    "color": "#a6e38a",
    "color2": "#2f5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/neeko.png",
    "splash": "assets/splash/neeko.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 104,
      "mp": 450,
      "mpLv": 30,
      "hpRegen": 7.5,
      "hpRegenLv": 0.75,
      "mpRegen": 7,
      "mpRegenLv": 0.7,
      "ad": 48,
      "adLv": 0,
      "armor": 21,
      "armorLv": 5.2,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 3.5,
      "ms": 340,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "天生幻魅",
      "icon": "assets/passives/neeko.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "妮蔻可以假扮成一名友方英雄或地图上的其它单位。承受定身类限制效果、施放伤害型的技能、以非英雄单位的状态对敌方防御塔造成伤害、或者你的假扮受到了相当于其生命条的伤害时，都会打破这个假扮状态。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "盛开花种",
        "icon": "assets/abilities/neeko_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            125,
            170,
            215,
            260
          ],
          "ap": 0.5,
          "type": "magic",
          "hits": 2
        },
        "target": "enemy",
        "desc": "对目标造成 <b>171</b> 点魔法伤害，共 <b>2</b> 段，（+50% 法术强度）。",
        "original": "妮蔻扔出一颗种子以造成伤害。种子在再次命中英雄或击杀单位时会盛开。",
        "flavor": "妮蔻扔出一颗种子以造成伤害"
      },
      "W": {
        "key": "W",
        "name": "两生花影",
        "icon": "assets/abilities/neeko_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            75,
            110,
            145,
            180
          ],
          "ap": 0.6,
          "type": "magic",
          "hits": 3
        },
        "target": "enemy",
        "desc": "对目标造成 <b>104</b> 点魔法伤害，共 <b>3</b> 段，（+60% 法术强度）。",
        "original": "被动效果：妮蔻每第三次攻击造成额外魔法伤害，并短暂提升她的移动速度。主动效果：妮蔻能够朝一个方向投射出一个幻像并通过再次施放来改变幻象的方向。",
        "flavor": "被动效果：妮蔻每第三次攻击造成额外魔法伤害，并短暂提升她的移动速度"
      },
      "E": {
        "key": "E",
        "name": "缠结倒刺",
        "icon": "assets/abilities/neeko_E.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ap": 0.65,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>161</b> 点魔法伤害，（+65% 法术强度），施加 <b>1</b> 层定身。",
        "original": "妮蔻投出一团倒刺，对它沿途的所有东西造成伤害和禁锢效果。如果倒刺击杀了一个敌人或穿过了一名英雄，就会变得更大、更快并且禁锢时间更长。",
        "flavor": "妮蔻投出一团倒刺，对它沿途的所有东西造成伤害和禁锢效果"
      },
      "R": {
        "key": "R",
        "name": "怒放",
        "icon": "assets/abilities/neeko_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            350,
            550
          ],
          "ap": 1.2,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>335</b> 点魔法伤害，（+120% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "在短暂的准备阶段后，妮蔻会跃入空中，击飞所有附近的英雄。在着陆时，附近的敌人会受到伤害并被晕眩。如果妮蔻处于假扮状态时，那么准备阶段不会被敌人看见。",
        "flavor": "在短暂的准备阶段后，妮蔻会跃入空中，击飞所有附近的英雄"
      }
    }
  },
  "aphelios": {
    "id": "aphelios",
    "alias": "Aphelios",
    "name": "厄斐琉斯",
    "title": "残月之肃",
    "region": "巨神峰",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 10,
    "tags": [
      "控制"
    ],
    "blurb": "如月影般神出鬼没、时刻剑拔弩张的厄斐琉斯沉默地弑杀一切自身信仰的敌人。他的语言只有精确的瞄准和枪火。虽然他饮下了让他失声的毒药，但他也因此得到了妹妹拉露恩的引导，从遥远的神庙中将月石打造的各种武器送到他手里。只要头顶的明月依然皎洁，厄斐琉斯就永不孤单。",
    "quote": "",
    "color": "#ffd9a0",
    "color2": "#6a4a2a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/aphelios.png",
    "splash": "assets/splash/aphelios.jpg",
    "stats": {
      "hp": 600,
      "hpLv": 102,
      "mp": 348,
      "mpLv": 42,
      "hpRegen": 3.25,
      "hpRegenLv": 0.55,
      "mpRegen": 6.5,
      "mpRegenLv": 0.4,
      "ad": 55,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.2,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.665,
      "asLv": 2.1,
      "ms": 325,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "传知者与真知者",
      "icon": "assets/passives/aphelios.png",
      "desc": "攻击速度 <b>+10%</b>、暴击几率 <b>+5%</b>。",
      "original": "厄斐琉斯拥有5件由他妹妹拉露恩所制的皎月武器。他同一时间可以使用2件：1件主手武器和1件副手武器。每件武器都有1种独特的普攻方式和1个独特的技能。攻击和技能都会消耗该武器的弹药。在弹药耗尽后，厄斐琉斯会弃掉该武器，并且拉露恩会召唤下一件武器给厄斐琉斯。",
      "mods": {
        "asPct": 10,
        "crit": 5
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "武器技能",
        "icon": "assets/abilities/aphelios_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "control",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层定身。",
        "original": "厄斐琉斯拥有5个不同的主动技能，基于他的主手武器：通碧(步枪)：长距离射击，能够标记目标来跟进一次长距离攻击。断魄(短镰枪)：在快速奔跑的同时用两把武器攻击附近的敌人。坠明(加农炮)：禁锢被这把武器减速的所有敌人。荧焰(喷火器)：引爆锥形范围内的敌人并用你的副手武器攻击他们。折镜(飞轮刃)：部署一个装备着你副手武器的驻灵。",
        "flavor": "断魄(短镰枪)：在快速奔跑的同时用两把武器攻击附近的敌人"
      },
      "W": {
        "key": "W",
        "name": "月相轮转",
        "icon": "assets/abilities/aphelios_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "厄斐琉斯将主手武器和副手武器互换，同时替换他的普攻方式和主动技能。",
        "flavor": "厄斐琉斯将主手武器和副手武器互换，同时替换他的普攻方式和主动技能"
      },
      "E": {
        "key": "E",
        "name": "武器队列系统",
        "icon": "assets/abilities/aphelios_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "厄斐琉斯没有E技能。这个技能栏位会显示拉露恩将为他提供的下一件武器。武器序列在开始时是固定的，但可以随着游戏时间来变更——在一件武器弹药耗尽后，就会进入序列的末端。",
        "flavor": "这个技能栏位会显示拉露恩将为他提供的下一件武器"
      },
      "R": {
        "key": "R",
        "name": "清辉夜凝",
        "icon": "assets/abilities/aphelios_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>413</b> 点物理伤害，（+90% 攻击力）。",
        "original": "发射一道凝结的月光来引爆敌方英雄。还会施加厄斐琉斯主手武器的独特效果。",
        "flavor": "发射一道凝结的月光来引爆敌方英雄"
      }
    }
  },
  "rell": {
    "id": "rell",
    "alias": "Rell",
    "name": "芮尔",
    "title": "镕铁少女",
    "region": "诺克萨斯",
    "roles": [
      "tank",
      "support"
    ],
    "roleName": "坦克 · 辅助",
    "difficulty": 2,
    "tags": [
      "护盾",
      "重装",
      "辅助"
    ],
    "blurb": "芮尔是黑色玫瑰用凶残的试验一手制造出来的产物，她是狂妄的活体武器，决心要颠覆诺克萨斯。她的童年悲惨且惊悚，那些不可言说的处理过程将她的魔法塑造成完美的武器，让她可以任意控制金属。直到最后她展开了一场暴力的逃离，从数量众多的看管者中杀出一条血路。如今，被认定为逃犯的芮尔对诺克萨斯士兵进行无差别攻击，同时寻找着曾经“学院”里的幸存者，保护柔弱者，对曾经的那些教员送去无情的死亡。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/rell.png",
    "splash": "assets/splash/rell.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 104,
      "mp": 320,
      "mpLv": 40,
      "hpRegen": 7.5,
      "hpRegenLv": 0.85,
      "mpRegen": 7,
      "mpRegenLv": 0.7,
      "ad": 55,
      "adLv": 0,
      "armor": 30,
      "armorLv": 4,
      "mr": 28,
      "mrLv": 1.8,
      "as": 0.625,
      "asLv": 2,
      "ms": 315,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "溃敌沉力",
      "icon": "assets/passives/rell.png",
      "desc": "战斗开始时获得额外抗性。",
      "original": "芮尔的攻击和技能在命中时会造成额外魔法伤害并窃取护甲和魔法抗性。",
      "mods": {
        "armor": 8,
        "mr": 8
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "裂阵",
        "icon": "assets/abilities/rell_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            100,
            140,
            180,
            220
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>140</b> 点魔法伤害，（+60% 法术强度），为自身提供 <b>95</b> 点护盾，施加 <b>1</b> 层晕眩。",
        "original": "芮尔对一条直线上的单位们造成魔法伤害，打破他们的护盾并造成晕眩效果。",
        "flavor": "芮尔对一条直线上的单位们造成魔法伤害，打破他们的护盾并造成晕眩效果"
      },
      "W": {
        "key": "W",
        "name": "驭铁术：轰落",
        "icon": "assets/abilities/rell_W.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            90,
            120,
            150,
            180
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            50,
            75,
            100,
            125
          ],
          "hp": 0.13,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>140</b> 点魔法伤害，（+60% 法术强度），为自身提供 <b>81</b> 点护盾，施加 <b>1</b> 层晕眩。",
        "original": "骑乘状态：芮尔化马为甲，以披甲状态向下轰落，击飞敌人们并获得高额护盾值。在披甲状态下，她获得护甲、魔法抗性、攻击速度和攻击距离，但移动速度缓慢。披甲状态：芮尔化甲为马，提供爆发性的移动速度并且她的下一次攻击会对敌人造成击飞效果。",
        "flavor": "在披甲形态中，她可以使用驭铁术：驾临"
      },
      "E": {
        "key": "E",
        "name": "全速冲锋",
        "icon": "assets/abilities/rell_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ap": 0.03,
          "hp": 0.05,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>57</b> 点魔法伤害，（+3% 法术强度 + 5% 最大生命）。",
        "original": "被动：芮尔获得非战斗状态下的移动速度。主动：芮尔和一名友军获得不断升温的移动速度，这个加成会在朝着敌人们和彼此移动时提升至双倍。她的下次攻击会爆炸，造成魔法伤害。",
        "flavor": "被动：芮尔获得非战斗状态下的移动速度"
      },
      "R": {
        "key": "R",
        "name": "极涌",
        "icon": "assets/abilities/rell_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            120,
            200,
            280
          ],
          "ap": 1.1,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>275</b> 点魔法伤害，（+110% 法术强度）。",
        "original": "芮尔喷发出有磁性的怒火，粗暴地将附近敌方英雄向她拉拽。随后芮尔会持续将附近敌人向她拖曳一小段时间，并持续造成魔法伤害。",
        "flavor": "芮尔喷发出有磁性的怒火，粗暴地将附近敌方英雄向她拉拽"
      }
    }
  },
  "pyke": {
    "id": "pyke",
    "alias": "Pyke",
    "name": "派克",
    "title": "血港鬼影",
    "region": "比尔吉沃特",
    "roles": [
      "support",
      "assassin"
    ],
    "roleName": "辅助 · 刺客",
    "difficulty": 7,
    "tags": [
      "护盾",
      "爆发",
      "辅助"
    ],
    "blurb": "在比尔吉沃特屠宰码头颇有名气的鱼叉手派克，据说早已葬身于一条巨大的琢珥鱼腹内……现在，他却回来了。派克在阴街陋巷中徘徊，用常人无法理解的手段解决那些鱼肉他人的恶棍——这座因捕猎怪物而闻名的码头，如今反而成了他的猎场。",
    "quote": "",
    "color": "#7fe0c8",
    "color2": "#1f4a4a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/pyke.png",
    "splash": "assets/splash/pyke.jpg",
    "stats": {
      "hp": 670,
      "hpLv": 110,
      "mp": 415,
      "mpLv": 50,
      "hpRegen": 7,
      "hpRegenLv": 0.5,
      "mpRegen": 8,
      "mpRegenLv": 1,
      "ad": 62,
      "adLv": 0,
      "armor": 37,
      "armorLv": 4.7,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.667,
      "asLv": 2.5,
      "ms": 330,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "溺水之幸",
      "icon": "assets/passives/pyke.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "当派克消失在敌人视野外时，他可从所受的来自敌方英雄的伤害中回复显著的生命值。派克无法从任何来源（装备、符文等）中获得额外最大生命值加成，而是会获得攻击力作为替代。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "透骨尖钉",
        "icon": "assets/abilities/pyke_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          75,
          80,
          85,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            100,
            150,
            200,
            250,
            300
          ],
          "ad": 0.75,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>264</b> 点物理伤害，（+75% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "派克要么戳刺他前方的一名敌人，要么将一名敌人拽向他。",
        "flavor": "派克要么戳刺他前方的一名敌人，要么将一名敌人拽向他"
      },
      "W": {
        "key": "W",
        "name": "幽潭潜行",
        "icon": "assets/abilities/pyke_W.png",
        "cost": 65,
        "manaCosts": [
          65,
          65,
          65,
          65,
          65
        ],
        "type": "guard",
        "shield": {
          "base": [
            50,
            60,
            70,
            80,
            90
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "buff",
            "stat": "dmgAmp",
            "amount": 0.2,
            "turns": 1
          }
        ],
        "desc": "为自身提供 <b>90</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "派克进入伪装状态并获得显著的移动速度加成，此移速加成会逐渐衰减。",
        "flavor": "派克进入伪装状态并获得显著的移动速度加成，此移速加成会逐渐衰减"
      },
      "E": {
        "key": "E",
        "name": "魅影浪洄",
        "icon": "assets/abilities/pyke_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            100,
            150,
            200,
            250,
            300
          ],
          "ad": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>292</b> 点物理伤害，（+100% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "派克突进并在身后留下一个幻影。幻影将会返回派克身边，并晕眩沿途的敌人。",
        "flavor": "派克突进并在身后留下一个幻影"
      },
      "R": {
        "key": "R",
        "name": "涌泉之恨",
        "icon": "assets/abilities/pyke_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>424</b> 点物理伤害，（+90% 攻击力）。",
        "original": "派克进行闪烁以处决低血量的敌人，并且如果处决成功还能再次施放此技能并为一名助攻的友军提供额外的金币。",
        "flavor": "如果派克处决了该英雄，则最后一个提供协助的友方英雄也将获得击杀金币"
      }
    }
  },
  "vex": {
    "id": "vex",
    "alias": "Vex",
    "name": "薇古丝",
    "title": "愁云使者",
    "region": "暗影岛",
    "roles": [
      "mage"
    ],
    "roleName": "法师",
    "difficulty": 2,
    "tags": [
      "护盾",
      "法术"
    ],
    "blurb": "在暗影岛的黑色中心，一个约德尔人孤独地踯躅在鬼魅的浓雾中，在那片阴郁的惨象中安然自得。薇古丝有着取之不尽的少年烦恼，身后还跟着一个强大的黑影，她为自己打造了一片阴郁的小天地，沉浸其中，远离 “正常人”世界里恶心的欢快气氛。虽然她没什么远大志向，但她会毫不犹豫地抹杀任何色彩和欢笑，用她的颓废魔法阻止所有试图闯入的人。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/vex.png",
    "splash": "assets/splash/vex.jpg",
    "stats": {
      "hp": 590,
      "hpLv": 104,
      "mp": 490,
      "mpLv": 32,
      "hpRegen": 6.5,
      "hpRegenLv": 0.6,
      "mpRegen": 6,
      "mpRegenLv": 0.8,
      "ad": 54,
      "adLv": 0,
      "armor": 23,
      "armorLv": 4.45,
      "mr": 28,
      "mrLv": 1.3,
      "as": 0.669,
      "asLv": 1,
      "ms": 335,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "终焉暮气",
      "icon": "assets/passives/vex.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "薇古丝周期性地获得强化，使她的下一个基础技能可以恐惧敌人并打断冲刺。当一名附近的敌人冲刺时，薇古丝会施加一个标记，该标记可被消耗来造成额外伤害，并缩短她强化状态的冷却时间。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "寒心波云",
        "icon": "assets/abilities/vex_Q.png",
        "cost": 45,
        "manaCosts": [
          45,
          50,
          55,
          60,
          65
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            115,
            160,
            205,
            250
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>164</b> 点魔法伤害，（+70% 法术强度）。",
        "original": "发射一个可在飞行途中提速的伤害型飞弹。",
        "flavor": "发射一个可在飞行途中提速的伤害型飞弹"
      },
      "W": {
        "key": "W",
        "name": "生人勿近",
        "icon": "assets/abilities/vex_W.png",
        "cost": 75,
        "manaCosts": [
          75,
          75,
          75,
          75,
          75
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ap": 0.75,
          "target": "self"
        },
        "desc": "对目标造成 <b>160</b> 点魔法伤害，（+30% 法术强度），为自身提供 <b>131</b> 点护盾。",
        "original": "获得一个护盾并伤害附近的敌人们。",
        "flavor": "获得一个护盾并伤害附近的敌人们"
      },
      "E": {
        "key": "E",
        "name": "溟濛渐染",
        "icon": "assets/abilities/vex_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          80,
          90,
          100,
          110
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            70,
            90,
            110,
            130
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>112</b> 点魔法伤害，（+40% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "召唤一个伤害性的减速地带，来对敌人们施加【暮气】效果。",
        "flavor": "召唤一个伤害性的减速地带，来对敌人们施加【暮气】效果"
      },
      "R": {
        "key": "R",
        "name": "愁煞",
        "icon": "assets/abilities/vex_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            75,
            125,
            175
          ],
          "ap": 0.2,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>146</b> 点魔法伤害，（+20% 法术强度）。",
        "original": "射出一个飞弹来标记一名敌方英雄。再次施放可冲刺至该英雄处并造成伤害。",
        "flavor": "射出一个飞弹来标记一名敌方英雄"
      }
    }
  },
  "yone": {
    "id": "yone",
    "alias": "Yone",
    "name": "永恩",
    "title": "封魔剑魂",
    "region": "艾欧尼亚",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 8,
    "tags": [
      "护盾",
      "爆发"
    ],
    "blurb": "生前，他是永恩，是亚索同母异父的哥哥，是故乡剑术道场的知名弟子。但当他死在弟弟手下以后，却发现自己被精神领域中的恶毒灵体所侵扰，不得不拿起恶魔的刀剑将它弑杀。如今，诅咒缠身的永恩戴上了它的恶魔面具，开始了不懈地追猎，他誓要猎尽所有同种的恶魔，以查清自己究竟成为了什么。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/yone.png",
    "splash": "assets/splash/yone.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 105,
      "mp": 500,
      "mpLv": 0,
      "hpRegen": 7.5,
      "hpRegenLv": 0.75,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 62,
      "adLv": 0,
      "armor": 33,
      "armorLv": 4.6,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 3.5,
      "ms": 345,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "狩人之道",
      "icon": "assets/passives/yone.png",
      "desc": "暴击几率 <b>+15%</b>、暴击伤害 <b>+10%</b>。",
      "original": "永恩每第二次攻击造成魔法伤害。此外，他的暴击几率提升。",
      "mods": {
        "crit": 15,
        "critDmg": 10
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "错玉切",
        "icon": "assets/abilities/yone_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            45,
            70,
            95,
            120
          ],
          "ad": 1.05,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>153</b> 点物理伤害，（+105% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "向前出剑，呈直线造成伤害。在命中时，错玉切会获得一层旋风烈斩效果，持续数秒。在2层时，错玉切会使永恩向前冲刺并带着一阵能够击飞敌人的旋风。",
        "flavor": "向前出剑，呈直线造成伤害"
      },
      "W": {
        "key": "W",
        "name": "凛神斩",
        "icon": "assets/abilities/yone_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            10,
            15,
            20,
            25
          ],
          "hp": 0.04,
          "type": "magic"
        },
        "target": "allEnemies",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "desc": "对所有敌人造成 <b>54</b> 点魔法伤害，（+4% 最大生命），为自身提供 <b>95</b> 点护盾。",
        "original": "向前顺劈，对锥形范围内的所有敌人造成伤害。为永恩提供一个护盾，护盾生命值会基于被顺劈到的敌方英雄的数量而得到提升。凛神斩的冷却时间和施放时间可通过攻击速度来缩短。",
        "flavor": "向前顺劈，对锥形范围内的所有敌人造成伤害"
      },
      "E": {
        "key": "E",
        "name": "破障之锋",
        "icon": "assets/abilities/yone_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "永恩的灵体离开他的身体，并获得移动速度。当这个技能结束时，永恩的灵体会被强制返回他的身体，并且他会再次造成伤害，伤害值相当于一部分他在灵体形态中造成的伤害。",
        "flavor": "永恩的灵体离开他的身体，并获得移动速度"
      },
      "R": {
        "key": "R",
        "name": "封尘绝念斩",
        "icon": "assets/abilities/yone_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            200,
            300
          ],
          "ad": 0.4,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>225</b> 点魔法伤害，（+40% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "永恩沿直线进行斩击，闪烁至最后一名敌方英雄身后，并将命中的所有敌人拉向他。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "ambessa": {
    "id": "ambessa",
    "alias": "Ambessa",
    "name": "安蓓萨",
    "title": "铁血狼母",
    "region": "诺克萨斯",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 10,
    "tags": [
      "多段",
      "护盾",
      "治疗",
      "爆发"
    ],
    "blurb": "但凡听闻过米达尔达家族威名的人，都晓得要敬畏它的族母——安蓓萨。作为诺克萨斯的将军，安蓓萨是无情伟力与钢铁意志的化身；作为米达尔达的族母，她亦尚武凌弱，精于权谋，不留余力培植家族势力。安蓓萨奉行恶狼之道，誓要守护家族的传承——无论任何代价，哪怕是子女的爱。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ambessa.png",
    "splash": "assets/splash/ambessa.jpg",
    "stats": {
      "hp": 630,
      "hpLv": 110,
      "mp": 200,
      "mpLv": 0,
      "hpRegen": 8.5,
      "hpRegenLv": 0.75,
      "mpRegen": 50,
      "mpRegenLv": 0,
      "ad": 63,
      "adLv": 0,
      "armor": 35,
      "armorLv": 4.9,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2.5,
      "ms": 335,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "龙犬诡步",
      "icon": "assets/passives/ambessa.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "在施放技能的同时输入攻击或移动指令，会使安蓓萨在施放技能后冲刺一小段距离，为她的下一次攻击提供额外的攻击距离、伤害和攻击速度，并返还能量。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "暗袭 / 裂斩",
        "icon": "assets/abilities/ambessa_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            30,
            40,
            50,
            60
          ],
          "ad": 0.31,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>71</b> 点物理伤害，（+31% 攻击力）。",
        "original": "安蓓萨甩出链刃横扫她前方的半圆区域，对被链刃命中的敌人造成额外伤害。击中一个敌人后，该技能在短时间内的下一次施放会发生变化，使她向前方的一条直线猛砸链刃，对命中的首个敌人造成额外伤害。",
        "flavor": "安蓓萨甩出链刃横扫她前方的半圆区域，对被链刃命中的敌人造成额外伤害"
      },
      "W": {
        "key": "W",
        "name": "铁令",
        "icon": "assets/abilities/ambessa_W.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            75,
            100,
            125,
            150
          ],
          "ad": 0.5,
          "type": "physical"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "desc": "对目标造成 <b>147</b> 点物理伤害，（+50% 攻击力），为自身提供 <b>95</b> 点护盾。",
        "original": "安蓓萨获得一道护盾，在短时间内摆出防守姿势，随后猛砸地面，对附近敌人造成伤害。如果她在防守姿势期间格挡了任何来自非小兵单位的伤害，该技能将造成额外伤害。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "E": {
        "key": "E",
        "name": "血戮",
        "icon": "assets/abilities/ambessa_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            40,
            60,
            80,
            100,
            120
          ],
          "ad": 0.4,
          "type": "physical",
          "hits": 2
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>117</b> 点物理伤害，共 <b>2</b> 段，（+40% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "安蓓萨环绕自身挥舞链刃，对附近的敌人们造成伤害和减速。若在施放该技能后使用【龙犬诡步】，则会在冲刺结束时进行第二次打击。",
        "flavor": "安蓓萨环绕自身挥舞链刃，对附近的敌人们造成伤害和减速"
      },
      "R": {
        "key": "R",
        "name": "公开处刑",
        "icon": "assets/abilities/ambessa_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ad": 0.8,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            40
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>361</b> 点物理伤害，（+80% 攻击力），为自身回复 <b>72</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "安蓓萨选择一条直线，然后瞬移到直线上相距最远的那个敌方英雄身旁，并在到达后压制该英雄。随后将目标砸向地面，对其造成伤害和晕眩。",
        "flavor": "随后将目标砸向地面，对其造成伤害和晕眩"
      }
    }
  },
  "mel": {
    "id": "mel",
    "alias": "Mel",
    "name": "梅尔",
    "title": "流光镜影",
    "region": "诺克萨斯",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 5,
    "tags": [
      "控制",
      "护盾",
      "法术",
      "辅助"
    ],
    "blurb": "梅尔·米达尔达是诺克萨斯旧贵族——米达尔达家族目前的第一顺位继承人。台前，她是优雅的贵族小姐；幕后，她是完美的政治家，对她遇到的每个人、每件事了然于胸，加以利用。在与神秘的黑色玫瑰接触之后，梅尔发现了母亲编织的层层谎言。也许是此生第一次，时局的发展超出了她的掌控。带着刚刚觉醒的魔法能力，梅尔乘船返回故乡探寻答案。许多人都想制服她体内的光，但梅尔的灵魂永远都昂扬倔强。",
    "quote": "",
    "color": "#f0735f",
    "color2": "#6f2432",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/mel.png",
    "splash": "assets/splash/mel.jpg",
    "stats": {
      "hp": 590,
      "hpLv": 107,
      "mp": 455,
      "mpLv": 38,
      "hpRegen": 6,
      "hpRegenLv": 0.55,
      "mpRegen": 9,
      "mpRegenLv": 0.9,
      "ad": 52,
      "adLv": 0,
      "armor": 21,
      "armorLv": 5.4,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 2.75,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "灼灼之光",
      "icon": "assets/passives/mel.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "每当梅尔使用技能，她的下一次攻击将额外附带3枚弹体（最多9枚）。当梅尔通过一次技能或攻击造成伤害时，她会施加【夺命残影】——一种可以无限叠加的效果。如果目标身上叠加了足够的夺命残影伤害量，则会在下一次被梅尔命中时被直接处决，同时消耗效果层数。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "耀光弹幕",
        "icon": "assets/abilities/mel_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            78,
            109,
            144,
            185,
            230
          ],
          "ap": 0.51,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>168</b> 点魔法伤害，（+51% 法术强度）。",
        "original": "梅尔发射一阵弹幕，造成魔法伤害。命中敌方英雄会缩减该技能的冷却时间。",
        "flavor": "梅尔发射一阵弹幕，造成魔法伤害"
      },
      "W": {
        "key": "W",
        "name": "灵魂折镜",
        "icon": "assets/abilities/mel_W.png",
        "cost": 100,
        "manaCosts": [
          100,
          75,
          50,
          25,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            0,
            0,
            0,
            0,
            0
          ],
          "ap": 0.05,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "lowestAlly"
        },
        "desc": "对目标造成 <b>3</b> 点魔法伤害，（+5% 法术强度），为生命最低的友军提供 <b>95</b> 点护盾。",
        "original": "梅尔发射一颗折射新星，摧毁碰到的敌方投射物，并射出魔法飞弹进行反击。新星还会为梅尔及其队友提供护盾并提升移动速度。",
        "flavor": "梅尔发射一颗折射新星，摧毁碰到的敌方投射物，并射出魔法飞弹进行反击"
      },
      "E": {
        "key": "E",
        "name": "阳炎涡旋",
        "icon": "assets/abilities/mel_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          50,
          60,
          70,
          80
        ],
        "type": "control",
        "dmg": {
          "base": [
            16,
            32,
            48,
            64,
            80
          ],
          "ap": 0.08,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>33</b> 点魔法伤害，（+8% 法术强度），施加 <b>1</b> 层定身。",
        "original": "梅尔发射一颗阳炎法球，禁锢中心区域的敌人并减速周围区域的敌人并造成持续伤害。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "鎏金蚀日",
        "icon": "assets/abilities/mel_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            150,
            200
          ],
          "ap": 0.3,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>196</b> 点魔法伤害，（+30% 法术强度）。",
        "original": "梅尔无视距离，对所有带有【夺命残影】层数的敌人进行打击，造成基于【夺命残影】层数的额外伤害。【鎏金蚀日】的技能等级会提升【夺命残影】的伤害。",
        "flavor": "【鎏金蚀日】的技能等级会提升【夺命残影】的伤害"
      }
    }
  },
  "yunara": {
    "id": "yunara",
    "alias": "Yunara",
    "name": "芸阿娜",
    "title": "不破之誓",
    "region": "符文之地",
    "roles": [
      "marksman"
    ],
    "roleName": "射手",
    "difficulty": 4,
    "tags": [
      "护盾"
    ],
    "blurb": "怀揣对艾欧尼亚的不渝之心，芸阿娜进入精神领域，度过了千百年与世隔绝的时光，执均衡教派的传说圣器“艾恩伊纳”，潜心修炼战法与武艺。芸阿娜曾立誓修除初生之土的一切失谐与纷争，纵有再多牺牲，这誓言与信念也未曾有一丝动摇。只是，如今的世界于她已是沧海桑田，旧日的暗影亦翻腾诡谲——芸阿娜的决心将面临前所未有的考验。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/yunara.png",
    "splash": "assets/splash/yunara.jpg",
    "stats": {
      "hp": 590,
      "hpLv": 110,
      "mp": 275,
      "mpLv": 45,
      "hpRegen": 4,
      "hpRegenLv": 0.55,
      "mpRegen": 7.5,
      "mpRegenLv": 0.75,
      "ad": 55,
      "adLv": 0,
      "armor": 25,
      "armorLv": 4.4,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.65,
      "asLv": 2,
      "ms": 325,
      "range": 575,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "初生之誓",
      "icon": "assets/passives/yunara.png",
      "desc": "暴击几率 <b>+15%</b>、暴击伤害 <b>+10%</b>。",
      "original": "芸阿娜的暴击造成额外魔法伤害。",
      "mods": {
        "crit": 15,
        "critDmg": 10
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "灵蕴拳",
        "icon": "assets/abilities/yunara_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>167</b> 点物理伤害，（+60% 攻击力）。",
        "original": "芸阿娜获得攻击速度、额外附带伤害并且她的攻击会散播至附近的敌人。",
        "flavor": "芸阿娜获得攻击速度、额外附带伤害并且她的攻击会散播至附近的敌人"
      },
      "W": {
        "key": "W",
        "name": "善恶轮 | 寂灭掌",
        "icon": "assets/abilities/yunara_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>185</b> 点物理伤害，（+60% 攻击力），施加 <b>1</b> 层迟滞。",
        "original": "芸阿娜发射一颗不停旋转的念珠，对敌人们造成伤害和减速。在她处于超凡形态期间，她转而发射一记射线，对敌人们造成伤害和减速。",
        "flavor": "芸阿娜发射一颗不停旋转的念珠，对敌人们造成伤害和减速"
      },
      "E": {
        "key": "E",
        "name": "明踪步 | 夜影翻",
        "icon": "assets/abilities/yunara_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            50,
            60,
            70,
            80
          ],
          "target": "self"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为自身提供 <b>81</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "芸阿娜获得移动速度并进入幽灵状态。在她处于超凡形态期间，她转而朝着一个方向冲刺。",
        "flavor": "芸阿娜获得移动速度并进入幽灵状态"
      },
      "R": {
        "key": "R",
        "name": "定圣诀",
        "icon": "assets/abilities/yunara_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>413</b> 点物理伤害，（+90% 攻击力）。",
        "original": "芸阿娜进入超凡形态，在此形态下，她的基础技能获得升级。",
        "flavor": "芸阿娜进入超凡形态，在此形态下，她的基础技能获得升级"
      }
    }
  },
  "locke": {
    "id": "locke",
    "alias": "Locke",
    "name": "洛克",
    "title": "灰烬驱魔人",
    "region": "符文之地",
    "roles": [
      "assassin",
      "mage"
    ],
    "roleName": "刺客 · 法师",
    "difficulty": 5,
    "tags": [
      "治疗",
      "真实伤害",
      "持续伤害",
      "法术"
    ],
    "blurb": "以符文铁钉为武器，擅长各类禁忌仪式，驱魔人考文·洛克出身自德玛西亚的神秘教派。生于谎言与虚伪之中的洛克自幼便明白一个道理——恶魔并非人类堕落的因，而是其必然的果。面对虚伪之人，洛克会毫不犹豫地撕开他们的灵魂，暴露出其中的谎言与黑暗——这个世界必须变得更加真实，驱魔只是一个开始。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/locke.png",
    "splash": "assets/splash/locke.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 109,
      "mp": 280,
      "mpLv": 60,
      "hpRegen": 9,
      "hpRegenLv": 0.9,
      "mpRegen": 7,
      "mpRegenLv": 0.8,
      "ad": 58,
      "adLv": 0,
      "armor": 32,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.688,
      "asLv": 3.3,
      "ms": 340,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "圣银穿心",
      "icon": "assets/passives/locke.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "洛克的攻击会附带额外的魔法伤害，伤害值基于敌人的已损失生命值而提升。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "伏魔三钉",
        "icon": "assets/abilities/locke_Q.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>135</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "洛克依次击出三颗驱魔大钉，对命中的敌人们造成伤害，并附上一层印记。洛克的攻击可以引爆印记，以造成额外伤害。",
        "flavor": "洛克依次击出三颗驱魔大钉，对命中的敌人们造成伤害，并附上一层印记"
      },
      "W": {
        "key": "W",
        "name": "灵焰仪式",
        "icon": "assets/abilities/locke_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          65,
          70,
          75,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ap": 0.5,
          "type": "true"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>153</b> 点真实伤害，（+50% 法术强度），为自身回复 <b>83</b> 点生命，施加 <b>2</b> 层灼烧。",
        "original": "洛克点燃自己的灵魂，从而获得攻击速度和移动速度，但会不断对自身造成伤害。技能结束时，洛克将回复一部分在技能持续期间受到的伤害。",
        "flavor": "技能结束时，洛克将回复一部分在技能持续期间受到的伤害"
      },
      "E": {
        "key": "E",
        "name": "灰猎无影",
        "icon": "assets/abilities/locke_E.png",
        "cost": 30,
        "manaCosts": [
          30,
          40,
          50,
          60,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对所有敌人造成 <b>135</b> 点魔法伤害，（+50% 法术强度），回复 <b>1</b> 点能量。",
        "original": "洛克传送至目标位置，并在下一次攻击时朝目标冲刺，对途经的敌人们造成伤害。",
        "flavor": "每次命中均可消耗伏魔三钉的印记"
      },
      "R": {
        "key": "R",
        "name": "万魔狱",
        "icon": "assets/abilities/locke_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ap": 0.75,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>365</b> 点魔法伤害，（+75% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "洛克扔出封印法器来对命中的敌人们造成伤害并且有可能将其处决。成功封印敌方英雄会为洛克提供额外强度。",
        "flavor": "洛克扔出封印法器来对命中的敌人们造成伤害并且有可能将其处决"
      }
    }
  },
  "sett": {
    "id": "sett",
    "alias": "Sett",
    "name": "瑟提",
    "title": "腕豪",
    "region": "艾欧尼亚",
    "roles": [
      "fighter",
      "tank"
    ],
    "roleName": "战士 · 坦克",
    "difficulty": 2,
    "tags": [
      "护盾",
      "重装"
    ],
    "blurb": "在与诺克萨斯的战争结束之后，艾欧尼亚的地下王国日渐兴起，瑟提在其中脱颖而出，成为了一方霸主。虽然他一开始只是纳沃利的搏击场里的无名小卒，但他有着一身蛮力，而且极其耐打，很快就名声鹊起。等到当地的搏击手尽数被他击败之后，瑟提靠着一腔勇武，掌控了自己曾经浴血奋战的搏击场。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/sett.png",
    "splash": "assets/splash/sett.jpg",
    "stats": {
      "hp": 670,
      "hpLv": 114,
      "mp": 0,
      "mpLv": 0,
      "hpRegen": 7,
      "hpRegenLv": 0.5,
      "mpRegen": 0,
      "mpRegenLv": 0,
      "ad": 60,
      "adLv": 0,
      "armor": 33,
      "armorLv": 4.7,
      "mr": 28,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 1.75,
      "ms": 340,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "沙场豪情",
      "icon": "assets/passives/sett.png",
      "desc": "每次普通攻击回复 <b>12</b> 点生命。",
      "original": "瑟提的普通攻击会交替使用左重拳和右重拳。右重拳稍微强一些和快一些。瑟提还很讨厌失败，因此会基于他的已损失生命值而获得额外的生命回复。",
      "mods": {
        "healOnAttack": 12
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "屈人之威",
        "icon": "assets/abilities/sett_Q.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            20,
            40,
            60,
            80,
            100
          ],
          "ad": 0.02,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>38</b> 点物理伤害，（+2% 攻击力）。",
        "original": "瑟提的下两次攻击将基于目标的最大生命值来造成额外伤害。瑟提也会在朝着敌方英雄移动时获得移动速度加成。",
        "flavor": "瑟提的下两次攻击将基于目标的最大生命值来造成额外伤害"
      },
      "W": {
        "key": "W",
        "name": "蓄意轰拳",
        "icon": "assets/abilities/sett_W.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            100,
            120,
            140,
            160
          ],
          "ad": 0.25,
          "type": "magic"
        },
        "target": "allEnemies",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "desc": "对所有敌人造成 <b>171</b> 点魔法伤害，（+25% 攻击力），为自身提供 <b>95</b> 点护盾。",
        "original": "瑟提会被动地将他受到的伤害储存为豪意。在施放时，瑟提会释放所有已储存的豪意来提供一层护盾并且重击一个区域，在区域中心造成真实伤害并在区域边缘造成物理伤害。",
        "flavor": "瑟提会被动地将他受到的伤害储存为豪意"
      },
      "E": {
        "key": "E",
        "name": "强手裂颅",
        "icon": "assets/abilities/sett_E.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0,
          0,
          0
        ],
        "type": "attack",
        "dmg": {
          "base": [
            50,
            70,
            90,
            110,
            130
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>155</b> 点物理伤害，（+60% 攻击力），施加 <b>1</b> 层晕眩。",
        "original": "瑟提将他两侧的所有敌人猛撞到一起，对他们造成伤害和晕眩效果。如果敌人仅位于他的一侧，那么他们只会被减速而不会被晕眩。",
        "flavor": "瑟提将他两侧的所有敌人猛撞到一起，对他们造成伤害和晕眩效果"
      },
      "R": {
        "key": "R",
        "name": "叹为观止",
        "icon": "assets/abilities/sett_R.png",
        "cost": 0,
        "manaCosts": [
          0,
          0,
          0
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ad": 1.2,
          "hp": 0.12,
          "type": "physical"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>634</b> 点物理伤害，（+120% 攻击力 + 12% 最大生命），施加 <b>1</b> 层晕眩。",
        "original": "瑟提将一名敌方英雄带到空中，然后将其猛砸到地上，在该英雄着陆后对其附近的所有敌人造成伤害和减速效果。",
        "flavor": "敌人离瑟提着陆的位置越远，受到的伤害越低"
      }
    }
  },
  "lillia": {
    "id": "lillia",
    "alias": "Lillia",
    "name": "莉莉娅",
    "title": "含羞蓓蕾",
    "region": "艾欧尼亚",
    "roles": [
      "fighter",
      "mage"
    ],
    "roleName": "战士 · 法师",
    "difficulty": 8,
    "tags": [
      "法术"
    ],
    "blurb": "羞怯难当的仙灵小鹿莉莉娅在艾欧尼亚的森林中蹦跳着游荡。她躲藏在凡人视线的边缘，因为凡人的神秘一直都让她着迷，同时也让她害怕。莉莉娅要查清楚为什么他们的梦境再也无法抵达幻梦树。如今她带着一根魔法树枝游历艾欧尼亚，寻找人们未实现的梦境。只有通过梦境，莉莉娅才能绽放，并帮助其他人解开恐惧的郁结，找寻内心的闪光。呦——！",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/lillia.png",
    "splash": "assets/splash/lillia.jpg",
    "stats": {
      "hp": 605,
      "hpLv": 105,
      "mp": 410,
      "mpLv": 50,
      "hpRegen": 2.5,
      "hpRegenLv": 0.55,
      "mpRegen": 11.5,
      "mpRegenLv": 0.95,
      "ad": 61,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 1.55,
      "as": 0.625,
      "asLv": 2.7,
      "ms": 330,
      "range": 325,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "梦满枝",
      "icon": "assets/passives/lillia.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "用一个技能命中一位英雄或野怪，将持续造成额外的最大生命值伤害。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "飞花挞",
        "icon": "assets/abilities/lillia_Q.png",
        "cost": 65,
        "manaCosts": [
          65,
          65,
          65,
          65,
          65
        ],
        "type": "attack",
        "dmg": {
          "base": [
            35,
            45,
            55,
            65,
            75
          ],
          "ap": 0.35,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>82</b> 点魔法伤害，（+35% 法术强度）。",
        "original": "被动部分：莉莉娅在用技能命中敌人时，会获得移动速度。主动部分：莉莉娅对附近的敌人造成魔法伤害，并对边缘的敌人造成额外真实伤害。",
        "flavor": "被动部分：莉莉娅在用技能命中敌人时，会获得移动速度"
      },
      "W": {
        "key": "W",
        "name": "惊惶木",
        "icon": "assets/abilities/lillia_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            100,
            120,
            140,
            160
          ],
          "ap": 0.35,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>163</b> 点魔法伤害，（+35% 法术强度）。",
        "original": "莉莉娅在附近的一个区域内造成伤害，并在该区域的中心造成大量伤害。",
        "flavor": "莉莉娅在附近的一个区域内造成伤害，并在该区域的中心造成大量伤害"
      },
      "E": {
        "key": "E",
        "name": "流涡种",
        "icon": "assets/abilities/lillia_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          70,
          70,
          70,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>135</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "莉莉娅猛掷出一枚种子，种子在着陆时会造成伤害和减速效果。如果种子未能命中任何东西，那么它将继续滚动，直到命中墙体或一名敌人为止。",
        "flavor": "莉莉娅猛掷出一枚种子，种子在着陆时会造成伤害和减速效果"
      },
      "R": {
        "key": "R",
        "name": "夜阑谣",
        "icon": "assets/abilities/lillia_R.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            100,
            150,
            200
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>202</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "莉莉娅使所有带着【梦尘】的敌人陷入困倦状态，然后陷入昏睡状态。这些敌人在被强制唤醒时会受到额外伤害。",
        "flavor": "莉莉娅使所有带着【梦尘】的敌人陷入困倦状态，然后陷入昏睡状态"
      }
    }
  },
  "gwen": {
    "id": "gwen",
    "alias": "Gwen",
    "name": "格温",
    "title": "灵罗娃娃",
    "region": "暗影岛",
    "roles": [
      "fighter"
    ],
    "roleName": "战士",
    "difficulty": 5,
    "tags": [
      "多段"
    ],
    "blurb": "格温是一个被魔法赋予了生命的玩偶，而她所挥使的正是当初创造了她自己的工具。格温无比珍惜这份机缘，踏出的每一步都承载着曾经主人的爱意。格温拥有控制“圣霭”的能力。这是一种来自远古的庇护性法术，她的剪刀、衣针和缝线都因圣霭而得到了庇佑。即便有这么多新奇的事物等待着格温，她既感到兴奋，但又带着强烈的使命感，决心拯救在这个破碎世界里艰难挣扎的人们。",
    "quote": "",
    "color": "#9dc7a4",
    "color2": "#3b5a4b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/gwen.png",
    "splash": "assets/splash/gwen.jpg",
    "stats": {
      "hp": 620,
      "hpLv": 115,
      "mp": 330,
      "mpLv": 40,
      "hpRegen": 9,
      "hpRegenLv": 0.9,
      "mpRegen": 7.5,
      "mpRegenLv": 0.7,
      "ad": 63,
      "adLv": 0,
      "armor": 39,
      "armorLv": 4.9,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.69,
      "asLv": 2.25,
      "ms": 340,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "千穿百孔",
      "icon": "assets/passives/gwen.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命。",
      "original": "格温的攻击会造成基于目标生命值的额外魔法伤害。她自身会获得治疗效果，数额相当于这个效果对英雄造成的一部分伤害值。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "快刀剪乱",
        "icon": "assets/abilities/gwen_Q.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            15,
            20,
            25,
            30
          ],
          "ap": 0.02,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>19</b> 点魔法伤害，（+2% 法术强度）。",
        "original": "格温在一个锥形区域剪切她的剪刀至多6次，来造成魔法伤害。格温的每次剪切会对中心区域的敌人造成真实伤害并对它们施加她的被动技能。",
        "flavor": "格温在一个锥形区域剪切她的剪刀至多6次，来造成魔法伤害"
      },
      "W": {
        "key": "W",
        "name": "丝缕缠流",
        "icon": "assets/abilities/gwen_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌并获得 <b>1</b> 点能量。",
        "original": "格温召唤圣霭来保护她免受圣霭外敌人的进攻。她只会被进入圣霭内的敌人们选为目标。",
        "flavor": "格温召唤圣霭来保护她免受圣霭外敌人的进攻"
      },
      "E": {
        "key": "E",
        "name": "断续疾走",
        "icon": "assets/abilities/gwen_E.png",
        "cost": 35,
        "manaCosts": [
          35,
          35,
          35,
          35,
          35
        ],
        "type": "attack",
        "dmg": {
          "base": [
            8,
            11,
            14,
            17,
            20
          ],
          "ap": 0.25,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>28</b> 点魔法伤害，（+25% 法术强度）。",
        "original": "格温冲刺一小段距离然后获得攻击速度、攻击距离和魔法伤害攻击特效，持续若干秒。如果她在此期间命中了一个敌人，那么这个技能的冷却时间会获得部分返还。",
        "flavor": "如果她在此期间命中了一个敌人，那么这个技能的冷却时间会获得部分返还"
      },
      "R": {
        "key": "R",
        "name": "引针簇射",
        "icon": "assets/abilities/gwen_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            30,
            60,
            90
          ],
          "ap": 0.08,
          "type": "magic",
          "hits": 2
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>58</b> 点魔法伤害，共 <b>2</b> 段，（+8% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "格温掷出一根针来对命中的敌人们造成减速、魔法伤害，并对命中的英雄们施加【千穿百孔】。这个技能至多可进行2段再次施放，每一段再次施放都会投掷更多的针，并造成更多伤害。",
        "flavor": ""
      }
    }
  },
  "renata": {
    "id": "renata",
    "alias": "Renata",
    "name": "烈娜塔 · 戈拉斯克",
    "title": "炼金男爵",
    "region": "祖安",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 8,
    "tags": [
      "护盾",
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "烈娜塔•戈拉斯克从童年家宅的灰烬中走出，仅凭自己的名字和父母的炼金术研究成果白手起家。在后来的几十年里，她成为了祖安炼金男爵中的首富，通过利益捆绑积累人脉。与她合作，就将获得难以计量的奖赏。与她作对，就将捶胸顿足悔不当初。但到最后，所有人都会成为她的附庸。",
    "quote": "",
    "color": "#b6e05a",
    "color2": "#3c4a1f",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/renata.png",
    "splash": "assets/splash/renata.jpg",
    "stats": {
      "hp": 545,
      "hpLv": 94,
      "mp": 350,
      "mpLv": 50,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 11.5,
      "mpRegenLv": 0.5,
      "ad": 49,
      "adLv": 0,
      "armor": 27,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 2.11,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "物尽其用",
      "icon": "assets/passives/renata.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "烈娜塔的攻击会造成额外伤害并标记敌人。烈娜塔的队友在对被标记的敌人造成伤害时可以造成额外伤害。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "铁腕竞合",
        "icon": "assets/abilities/renata_Q.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            125,
            170,
            215,
            260
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>187</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层晕眩。",
        "original": "烈娜塔发射一颗飞弹来禁锢命中的第一个敌人，并且可以再次施放这个技能来将该目标朝一个方向投掷。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "W": {
        "key": "W",
        "name": "及时救难",
        "icon": "assets/abilities/renata_W.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "guard",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "energy",
            "amount": 1
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为生命最低的友军回复 <b>83</b> 点生命，回复 <b>1</b> 点能量，抽 <b>1</b> 张牌。",
        "original": "烈娜塔增益一名友方英雄，让其打得更猛，延缓其死亡并且在其参与一次击杀后将其救活。",
        "flavor": "参与击杀后会刷新这个增益的持续时间"
      },
      "E": {
        "key": "E",
        "name": "忠诚激励",
        "icon": "assets/abilities/renata_E.png",
        "cost": 70,
        "manaCosts": [
          70,
          80,
          90,
          100,
          110
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            95,
            125,
            155,
            185
          ],
          "ap": 0.55,
          "type": "magic"
        },
        "target": "enemy",
        "shield": {
          "base": [
            50,
            65,
            80,
            95,
            110
          ],
          "ap": 0.5,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>147</b> 点魔法伤害，（+55% 法术强度），为生命最低的友军提供 <b>117</b> 点护盾，施加 <b>1</b> 层迟滞。",
        "original": "烈娜塔发射一对炼金科技飞弹，在命中时为友军提供护盾并对敌人造成伤害和减速。",
        "flavor": "@SpellModifierDescriptionAppend@"
      },
      "R": {
        "key": "R",
        "name": "恶意收购",
        "icon": "assets/abilities/renata_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "effects": [
          {
            "type": "shield",
            "amount": 90,
            "target": "self"
          }
        ],
        "desc": "获得 <b>162</b> 点护盾。",
        "original": "烈娜塔发射一道炼金波纹，使命中的敌人们都陷入狂暴状态。",
        "flavor": "烈娜塔发射一道炼金波纹，使命中的敌人们都陷入狂暴状态"
      }
    }
  },
  "aurora": {
    "id": "aurora",
    "alias": "Aurora",
    "name": "阿萝拉",
    "title": "双界灵兔",
    "region": "弗雷尔卓德",
    "roles": [
      "mage",
      "assassin"
    ],
    "roleName": "法师 · 刺客",
    "difficulty": 5,
    "tags": [
      "法术",
      "爆发"
    ],
    "blurb": "从诞生那一刻起，阿萝拉就能够在精神和物质领域之间游走；长大后，她决定细细探索精神领域的生物，于是远走他乡，寻觅未知。机缘巧合间，她遇见了一位迷失的半神，他在漫漫岁月中被遗忘，变得痛苦扭曲。此等绝望，阿萝拉无法坐视不管，她要帮这位狂野不羁的朋友找回他原本的身份，于是踏上了一段遍迹弗雷尔卓德的探寻之旅。",
    "quote": "",
    "color": "#9fd8ff",
    "color2": "#2c5470",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/aurora.png",
    "splash": "assets/splash/aurora.jpg",
    "stats": {
      "hp": 607,
      "hpLv": 110,
      "mp": 475,
      "mpLv": 30,
      "hpRegen": 6,
      "hpRegenLv": 0.55,
      "mpRegen": 8,
      "mpRegenLv": 0.8,
      "ad": 53,
      "adLv": 0,
      "armor": 23,
      "armorLv": 4.5,
      "mr": 32,
      "mrLv": 1.3,
      "as": 0.668,
      "asLv": 2,
      "ms": 335,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "驱灵奇术",
      "icon": "assets/passives/aurora.png",
      "desc": "每次普通攻击回复 <b>11</b> 点生命。",
      "original": "阿萝拉的技能或攻击伤害能从敌人身上抽离出灵物。被抽离灵物跟随阿萝拉并治疗她。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "飞去来咒",
        "icon": "assets/abilities/aurora_Q.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "attack",
        "dmg": {
          "base": [
            45,
            70,
            95,
            120,
            145
          ],
          "ap": 0.4,
          "type": "magic"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>103</b> 点魔法伤害，（+40% 法术强度）。",
        "original": "阿萝拉放出一道飞弹，诅咒所有命中的敌人。阿萝拉可以再次施放该技能，来将所有激活的诅咒抽回自己身上。诅咒在返回途中会对命中的敌人造成伤害。",
        "flavor": "阿萝拉放出一道飞弹，诅咒所有命中的敌人"
      },
      "W": {
        "key": "W",
        "name": "灵纱洞开",
        "icon": "assets/abilities/aurora_W.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "utility",
        "effects": [
          {
            "type": "energy",
            "amount": 1
          },
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "回复 <b>1</b> 点能量，抽 <b>1</b> 张牌。",
        "original": "阿萝拉跳向选定方向，并在落地时进入精神领域，在短时间内进入隐形状态并获得移动速度。",
        "flavor": "参与击杀一个敌方英雄后，会重置这个技能的冷却时间"
      },
      "E": {
        "key": "E",
        "name": "怪奇喷涌",
        "icon": "assets/abilities/aurora_E.png",
        "cost": 80,
        "manaCosts": [
          80,
          80,
          80,
          80,
          80
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            110,
            150,
            190,
            230
          ],
          "ap": 0.7,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>164</b> 点魔法伤害，（+70% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "阿萝拉打开界域之窗，施放出一道灵魂魔法洪流，让双界汇聚，放出一道灵物魔法震波，对敌人造成伤害和减速，然后阿萝拉也会向后跳到安全处。",
        "flavor": "施放该技能后，阿萝拉会向后位移一小段距离"
      },
      "R": {
        "key": "R",
        "name": "双界合一",
        "icon": "assets/abilities/aurora_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            175,
            275,
            375
          ],
          "ap": 0.6,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>347</b> 点魔法伤害，（+60% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "阿萝拉跳向选定方向，释放出一片灵冲击波，对命中的敌人造成伤害和减速。然后，她会创造一个区域来减速其中的敌人们，并且允许阿萝拉从该区域的一侧传送到另一侧。",
        "flavor": "阿萝拉跳向选定方向，释放出一片灵冲击波，对命中的敌人造成伤害和减速"
      }
    }
  },
  "nilah": {
    "id": "nilah",
    "alias": "Nilah",
    "name": "尼菈",
    "title": "不羁之悦",
    "region": "比尔吉沃特",
    "roles": [
      "fighter",
      "assassin"
    ],
    "roleName": "战士 · 刺客",
    "difficulty": 10,
    "tags": [
      "护盾",
      "爆发"
    ],
    "blurb": "尼菈是一名来自遥远异国的苦行战士。她不懈地寻找着世间最凶残、最雄伟的对手，渴望将它们彻底抹杀。她从遭囚许久的欢乐之主身上夺得了力量，却也因此丢失了所有情感——唯独剩下喜悦。相比她所获得的强大能力，这也许只是一点微小的代价。来自恶魔的流水化成了她手中无可匹敌的鞭剑，让尼菈足以挑战早已被世人遗忘的可怕危险。",
    "quote": "",
    "color": "#7fe0c8",
    "color2": "#1f4a4a",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/nilah.png",
    "splash": "assets/splash/nilah.jpg",
    "stats": {
      "hp": 570,
      "hpLv": 101,
      "mp": 350,
      "mpLv": 35,
      "hpRegen": 6,
      "hpRegenLv": 0.9,
      "mpRegen": 8.2,
      "mpRegenLv": 0.7,
      "ad": 58,
      "adLv": 0,
      "armor": 27,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.697,
      "asLv": 1.25,
      "ms": 340,
      "range": 225,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "喜色川流",
      "icon": "assets/passives/nilah.png",
      "desc": "每回合开始为生命最低的友军提供护盾；每次普通攻击回复 <b>11</b> 点生命。",
      "original": "尼菈在对小兵进行补刀时可获得提升过的经验值，并且能够增强与分享附近的来自她友方的治疗和护盾效果。",
      "mods": {
        "healOnAttack": 11
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 19,
              "target": "lowestAlly"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "游刃万变",
        "icon": "assets/abilities/nilah_Q.png",
        "cost": 30,
        "manaCosts": [
          30,
          30,
          30,
          30,
          30
        ],
        "type": "attack",
        "dmg": {
          "base": [
            5,
            10,
            15,
            20,
            25
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "self"
        },
        "desc": "对目标造成 <b>103</b> 点物理伤害，（+90% 攻击力），为自身提供 <b>95</b> 点护盾。",
        "original": "随着她鞭刃的一次抽击，尼菈对她所选方向中一条直线上命中的任何敌人们造成伤害。这个行动会在短时间里延伸她的攻击距离。",
        "flavor": "这个行动会在短时间里延伸她的攻击距离"
      },
      "W": {
        "key": "W",
        "name": "轻纱飞漾",
        "icon": "assets/abilities/nilah_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          45,
          30,
          15,
          0
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "尼菈将自身裹入迷雾中，提升她的移动速度并使她能够优雅地躲避所有即将到来的攻击。在迷雾期间，她接触到的任何友方英雄也都会获得这个效果。",
        "flavor": "在迷雾期间，她接触到的任何友方英雄也都会获得这个效果"
      },
      "E": {
        "key": "E",
        "name": "纵情逐流",
        "icon": "assets/abilities/nilah_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            70,
            80,
            90,
            100
          ],
          "ad": 0.2,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>129</b> 点物理伤害，（+20% 攻击力）。",
        "original": "尼菈热情洋溢地朝着她的目标冲刺，对她途经的任何敌人们造成伤害。",
        "flavor": "尼菈热情洋溢地朝着她的目标冲刺，对她途经的任何敌人们造成伤害"
      },
      "R": {
        "key": "R",
        "name": "神恩激荡",
        "icon": "assets/abilities/nilah_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            60,
            100,
            140
          ],
          "ad": 0.4,
          "type": "physical"
        },
        "target": "enemy",
        "shield": {
          "base": [
            45,
            52,
            64
          ],
          "ap": 0.25,
          "target": "lowestAlly"
        },
        "desc": "对目标造成 <b>150</b> 点物理伤害，（+40% 攻击力），为生命最低的友军提供 <b>95</b> 点护盾。",
        "original": "尼菈快乐洋溢地挥舞她的鞭刃，对她周围的敌人们造成伤害，然后用她的武器将他们拉得更加靠近。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "ksante": {
    "id": "ksante",
    "alias": "KSante",
    "name": "奎桑提",
    "title": "纳祖芒荣耀",
    "region": "恕瑞玛",
    "roles": [
      "tank",
      "fighter"
    ],
    "roleName": "坦克 · 战士",
    "difficulty": 9,
    "tags": [
      "护盾",
      "治疗",
      "重装"
    ],
    "blurb": "威武不屈的奎桑提，与山峦般的巨兽和残忍的飞升者不懈地战斗，只为保护自己的家园纳祖芒——恕瑞玛沙漠中一处明珠般的绿洲。但自从与曾经的伙伴分别，奎桑提意识到他要是渴望成为一名足够领导纳祖芒的英雄，就必须克服自己一心求胜的固执。只有这样，他才不会被自己的傲慢所吞噬，最终收获他所需的智慧，击溃那些足以威胁族人的恐怖对手。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/ksante.png",
    "splash": "assets/splash/ksante.jpg",
    "stats": {
      "hp": 625,
      "hpLv": 120,
      "mp": 320,
      "mpLv": 60,
      "hpRegen": 9.5,
      "hpRegenLv": 1,
      "mpRegen": 7,
      "mpRegenLv": 1,
      "ad": 64,
      "adLv": 0,
      "armor": 36,
      "armorLv": 5.2,
      "mr": 30,
      "mrLv": 2.1,
      "as": 0.688,
      "asLv": 2.5,
      "ms": 330,
      "range": 150,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "血性本能",
      "icon": "assets/passives/ksante.png",
      "desc": "最大生命 <b>+60</b>、护甲 <b>+6</b>。",
      "original": "奎桑提的技能会标记目标来使他的下一次攻击对其造成更多伤害。在全盛姿态下，奎桑提的所有攻击和技能造成更多伤害。",
      "mods": {
        "hp": 60,
        "armor": 6
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "无双陀斧",
        "icon": "assets/abilities/ksante_Q.png",
        "cost": 20,
        "manaCosts": [
          20,
          20,
          20,
          20,
          20
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "armor": 0.4,
          "mr": 0.4,
          "type": "physical"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>174</b> 点物理伤害，施加 <b>1</b> 层晕眩。",
        "original": "奎桑提进行打击，对一条较短直线内的所有敌人造成伤害和减速效果。命中敌人时会提供一层【无双陀斧】。在2层时，奎桑提会发射一道可将敌人拉近的冲击波。在全盛姿态下，冷却时间会缩短。",
        "flavor": "奎桑提进行打击，对一条较短直线内的所有敌人造成伤害和减速效果"
      },
      "W": {
        "key": "W",
        "name": "辟路先锋",
        "icon": "assets/abilities/ksante_W.png",
        "cost": 45,
        "manaCosts": [
          45,
          45,
          45,
          45,
          45
        ],
        "type": "attack",
        "dmg": {
          "base": [
            45,
            75,
            105,
            135,
            165
          ],
          "hp": 0.08,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "energy",
            "amount": 1
          }
        ],
        "desc": "对目标造成 <b>171</b> 点物理伤害，（+8% 最大生命），施加 <b>1</b> 层晕眩，回复 <b>1</b> 点能量。",
        "original": "奎桑提进行蓄力，期间获得伤害减免，然后进行冲刺，对敌人造成击退和晕眩。在全盛姿态下，造成提升过的伤害并且不再造成击退或晕眩。",
        "flavor": "奎桑提进行蓄力，期间获得伤害减免，然后进行冲刺，对敌人造成击退和晕眩"
      },
      "E": {
        "key": "E",
        "name": "大步驰援",
        "icon": "assets/abilities/ksante_E.png",
        "cost": 45,
        "manaCosts": [
          45,
          50,
          55,
          60,
          65
        ],
        "type": "guard",
        "shield": {
          "base": [
            80,
            120,
            160,
            200,
            240
          ],
          "hp": 0.15,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军提供 <b>144</b> 点护盾。",
        "original": "奎桑提进行冲刺并获得一个护盾。如果以一个友军为目标，则奎桑提的冲刺距离会提升并冲刺至该友军处，两人都会获得一个护盾。在全盛姿态下，冷却时间会缩短，并且速度会提升。",
        "flavor": "奎桑提进行冲刺并获得一个护盾"
      },
      "R": {
        "key": "R",
        "name": "傲岸雄姿",
        "icon": "assets/abilities/ksante_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            80,
            115,
            150
          ],
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>144</b> 点物理伤害，为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "奎桑提将一个敌人击退，并带其翻越沿途的任何墙体。然后，奎桑提进入【全盛姿态】并冲刺至其身后，获得提升过的伤害、治疗效果、以及转化过的各个技能，但代价是各防御属性降低。",
        "flavor": "奎桑提将一个敌人击退，并带其翻越沿途的任何墙体"
      }
    }
  },
  "smolder": {
    "id": "smolder",
    "alias": "Smolder",
    "name": "斯莫德",
    "title": "炽炎雏龙",
    "region": "符文之地",
    "roles": [
      "marksman",
      "mage"
    ],
    "roleName": "射手 · 法师",
    "difficulty": 6,
    "tags": [
      "治疗",
      "持续伤害",
      "法术"
    ],
    "blurb": "在诺克萨斯边境的嶙峋峭壁间，有一条幼龙正在龙母的密切注视下，学习领悟着作为卡玛维亚帝巨龙血脉继承者的意义。调皮的斯莫德每天都盼着长大，他总是寻找各式各样的借口，磨炼自己日益强大的能力。虽然他还年幼，可别对他的能力嗤之以鼻——只要打个喷嚏，他就能点燃整片森林。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/smolder.png",
    "splash": "assets/splash/smolder.jpg",
    "stats": {
      "hp": 575,
      "hpLv": 100,
      "mp": 300,
      "mpLv": 40,
      "hpRegen": 3.75,
      "hpRegenLv": 0.6,
      "mpRegen": 8.5,
      "mpRegenLv": 0.7,
      "ad": 58,
      "adLv": 0,
      "armor": 24,
      "armorLv": 4,
      "mr": 33,
      "mrLv": 1.1,
      "as": 0.638,
      "asLv": 4,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "龙之研习",
      "icon": "assets/passives/smolder.png",
      "desc": "参与击杀时回复 <b>1</b> 点能量并获得 <b>18</b> 点护盾。",
      "original": "用技能命中英雄和用超级灼热龙息 击杀敌人时会提供一层龙之研习。层数会提升斯莫德各基础技能的伤害。",
      "mods": {},
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "energy",
              "amount": 1
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ]
        }
      ]
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "超级灼热龙息",
        "icon": "assets/abilities/smolder_Q.png",
        "cost": 25,
        "manaCosts": [
          25,
          25,
          25,
          25,
          25
        ],
        "type": "attack",
        "dmg": {
          "base": [
            65,
            80,
            95,
            110,
            125
          ],
          "ad": 1.3,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "allEnemies"
          }
        ],
        "desc": "对所有敌人造成 <b>253</b> 点魔法伤害，（+130% 攻击力），施加 <b>2</b> 层灼烧。",
        "original": "斯莫德在一名敌人身上喷吐烈焰。随着他获得更多层数，这个技能会变得更加强力。",
        "flavor": "斯莫德在一名敌人身上喷吐烈焰"
      },
      "W": {
        "key": "W",
        "name": "阿嚏！",
        "icon": "assets/abilities/smolder_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            105,
            140,
            175,
            210
          ],
          "ad": 1.25,
          "ap": 0.8,
          "type": "physical"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>300</b> 点物理伤害，（+125% 攻击力 + 80% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>2</b> 层灼烧。",
        "original": "斯莫德发出一个萌萌的烈焰喷嚏，喷嚏会在命中敌人时爆炸。",
        "flavor": "斯莫德发出一个萌萌的烈焰喷嚏，喷嚏会在命中敌人时爆炸"
      },
      "E": {
        "key": "E",
        "name": "扑棱，扑棱，扑棱！",
        "icon": "assets/abilities/smolder_E.png",
        "cost": 65,
        "manaCosts": [
          65,
          65,
          65,
          65,
          65
        ],
        "type": "attack",
        "dmg": {
          "base": [
            10,
            15,
            20,
            25,
            30
          ],
          "ad": 0.3,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>49</b> 点物理伤害，（+30% 攻击力）。",
        "original": "斯莫德展翅高飞，无视地形并轰击生命值最低的敌人。",
        "flavor": "斯莫德展翅高飞，无视地形并轰击生命值最低的敌人"
      },
      "R": {
        "key": "R",
        "name": "妈----！",
        "icon": "assets/abilities/smolder_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            300,
            400
          ],
          "ad": 1.1,
          "ap": 1.0,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            100,
            135,
            170
          ],
          "ad": 0.5,
          "ap": 0.75,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "status",
            "status": "burn",
            "stacks": 2,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>529</b> 点物理伤害，（+110% 攻击力 + 100% 法术强度），为自身回复 <b>221</b> 点生命，施加 <b>1</b> 层迟滞，施加 <b>2</b> 层灼烧。",
        "original": "斯莫德召唤他的妈妈从天空喷吐烈焰，对她的烈焰中心的敌人们造成额外伤害和减速。",
        "flavor": "斯莫德的妈妈从天空喷吐烈焰，造成@TotalDamage@物理伤害"
      }
    }
  },
  "milio": {
    "id": "milio",
    "alias": "Milio",
    "name": "米利欧",
    "title": "明烛",
    "region": "以绪塔尔",
    "roles": [
      "support",
      "mage"
    ],
    "roleName": "辅助 · 法师",
    "difficulty": 5,
    "tags": [
      "护盾",
      "治疗",
      "法术",
      "辅助"
    ],
    "blurb": "米利欧是一个热心肠的以绪塔尔男孩，年纪轻轻就掌握了火焰的元素公理，还发现了一种全新的东西：安心火。有了全新的能力，米利欧打算帮全家结束流放的生活，进入育恩塔尔——就像祖母曾经那样。横穿以绪塔尔的密林，来到以绪奥肯以后，如今的米利欧准备直面维达利安并加入育恩塔尔，但他并不清楚在前方等待他的是什么样的试炼——和什么样的危险。",
    "quote": "",
    "color": "#a6e38a",
    "color2": "#2f5a2c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/milio.png",
    "splash": "assets/splash/milio.jpg",
    "stats": {
      "hp": 560,
      "hpLv": 88,
      "mp": 365,
      "mpLv": 43,
      "hpRegen": 5,
      "hpRegenLv": 0.5,
      "mpRegen": 11.5,
      "mpRegenLv": 0.4,
      "ad": 48,
      "adLv": 0,
      "armor": 26,
      "armorLv": 4.6,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.625,
      "asLv": 3,
      "ms": 330,
      "range": 525,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "热情洋溢！",
      "icon": "assets/passives/milio.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "米利欧的技能可以为队友提供增益，让他们下一次伤害造成更多伤害，并点燃目标。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "火爆飞踢",
        "icon": "assets/abilities/milio_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "attack",
        "dmg": {
          "base": [
            80,
            140,
            200,
            260,
            320
          ],
          "ap": 1.2,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "allEnemies"
          },
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>209</b> 点魔法伤害，（+120% 法术强度），施加 <b>1</b> 层迟滞，施加 <b>1</b> 层晕眩。",
        "original": "踢出一团火球，这个火球可击退一名敌人。火球在击中敌人时会弹至目标身后，对落地范围内的所有敌人造成伤害和减速效果。",
        "flavor": "踢出一团火球，这个火球可击退一名敌人"
      },
      "W": {
        "key": "W",
        "name": "依依不舍",
        "icon": "assets/abilities/milio_W.png",
        "cost": 90,
        "manaCosts": [
          90,
          100,
          110,
          120,
          130
        ],
        "type": "guard",
        "heal": {
          "base": [
            70,
            90,
            110,
            130,
            150
          ],
          "ap": 0.15,
          "target": "lowestAlly"
        },
        "desc": "为生命最低的友军回复 <b>134</b> 点生命。",
        "original": "创造一个强化地带，为地带中的友军们提供治疗效果并提升攻击距离。地带会跟随距离施法点最近的那名友方英雄。",
        "flavor": "创造一个强化地带，为地带中的友军们提供治疗效果并提升攻击距离"
      },
      "E": {
        "key": "E",
        "name": "融融情谊",
        "icon": "assets/abilities/milio_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            75,
            105,
            135,
            165
          ],
          "ap": 0.45,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为生命最低的友军提供 <b>105</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "米利欧为一名队友提供护盾，并暂时提升队友的移动速度。这个技能有2层充能。",
        "flavor": "米利欧为一名队友提供护盾，并暂时提升队友的移动速度"
      },
      "R": {
        "key": "R",
        "name": "生生不息",
        "icon": "assets/abilities/milio_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "heal": {
          "base": [
            150,
            250,
            330
          ],
          "ap": 0.5,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          },
          {
            "type": "cleanse"
          }
        ],
        "desc": "为生命最低的友军回复 <b>297</b> 点生命，施加 <b>1</b> 层定身。",
        "original": "米利欧释放一道舒心火焰波纹，治疗范围内的队友并净化他们身上的控制效果。",
        "flavor": "米利欧释放一道舒心火焰波纹，治疗范围内的队友并净化他们身上的控制效果"
      }
    }
  },
  "zaahen": {
    "id": "zaahen",
    "alias": "Zaahen",
    "name": "亚恒",
    "title": "不落魔锋",
    "region": "符文之地",
    "roles": [
      "fighter"
    ],
    "roleName": "战士",
    "difficulty": 2,
    "tags": [
      "治疗"
    ],
    "blurb": "亚恒是陨落的神，是圣洁与污秽的化身。身为暗裔，亚恒既要猎杀他的暗裔同胞，亦要抵挡那股随时可能将他吞噬的堕落之力。为了阻止疯狂降临，他曾自愿被封印进他的长刀；而如今，他再度行走于世间，怀着一颗崇高的心，和野兽般的本性。在亚恒的内心，一场永恒的战争从未停止——但只要他尚未落败，那些染指符文之地的奸邪就注定遭他斩灭。",
    "quote": "",
    "color": "#c9c2ef",
    "color2": "#3d3a55",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/zaahen.png",
    "splash": "assets/splash/zaahen.jpg",
    "stats": {
      "hp": 640,
      "hpLv": 114,
      "mp": 350,
      "mpLv": 55,
      "hpRegen": 7.5,
      "hpRegenLv": 0.8,
      "mpRegen": 8.15,
      "mpRegenLv": 0.75,
      "ad": 63,
      "adLv": 0,
      "armor": 36,
      "armorLv": 5,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.625,
      "asLv": 2.5,
      "ms": 345,
      "range": 175,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "不落之志",
      "icon": "assets/passives/zaahen.png",
      "desc": "攻击力 <b>+6</b>、最大生命 <b>+40</b>。",
      "original": "亚恒对敌方英雄打出的攻击和技能会为他提供【果决】层数，每层获得额外攻击力。当叠满【果决】时，亚恒获得攻击力提升并且能够复活。",
      "mods": {
        "ad": 6,
        "hp": 40
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "暗裔长刀",
        "icon": "assets/abilities/zaahen_Q.png",
        "cost": 25,
        "manaCosts": [
          25,
          25,
          25,
          25,
          25
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "stun",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>176</b> 点物理伤害，（+60% 攻击力），为自身回复 <b>83</b> 点生命，施加 <b>1</b> 层晕眩。",
        "original": "亚恒的下一次攻击进行两次斩击，造成额外伤害并治疗他自身。亚恒可以再次施放这个技能来让他的下一次攻击造成额外伤害并击飞他的目标。",
        "flavor": "亚恒的下一次攻击进行两次斩击，造成额外伤害并治疗他自身"
      },
      "W": {
        "key": "W",
        "name": "厄影回锋",
        "icon": "assets/abilities/zaahen_W.png",
        "cost": 50,
        "manaCosts": [
          50,
          50,
          50,
          50,
          50
        ],
        "type": "attack",
        "dmg": {
          "base": [
            70,
            100,
            130,
            160,
            190
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>194</b> 点物理伤害，（+60% 攻击力）。",
        "original": "亚恒对一个方向进行戳刺，对命中的敌人们造成伤害，然后将他们拉拽向他。",
        "flavor": "亚恒对一个方向进行戳刺，对命中的敌人们造成伤害，然后将他们拉拽向他"
      },
      "E": {
        "key": "E",
        "name": "赤金突袭",
        "icon": "assets/abilities/zaahen_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ad": 0.6,
          "type": "physical"
        },
        "target": "enemy",
        "desc": "对目标造成 <b>176</b> 点物理伤害，（+60% 攻击力）。",
        "original": "亚恒冲刺至一个位置然后切击他的周围。",
        "flavor": "亚恒冲刺至一个位置然后切击他的周围"
      },
      "R": {
        "key": "R",
        "name": "大赦",
        "icon": "assets/abilities/zaahen_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            180,
            270,
            360
          ],
          "ad": 0.9,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>426</b> 点物理伤害，（+90% 攻击力），为自身回复 <b>83</b> 点生命。",
        "original": "亚恒升空然后向下戳刺，对敌人造成伤害并治疗自身相当于一部分该造成伤害值的生命值。",
        "flavor": "@SpellModifierDescriptionAppend@"
      }
    }
  },
  "hwei": {
    "id": "hwei",
    "alias": "Hwei",
    "name": "彗",
    "title": "异画师",
    "region": "艾欧尼亚",
    "roles": [
      "mage",
      "support"
    ],
    "roleName": "法师 · 辅助",
    "difficulty": 9,
    "tags": [
      "控制",
      "护盾",
      "法术",
      "辅助"
    ],
    "blurb": "彗是一个郁郁寡欢的画家，在艾欧尼亚四处创作惊世佳作，只为惩戒恶人，宽慰弱者。在他的忧郁之下，藏着一颗斑驳、敏感的心，想象中的绚烂色彩与回忆中的凄惨尸骸始终萦绕在他脑海。彗寻求对自身光与暗的彻悟，而这份追寻也将不可避免地把他推向他的启蒙艺术家。以画笔和色盘，彗画出无尽的可能性，同时也在不断接近最终的答案，或是冰冷的绝望。",
    "quote": "",
    "color": "#e88ac4",
    "color2": "#7a3f9b",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/hwei.png",
    "splash": "assets/splash/hwei.jpg",
    "stats": {
      "hp": 580,
      "hpLv": 109,
      "mp": 480,
      "mpLv": 30,
      "hpRegen": 5.5,
      "hpRegenLv": 0.55,
      "mpRegen": 7.5,
      "mpRegenLv": 0.75,
      "ad": 54,
      "adLv": 0,
      "armor": 21,
      "armorLv": 4.7,
      "mr": 30,
      "mrLv": 1.3,
      "as": 0.69,
      "asLv": 2.5,
      "ms": 330,
      "range": 550,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "落款",
      "icon": "assets/passives/hwei.png",
      "desc": "法术强度 <b>+18</b>。",
      "original": "彗准备在那些受到他的技能伤害的敌人们身上留下落款。用另一个伤害型技能命中时，即可完成他的落款，将其留在敌人脚下。落款会在短暂延迟后引爆，对范围内的所有敌人造成魔法伤害。",
      "mods": {
        "ap": 18
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "主题：灾",
        "icon": "assets/abilities/hwei_Q.png",
        "cost": 80,
        "manaCosts": [
          80,
          90,
          100,
          110,
          120
        ],
        "type": "attack",
        "dmg": {
          "base": [
            60,
            85,
            110,
            135,
            160
          ],
          "ap": 0.5,
          "type": "magic"
        },
        "target": "allEnemies",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对所有敌人造成 <b>135</b> 点魔法伤害，（+50% 法术强度），施加 <b>1</b> 层定身。",
        "original": "彗将眼中所见的灾难逐一描绘，造成可怕的破坏力。这个技能会用这些伤害型技能替换掉彗的技能：没骨火、攒聚雷、连皴山。",
        "flavor": "彗将眼中所见的灾难逐一描绘，造成可怕的破坏力"
      },
      "W": {
        "key": "W",
        "name": "主题：靖",
        "icon": "assets/abilities/hwei_W.png",
        "cost": 90,
        "manaCosts": [
          90,
          95,
          100,
          105,
          110
        ],
        "type": "guard",
        "shield": {
          "base": [
            45,
            52,
            64,
            76,
            88
          ],
          "ap": 0.25,
          "target": "lowestAlly"
        },
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "为生命最低的友军提供 <b>95</b> 点护盾，抽 <b>1</b> 张牌。",
        "original": "彗画下眼中所见到的宁静，抚慰并激励众人。这个技能会用这些功能型技能替换掉彗的技能：飞染、渲浓、宿墨",
        "flavor": "彗画下眼中所见到的宁静，抚慰并激励众人"
      },
      "E": {
        "key": "E",
        "name": "主题：悚",
        "icon": "assets/abilities/hwei_E.png",
        "cost": 50,
        "manaCosts": [
          50,
          55,
          60,
          65,
          70
        ],
        "type": "control",
        "effects": [
          {
            "type": "status",
            "status": "root",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "施加 <b>1</b> 层定身。",
        "original": "彗将眼中所见到的恐怖景象付诸笔端，带来震慑人心的画面。这个技能会用这些控制型技能替换掉彗的技能：阴沉变意、滞涩幽瞳、双钩血喉。",
        "flavor": "彗将眼中所见到的恐怖景象付诸笔端，带来震慑人心的画面"
      },
      "R": {
        "key": "R",
        "name": "焚心绚华绘",
        "icon": "assets/abilities/hwei_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            200,
            325,
            450
          ],
          "ap": 0.8,
          "type": "magic"
        },
        "target": "enemy",
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>403</b> 点魔法伤害，（+80% 法术强度），施加 <b>1</b> 层迟滞。",
        "original": "彗画出深重的绝望。命中的第一个敌人会成为画卷的中心。画卷向四周展开，减速并伤害附近的敌人们。展开至最大时，或是中心的敌人死亡时，画卷会发生爆炸。",
        "flavor": "命中的第一个敌人会成为画卷的中心"
      }
    }
  },
  "naafiri": {
    "id": "naafiri",
    "alias": "Naafiri",
    "name": "纳亚菲利",
    "title": "百裂冥犬",
    "region": "恕瑞玛",
    "roles": [
      "assassin",
      "fighter"
    ],
    "roleName": "刺客 · 战士",
    "difficulty": 2,
    "tags": [
      "多段",
      "护盾",
      "治疗",
      "持续伤害"
    ],
    "blurb": "一望无际的恕瑞玛大漠上，回荡着嗥吠啸鸣的合唱，那是沙丘猎狗的呼号。这些凶狠的食肉动物会成群结队，在这片贫瘠的土地上争夺狩猎的资格。在众多狗群之中，有一群地位最高，因为它们不仅拥有犬科动物的血性，更有来自暗裔的远古力量。",
    "quote": "",
    "color": "#f5c46b",
    "color2": "#7a4a1c",
    "splashPos": "50% 20%",
    "portrait": "assets/champions/naafiri.png",
    "splash": "assets/splash/naafiri.jpg",
    "stats": {
      "hp": 610,
      "hpLv": 105,
      "mp": 400,
      "mpLv": 55,
      "hpRegen": 6.25,
      "hpRegenLv": 0.6,
      "mpRegen": 7.5,
      "mpRegenLv": 1,
      "ad": 55,
      "adLv": 0,
      "armor": 28,
      "armorLv": 4.2,
      "mr": 32,
      "mrLv": 2.05,
      "as": 0.663,
      "asLv": 2.1,
      "ms": 340,
      "range": 125,
      "ap": 30,
      "apLv": 2
    },
    "passive": {
      "name": "狂烈种群",
      "icon": "assets/passives/naafiri.png",
      "desc": "造成的伤害提高 <b>6%</b>。",
      "original": "纳亚菲利生成狗群伙伴，它们会在她攻击或施放技能时攻击目标。",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": []
    },
    "cards": {
      "Q": {
        "key": "Q",
        "name": "暗裔犬牙",
        "icon": "assets/abilities/naafiri_Q.png",
        "cost": 50,
        "manaCosts": [
          50,
          60,
          70,
          80,
          90
        ],
        "type": "attack",
        "dmg": {
          "base": [
            35,
            60,
            85,
            110,
            135
          ],
          "ad": 0.8,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            45,
            60,
            75,
            90,
            105
          ],
          "ad": 0.4,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "bleed",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>142</b> 点物理伤害，（+80% 攻击力），为自身回复 <b>81</b> 点生命，施加 <b>1</b> 层流血。",
        "original": "纳亚菲利猛投出两根犬牙，每根都会施加流血效果，或在目标已经流血时施加额外伤害。狗群伙伴们会跃向并攻击被这个技能命中的英雄或野怪。",
        "flavor": "狗群伙伴们会跃向并攻击被这个技能命中的英雄或野怪"
      },
      "W": {
        "key": "W",
        "name": "暴吼",
        "icon": "assets/abilities/naafiri_W.png",
        "cost": 60,
        "manaCosts": [
          60,
          60,
          60,
          60,
          60
        ],
        "type": "utility",
        "effects": [
          {
            "type": "draw",
            "amount": 1
          }
        ],
        "desc": "抽 <b>1</b> 张牌。",
        "original": "纳亚菲利变为不可被选取状态并强化她的狗群，生成额外的狗群伙伴并获得移动速度和攻击力提升。",
        "flavor": "狗群伙伴变为不可被选取状态并被召回至纳亚菲利"
      },
      "E": {
        "key": "E",
        "name": "剔骨本能",
        "icon": "assets/abilities/naafiri_E.png",
        "cost": 40,
        "manaCosts": [
          40,
          40,
          40,
          40,
          40
        ],
        "type": "attack",
        "dmg": {
          "base": [
            75,
            110,
            145,
            180,
            215
          ],
          "ad": 1.2,
          "type": "physical"
        },
        "target": "enemy",
        "heal": {
          "base": [
            40,
            40,
            50,
            60,
            70
          ],
          "ap": 0.2,
          "target": "self"
        },
        "desc": "对目标造成 <b>254</b> 点物理伤害，（+120% 攻击力），为自身回复 <b>83</b> 点生命。",
        "original": "纳亚菲利冲刺并伤害她附近一个区域内的敌人们，唤回她的狗群并完全回复它们的生命值。",
        "flavor": "狗群伙伴会变为不可被选取状态并被唤回至纳亚菲利处并回复100%生命值"
      },
      "R": {
        "key": "R",
        "name": "猎狗血性",
        "icon": "assets/abilities/naafiri_R.png",
        "cost": 100,
        "manaCosts": [
          100,
          100,
          100
        ],
        "type": "ultimate",
        "dmg": {
          "base": [
            150,
            250,
            350
          ],
          "ad": 1.2,
          "type": "physical",
          "hits": 2
        },
        "target": "enemy",
        "shield": {
          "base": [
            100,
            150,
            200
          ],
          "ad": 1.5,
          "target": "self"
        },
        "effects": [
          {
            "type": "status",
            "status": "slow",
            "stacks": 1,
            "target": "enemy"
          }
        ],
        "desc": "对目标造成 <b>389</b> 点物理伤害，共 <b>2</b> 段，（+120% 攻击力），为自身提供 <b>180</b> 点护盾，施加 <b>1</b> 层迟滞。",
        "original": "纳亚菲利与她的狗群伙伴们一起向一个英雄冲刺，然后造成伤害。如果纳亚菲利参与了一次击杀，那么她会显形附近的敌方英雄们并且可以再次施放这个技能一次。第二次施放会提供一个护盾。",
        "flavor": "纳亚菲利与她的狗群伙伴们一起向一个英雄冲刺，然后造成伤害"
      }
    }
  }
};
  const CHAMPION_ORDER = [
  "annie",
  "olaf",
  "galio",
  "twistedfate",
  "xinzhao",
  "urgot",
  "leblanc",
  "vladimir",
  "fiddlesticks",
  "kayle",
  "masteryi",
  "alistar",
  "ryze",
  "sion",
  "sivir",
  "soraka",
  "teemo",
  "tristana",
  "warwick",
  "nunu",
  "missfortune",
  "ashe",
  "tryndamere",
  "jax",
  "morgana",
  "zilean",
  "singed",
  "evelynn",
  "twitch",
  "karthus",
  "chogath",
  "amumu",
  "rammus",
  "anivia",
  "shaco",
  "drmundo",
  "sona",
  "kassadin",
  "irelia",
  "janna",
  "gangplank",
  "corki",
  "karma",
  "taric",
  "veigar",
  "trundle",
  "swain",
  "caitlyn",
  "blitzcrank",
  "malphite",
  "katarina",
  "nocturne",
  "maokai",
  "renekton",
  "jarvaniv",
  "elise",
  "orianna",
  "monkeyking",
  "brand",
  "leesin",
  "vayne",
  "rumble",
  "cassiopeia",
  "skarner",
  "heimerdinger",
  "nasus",
  "nidalee",
  "udyr",
  "poppy",
  "gragas",
  "pantheon",
  "ezreal",
  "mordekaiser",
  "yorick",
  "akali",
  "kennen",
  "garen",
  "leona",
  "malzahar",
  "talon",
  "riven",
  "kogmaw",
  "shen",
  "lux",
  "xerath",
  "shyvana",
  "ahri",
  "graves",
  "fizz",
  "volibear",
  "rengar",
  "varus",
  "nautilus",
  "viktor",
  "sejuani",
  "fiora",
  "ziggs",
  "lulu",
  "draven",
  "hecarim",
  "khazix",
  "darius",
  "jayce",
  "lissandra",
  "diana",
  "quinn",
  "syndra",
  "aurelionsol",
  "kayn",
  "zoe",
  "zyra",
  "kaisa",
  "seraphine",
  "gnar",
  "zac",
  "yasuo",
  "velkoz",
  "taliyah",
  "camille",
  "akshan",
  "belveth",
  "braum",
  "jhin",
  "kindred",
  "zeri",
  "jinx",
  "tahmkench",
  "briar",
  "viego",
  "senna",
  "lucian",
  "zed",
  "kled",
  "ekko",
  "qiyana",
  "vi",
  "aatrox",
  "nami",
  "azir",
  "yuumi",
  "samira",
  "thresh",
  "illaoi",
  "reksai",
  "ivern",
  "kalista",
  "bard",
  "rakan",
  "xayah",
  "ornn",
  "sylas",
  "neeko",
  "aphelios",
  "rell",
  "pyke",
  "vex",
  "yone",
  "ambessa",
  "mel",
  "yunara",
  "locke",
  "sett",
  "lillia",
  "gwen",
  "renata",
  "aurora",
  "nilah",
  "ksante",
  "smolder",
  "milio",
  "zaahen",
  "hwei",
  "naafiri"
];
  global.ArenaData = global.ArenaData || {};
  global.ArenaData.CHAMPIONS = CHAMPIONS;
  global.ArenaData.CHAMPION_ORDER = CHAMPION_ORDER;
})(window);
