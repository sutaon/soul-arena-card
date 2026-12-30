/* ==========================================================================
   斗魂牌局 · SOUL ARENA — 海克斯 / 强化符文数据
   由 tools/build_augments.py 从《英雄联盟》客户端数据自动生成，请勿手改。
   位阶：silver / gold / prismatic / event；同名跨模式条目已合并。
   ========================================================================== */
(function (global) {
  'use strict';

  const DATA = [
    {
      "id": "aug_3",
      "name": "虚无强化符文",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/3.png",
      "original": "虚无",
      "desc": "立刻获得 <b>1</b> 个随机强化符文，并使你已拥有的强化符文效果提高 <b>5%</b>。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "dmgAmp": 0.04
      }
    },
    {
      "id": "aug_7",
      "name": "大力",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/7.png",
      "original": "获得% () 攻击力。",
      "desc": "获得 <b>12</b> 点攻击力；每次普通攻击额外造成 <b>4</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "ad": 12,
        "basicBonus": 4
      }
    },
    {
      "id": "aug_8",
      "name": "雪橇战术",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速",
        "功能"
      ],
      "icon": "assets/augments/8.png",
      "original": "在每场战斗回合开始时，生成一个【战地雪橇】。",
      "desc": "每回合开始时获得 <b>6</b> 点护盾并回复 <b>6</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "roundShield": 6,
        "roundHeal": 6
      }
    },
    {
      "id": "aug_9",
      "name": "霸符兄弟",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速",
        "功能"
      ],
      "icon": "assets/augments/9.png",
      "original": "你获得余烬之冠和洞悉之冠。 余烬之冠：普攻对敌方英雄造成灼烧和减速。在非战斗状态下回复你的一部分最大生命值。 洞悉之冠：获得技能急速，并且每秒回复法力值和能量值。",
      "desc": "每次普通攻击会点燃目标：每回合结束时受到 <b>7</b> 点魔法伤害，灼烧可无限叠加。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 7,
        "dmgAmp": 0.05
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "点燃目标"
        }
      ]
    },
    {
      "id": "aug_10",
      "name": "炮灰",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/10.png",
      "original": "你会被一门大炮给发射进战斗中。",
      "desc": "战斗开始时获得 <b>10</b> 点护盾，并额外抽取 <b>1</b> 张牌。",
      "kind": "trigger",
      "mods": {
        "startShield": 10,
        "roundDraw": 1
      },
      "triggers": [
        {
          "on": "battleStart",
          "effects": [
            {
              "type": "draw",
              "value": 1
            }
          ],
          "text": "炮灰：被发射进场"
        }
      ]
    },
    {
      "id": "aug_12",
      "name": "王车易位",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军",
        "功能"
      ],
      "icon": "assets/augments/12.png",
      "original": "获得召唤师技能王车易位。 与你的友军交换位置，并为你俩都提供%移动速度和护盾值，持续秒。",
      "desc": "获得召唤师技能牌王车易位：与友军共享增益，双方获得 <b>15%</b> 移动速度和 <b>15</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "ms": 10,
        "roundShield": 12,
        "healPower": 8
      }
    },
    {
      "id": "aug_17",
      "name": "职业杀手",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "经济"
      ],
      "icon": "assets/augments/17.png",
      "original": "每一回合，标记一个对方英雄。 该英雄承受%额外伤害并且在被击杀时提供+金币。",
      "desc": "每回合开始时额外获得 <b>15</b> 金币，用来购买装备或刷新强化符文。",
      "kind": "economy",
      "mods": {
        "goldPerRound": 15
      }
    },
    {
      "id": "aug_22",
      "name": "灵巧",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/22.png",
      "original": "获得 %攻击速度。",
      "desc": "获得 <b>8%</b> 攻击速度；每次普通攻击额外造成 <b>3</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "asPct": 8,
        "basicBonus": 3
      }
    },
    {
      "id": "aug_25",
      "name": "俯冲轰炸",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "友军",
        "伤害"
      ],
      "icon": "assets/augments/25.png",
      "original": "你的队伍在每回合的第一次阵亡会爆炸，对附近的敌人们造成目标%最大生命值的真实伤害（真实伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "最大生命值提高 <b>8%</b>；每回合开始时回复 <b>6</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "hpPct": 8,
        "roundHeal": 6
      }
    },
    {
      "id": "aug_26",
      "name": "唯快不破",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/26.png",
      "original": "你每比目标多10移动速度，则对其多造成%额外伤害。 这个回合的额外伤害： 额外伤害总和：",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_28",
      "name": "侵蚀",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能",
        "伤害"
      ],
      "icon": "assets/augments/28.png",
      "original": "对敌人造成伤害时会施加一层持续秒的%护甲和魔法抗性击碎效果，至多在层时击碎%。",
      "desc": "对敌人造成伤害会削低其 <b>8%</b> 护甲与魔抗，最多 <b>5</b> 层，持续 <b>2</b> 回合。",
      "kind": "trigger",
      "mods": {
        "armorPenPct": 10,
        "magicPenPct": 10
      },
      "triggers": [
        {
          "on": "damageDealt",
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "侵蚀：护甲崩解"
        }
      ]
    },
    {
      "id": "aug_31",
      "name": "活力焕发",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久",
        "功能"
      ],
      "icon": "assets/augments/31.png",
      "original": "让你进行引导来回复生命值和法力值。然后你会获得持续秒的%移动速度。 这个回合造成的治疗效果： 造成治疗效果的总和：",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_32",
      "name": "裁决使",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "移速"
      ],
      "icon": "assets/augments/32.png",
      "original": "对生命值低于%的敌人们多造成%伤害。在参与击杀后重置你的基础技能。 这个回合的额外伤害： 额外伤害总和：",
      "desc": "对生命值低于 <b>35%</b> 的敌人造成的伤害提高 <b>15%</b>；参与击杀后刷新你的基础技能牌。",
      "kind": "trigger",
      "mods": {
        "lowHpAmp": 0.15,
        "executeBonus": 15
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "draw",
              "value": 1
            }
          ],
          "text": "裁决使：刷新基础技能"
        }
      ]
    },
    {
      "id": "aug_34",
      "name": "堕落圣盾",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "耐久"
      ],
      "icon": "assets/augments/34.png",
      "original": "带着一个持续秒且可吸收魔法伤害的黑暗之盾开始战斗。黑暗之盾会阻挡限制效果和定身效果，直到它被打破。 已生成的护盾值总和： 已阻挡的定身类技能总数：",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.08,
        "dmgAmp": 0.04
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_37",
      "name": "急救用具",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能",
        "耐久"
      ],
      "icon": "assets/augments/37.png",
      "original": "获得%治疗和护盾强度。",
      "desc": "你的治疗与护盾效果提高 <b>8%</b>；每次治疗或为友军提供护盾时，额外提供 <b>6</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "healPower": 8,
        "shieldPower": 8
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "shield",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "护佑：额外护盾"
        }
      ]
    },
    {
      "id": "aug_39",
      "name": "冰霜 幽灵",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/39.png",
      "original": "每秒，自动施放秒禁锢给附近的敌人们。 这个回合已禁锢的敌人数量： 已禁锢敌人的总数：",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.08,
        "dmgAmp": 0.04
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_40",
      "name": "冰封地基",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/40.png",
      "original": "获得召唤师技能冰封地基。 冰封地基会在一个位置上召唤一道冰墙。",
      "desc": "获得召唤师技能牌冰封地基：使所有敌人减速 <b>40%</b>，持续 <b>1</b> 回合，并为你提供 <b>10</b> 点护甲。",
      "kind": "stat",
      "mods": {
        "statusAmp": 0.2,
        "armor": 10
      }
    },
    {
      "id": "aug_42",
      "name": "恶趣味",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/42.png",
      "original": "定身或缚地敌方英雄时回复生命值。 这个回合已造成的治疗效果： 已造成治疗效果的总和：",
      "desc": "每当你定身敌人，回复 <b>10</b> 点生命值；你的治疗和护盾效果提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "healPower": 8,
        "roundHeal": 6
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "heal",
              "amount": 10,
              "target": "self"
            }
          ],
          "text": "恶趣味：折磨回馈"
        }
      ]
    },
    {
      "id": "aug_43",
      "name": "位移魔术",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/43.png",
      "original": "被动：每当你使用一个移动技能时留下一个标记。 主动：回到你最后留下的那个标记的位置。然后你会获得持续秒的%移动速度。",
      "desc": "每当你打出一张防御牌，获得 <b>15</b> 点护甲和魔抗；每回合第一次受到伤害时，将其降低 <b>30%</b>。",
      "kind": "stat",
      "mods": {
        "ms": 10,
        "dmgReduce": 5
      }
    },
    {
      "id": "aug_44",
      "name": "冰寒",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/44.png",
      "original": "你的减速效果可使移动速度降低额外的。",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_46",
      "name": "炼狱龙魂",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/46.png",
      "original": "你获得炼狱龙魂，使用技能或攻击命中敌人时造成额外伤害。",
      "desc": "获得炼狱之力：每次普通攻击或技能牌命中额外造成 <b>8</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "basicBonus": 8,
        "dmgAmp": 0.04
      }
    },
    {
      "id": "aug_49",
      "name": "果汁盒",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/49.png",
      "original": "每回合，你的战队中的每个人都获得饮品。",
      "desc": "每回合开始时，你的队伍每人获得 <b>1</b> 瓶果汁：回复 <b>15</b> 点生命值并获得 <b>10</b> 金币。",
      "kind": "economy",
      "mods": {
        "roundHeal": 15,
        "goldPerRound": 10
      }
    },
    {
      "id": "aug_51",
      "name": "点亮他们！",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/51.png",
      "original": "每第4次攻击造成额外魔法伤害（魔法伤害） 攻击特效 。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每第 <b>4</b> 次普通攻击发射 <b>4</b> 枚飞弹，每枚造成 <b>6</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 6
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 4
          },
          "effects": [
            {
              "type": "damage",
              "amount": 6,
              "dmgType": "magic",
              "target": "randomEnemy",
              "hits": 4
            }
          ],
          "text": "点亮他们：飞弹齐射"
        }
      ]
    },
    {
      "id": "aug_55",
      "name": "午夜快递",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军",
        "功能"
      ],
      "icon": "assets/augments/55.png",
      "original": "每12秒自动施放以朝你的友军投掷一个灯笼。 友军可通过点击灯笼来位移到你身边。",
      "desc": "每 <b>2</b> 回合为生命值最低的友军投掷灯笼：回复 <b>12</b> 点生命值并提供 <b>10</b> 点护盾。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 12,
        "healPower": 10
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "heal",
              "amount": 12,
              "target": "lowestAlly"
            },
            {
              "type": "shield",
              "amount": 10,
              "target": "lowestAlly"
            }
          ],
          "text": "午夜快递：灯笼投递"
        }
      ]
    },
    {
      "id": "aug_56",
      "name": "由心及物",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/56.png",
      "original": "获得生命值。",
      "desc": "最大生命值提高 <b>8%</b>；每回合开始时回复 <b>6</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "hpPct": 8,
        "roundHeal": 6
      }
    },
    {
      "id": "aug_57",
      "name": "山脉龙魂",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/57.png",
      "original": "你获得【山脉龙魂】，在脱离战斗之后获得持续一小段时间的护盾值。 已生成的护盾值总和：",
      "desc": "每回合开始时获得 <b>6</b> 点护盾；你的护盾效果提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 6,
        "shieldPower": 8
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_60",
      "name": "海洋龙魂",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/60.png",
      "original": "获得海洋龙魂，在对敌方英雄造成伤害后提供高额的生命和法力回复。",
      "desc": "每回合开始时回复 <b>6</b> 点生命值；你的治疗和护盾效果提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 6,
        "healPower": 8
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "生命回复"
        }
      ]
    },
    {
      "id": "aug_69",
      "name": "退敌力场",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/69.png",
      "original": "在你跌下%生命值时，对附近的敌人们造成击退和持续秒的%减速。(秒冷却时间或在阵亡时重置)",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.08,
        "dmgAmp": 0.04
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_73",
      "name": "暗影疾奔",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/73.png",
      "original": "在使用一个冲刺、闪烁或传送类技能或离开潜行状态之后，获得持续秒的移动速度。",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_76",
      "name": "天音爆",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "友军",
        "功能"
      ],
      "icon": "assets/augments/76.png",
      "original": "在为你的友军提供增益效果、治疗效果或护盾效果时，会对其附近的敌人们造成真实伤害（真实伤害）和持续秒的%减速。 每次施放有秒冷却时间。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每当你治疗或护盾友军，对其附近的敌人造成 <b>12</b> 点真实伤害并减速 <b>30%</b>。",
      "kind": "trigger",
      "mods": {
        "healPower": 10
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "damage",
              "amount": 12,
              "dmgType": "true",
              "target": "randomEnemy"
            },
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ],
          "text": "天音爆：音波冲击"
        }
      ]
    },
    {
      "id": "aug_80",
      "name": "会心防守",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/80.png",
      "original": "你可以使用你的暴击几率(最大%几率)来进行会心防御，使你有一定几率来使所受伤害降低。 获得%暴击几率。",
      "desc": "获得 <b>12%</b> 暴击几率；每次受到伤害时，有 <b>12%</b> 几率将这次伤害降低 <b>30%</b>。",
      "kind": "stat",
      "mods": {
        "crit": 12,
        "dmgReduceCrit": 30
      }
    },
    {
      "id": "aug_82",
      "name": "残暴之力",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/82.png",
      "original": "获得攻击力、技能急速和穿甲。",
      "desc": "获得 <b>15</b> 点攻击力、<b>10</b> 点技能急速和 <b>8</b> 点穿甲。",
      "kind": "stat",
      "mods": {
        "ad": 15,
        "haste": 10,
        "lethality": 8
      }
    },
    {
      "id": "aug_85",
      "name": "折磨之叉",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/85.png",
      "original": "定身或缚地敌方英雄时还会施加一层灼烧，在秒的持续时间里每秒持续造成%最大生命值的魔法伤害。 这个灼烧可无限叠加。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每当你定身或减速敌人，会对其施加 <b>1</b> 层灼烧：每回合结束时受到 <b>4</b> 点魔法伤害，可无限叠加。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.08
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "折磨：控制点燃"
        }
      ]
    },
    {
      "id": "aug_87",
      "name": "台风",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/87.png",
      "original": "你的攻击会对一个额外目标发射一根弩箭，这个弩箭会造成%伤害并施加 攻击特效 。",
      "desc": "你的普通攻击会额外攻击 <b>1</b> 名敌人，造成 <b>60%</b> 攻击力的伤害并施加攻击特效。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 8
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "damage",
              "amount": 12,
              "dmgType": "physical",
              "target": "randomEnemy"
            }
          ],
          "text": "台风：额外弩箭"
        }
      ]
    },
    {
      "id": "aug_91",
      "name": "良性循环",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "耐久"
      ],
      "icon": "assets/augments/91.png",
      "original": "你的治疗效果提供额外的%护盾，而你的护盾提供额外的%治疗效果。 已造成的治疗效果总和： 已生成的护盾值总和：",
      "desc": "每回合开始时获得 <b>6</b> 点护盾；你的护盾效果提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 6,
        "shieldPower": 8
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_93",
      "name": "热身动作",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/93.png",
      "original": "获得召唤师技能热身动作。 引导你的内在之舞，每秒使你的伤害提升2%，至多至%。",
      "desc": "牌组中额外加入一张召唤师技能牌【热身动作】；每回合额外抽 <b>1</b> 张牌，本回合你每打出一张牌造成的伤害提高 <b>2%</b>，最多叠加 <b>10</b> 层。",
      "kind": "trigger",
      "mods": {
        "roundDraw": 1,
        "dmgAmp": 0.05,
        "extraCard": "warmup"
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "dmgAmp",
              "amount": 0.02,
              "turns": 1
            }
          ],
          "text": "热身动作：伤害 +2%"
        }
      ]
    },
    {
      "id": "aug_97",
      "name": "巫师式思考",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "通用"
      ],
      "icon": "assets/augments/97.png",
      "original": "获得法术强度。",
      "desc": "获得 <b>20</b> 点法术强度；每当你打出一张技能牌，额外获得 <b>4</b> 点法术强度，持续到回合结束。",
      "kind": "trigger",
      "mods": {
        "ap": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 4,
              "turns": 1
            }
          ],
          "text": "法术涌动"
        }
      ]
    },
    {
      "id": "aug_102",
      "name": "请勿追击",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/102.png",
      "original": "你无视单位的碰撞体积并在身后留下一条剧毒踪迹，对其中的敌人造成每秒魔法伤害（魔法伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "获得 <b>20</b> 点法术强度；每当你打出一张技能牌，额外获得 <b>4</b> 点法术强度，持续到回合结束。",
      "kind": "trigger",
      "mods": {
        "ap": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 4,
              "turns": 1
            }
          ],
          "text": "法术涌动"
        }
      ]
    },
    {
      "id": "aug_105",
      "name": "家园卫士",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/105.png",
      "original": "获得%移动速度，在受到伤害后失效秒。",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_108",
      "name": "自我毁灭",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "通用",
        "功能"
      ],
      "icon": "assets/augments/108.png",
      "original": "每秒自动施放，在你的身上黏附一个炸弹，在爆炸时，对附近的敌人们造成%最大生命值真实伤害（真实伤害）和秒击飞效果。",
      "desc": "每 <b>3</b> 回合在身上引爆一枚炸弹：对附近所有敌人造成 <b>20</b> 点真实伤害，并使其眩晕 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 20
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "true",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "stun",
              "stacks": 1
            }
          ],
          "text": "自我毁灭：引爆"
        }
      ]
    },
    {
      "id": "aug_110",
      "name": "晾衣绳",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "友军"
      ],
      "icon": "assets/augments/110.png",
      "original": "有一条灵链连接着你的战队，不断地对它触碰到的那些敌人们造成每秒魔法伤害（魔法伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "获得 <b>20</b> 点法术强度；每当你打出一张技能牌，额外获得 <b>4</b> 点法术强度，持续到回合结束。",
      "kind": "trigger",
      "mods": {
        "ap": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 4,
              "turns": 1
            }
          ],
          "text": "法术涌动"
        }
      ]
    },
    {
      "id": "aug_112",
      "name": "终极不可阻挡",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/112.png",
      "original": "在你使用你的终极技能后，你获得持续秒的控制免疫。 (秒冷却时间)。",
      "desc": "每当你打出终极技能牌，获得 <b>1</b> 回合的控制免疫和 <b>15</b> 点护甲与魔抗。",
      "kind": "trigger",
      "mods": {
        "armor": 10,
        "mr": 10
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "slot": "R"
          },
          "effects": [
            {
              "type": "buff",
              "stat": "armor",
              "amount": 15,
              "turns": 1
            }
          ],
          "text": "终极不可阻挡：霸体"
        }
      ]
    },
    {
      "id": "aug_120",
      "name": "超越死亡的效劳",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/120.png",
      "original": "在你每回合第一次即将阵亡时，转而回满生命值并在秒里持续衰减。 在你的生命值正在衰减的状态下，参与击杀一名敌方英雄后，会使衰减停止并将你的生命值设置为%最大生命值。",
      "desc": "每回合第一次受到致命伤害时，转而回满生命值并在 <b>2</b> 回合内持续衰减；期间参与击杀可停止衰减并保留 <b>30%</b> 生命值。",
      "kind": "trigger",
      "mods": {
        "reviveOnce": true,
        "revivePct": 80
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.1
          },
          "effects": [
            {
              "type": "heal",
              "amount": 30,
              "target": "self"
            }
          ],
          "text": "超越死亡的效劳：拒绝死亡"
        }
      ]
    },
    {
      "id": "aug_136",
      "name": "扇巴掌",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/136.png",
      "original": "当前适应之力：",
      "desc": "每次普通攻击额外造成 <b>8</b> 点魔法伤害，并永久获得 <b>2</b> 点适应之力（攻击力或法术强度）。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 8
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "buff",
              "stat": "ad",
              "amount": 2,
              "turns": 99
            }
          ],
          "text": "扇巴掌：适应之力 +2"
        }
      ]
    },
    {
      "id": "aug_138",
      "name": "渴血",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/138.png",
      "original": "获得%全能吸血。",
      "desc": "获得 <b>6%</b> 全能吸血；每次造成伤害回复 <b>6</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "omnivamp": 6,
        "roundHeal": 6
      }
    },
    {
      "id": "aug_170",
      "name": "万用瞄准镜",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/170.png",
      "original": "获得攻击距离。",
      "desc": "获得 <b>40</b> 点攻击距离；从远处命中敌人时额外造成 <b>8</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "range": 40
      }
    },
    {
      "id": "aug_171",
      "name": "去质",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/171.png",
      "original": "Gain Adaptive Force on takedown, once per champion per round. Gaining this augment after round , gain Adaptive Force.",
      "desc": "获得 <b>12</b> 点适应之力；每回合开始时再获得 <b>4</b> 点，持续到战斗结束。",
      "kind": "stat",
      "mods": {
        "ad": 12,
        "ap": 12
      }
    },
    {
      "id": "aug_172",
      "name": "镜花水月",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/172.png",
      "original": "当你跌下%生命值时，暂时进入隐形状态然后生成你自己的一个复制体。",
      "desc": "当你跌到 <b>40%</b> 生命值以下时获得 <b>30%</b> 闪避，并留下一个幻影：每回合造成 <b>15</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 6
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.4
          },
          "effects": [
            {
              "type": "shield",
              "amount": 15,
              "target": "self"
            }
          ],
          "text": "镜花水月：真假难辨"
        }
      ]
    },
    {
      "id": "aug_176",
      "name": "雪球大战！",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/176.png",
      "original": "将召唤师技能【闪人】替换为【标记】。 扔出一团雪球来标记命中的第一个敌人并造成伤害。再次施放来冲刺到被标记敌人的位置。",
      "desc": "每回合开始时投掷一枚雪球：对随机敌人造成 <b>15</b> 点魔法伤害并施加 <b>1</b> 层标记，再次命中被标记的敌人时额外造成 <b>20</b> 点伤害。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 15,
        "dmgAmp": 0.08
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "magic",
              "target": "enemy"
            },
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "雪球大战：命中"
        }
      ]
    },
    {
      "id": "aug_181",
      "name": "重量级打击手",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久",
        "伤害"
      ],
      "icon": "assets/augments/181.png",
      "original": "你的攻击造成额外物理伤害（物理伤害）。",
      "desc": "获得 <b>12</b> 点攻击力；每次普通攻击额外造成 <b>4</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "ad": 12,
        "basicBonus": 4
      }
    },
    {
      "id": "aug_187",
      "name": "闪光弹",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速",
        "伤害"
      ],
      "icon": "assets/augments/187.png",
      "original": "你在【闪现】时会在你周围引发爆炸，造成魔法伤害（魔法伤害）和持续秒的%减速。此外，【闪现】每回合都会重置。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "你每回合第一次打出技能牌时引发爆炸，对所有敌人造成 <b>10</b> 点魔法伤害并减速 <b>30%</b>。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "once": true
          },
          "effects": [
            {
              "type": "damage",
              "amount": 10,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ],
          "text": "闪光弹：致盲爆炸"
        }
      ]
    },
    {
      "id": "aug_204",
      "name": "叠角龙",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能",
        "通用"
      ],
      "icon": "assets/augments/204.png",
      "original": "已获得的层数：",
      "desc": "每次普通攻击永久获得 <b>2</b> 点最大生命值和 <b>1</b> 点攻击力，可无限叠加。",
      "kind": "trigger",
      "mods": {
        "hp": 40
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "maxhp",
              "value": 2
            },
            {
              "type": "buff",
              "stat": "ad",
              "amount": 1,
              "turns": 99
            }
          ],
          "text": "叠角龙：层数提升"
        }
      ]
    },
    {
      "id": "aug_205",
      "name": "物理转魔法",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/205.png",
      "original": "将额外攻击力转化为法术强度，并获得法术强度。 当前转化： 每点攻击力转化为法术强度。",
      "desc": "你的攻击力转化为法术强度：获得 <b>30</b> 点法术强度，攻击力降低 <b>8%</b>。",
      "kind": "stat",
      "mods": {
        "ap": 30,
        "adPct": -8
      }
    },
    {
      "id": "aug_206",
      "name": "魔法转物理",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/206.png",
      "original": "将法术强度转化为额外攻击力，并获得攻击力。 当前转化： 每点法术强度转化为攻击力。",
      "desc": "你的法术强度转化为攻击力：获得 <b>20</b> 点攻击力，法术强度降低 <b>10%</b>。",
      "kind": "stat",
      "mods": {
        "ad": 20,
        "ap": -10
      }
    },
    {
      "id": "aug_207",
      "name": "纹丝不动",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/207.png",
      "original": "获得游击队军备 在原地不动秒后，获得隐形，持续到你移动为止。在你离开这个隐形状态时，获得持续秒的攻击速度和%持续衰减的移动速度。下一次攻击造成额外的魔法伤害（魔法伤害）。",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_213",
      "name": "完全自动化",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/213.png",
      "original": "你的自动施放的冷却时间缩短秒并受益于你的技能急速。",
      "desc": "获得 <b>15</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 15
      }
    },
    {
      "id": "aug_214",
      "name": "旋转至胜",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/214.png",
      "original": "这个回合的伤害： 这局游戏的伤害：",
      "desc": "每 <b>2</b> 回合旋转攻击，对所有敌人造成 <b>24</b> 点物理伤害。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 24
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "damage",
              "amount": 24,
              "dmgType": "physical",
              "target": "allEnemies"
            }
          ],
          "text": "旋转至胜：旋风"
        }
      ]
    },
    {
      "id": "aug_218",
      "name": "亵渎者",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/218.png",
      "original": "定身敌方英雄时为你提供诅咒能量。 获得护甲和魔法抗性 (你的%诅咒能量)。",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.08,
        "dmgAmp": 0.04
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_221",
      "name": "引路者",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/221.png",
      "original": "在你冲刺或闪烁时，灼烧一名附近的敌方英雄，在秒里持续造成%最大生命值的魔法伤害（魔法伤害）。 这个回合已造成的伤害： 这局游戏已造成的伤害：",
      "desc": "每次普通攻击会点燃目标：每回合结束时受到 <b>7</b> 点魔法伤害，灼烧可无限叠加。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 7,
        "dmgAmp": 0.05
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "点燃目标"
        }
      ]
    },
    {
      "id": "aug_222",
      "name": "你的劳动果实",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/222.png",
      "original": "Power Flowers are % more effective on you and are shared with your ally.",
      "desc": "每回合结束时获得 <b>10</b> 金币；每当你获得金币，伤害永久提高 <b>2%</b>（最多 <b>10</b> 层）。",
      "kind": "trigger",
      "mods": {
        "goldPerRound": 10,
        "dmgAmp": 0.05
      },
      "triggers": [
        {
          "on": "turnEnd",
          "effects": [
            {
              "type": "gold",
              "value": 10
            }
          ],
          "text": "你的劳动果实：收获"
        }
      ]
    },
    {
      "id": "aug_226",
      "name": "属性！",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/226.png",
      "original": "获得个【属性锻造器】！",
      "desc": "立刻打开一次属性锻造器，从三块随机属性碎片中选择一块。",
      "kind": "economy",
      "mods": {}
    },
    {
      "id": "aug_229",
      "name": "火爆甩卖",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "经济"
      ],
      "icon": "assets/augments/229.png",
      "original": "立刻售出你的所有非任务装备，换取它们的%直购价格。对那些打折购买的锻造器来说非常不错。 在被移除或被替换时，获得+ 金币，相当于来自火爆甩卖的%金币获取额。",
      "desc": "立刻售出你所有的非任务装备，换取其 <b>100%</b> 直购价格；被替换时再获得售价 <b>15%</b> 的金币。",
      "kind": "economy",
      "mods": {
        "startGold": 200,
        "shopDiscount": 10
      }
    },
    {
      "id": "aug_232",
      "name": "史莱姆时间",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/232.png",
      "original": "每秒，自动施放来自你身体的一团粘液，对附近的敌人们造成外加最大生命值的魔法伤害（魔法伤害）。如果你命中了一个英雄，则会分泌出一个液团。走到液团上会回复生命值，而敌人可以摧毁该液团。",
      "desc": "每回合开始时回复 <b>6</b> 点生命值；你的治疗和护盾效果提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 6,
        "healPower": 8
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "生命回复"
        }
      ]
    },
    {
      "id": "aug_237",
      "name": "质变：黄金阶",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/237.png",
      "original": "获得1个随机黄金阶强化符文。",
      "desc": "立刻获得 <b>1</b> 个随机黄金阶强化符文。",
      "kind": "economy",
      "mods": {
        "extraAugment": 1
      }
    },
    {
      "id": "aug_240",
      "name": "寄生突变",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/240.png",
      "original": "每回合，这个会突变为你对手们的强化符文之一。 仅会突变为你能够刷新到的强化符文。",
      "desc": "每回合突变为你对手的强化符文之一（仅限你能刷新到的）；额外获得 <b>10%</b> 强化符文效果。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_242",
      "name": "榨汁机",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用",
        "经济"
      ],
      "icon": "assets/augments/242.png",
      "original": "你的队伍会从各饮品中获得额外效果，并且增益类饮品的花费降低%。 威能饮品：% 护甲穿透或法术穿透 活力饮品：%治疗和护盾强度 急速饮品： %移动速度 帽子饮品：额外的顶帽子。",
      "desc": "队伍从饮品中获得的加成提高 <b>50%</b>，饮品价格降低 <b>30%</b>；立刻获得 <b>2</b> 瓶饮品。",
      "kind": "economy",
      "mods": {
        "shopDiscount": 20,
        "healPower": 10,
        "startGold": 100
      }
    },
    {
      "id": "aug_251",
      "name": "疼痛钝感",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/251.png",
      "original": "你所受的%伤害会转而在秒里持续发生(远程英雄为%)。",
      "desc": "你受到的 <b>15%</b> 伤害会延后到接下来 <b>2</b> 回合结算；获得 <b>10</b> 点护甲和魔抗。",
      "kind": "stat",
      "mods": {
        "dmgReduce": 8,
        "armor": 10,
        "mr": 10
      }
    },
    {
      "id": "aug_302",
      "name": "献祭：换取白银阶",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/302.png",
      "original": "After rounds, gain a bonus Silver Augment.",
      "desc": "本局进行 <b>3</b> 回合后，获得 <b>1</b> 个额外的白银阶强化符文，并回复全部生命值。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "goldPerRound": 15
      }
    },
    {
      "id": "aug_305",
      "name": "练腿日",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/305.png",
      "original": "获得移动速度和%减速抗性。",
      "desc": "获得 <b>10</b> 点移动速度和 <b>30%</b> 减速抗性（受到的控制效果持续时间缩短）。",
      "kind": "stat",
      "mods": {
        "ms": 10,
        "dmgReduce": 5
      }
    },
    {
      "id": "aug_306",
      "name": "招架",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "功能"
      ],
      "icon": "assets/augments/306.png",
      "original": "招架",
      "desc": "每回合第一次受到普通攻击时招架，使该次伤害降低 <b>50%</b>；获得 <b>8%</b> 伤害减免。",
      "kind": "stat",
      "mods": {
        "dmgReducePct": 8
      }
    },
    {
      "id": "aug_308",
      "name": "火狐",
      "tier": "silver",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速",
        "伤害"
      ],
      "icon": "assets/augments/308.png",
      "original": "自动施放：每秒，获得%移动速度并召唤3道烈焰环绕于你，瞄准距离内相距最近的那个可见英雄并造成自适应伤害。后续命中造成%伤害。 已造成伤害的总和：",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_316",
      "name": "烈性毒液",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/316.png",
      "original": "Dealing damage to an enemy champion reduces any shields they gain, and applies Grievous Wounds, reducing any healing they receive.",
      "desc": "你对敌人造成伤害时施加 <b>40%</b> 重伤（目标受到的治疗与护盾降低）。",
      "kind": "stat",
      "mods": {
        "statusAmp": 0.15,
        "dmgAmp": 0.04
      }
    },
    {
      "id": "aug_320",
      "name": "精算风险",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "经济"
      ],
      "icon": "assets/augments/320.png",
      "original": "",
      "desc": "获得 <b>15%</b> 暴击几率；暴击时额外获得 <b>10</b> 金币。",
      "kind": "stat",
      "mods": {
        "crit": 15,
        "goldPerKill": 10
      }
    },
    {
      "id": "aug_322",
      "name": "强化之能量",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/322.png",
      "original": "这个回合的伤害提升： 已提升的伤害总和：",
      "desc": "每回合开始时获得 <b>6</b> 点护盾并回复 <b>6</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "roundShield": 6,
        "roundHeal": 6
      }
    },
    {
      "id": "aug_324",
      "name": "勇中最勇",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "经济"
      ],
      "icon": "assets/augments/324.png",
      "original": "将未来的强化符文供应提升阶。如果该强化符文的位阶已经是棱彩阶，则获得金币。",
      "desc": "将未来的强化符文供应提升 <b>1</b> 个位阶；若已是棱彩阶，则改为获得 <b>300</b> 金币。",
      "kind": "economy",
      "mods": {
        "extraAugment": 1,
        "startGold": 100
      }
    },
    {
      "id": "aug_326",
      "name": "灵之灌注",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/326.png",
      "original": "获得%治疗和护盾强度。 施放你的终极技能时，提升%治疗和护盾强度，持续秒(秒冷却时间)。",
      "desc": "你的治疗与护盾效果提高 <b>8%</b>；每次治疗或为友军提供护盾时，额外提供 <b>6</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "healPower": 8,
        "shieldPower": 8
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "shield",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "护佑：额外护盾"
        }
      ]
    },
    {
      "id": "aug_330",
      "name": "剥夺",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/330.png",
      "original": "冲刺或闪烁会为你提供诅咒能量，前提是有一个敌人在附近。获得受益于你的诅咒能量的移动速度。 获得移动速度 (你的%诅咒能量)。",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_335",
      "name": "避难所",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/335.png",
      "original": "每场战斗仅触发一次，当你即将阵亡时，转而化为一个精魂，将你自身设置为%生命值，并传送到竞技场内的一个随机地点。",
      "desc": "最大生命值提高 <b>8%</b>；每回合开始时回复 <b>6</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "hpPct": 8,
        "roundHeal": 6
      }
    },
    {
      "id": "aug_344",
      "name": "能量充沛",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速",
        "伤害"
      ],
      "icon": "assets/augments/344.png",
      "original": "盈能的获取加快%。触发盈能时会发射一个魔法飞弹，基于飞行距离至多造成%最大生命值的真实伤害（真实伤害）。 这个回合已造成的【魔法飞弹】伤害： 已造成【魔法飞弹】伤害的总和：",
      "desc": "盈能获取加快 <b>40%</b>；触发盈能时发射一枚飞弹，造成最多 <b>15%</b> 最大生命值的真实伤害。",
      "kind": "trigger",
      "mods": {
        "crit": 10,
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 4
          },
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "true",
              "target": "enemy"
            }
          ],
          "text": "能量充沛：盈能飞弹"
        }
      ]
    },
    {
      "id": "aug_356",
      "name": "银汤匙",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/356.png",
      "original": "你每有1个白银阶强化符文，就会获得%伤害提升。 你获得%伤害提升。",
      "desc": "你每拥有 <b>1</b> 个白银阶强化符文，造成的伤害提高 <b>5%</b>。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_389",
      "name": "变废为宝",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/389.png",
      "original": "当变废为宝被移除或替换时，会获得一次棱彩阶强化符文选择。",
      "desc": "当此强化符文被移除或被替换时，获得 <b>1</b> 个棱彩阶属性锻造器；立刻获得 <b>20</b> 点法术强度。",
      "kind": "economy",
      "mods": {
        "ap": 20,
        "startGold": 100
      }
    },
    {
      "id": "aug_391",
      "name": "白手起家",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "经济"
      ],
      "icon": "assets/augments/391.png",
      "original": "当白手起家被移除或被替换时，获得+ 金币。",
      "desc": "当此强化符文被移除或被替换时，获得 <b>300</b> 金币；每回合额外获得 <b>20</b> 金币。",
      "kind": "economy",
      "mods": {
        "goldPerRound": 20,
        "startGold": 100
      }
    },
    {
      "id": "aug_404",
      "name": "404 强化符文未找到",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/404.png",
      "original": "你怎么找到这个的？！？！？ 获得顶帽子。",
      "desc": "获得 <b>2</b> 顶帽子（每顶 +<b>15</b> 法术强度）；每顶帽子额外提供 <b>5</b> 点护甲。",
      "kind": "stat",
      "mods": {
        "ap": 30,
        "armor": 10
      }
    },
    {
      "id": "aug_1034",
      "name": "防护面纱",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1034.png",
      "original": "每秒获得一层法术护盾来格挡下一个敌方技能。",
      "desc": "每回合开始时获得 <b>6</b> 点护盾；你的护盾效果提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 6,
        "shieldPower": 8
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_1080",
      "name": "会心防御",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/1080.png",
      "original": "你可以使用你的暴击几率(最大%几率)来进行会心防御，使你有一定几率来使所受伤害降低%。获得%暴击几率。 已降低的伤害：",
      "desc": "获得 <b>10%</b> 暴击几率；暴击时额外造成 <b>4</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "crit": 10,
        "critAmp": 0.05
      }
    },
    {
      "id": "aug_1085",
      "name": "折磨者",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1085.png",
      "original": "定身或缚地敌方英雄时还会施加一层灼烧，秒的持续时间里每秒持续造成%最大生命值的魔法伤害。灼烧可无限叠加。 已造成的伤害：",
      "desc": "每当你定身或减速敌人，会对其施加 <b>1</b> 层灼烧：每回合结束时受到 <b>4</b> 点魔法伤害，可无限叠加。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.08
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "折磨：控制点燃"
        }
      ]
    },
    {
      "id": "aug_1314",
      "name": "强力护盾",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1314.png",
      "original": "当你获得护盾时，获得适应之力，持续秒。(秒冷却时间)",
      "desc": "每当你获得护盾，获得 <b>15</b> 点适应之力，持续 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "shieldPower": 15
      },
      "triggers": [
        {
          "on": "shieldGain",
          "effects": [
            {
              "type": "buff",
              "stat": "ad",
              "amount": 15,
              "turns": 1
            }
          ],
          "text": "强力护盾：护盾转化"
        }
      ]
    },
    {
      "id": "aug_1315",
      "name": "快中求稳",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/1315.png",
      "original": "在冲刺或闪烁后，获得持续秒的护盾值。 (秒冷却时间)",
      "desc": "每回合开始时获得 <b>6</b> 点护盾；你的护盾效果提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 6,
        "shieldPower": 8
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_1316",
      "name": "刃下生风",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/1316.png",
      "original": "从固定护甲穿透和法术穿透中获得移动速度。每拥有%护甲穿透和法术穿透，就获得移动速度。 获得移动速度。",
      "desc": "获得 <b>8%</b> 护甲穿透和法术穿透，你的伤害无视目标部分抗性。",
      "kind": "stat",
      "mods": {
        "armorPenPct": 8,
        "magicPenPct": 8
      }
    },
    {
      "id": "aug_1317",
      "name": "升级：弯刀",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1317.png",
      "original": "【幽魂弯刀】和【救生索】的冷却时间降低至秒。主动效果激活时，获得%伤害增幅。",
      "desc": "幽魂弯刀和救生索的冷却降低至 <b>2</b> 回合；主动效果激活期间获得 <b>20%</b> 伤害增幅。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.15,
        "ms": 10
      }
    },
    {
      "id": "aug_1318",
      "name": "升级：中娅",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1318.png",
      "original": "【中娅沙漏】的冷却时间降低至秒。你现在可以在【中娅沙漏】、【探索者的护臂】或【沃格勒特的巫师帽】凝滞状态持续期间移动并获得%移动速度。",
      "desc": "中娅沙漏的冷却降低至 <b>2</b> 回合；凝滞期间你可以移动，并获得 <b>20%</b> 移动速度。",
      "kind": "stat",
      "mods": {
        "dmgReduce": 8,
        "ms": 10
      }
    },
    {
      "id": "aug_1319",
      "name": "升级：献祭",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1319.png",
      "original": "【璀璨回响】和【日炎圣盾】每当有目标受到【献祭】效果影响时，提供金币。获得250金币。 已赚取的金币：",
      "desc": "你的献祭效果每命中一个目标就提供 <b>5</b> 金币；立刻获得 <b>250</b> 金币并提高 <b>10%</b> 灼烧伤害。",
      "kind": "stat",
      "mods": {
        "goldPerKill": 10,
        "startGold": 250,
        "dmgAmp": 0.06
      }
    },
    {
      "id": "aug_1320",
      "name": "升级：收集者",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1320.png",
      "original": "在每次使用【收集者】的被动处决敌人时，会使处决阈值提升%，并且提供额外金币。 获得250金币。",
      "desc": "每次处决敌人使处决阈值提高 <b>1%</b>，并额外获得 <b>25</b> 金币；立刻获得 <b>250</b> 金币。",
      "kind": "stat",
      "mods": {
        "executeBelow": 8,
        "goldPerKill": 25,
        "startGold": 250
      }
    },
    {
      "id": "aug_1327",
      "name": "坚若磐石",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/1327.png",
      "original": "每当你定身或缚地一个敌人时，获得持续秒的护甲和魔抗(至多至层)。",
      "desc": "每当你定身敌人，获得 <b>12</b> 点护甲和魔抗，持续 <b>1</b> 回合，最多 <b>4</b> 层。",
      "kind": "trigger",
      "mods": {
        "armor": 8,
        "mr": 8
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "buff",
              "stat": "armor",
              "amount": 12,
              "turns": 1
            }
          ],
          "text": "坚若磐石：岩石护体"
        }
      ]
    },
    {
      "id": "aug_1330",
      "name": "活力再生",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1330.png",
      "original": "获得一次盈能攻击，能够造成相当于%目标当前生命值的伤害（魔法伤害）。你的盈能攻击充能数会得到全额返还，如果目标与你前一次攻击的目标不是同一个。 已返还的充能数：",
      "desc": "获得一次盈能攻击，造成目标 <b>8%</b> 当前生命值的魔法伤害；若目标与你上次攻击的目标不同，返还全部盈能充能。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.06
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "活力再生：盈能一击"
        }
      ]
    },
    {
      "id": "aug_1333",
      "name": "逃跑计划",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速",
        "耐久"
      ],
      "icon": "assets/augments/1333.png",
      "original": "在降至%生命值时，获得巨量持续衰减的护盾、持续衰减的%移动速度和持续衰减的缩小效果。(秒冷却时间)",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_1341",
      "name": "帽上加帽",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1341.png",
      "original": "头戴式装备和帽子提供法术强度和魔法抗性。 帽子饮品提供法术强度和魔法抗性。 你的头戴式装备和帽子当前已提供：- 法术强度- 魔法抗性",
      "desc": "你的头戴式装备和帽子额外提供 <b>15</b> 点法术强度和 <b>10</b> 点魔法抗性。",
      "kind": "stat",
      "mods": {
        "ap": 30,
        "mr": 15
      }
    },
    {
      "id": "aug_1347",
      "name": "吵闹鬼",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/1347.png",
      "original": "获得【吵闹鬼】作为一个召唤师技能。 吵闹鬼会同时施放召唤师技能【屏障】和【幽灵疾步】。",
      "desc": "获得召唤师技能牌吵闹鬼：同时提供屏障和幽灵疾步，为你提供 <b>20</b> 点护盾和 <b>20%</b> 移动速度。",
      "kind": "stat",
      "mods": {
        "startShield": 20,
        "ms": 10,
        "shieldPower": 10
      }
    },
    {
      "id": "aug_1348",
      "name": "闪闪现现",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/1348.png",
      "original": "获得第二个【闪现】召唤师技能和召唤师技能急速。",
      "desc": "获得第二张闪避牌和 <b>20</b> 点召唤师技能急速；每回合开始时闪避牌会被刷新，并额外抽 <b>1</b> 张牌。",
      "kind": "stat",
      "mods": {
        "ms": 10,
        "dmgReduce": 6,
        "roundDraw": 1
      }
    },
    {
      "id": "aug_1386",
      "name": "转得我眩晕了",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/1386.png",
      "original": "将一个召唤师技能替换为骄行荡寇。 骄行荡寇发射一根钩爪，吸附在地形上，在此之后，你可以再次施放来绕着它摆荡。在摆荡状态下，自动攻击相距最近的那个敌人。在与一个敌方英雄碰撞或再次施放时结束摆荡。",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.08,
        "dmgAmp": 0.04
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_1405",
      "name": "速度恶魔",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/1405.png",
      "original": "用一个技能对一个敌方英雄造成伤害时，获得在秒里持续衰减的移动速度。",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_1411",
      "name": "升级：荆棘之甲",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1411.png",
      "original": "在脱离战斗秒后，你的【荆棘之甲】或【棘刺背心】会生成一个甲壳来回敬伤害给攻击者。",
      "desc": "脱离战斗 <b>2</b> 回合后获得尖刺甲壳：受到普通攻击时对攻击者造成 <b>10</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "thorns": 10,
        "armor": 10
      },
      "triggers": [
        {
          "on": "damaged",
          "effects": [
            {
              "type": "damage",
              "amount": 10,
              "dmgType": "magic",
              "target": "randomEnemy"
            }
          ],
          "text": "升级：荆棘之甲：反伤"
        }
      ]
    },
    {
      "id": "aug_1415",
      "name": "双生火焰",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1415.png",
      "original": "",
      "desc": "每次普通攻击会点燃目标：每回合结束时受到 <b>7</b> 点魔法伤害，灼烧可无限叠加。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 7,
        "dmgAmp": 0.05
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "点燃目标"
        }
      ]
    },
    {
      "id": "aug_1416",
      "name": "海克斯科技龙魂",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1416.png",
      "original": "周期性地使你的下一个伤害型技能或攻击触发一道闪电爆裂，连锁穿过敌人以造成伤害和减速。",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.08,
        "dmgAmp": 0.04
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_1418",
      "name": "砸开那颗蛋",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1418.png",
      "original": "当一个保护你的护盾到期或被打破时，生成一次爆炸，造成%该护盾最大生命值的魔法伤害（魔法伤害）。 已造成的伤害：",
      "desc": "每回合开始时获得 <b>6</b> 点护盾；你的护盾效果提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 6,
        "shieldPower": 8
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_2008",
      "name": "负重爆气",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2008.png",
      "original": "",
      "desc": "每次受到伤害时，获得 <b>6</b> 点护甲和魔抗，最多 <b>5</b> 层，持续到战斗结束。",
      "kind": "trigger",
      "mods": {
        "armor": 10,
        "mr": 10
      },
      "triggers": [
        {
          "on": "damaged",
          "effects": [
            {
              "type": "buff",
              "stat": "armor",
              "amount": 6,
              "turns": 99
            }
          ],
          "text": "负重爆气：越打越硬"
        }
      ]
    },
    {
      "id": "aug_2009",
      "name": "狂热者",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2009.png",
      "original": "获得暴击几率和攻击速度（随法术强度变化）。",
      "desc": "获得 <b>10%</b> 暴击几率；暴击时额外造成 <b>4</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "crit": 10,
        "critAmp": 0.05
      }
    },
    {
      "id": "aug_2016",
      "name": "注魔",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2016.png",
      "original": "攻击特效造成魔法伤害（魔法伤害），这个伤害可以暴击。 已造成的伤害：",
      "desc": "获得 <b>10%</b> 暴击几率；暴击时额外造成 <b>4</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "crit": 10,
        "critAmp": 0.05
      }
    },
    {
      "id": "aug_2018",
      "name": "纯粹主义者 - 术师",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2018.png",
      "original": "获得冷却缩减并将你的所有攻击速度转化为技能急速。(当前：技能急速)。 转化率：技能急速每1%攻击速度",
      "desc": "获得 <b>15</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 15
      }
    },
    {
      "id": "aug_2024",
      "name": "由暴生急",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2024.png",
      "original": "获得技能急速(%)。",
      "desc": "获得 <b>15</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 15
      }
    },
    {
      "id": "aug_2026",
      "name": "杀意翻涌",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/2026.png",
      "original": "在朝着低于%生命值的敌人时，获得%移动速度。",
      "desc": "获得 <b>8</b> 点移动速度；战斗开始时额外获得 <b>8</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 8
      }
    },
    {
      "id": "aug_2073",
      "name": "虹吸",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/2073.png",
      "original": "",
      "desc": "每次普通攻击回复 <b>6</b> 点生命值，并获得 <b>6%</b> 全能吸血。",
      "kind": "trigger",
      "mods": {
        "omnivamp": 6
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "heal",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "虹吸：汲取生命"
        }
      ]
    },
    {
      "id": "aug_2076",
      "name": "保持坚定",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2076.png",
      "original": "用【该技能】技能对敌方英雄造成伤害会基于其伤害类型为你提供护甲或魔抗。 额外护甲： 额外魔抗： 如果这不是你的第一个强化符文，获得护甲和魔抗。",
      "desc": "用技能牌对敌方英雄造成伤害时，根据伤害类型获得 <b>15</b> 点护甲或魔抗，最多 <b>4</b> 层。",
      "kind": "stat",
      "mods": {
        "armor": 15,
        "mr": 15
      }
    },
    {
      "id": "aug_2088",
      "name": "下雪天",
      "tier": "silver",
      "modes": [
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2088.png",
      "original": "雪球获得技能急速并且造成伤害（魔法伤害）提升100%。",
      "desc": "获得 <b>15</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 15
      }
    },
    {
      "id": "aug_2108",
      "name": "主玩辅助",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军",
        "任务"
      ],
      "icon": "assets/augments/2108.png",
      "original": "",
      "desc": "你的治疗与护盾效果提高 <b>12%</b>；每当你治疗友军，额外获得 <b>10</b> 金币。",
      "kind": "stat",
      "mods": {
        "healPower": 12,
        "shieldPower": 12,
        "goldPerRound": 10
      }
    },
    {
      "id": "aug_2125",
      "name": "前进时间到",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/2125.png",
      "original": "",
      "desc": "战斗开始时获得 <b>12</b> 点移动速度，持续 <b>2</b> 回合；每回合第一次普通攻击额外造成 <b>10</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "ms": 12,
        "firstAttackBonus": 10
      }
    },
    {
      "id": "aug_2127",
      "name": "大师铸就",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2127.png",
      "original": "",
      "desc": "每回合开始时，你的一张随机手牌获得 <b>15%</b> 伤害提升，持续到该回合结束。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.08
      }
    },
    {
      "id": "aug_2131",
      "name": "别停止引导",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/2131.png",
      "original": "",
      "desc": "每回合第一次受到伤害时，获得 <b>6</b> 点护盾并回复 <b>6</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "roundShield": 6,
        "roundHeal": 6
      }
    },
    {
      "id": "aug_2136",
      "name": "可靠武器",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2136.png",
      "original": "",
      "desc": "你的普通攻击额外造成 <b>8</b> 点物理伤害，并获得 <b>5%</b> 暴击几率。",
      "kind": "stat",
      "mods": {
        "basicBonus": 8,
        "crit": 5
      }
    },
    {
      "id": "aug_2138",
      "name": "自适应防护",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/2138.png",
      "original": "",
      "desc": "每当你获得护盾，获得 <b>10</b> 点护甲和魔抗，持续 <b>1</b> 回合；每回合开始时获得 <b>6</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "startShield": 6,
        "armor": 8,
        "mr": 8
      }
    },
    {
      "id": "aug_2144",
      "name": "加固护盾",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/2144.png",
      "original": "来自【该技能】技能的护盾变强至多%，受益于目标的已损失生命值。 额外护盾： 在%最大生命值时达到最大效能。",
      "desc": "每回合开始时获得 <b>6</b> 点护盾；你的护盾效果提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 6,
        "shieldPower": 8
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 6,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_2148",
      "name": "双重打击",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2148.png",
      "original": "",
      "desc": "每 <b>3</b> 次普通攻击会额外触发一次攻击特效，造成 <b>10</b> 点物理伤害。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 6
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 10,
              "dmgType": "physical",
              "target": "enemy"
            }
          ],
          "text": "双重打击：连击"
        }
      ]
    },
    {
      "id": "aug_2157",
      "name": "升级：死亡之舞",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2157.png",
      "original": "",
      "desc": "你在受到伤害后 <b>1</b> 回合内回复所受伤害的 <b>20%</b>；护甲提高 <b>10</b> 点。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 6,
        "armor": 10
      },
      "triggers": [
        {
          "on": "damaged",
          "effects": [
            {
              "type": "heal",
              "amount": 10,
              "target": "self"
            }
          ],
          "text": "升级：死亡之舞：伤害延后"
        }
      ]
    },
    {
      "id": "aug_3025",
      "name": "音之屏障",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速",
        "友军"
      ],
      "icon": "assets/augments/3025.png",
      "original": "",
      "desc": "每当你打出技能牌，为生命值最低的友军提供 <b>6</b> 点护盾；护盾效果提高 <b>12%</b>。",
      "kind": "stat",
      "mods": {
        "shieldPower": 12,
        "roundShield": 5
      }
    },
    {
      "id": "aug_3051",
      "name": "蓝色屏障",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/3051.png",
      "original": "",
      "desc": "每回合开始时获得 <b>6</b> 点护盾；护盾存在期间你的护甲和魔抗提高 <b>10</b> 点。",
      "kind": "stat",
      "mods": {
        "roundShield": 6,
        "startShield": 6,
        "armor": 10,
        "mr": 10
      }
    },
    {
      "id": "aug_3052",
      "name": "远射天资",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3052.png",
      "original": "",
      "desc": "获得 <b>50</b> 点攻击距离；对远处目标造成的伤害提高 <b>10%</b>。",
      "kind": "stat",
      "mods": {
        "range": 50,
        "dmgAmp": 0.08
      }
    },
    {
      "id": "aug_3055",
      "name": "终极循环往复",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/3055.png",
      "original": "",
      "desc": "每回合第一次打出终极技能牌时，额外抽取 <b>1</b> 张牌，并使该牌费用降低 <b>1</b> 点。",
      "kind": "stat",
      "mods": {
        "ultDraw": 1,
        "ultCostReduce": 1
      }
    },
    {
      "id": "aug_3059",
      "name": "没法力，没问题",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3059.png",
      "original": "",
      "desc": "你的技能牌费用降低 <b>1</b> 点；能量上限提高 <b>1</b> 点。",
      "kind": "stat",
      "mods": {
        "qCostReduce": 1,
        "energyMax": 1
      }
    },
    {
      "id": "aug_3063",
      "name": "溺水之赠礼",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3063.png",
      "original": "",
      "desc": "每当敌人被减速或定身，你对其额外造成 <b>10</b> 点魔法伤害；获得 <b>15%</b> 状态效果加成。",
      "kind": "stat",
      "mods": {
        "statusAmp": 0.15
      }
    },
    {
      "id": "aug_3085",
      "name": "灵魂乐流",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3085.png",
      "original": "",
      "desc": "每打出一张技能牌回复 <b>6</b> 点生命值，并获得 <b>1</b> 点额外能量上限。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 6,
        "energyRegen": 2
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "heal",
              "amount": 6,
              "target": "self"
            },
            {
              "type": "energy",
              "value": 1
            }
          ],
          "text": "灵魂乐流：灵息"
        }
      ]
    },
    {
      "id": "aug_3094",
      "name": "巫妖大脑",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3094.png",
      "original": "",
      "desc": "每当你打出一张技能牌，获得 <b>8</b> 点法术强度，持续到本回合结束。",
      "kind": "trigger",
      "mods": {
        "ap": 15
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 8,
              "turns": 1
            }
          ],
          "text": "巫妖大脑：法力涌动"
        }
      ]
    },
    {
      "id": "aug_3121",
      "name": "水果化",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/3121.png",
      "original": "",
      "desc": "每回合结束时回复 <b>8</b> 点生命值；击杀敌人时额外获得 <b>10</b> 金币。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 8,
        "goldPerKill": 10
      },
      "triggers": [
        {
          "on": "turnEnd",
          "effects": [
            {
              "type": "heal",
              "amount": 8,
              "target": "self"
            }
          ],
          "text": "水果化：果实成熟"
        }
      ]
    },
    {
      "id": "aug_3134",
      "name": "孤勇者",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/3134.png",
      "original": "",
      "desc": "当你是队伍中唯一存活的英雄时，获得 <b>20%</b> 伤害提升、<b>15</b> 点护甲和魔抗；平时护甲和魔抗提高 <b>8</b> 点。",
      "kind": "stat",
      "mods": {
        "armor": 8,
        "mr": 8,
        "dmgAmp": 0.08
      }
    },
    {
      "id": "aug_3264",
      "name": "秘术卫士",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3264.png",
      "original": "获得魔法抗性，随后你的额外魔法抗性提升。 已获得的额外魔法抗性：",
      "desc": "获得 <b>10</b> 点护甲和魔抗；每回合开始时再获得 <b>3</b> 点，持续到战斗结束。",
      "kind": "stat",
      "mods": {
        "armor": 10,
        "mr": 10
      }
    },
    {
      "id": "aug_3265",
      "name": "坚不可破",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3265.png",
      "original": "获得护甲，随后你的额外护甲提升。 已获得的额外护甲：",
      "desc": "获得 <b>10</b> 点护甲和魔抗；每回合开始时再获得 <b>3</b> 点，持续到战斗结束。",
      "kind": "stat",
      "mods": {
        "armor": 10,
        "mr": 10
      }
    },
    {
      "id": "aug_7001",
      "name": "升级：兹若特传送门",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7001.png",
      "original": "兹若特传送门生成个额外的仆从，并且你每拥有级就会生成一个额外的仆从。 仆从们也会在传送门被摧毁时生成。",
      "desc": "你的持续伤害效果提高 <b>30%</b>；每回合开始时对随机敌人造成 <b>15</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "roundDamage": 15,
        "statusAmp": 0.2
      }
    },
    {
      "id": "aug_7004",
      "name": "一饮而尽",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7004.png",
      "original": "你的队伍中的每个人即刻获得瓶生命药水。 每参与击杀次，就会获得瓶生命药水。",
      "desc": "每回合开始时回复 <b>12</b> 点生命值；每次参与击杀额外获得 <b>2</b> 瓶生命药水（每瓶回复 <b>8</b> 点）。",
      "kind": "economy",
      "mods": {
        "roundHeal": 12,
        "hp": 60
      }
    },
    {
      "id": "aug_7006",
      "name": "又快又狠",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7006.png",
      "original": "获得冷却缩减。 将你的冷却缩减上限提升至%。",
      "desc": "获得 <b>15</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 15
      }
    },
    {
      "id": "aug_7014",
      "name": "拱火诱饵",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7014.png",
      "original": "获得%闪避几率",
      "desc": "获得 <b>8%</b> 闪避几率：受到普通攻击时有几率完全避开；闪避后获得 <b>10</b> 点移动速度。",
      "kind": "stat",
      "mods": {
        "dmgReducePct": 8,
        "ms": 6
      }
    },
    {
      "id": "aug_7015",
      "name": "召唤师的游猎",
      "tier": "silver",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7015.png",
      "original": "在野区或河道中时，你会快速发现消耗品。 '中路？我们要去的地方不需要中路！'",
      "desc": "每回合开始时发现 <b>1</b> 个消耗品（生命药水或强化饮品），并额外获得 <b>20</b> 金币。",
      "kind": "economy",
      "mods": {
        "goldPerRound": 20,
        "roundHeal": 8
      }
    },
    {
      "id": "aug_2",
      "name": "尖端发明家",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速",
        "功能"
      ],
      "icon": "assets/augments/2.png",
      "original": "获得装备急速(相当于%装备冷却缩减)。 装备急速可缩减所有装备技能的冷却时间。",
      "desc": "每回合你的装备主动效果额外触发 <b>1</b> 次，装备牌价格降低 <b>10%</b>；每回合额外获得 <b>25</b> 金币。",
      "kind": "economy",
      "mods": {
        "shopDiscount": 10,
        "goldPerRound": 25,
        "itemCostReduce": 1
      }
    },
    {
      "id": "aug_5",
      "name": "号令之旗",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军",
        "通用"
      ],
      "icon": "assets/augments/5.png",
      "original": "你的友军获得额外的%生命值、攻击力、法术强度、攻击速度和体型，持续秒。",
      "desc": "你的友军获得 <b>15%</b> 生命值、攻击力、法术强度和攻击速度加成，持续 <b>2</b> 回合；你自身获得 <b>10%</b> 伤害提升。",
      "kind": "stat",
      "mods": {
        "hp": 120,
        "dmgAmp": 0.1,
        "teamAura": {
          "dmgAmp": 0.08
        }
      }
    },
    {
      "id": "aug_13",
      "name": "星界躯体",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/13.png",
      "original": "获得生命值，但你造成的伤害降低%。",
      "desc": "最大生命值提高 <b>18%</b>，但你造成的伤害降低 <b>8%</b>。",
      "kind": "stat",
      "mods": {
        "hpPct": 18,
        "dmgAmp": -0.08
      }
    },
    {
      "id": "aug_16",
      "name": "连招大师",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "移速"
      ],
      "icon": "assets/augments/16.png",
      "original": "获得电刑和相位猛冲基石符文。 - 电刑 - 3秒内命中3个单独的攻击或技能，会造成爆发性的伤害。 - 相位猛冲 - 4秒内命中3个单独的攻击或技能，会为你提供持续若干秒的移动速度和减速抗性。",
      "desc": "每当你在一回合内打出 <b>3</b> 张不同技能牌，额外造成 <b>30</b> 点魔法伤害并获得 <b>20%</b> 移动速度。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1,
        "ms": 10
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic",
              "target": "enemy"
            },
            {
              "type": "buff",
              "stat": "asPct",
              "amount": 10,
              "turns": 1
            }
          ],
          "text": "连招大师：电刑"
        }
      ]
    },
    {
      "id": "aug_20",
      "name": "黎明使者的坚决",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/20.png",
      "original": "Upon dropping below % Health, heal for over seconds.",
      "desc": "当你首次跌到 <b>40%</b> 生命值以下时，获得 <b>25</b> 点护盾并回复 <b>25</b> 点生命值；战斗中受到的伤害降低 <b>6%</b>。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 6
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.4
          },
          "effects": [
            {
              "type": "shield",
              "amount": 25,
              "target": "self"
            },
            {
              "type": "heal",
              "amount": 25,
              "target": "self"
            }
          ],
          "text": "黎明使者的坚决：曙光护体"
        }
      ]
    },
    {
      "id": "aug_21",
      "name": "防御计略",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "友军"
      ],
      "icon": "assets/augments/21.png",
      "original": "对你的战队施放屏障和治疗术。提供护盾值，回复生命值并提供持续1秒的%移动速度。",
      "desc": "获得 <b>12</b> 点移动速度；战斗开始时额外获得 <b>12</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 12
      }
    },
    {
      "id": "aug_23",
      "name": "魔鬼之舞",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速",
        "耐久"
      ],
      "icon": "assets/augments/23.png",
      "original": "获得迅捷步法和不灭之握基石符文。 迅捷步法 - 移动和攻击会生成盈能充能数。在100时，你的下一次攻击造成额外伤害、治疗你、并为你提供爆发性的移动速度。 不灭之握 - 在处于与一个敌人的战斗状态达3秒时，会将其标记。攻击会消耗该标记，以造成额外伤害、治疗你并提供永久的最大生命值。",
      "desc": "每次普通攻击额外造成 <b>12</b> 点魔法伤害并为你回复 <b>8</b> 点生命值；每次触发永久提高 <b>4</b> 点最大生命值。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 12,
        "hp": 80
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "heal",
              "amount": 8,
              "target": "self"
            },
            {
              "type": "maxhp",
              "value": 4
            }
          ],
          "text": "魔鬼之舞：汲取生命"
        }
      ]
    },
    {
      "id": "aug_24",
      "name": "择日赴死",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "友军"
      ],
      "icon": "assets/augments/24.png",
      "original": "赐福你脚下的大地4秒，防止其中的任一单位跌到10%最大生命值以下。在效果结束时，其中的单位们都会被治疗生命值。",
      "desc": "每回合开始时回复 <b>12</b> 点生命值；你的治疗和护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 12,
        "healPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "生命回复"
        }
      ]
    },
    {
      "id": "aug_29",
      "name": "虚幻武器",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/29.png",
      "original": "你的技能可施加次 攻击特效 。每个目标有秒冷却时间。 这个回合的触发次数： 触发次数总和：",
      "desc": "你的技能牌会额外施加 <b>2</b> 次攻击特效；获得 <b>15%</b> 攻击速度。",
      "kind": "trigger",
      "mods": {
        "asPct": 15,
        "multiHitBonus": 15
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "damage",
              "amount": 12,
              "dmgType": "physical",
              "target": "enemy"
            }
          ],
          "text": "虚幻武器：技能触发攻击特效"
        }
      ]
    },
    {
      "id": "aug_33",
      "name": "弹簧飞爪",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/33.png",
      "original": "自动施放每12秒朝一个附近的敌方英雄发射一个布里茨的飞爪。 飞爪的命中次数：",
      "desc": "每 <b>3</b> 回合发射飞爪，拉近最近的敌人并使其眩晕 <b>1</b> 回合，造成 <b>18</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.15
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 18,
              "dmgType": "magic",
              "target": "enemy"
            },
            {
              "type": "status",
              "status": "stun",
              "stacks": 1
            }
          ],
          "text": "弹簧飞爪：钩锁命中"
        }
      ]
    },
    {
      "id": "aug_36",
      "name": "火上浇油",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/36.png",
      "original": "你的攻击会灼烧敌人 攻击特效 ，在秒的持续时间里每秒持续造成%最大生命值的魔法伤害（魔法伤害）。灼烧可无限叠加。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每次普通攻击都会点燃目标：每回合结束时受到 <b>10</b> 点魔法伤害，灼烧可无限叠加；你对灼烧中的敌人造成的伤害提高 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 10,
        "dmgAmp": 0.08
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "火上浇油：目标开始灼烧"
        }
      ]
    },
    {
      "id": "aug_38",
      "name": "有始有终",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "功能",
        "经济"
      ],
      "icon": "assets/augments/38.png",
      "original": "获得先攻和黑暗收割基石符文。 - 先攻 - 伤害一个英雄时会使其在3秒内受到的伤害获得提升。在结束时，获得基于你已造成额外伤害值的金币。 - 黑暗收割 - 伤害一个低于50%生命值的敌人时会造成额外伤害然后永久提升该额外伤害。",
      "desc": "每回合开始时额外获得 <b>25</b> 金币，用来购买装备或刷新强化符文。",
      "kind": "economy",
      "mods": {
        "goldPerRound": 25
      }
    },
    {
      "id": "aug_47",
      "name": "关键暴击",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/47.png",
      "original": "获得%暴击几率。",
      "desc": "获得 <b>18%</b> 暴击几率；暴击时额外造成 <b>8</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "crit": 18,
        "critAmp": 0.09
      }
    },
    {
      "id": "aug_50",
      "name": "基石法师",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/50.png",
      "original": "获得召唤：艾黎和奥术彗星基石符文。 - 召唤：艾黎 - 艾黎会跳向受到你伤害的敌人或受到你治疗、护盾或增益的友军，对敌人造成伤害或为友军提供护盾。 - 奥术彗星 - 用技能造成伤害会发射一颗彗星，对范围内的所有敌人造成伤害。",
      "desc": "每当你用技能牌造成伤害，追加 <b>15</b> 点魔法伤害；每当你治疗或护盾友军，为其额外提供 <b>10</b> 点护盾。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.08,
        "healPower": 10
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "基石法师：艾黎"
        }
      ]
    },
    {
      "id": "aug_52",
      "name": "闪电打击",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/52.png",
      "original": "获得%总攻击速度。 在每秒攻击次数时，获得 魔法伤害（魔法伤害） 攻击特效 。 总攻击速度会被计为你的额外攻击速度的一个乘数。 已造成的附带特效魔法伤害：",
      "desc": "获得 <b>16%</b> 攻击速度；每次普通攻击额外造成 <b>5</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "asPct": 16,
        "basicBonus": 5
      }
    },
    {
      "id": "aug_59",
      "name": "神话化身",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/59.png",
      "original": "你可以购买任意数量的神话装备。",
      "desc": "你可以重复购买神话装备，每件神话装备额外提供 <b>10%</b> 伤害提升和 <b>150</b> 金币。",
      "kind": "economy",
      "mods": {
        "shopDiscount": 10,
        "dmgAmp": 0.1,
        "startGold": 150
      }
    },
    {
      "id": "aug_61",
      "name": "回力OK镖",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/61.png",
      "original": "每秒朝着一个附近的敌人自动施放投掷一个回力镖，对命中的敌人们造成物理伤害（物理伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "获得 <b>22</b> 点攻击力；每次普通攻击额外造成 <b>8</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "ad": 22,
        "basicBonus": 8
      }
    },
    {
      "id": "aug_63",
      "name": "狂徒豪气",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/63.png",
      "original": "你的冲刺、跳跃、闪烁或传送类技能会为你提供护甲和魔法抗性，至多在层时提供。",
      "desc": "获得 <b>20</b> 点护甲和魔抗；每回合开始时再获得 <b>6</b> 点，持续到战斗结束。",
      "kind": "stat",
      "mods": {
        "armor": 20,
        "mr": 20
      }
    },
    {
      "id": "aug_64",
      "name": "坚韧",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/64.png",
      "original": "获得%基础生命回复，在低于%生命值时提升至%基础生命回复。 这个回合已造成的治疗效果： 已造成治疗效果的总和：",
      "desc": "每回合开始时回复 <b>12</b> 点生命值；你的治疗和护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 12,
        "healPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "生命回复"
        }
      ]
    },
    {
      "id": "aug_65",
      "name": "超凡邪恶",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/65.png",
      "original": "在你用一个技能命中敌人时永久提供法术强度。 每个技能有秒冷却时间。 如果在回合之后拿取，则获得法术强度。",
      "desc": "每当你用技能牌对敌人造成伤害，永久获得 <b>4</b> 点法术强度；获得 <b>25</b> 点法术强度。",
      "kind": "trigger",
      "mods": {
        "ap": 25
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 4,
              "turns": 99
            }
          ],
          "text": "超凡邪恶：法术成长"
        }
      ]
    },
    {
      "id": "aug_67",
      "name": "古式佳酿",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/67.png",
      "original": "使用一个技能时会回复生命值。 这个回合已造成的治疗效果： 已造成治疗效果的总和：",
      "desc": "每回合开始时回复 <b>12</b> 点生命值；你的治疗和护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 12,
        "healPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "生命回复"
        }
      ]
    },
    {
      "id": "aug_68",
      "name": "循环往复",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/68.png",
      "original": "获得技能急速。",
      "desc": "获得 <b>25</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 25
      }
    },
    {
      "id": "aug_70",
      "name": "无休回复",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/70.png",
      "original": "你每移动1000码距离就会回复生命值。 这个回合已造成的治疗效果： 已造成治疗效果的总和：",
      "desc": "每回合开始时回复 <b>12</b> 点生命值；你的治疗和护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 12,
        "healPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "生命回复"
        }
      ]
    },
    {
      "id": "aug_71",
      "name": "更万用的瞄准镜",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/71.png",
      "original": "获得攻击距离。",
      "desc": "获得 <b>60</b> 点攻击距离；从远处命中敌人时额外造成 <b>16</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "range": 60
      }
    },
    {
      "id": "aug_72",
      "name": "炽烈黎明",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "友军"
      ],
      "icon": "assets/augments/72.png",
      "original": "你的技能会标记敌人，使其在被你的友军的下一个攻击或技能命中时会受到额外+ %最大生命值的魔法伤害（魔法伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "你的技能牌会标记敌人：友军的下一张牌命中标记目标时，额外造成 <b>15</b> 点魔法伤害；获得 <b>10%</b> 治疗与护盾强度。",
      "kind": "trigger",
      "mods": {
        "healPower": 10,
        "dmgAmp": 0.08
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "炽烈黎明：标记"
        }
      ]
    },
    {
      "id": "aug_74",
      "name": "缩小射线",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/74.png",
      "original": "你的攻击会将目标的伤害与体型削减% 攻击特效 。",
      "desc": "你的普通攻击会使目标造成的伤害降低 <b>15%</b>，持续 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 8
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "weak",
              "stacks": 1
            }
          ],
          "text": "缩小射线：缩小"
        }
      ]
    },
    {
      "id": "aug_77",
      "name": "灵魂虹吸",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/77.png",
      "original": "Heal for % of damage done by Critical Strikes. Gain % Crit chance.",
      "desc": "你造成的伤害的 <b>15%</b> 会转化为生命值回复；每回合开始时额外回复 <b>10</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "omnivamp": 15,
        "roundHeal": 10
      }
    },
    {
      "id": "aug_84",
      "name": "穿针引线",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/84.png",
      "original": "获得%护甲穿透和法术穿透。",
      "desc": "获得 <b>16%</b> 护甲穿透和法术穿透，你的伤害无视目标部分抗性。",
      "kind": "stat",
      "mods": {
        "armorPenPct": 16,
        "magicPenPct": 16
      }
    },
    {
      "id": "aug_89",
      "name": "遁入暗影",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/89.png",
      "original": "进入潜行状态，持续秒或直到你进行攻击或施放技能为止。",
      "desc": "每回合第一次打出技能牌后隐入暗影：本回合受到的第一次伤害降低 <b>30%</b>，并获得 <b>10%</b> 暴击几率。",
      "kind": "stat",
      "mods": {
        "dmgReduce": 8,
        "crit": 10
      }
    },
    {
      "id": "aug_90",
      "name": "复仇",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军",
        "伤害"
      ],
      "icon": "assets/augments/90.png",
      "original": "",
      "desc": "当一名友军阵亡时，获得 <b>25%</b> 伤害提升和 <b>20</b> 点攻击力，持续 <b>2</b> 回合。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "damaged",
          "cond": {
            "lowHp": 0.5
          },
          "effects": [
            {
              "type": "buff",
              "stat": "dmgAmp",
              "amount": 0.25,
              "turns": 2
            }
          ],
          "text": "复仇：以血还血"
        }
      ]
    },
    {
      "id": "aug_92",
      "name": "易损",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/92.png",
      "original": "你的装备效果和持续伤害效果可以暴击来造成%额外伤害。 获得%暴击几率。 已造成的伤害：",
      "desc": "获得 <b>18%</b> 暴击几率；暴击时额外造成 <b>8</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "crit": 18,
        "critAmp": 0.09
      }
    },
    {
      "id": "aug_94",
      "name": "自愿牺牲",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军",
        "耐久"
      ],
      "icon": "assets/augments/94.png",
      "original": "当一名友方英雄首次跌到%生命值以下时，将你的%当前生命值换成护盾值来提供给你的友军，等同于你的%当前生命值。",
      "desc": "每回合开始时获得 <b>12</b> 点护盾；你的护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 12,
        "shieldPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_98",
      "name": "急急小子",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/98.png",
      "original": "获得移动速度。",
      "desc": "获得 <b>12</b> 点移动速度；战斗开始时额外获得 <b>12</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 12
      }
    },
    {
      "id": "aug_103",
      "name": "面包和黄油",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/103.png",
      "original": "你的获得技能急速。",
      "desc": "你的Q技能牌费用降低 <b>1</b> 点；每回合第一次打出Q牌时，额外造成 <b>18</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "qCostReduce": 1,
        "firstCardBonus": 18
      }
    },
    {
      "id": "aug_104",
      "name": "仆从大师",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/104.png",
      "original": "你的召唤物获得%体型提升、生命值和伤害。",
      "desc": "你的持续伤害与攻击特效提高 <b>30%</b>；每回合开始时对随机敌人造成 <b>16</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "statusAmp": 0.2,
        "roundDamage": 16
      }
    },
    {
      "id": "aug_107",
      "name": "接二连三",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/107.png",
      "original": "每次攻击，你的 攻击特效 效果会触发第二次。",
      "desc": "每 <b>3</b> 次普通攻击，你的攻击特效会额外触发一次。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 12
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 14,
              "dmgType": "physical",
              "target": "enemy"
            }
          ],
          "text": "接二连三：特效连发"
        }
      ]
    },
    {
      "id": "aug_109",
      "name": "誓约者",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/109.png",
      "original": "将闪人替换为命运的召唤。 命运的召唤会将你的友军变为不可被选取状态，持续至多4秒。你的友军可以自行脱身，从而击退敌人们。",
      "desc": "每 <b>3</b> 回合命运的召唤：使一名友军免疫伤害 <b>1</b> 回合，并获得 <b>20%</b> 治疗与护盾强度。",
      "kind": "stat",
      "mods": {
        "healPower": 20,
        "shieldPower": 20,
        "dmgReduce": 6
      }
    },
    {
      "id": "aug_113",
      "name": "老练狙神",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/113.png",
      "original": "用一个非终极技能命中一个码外的敌人时，将这个技能的冷却时间缩短至秒，周期型技能会被重置至秒。",
      "desc": "获得 <b>25</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 25
      }
    },
    {
      "id": "aug_116",
      "name": "闪现向前",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/116.png",
      "original": "你的闪现有层充能。在秒后，再次获得所有充能。",
      "desc": "每回合开始时获得 <b>1</b> 层闪避充能（最多 <b>2</b> 层）；受到伤害时消耗一层，将这次伤害降低 <b>40%</b>。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 8,
        "ms": 8
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 10,
              "target": "self"
            }
          ],
          "text": "闪现向前：闪避充能"
        }
      ]
    },
    {
      "id": "aug_118",
      "name": "会心治疗",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/118.png",
      "original": "Your Heals and Shields can Critically Strike for an addtional . Gain % Crit Chance.",
      "desc": "你的治疗与护盾可以暴击（暴击时效果翻倍）；获得 <b>15%</b> 暴击几率。",
      "kind": "stat",
      "mods": {
        "crit": 15,
        "healPower": 12,
        "shieldPower": 12
      }
    },
    {
      "id": "aug_129",
      "name": "神射法师",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/129.png",
      "original": "你的攻击造成额外物理伤害（物理伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "你的普通攻击额外造成 <b>16</b> 点魔法伤害，每 <b>100</b> 点法术强度再提高 <b>8</b> 点。",
      "kind": "stat",
      "mods": {
        "basicBonus": 16,
        "ap": 20
      }
    },
    {
      "id": "aug_133",
      "name": "魔法飞弹",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/133.png",
      "original": "用一个技能造成伤害时，会对每个被命中的敌人发射个魔法飞弹，每个魔法飞弹基于飞行距离至多造成%最大生命值的真实伤害（真实伤害）。",
      "desc": "用技能牌造成伤害时，对每个被命中的敌人发射 <b>2</b> 枚魔法飞弹，每枚造成最多 <b>4%</b> 最大生命值的真实伤害。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "true",
              "target": "enemy"
            }
          ],
          "text": "魔法飞弹：追踪弹"
        }
      ]
    },
    {
      "id": "aug_141",
      "name": "全心为你",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久",
        "友军"
      ],
      "icon": "assets/augments/141.png",
      "original": "你的治疗和护盾在用在一个友军身上时会变强%。",
      "desc": "你的治疗与护盾在作用于友军时效果提高 <b>20%</b>；每次为友军提供治疗或护盾，额外获得 <b>2</b> 点能量。",
      "kind": "stat",
      "mods": {
        "healPower": 20,
        "shieldPower": 20
      }
    },
    {
      "id": "aug_149",
      "name": "不动如山",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能",
        "耐久"
      ],
      "icon": "assets/augments/149.png",
      "original": "获得余震和冰川增幅基石符文。 - 余震：定身敌方英雄会为你提供持续秒的护甲和魔抗，随后会爆炸，对附近敌人造成基于你最大生命值的伤害。 - 冰川增幅 - 定身敌方英雄会在他们下方生成冰面，减速其中的敌人并降低他们的伤害。",
      "desc": "每当你定身敌人，获得 <b>15</b> 点护甲和魔抗以及 <b>15</b> 点护盾，持续 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "armor": 12,
        "mr": 12
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "shield",
              "amount": 15,
              "target": "self"
            }
          ],
          "text": "不动如山：余震"
        }
      ]
    },
    {
      "id": "aug_150",
      "name": "面包和果酱",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/150.png",
      "original": "你的W获得技能急速。",
      "desc": "你的W技能牌费用降低 <b>1</b> 点（相当于技能急速），并且每回合第一次打出它时额外造成 <b>16</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "wCostReduce": 1,
        "firstCardBonus": 16
      }
    },
    {
      "id": "aug_151",
      "name": "面包和奶酪",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/151.png",
      "original": "你的E获得技能急速。",
      "desc": "你的E技能牌费用降低 <b>1</b> 点（相当于技能急速），并且每回合第一次打出它时额外造成 <b>16</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "eCostReduce": 1,
        "firstCardBonus": 16
      }
    },
    {
      "id": "aug_152",
      "name": "任务：钢化你心",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/152.png",
      "original": "需求：持有【心之钢】且层数在层或以上。 奖励：将你的心之钢层数乘以。使你的生命回复提升%x你的【心之钢】层数。",
      "desc": "任务：持有心之钢且层数达到 <b>300</b> 层。奖励：心之钢层数翻倍，每层为你提供 <b>0.2%</b> 生命回复。",
      "kind": "quest",
      "mods": {
        "hp": 200,
        "roundHeal": 15
      }
    },
    {
      "id": "aug_154",
      "name": "任务：海牛阿福的勇士",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用",
        "伤害"
      ],
      "icon": "assets/augments/154.png",
      "original": "参与击杀：",
      "desc": "任务：参与击杀 <b>8</b> 次。奖励：获得 <b>1</b> 个随机强化符文并永久提高 <b>12%</b> 伤害。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "dmgAmp": 0.12
      }
    },
    {
      "id": "aug_165",
      "name": "重启",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/165.png",
      "original": "你的非终极技能每秒刷新一次。",
      "desc": "你的基础技能牌每 <b>2</b> 回合自动刷新一次；获得 <b>15</b> 点技能急速。",
      "kind": "stat",
      "mods": {
        "roundDraw": 1,
        "haste": 15
      }
    },
    {
      "id": "aug_175",
      "name": "寄生关系",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军",
        "耐久"
      ],
      "icon": "assets/augments/175.png",
      "original": "这个回合的治疗效果： 治疗效果总和：",
      "desc": "每回合开始时回复 <b>12</b> 点生命值；你的治疗和护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 12,
        "healPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "生命回复"
        }
      ]
    },
    {
      "id": "aug_180",
      "name": "超强大脑",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/180.png",
      "original": "在每个回合开始时，获得护盾值。",
      "desc": "每回合开始时获得 <b>12</b> 点护盾；你的护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 12,
        "shieldPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_192",
      "name": "任务：惩戒天使",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军",
        "伤害"
      ],
      "icon": "assets/augments/192.png",
      "original": "Requirement: Heal or prevent damage to allies. Reward: Gain % Attack Speed, and your Attacks deal additional magic damage equal to % Heal/Shield Power.",
      "desc": "任务：累计治疗或保护友军 <b>300</b> 点生命值。奖励：获得 <b>30%</b> 攻击速度，普通攻击额外造成 <b>15</b> 点魔法伤害。",
      "kind": "quest",
      "mods": {
        "asPct": 20,
        "basicBonus": 12
      }
    },
    {
      "id": "aug_198",
      "name": "圣火",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/198.png",
      "original": "你的治疗或护盾会对一个附近的敌人施加一层无限叠加的灼烧，在秒里持续造成至多%最大生命值的魔法伤害（魔法伤害）(最小值：%)。 这个伤害基于治疗或护盾对被援助英雄的最大生命值的相对占比。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每次为友军提供治疗或护盾时，会对最近的敌人施加 <b>1</b> 层灼烧：每回合结束时造成 <b>8</b> 点魔法伤害，可无限叠加。",
      "kind": "trigger",
      "mods": {
        "healPower": 15,
        "basicBurn": 8
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "圣火：治疗化为烈焰"
        }
      ]
    },
    {
      "id": "aug_200",
      "name": "血亲兄弟",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/200.png",
      "original": "获得德莱厄斯的出血被动。 攻击和伤害型技能会使目标出血，在秒里持续造成共物理伤害（物理伤害），至多可叠加层。 德莱文在出血达到层时会获得攻击力。",
      "desc": "获得 <b>22</b> 点攻击力；每次普通攻击额外造成 <b>8</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "ad": 22,
        "basicBonus": 8
      }
    },
    {
      "id": "aug_211",
      "name": "杀戮时间到了",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/211.png",
      "original": "在施放你的终极技能后，将所有敌人打上死亡标记。这个标记会将对其造成的%伤害储存起来，然后在秒后引爆，造成已储存的伤害(秒冷却时间)。",
      "desc": "打出终极技能牌后标记所有敌人，并储存你对其造成伤害的 <b>30%</b>；<b>3</b> 回合后引爆，对所有敌人造成储存的伤害。",
      "kind": "trigger",
      "mods": {
        "ultCostReduce": 1,
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "slot": "R",
            "once": true
          },
          "effects": [
            {
              "type": "damage",
              "amount": 35,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "杀戮时间到了：倒计时"
        }
      ]
    },
    {
      "id": "aug_215",
      "name": "黑暗赐福",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "通用"
      ],
      "icon": "assets/augments/215.png",
      "original": "在你为一个友军提供治疗或护盾时，获得诅咒能量。 获得技能急速(你%的诅咒能量)。 每次施放有秒冷却时间。",
      "desc": "每当你为友军提供治疗或护盾，获得 <b>1</b> 层诅咒能量（每层 +<b>2</b> 点技能急速，最多 <b>10</b> 层）。",
      "kind": "trigger",
      "mods": {
        "healPower": 15,
        "haste": 15
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "amount": 5,
              "turns": 99
            }
          ],
          "text": "黑暗赐福：诅咒能量"
        }
      ]
    },
    {
      "id": "aug_217",
      "name": "死亡触摸",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/217.png",
      "original": "攻击敌方英雄时提供诅咒能量。 你的攻击造成额外的魔法伤害（魔法伤害） (你的%诅咒能量)。",
      "desc": "获得 <b>27</b> 点法术强度；每当你打出一张技能牌，额外获得 <b>5</b> 点法术强度，持续到回合结束。",
      "kind": "trigger",
      "mods": {
        "ap": 27
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 5,
              "turns": 1
            }
          ],
          "text": "法术涌动"
        }
      ]
    },
    {
      "id": "aug_223",
      "name": "召唤师革新",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/223.png",
      "original": "你的召唤师技能获得层额外的充能。 闪现每回合都会重置。",
      "desc": "你的召唤师技能牌获得 <b>1</b> 层额外充能；每回合开始时额外抽 <b>1</b> 张召唤师技能牌。",
      "kind": "stat",
      "mods": {
        "roundDraw": 1,
        "haste": 15
      }
    },
    {
      "id": "aug_227",
      "name": "属性叠属性！",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/227.png",
      "original": "获得个【属性锻造器】！",
      "desc": "立刻打开一次属性锻造器，从三块随机属性碎片中选择一块，并额外获得 <b>45</b> 金币。",
      "kind": "economy",
      "mods": {
        "startGold": 45
      }
    },
    {
      "id": "aug_231",
      "name": "光明守望者",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/231.png",
      "original": "每秒，朝你的友军自动施放一道防护之光，为你自身及其途经的友军提供护盾值，然后折返并重复该效果。",
      "desc": "每回合开始时自动施放一道守护之光：为你和全体友军提供 <b>12</b> 点护盾；你的治疗和护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 12,
        "shieldPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "allAllies"
            }
          ],
          "text": "光明守望者：护体光芒"
        }
      ]
    },
    {
      "id": "aug_236",
      "name": "诡术恶魔",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/236.png",
      "original": "这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每当你打出技能牌，有 <b>30%</b> 几率追加一次诡术打击，造成 <b>25</b> 点魔法伤害并偷取 <b>10</b> 金币。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "chance": 0.3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "magic",
              "target": "enemy"
            },
            {
              "type": "gold",
              "value": 10
            }
          ],
          "text": "诡术恶魔：诡计"
        }
      ]
    },
    {
      "id": "aug_238",
      "name": "质变：棱彩阶",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/238.png",
      "original": "获得1个随机棱彩阶强化符文。",
      "desc": "立刻获得 <b>1</b> 个随机棱彩阶强化符文。",
      "kind": "economy",
      "mods": {
        "extraAugment": 1,
        "dmgAmp": 0.08
      }
    },
    {
      "id": "aug_239",
      "name": "共生突变",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/239.png",
      "original": "每回合，这个会转变为你友军的强化符文之一。 仅会突变为你能够刷新到的强化符文。",
      "desc": "每回合突变为你友军的强化符文之一（仅限你能刷新到的）；额外获得 <b>10%</b> 强化符文效果。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_241",
      "name": "帽子戏法",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "经济"
      ],
      "icon": "assets/augments/241.png",
      "original": "即刻获得顶帽子，并且【帽子饮品】的价格降低。 在受到将使你的生命值跌入%以下的伤害时，获得%移动速度和护盾值，持续秒，但失去一顶帽子。秒冷却时间。 你回合失败时不再损失帽子。",
      "desc": "立刻获得 <b>2</b> 顶帽子（每顶 <b>+15</b> 法术强度），帽子饮品价格降低 <b>50</b> 金币；受到致命伤害时消耗一顶帽子免疫该次伤害。",
      "kind": "economy",
      "mods": {
        "ap": 30,
        "startGold": 80,
        "dmgReduce": 6
      }
    },
    {
      "id": "aug_250",
      "name": "一板一眼",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/250.png",
      "original": "你的攻击速度无法超过。所有攻击速度加成会被转化为攻击力 (每1%攻击速度转化为攻击力)。 当前获得： 攻击力",
      "desc": "你的攻击速度无法超过 <b>1.0</b>；所有攻击速度加成会转化为攻击力（每 <b>1%</b> 攻击速度转化为 <b>1.5</b> 攻击力）。",
      "kind": "stat",
      "mods": {
        "ad": 60
      }
    },
    {
      "id": "aug_301",
      "name": "神圣干预",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/301.png",
      "original": "在战斗开始秒后，召唤一颗护体星星缓慢地降落在你身上。在它着陆时，你和附近的友军们进入持续秒的免疫伤害状态。随后每秒自动施放这个效果。",
      "desc": "战斗开始 <b>2</b> 回合后，你和全体友军获得 <b>12</b> 点护盾，之后每 <b>3</b> 回合再次触发。",
      "kind": "trigger",
      "mods": {
        "roundShield": 10,
        "shieldPower": 12
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "allAllies"
            }
          ],
          "text": "神圣干预：护体星光"
        }
      ]
    },
    {
      "id": "aug_303",
      "name": "献祭：换取黄金阶",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/303.png",
      "original": "Sacrifice % of your current health. After rounds, gain a bonus Gold Augment and restore your health.",
      "desc": "献祭当前生命值的 <b>15%</b>；本局进行 <b>3</b> 回合后，获得 <b>1</b> 个额外的黄金阶强化符文并回复全部生命值。",
      "kind": "quest",
      "mods": {
        "hpPct": -15,
        "extraAugment": 1
      }
    },
    {
      "id": "aug_307",
      "name": "昏睡吹箭",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/307.png",
      "original": "",
      "desc": "每 <b>2</b> 回合使 <b>1</b> 名敌人沉睡 <b>1</b> 回合；对沉睡目标造成的第一次伤害提高 <b>30%</b>。",
      "kind": "stat",
      "mods": {
        "statusAmp": 0.2,
        "dmgAmp": 0.08
      }
    },
    {
      "id": "aug_309",
      "name": "还有我的斧头！",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/309.png",
      "original": "自动施放：每秒朝相距最近的那个对手投掷一柄斧头，从而对目标造成物理伤害（物理伤害）、持续秒的%减速、以及持续秒的%护甲击碎效果和魔抗击碎效果。 拾取这柄斧头会降低其冷却时间()至秒。",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.15,
        "dmgAmp": 0.07
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_311",
      "name": "溢流",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/311.png",
      "original": "你的法力值消耗翻倍。你的技能的治疗效果、护盾效果和伤害的效能提升。",
      "desc": "你的技能牌费用增加 <b>1</b> 点，但技能伤害、治疗与护盾效果提高 <b>20%</b>。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.2,
        "healPower": 20,
        "shieldPower": 20
      }
    },
    {
      "id": "aug_312",
      "name": "我们马上就回来",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/312.png",
      "original": "时间停止：所有附近的英雄都被置入持续秒的凝滞状态，对你则持续秒。在此效果期间，你回复%已损失生命值。",
      "desc": "时间停止：每 <b>4</b> 回合所有敌人被凝滞 <b>1</b> 回合（无法行动），你回复 <b>25%</b> 已损失生命值。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 10,
        "dmgReduce": 5
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 4
          },
          "effects": [
            {
              "type": "status",
              "status": "stun",
              "stacks": 1
            },
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ],
          "text": "我们马上就回来：时间停止"
        }
      ]
    },
    {
      "id": "aug_313",
      "name": "坦克引擎",
      "tier": "gold",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/313.png",
      "original": "获得%体型提升和%额外生命值 (% ()x参与击杀数)。 参与击杀数：",
      "desc": "最大生命值提高 <b>16%</b>；每回合开始时回复 <b>12</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "hpPct": 16,
        "roundHeal": 12
      }
    },
    {
      "id": "aug_314",
      "name": "解脱者",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/314.png",
      "original": "You can now Hijack your ally's ultimate. On takedown, reduce Hijack's lockout and cooldown by %. Gain Ultimate Haste.",
      "desc": "你可以借用友军的终极技能牌；每回合第一次打出时费用降低 <b>2</b> 点。",
      "kind": "stat",
      "mods": {
        "ultCostReduce": 2,
        "ultDraw": 1
      }
    },
    {
      "id": "aug_315",
      "name": "盈能施法者",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "伤害"
      ],
      "icon": "assets/augments/315.png",
      "original": "你的盈能攻击还会使你的自动施放效果触发次。 触发时，【神圣干预】不会被自动施放，而是减少秒冷却时间。",
      "desc": "你的盈能攻击会使自动施放效果额外触发 <b>1</b> 次；获得 <b>20</b> 点技能急速。",
      "kind": "trigger",
      "mods": {
        "haste": 20
      },
      "triggers": [
        {
          "on": "crit",
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "盈能施法者：双重施法"
        }
      ]
    },
    {
      "id": "aug_318",
      "name": "任务：疯狂帽子人",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/318.png",
      "original": "需求：在战斗结束时戴着顶帽子。 奖励：从每顶帽子获得适应之力、护甲和魔法抗性、%韧性，以及移动速度。 当前提供：适应之力、护甲和魔法抗性、%韧性，以及移动速度。 当你输掉一个回合时，失去你一半的帽子。",
      "desc": "需求：在战斗结束时戴着 <b>3</b> 顶帽子。奖励：每顶帽子提供 <b>8</b> 点适应之力、<b>8</b> 点护甲与魔抗和 <b>10</b> 点移动速度。",
      "kind": "quest",
      "mods": {
        "ap": 30,
        "armor": 20,
        "mr": 20,
        "ms": 10
      }
    },
    {
      "id": "aug_319",
      "name": "任务：三圣宝",
      "tier": "gold",
      "championIds": [
        "yunara"
      ],
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/319.png",
      "original": "需求：持有【无尽之刃】、【困惑】和【海克斯科技枪刃】。 奖励：芸阿娜的攻击被替换为激光，造成物理伤害（物理伤害） + 魔法伤害（魔法伤害）并施加两次攻击特效。",
      "desc": "需求：持有无尽之刃、困惑和海克斯科技枪刃。奖励：普通攻击被替换为激光，造成 <b>20</b> 点物理伤害 + <b>20</b> 点魔法伤害并施加 <b>2</b> 次攻击特效。",
      "kind": "quest",
      "mods": {
        "basicBonus": 20,
        "dmgAmp": 0.15
      }
    },
    {
      "id": "aug_321",
      "name": "保镖",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/321.png",
      "original": "使用一次冲刺、闪烁或传送时可为你自己和你途经的一个友军提供一个持续秒的护盾。 护盾值取决于你的技能在1级时的基础冷却时间。护盾值会在那些至少拥有秒冷却时间的技能上达到最大值。",
      "desc": "每回合开始时获得 <b>12</b> 点护盾；你的护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 12,
        "shieldPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_327",
      "name": "不灭守护",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/327.png",
      "original": "在激活不落之志的复活时，亚恒环绕他自身进行横扫，造成外加%当前生命值的物理伤害（物理伤害）并击退所有敌人。 随后，亚恒变得免疫来自横扫范围外敌人造成的伤害并获得%移动速度，持续秒。",
      "desc": "每场战斗仅一次：当你受到致命伤害时不会阵亡，转而回复 <b>40%</b> 生命值，并对所有敌人造成 <b>45</b> 点物理伤害。",
      "kind": "trigger",
      "mods": {
        "reviveOnce": true,
        "revivePct": 40
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.2
          },
          "effects": [
            {
              "type": "damage",
              "amount": 45,
              "dmgType": "physical",
              "target": "allEnemies"
            }
          ],
          "text": "不灭守护：横扫全场"
        }
      ]
    },
    {
      "id": "aug_331",
      "name": "多功能工具",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用",
        "经济"
      ],
      "icon": "assets/augments/331.png",
      "original": "将【多功能工具】加入你的装备栏。在每个购物环节期间，从5个随机装备中选择1件，【多功能工具】会在下个对战回合变为那件装备。 在回合，【多功能工具】可随出棱彩装备。",
      "desc": "每个购物阶段可以从 <b>5</b> 件随机装备中任选 <b>1</b> 件，下个战斗回合自动装备；装备属性提高 <b>15%</b>。",
      "kind": "economy",
      "mods": {
        "shopDiscount": 15,
        "extraItemSlot": 1
      }
    },
    {
      "id": "aug_336",
      "name": "瞄准脑袋",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/336.png",
      "original": "额外暴击伤害总和：%",
      "desc": "获得 <b>18%</b> 暴击几率；暴击时额外造成 <b>8</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "crit": 18,
        "critAmp": 0.09
      }
    },
    {
      "id": "aug_357",
      "name": "双管齐下",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/357.png",
      "original": "当你用一次攻击造成伤害时，你的下一个技能造成的伤害提升%。 当你用一个技能造成伤害时，你的下一次攻击造成的伤害提升%。",
      "desc": "普通攻击造成伤害后，下一张技能牌伤害提高 <b>20%</b>；技能牌造成伤害后，下一次普通攻击伤害提高 <b>20%</b>。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 12,
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "buff",
              "stat": "dmgAmp",
              "amount": 0.2,
              "turns": 1
            }
          ],
          "text": "双管齐下：交替强化"
        }
      ]
    },
    {
      "id": "aug_374",
      "name": "米饭和鸡肉",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/374.png",
      "original": "你的提升%伤害、%治疗效果和护盾效果。 你的失去技能急速。",
      "desc": "你的Q技能牌伤害提高 <b>18%</b>，治疗与护盾效果提高 <b>15%</b>（代价是技能急速降低）。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.18,
        "healPower": 15
      }
    },
    {
      "id": "aug_375",
      "name": "米饭和鱼肉",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/375.png",
      "original": "你的提升%伤害、%治疗效果和护盾效果。 你的失去技能急速。",
      "desc": "你的W技能牌伤害提高 <b>18%</b>，治疗与护盾效果提高 <b>15%</b>（代价是技能急速降低）。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.18,
        "healPower": 15
      }
    },
    {
      "id": "aug_376",
      "name": "米饭和猪肉",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/376.png",
      "original": "你的提升%伤害、%治疗效果和护盾效果。 你的失去技能急速。",
      "desc": "你的E技能牌伤害提高 <b>18%</b>，治疗与护盾效果提高 <b>15%</b>（代价是技能急速降低）。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.18,
        "healPower": 15
      }
    },
    {
      "id": "aug_380",
      "name": "仁慈",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/380.png",
      "original": "在你的战队触发了敌人的连招破坏者时，你变为激怒状态，从而使你的定身效果造成魔法伤害（魔法伤害）。 这个会在回合结束时重置。",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.15,
        "dmgAmp": 0.07
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_381",
      "name": "拾荒者",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "经济"
      ],
      "icon": "assets/augments/381.png",
      "original": "如果他们的强化符文没有可用的，你会转而获得金币。",
      "desc": "每当你拾取一件装备或强化符文，额外获得 <b>30</b> 金币；若没有可用的强化符文则改为获得 <b>100</b> 金币。",
      "kind": "economy",
      "mods": {
        "goldPerRound": 25,
        "shopDiscount": 10
      }
    },
    {
      "id": "aug_383",
      "name": "恶魔之握",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/383.png",
      "original": "主动：向前召唤个爪子，从而往你的方向拉拽敌人们并造成魔法伤害（魔法伤害）。",
      "desc": "获得 <b>27</b> 点法术强度；每当你打出一张技能牌，额外获得 <b>5</b> 点法术强度，持续到回合结束。",
      "kind": "trigger",
      "mods": {
        "ap": 27
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 5,
              "turns": 1
            }
          ],
          "text": "法术涌动"
        }
      ]
    },
    {
      "id": "aug_387",
      "name": "大龙能量",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/387.png",
      "original": "开始战斗时拥有满额龙怒并且它在魔龙形态下不再衰减。 在魔龙形态下，【焚焰打击】的最后一段打击造成%伤害（真实伤害）。",
      "desc": "战斗开始时拥有满额龙怒：技能牌伤害提高 <b>18%</b>，并且每回合第一张技能牌必定暴击。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.18,
        "crit": 15
      }
    },
    {
      "id": "aug_388",
      "name": "炫彩跃动",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/388.png",
      "original": "每秒自动施放以发射一颗魔法球体，吸附住首个命中的英雄、建筑物或史诗级野怪，持续秒。 用技能或攻击命中该目标，就会将球体引爆，从而造成魔法伤害（魔法伤害），并为你提供持续秒的移动速度、护甲和魔抗。 ：造成x额外伤害（魔法伤害）。 ：获得x移动速度。 ：获得x护甲与魔抗，持续秒。",
      "desc": "每 <b>3</b> 回合发射一颗魔法球体：命中后引爆造成 <b>28</b> 点魔法伤害，并为你提供 <b>15</b> 点护盾和 <b>10</b> 点护甲与魔抗。",
      "kind": "trigger",
      "mods": {
        "ms": 10,
        "armor": 10
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 28,
              "dmgType": "magic",
              "target": "enemy"
            },
            {
              "type": "shield",
              "amount": 15,
              "target": "self"
            }
          ],
          "text": "炫彩跃动：球体引爆"
        }
      ]
    },
    {
      "id": "aug_390",
      "name": "不稳定突变",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/390.png",
      "original": "在每回合开始时，该强化符文会转变为处于满级的随机强化符文。",
      "desc": "每个回合开始时，此强化符文会突变为一个随机强化符文（满级效果），并保留 <b>15%</b> 的额外强度。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_1005",
      "name": "喂呜喂呜",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "友军"
      ],
      "icon": "assets/augments/1005.png",
      "original": "",
      "desc": "每 <b>2</b> 回合，为生命值最低的友军回复 <b>15</b> 点生命值并移除其负面状态。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 15,
        "healPower": 10
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "heal",
              "amount": 15,
              "target": "lowestAlly"
            }
          ],
          "text": "喂呜喂呜：急救"
        }
      ]
    },
    {
      "id": "aug_1152",
      "name": "钢化你心",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "耐久",
        "任务"
      ],
      "icon": "assets/augments/1152.png",
      "original": "需求：持有【心之钢】且层数在层或以上。 奖励：将你的心之钢层数乘以。使你的生命回复提升%x你的【心之钢】层数。",
      "desc": "任务：持有心之钢且层数达到 <b>300</b> 层。奖励：心之钢层数翻倍，每层为你提供 <b>0.2%</b> 生命回复。",
      "kind": "quest",
      "mods": {
        "hp": 200,
        "roundHeal": 15
      }
    },
    {
      "id": "aug_1313",
      "name": "作弊：我能回城！",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1313.png",
      "original": "",
      "desc": "每回合开始时额外抽取 <b>1</b> 张牌，并额外获得 <b>25</b> 金币。",
      "kind": "economy",
      "mods": {
        "roundDraw": 1,
        "goldPerRound": 25
      }
    },
    {
      "id": "aug_1322",
      "name": "罪恶快感",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1322.png",
      "original": "参与击杀后，获得持续秒的%移动速度和%攻击速度。",
      "desc": "获得 <b>12</b> 点移动速度；战斗开始时额外获得 <b>12</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 12
      }
    },
    {
      "id": "aug_1326",
      "name": "夜狩",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1326.png",
      "original": "在对敌人造成伤害的秒内参与击杀该敌人会为你提供%移动速度并使你进入隐身状态秒。",
      "desc": "对敌人造成伤害后 <b>2</b> 回合内参与击杀，获得 <b>10%</b> 暴击几率和 <b>20%</b> 闪避；战斗中获得 <b>12</b> 点移动速度。",
      "kind": "trigger",
      "mods": {
        "ms": 12,
        "crit": 5
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "buff",
              "stat": "crit",
              "amount": 10,
              "turns": 2
            }
          ],
          "text": "夜狩：暗影猎杀"
        }
      ]
    },
    {
      "id": "aug_1328",
      "name": "暴击律动",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1328.png",
      "original": "你的普攻在暴击时获得可叠加的%攻击速度，至多至层。 获得 %暴击几率。",
      "desc": "你的普通攻击在暴击时获得可叠加的 <b>10%</b> 攻击速度，最多 <b>5</b> 层；获得 <b>18%</b> 暴击几率。",
      "kind": "trigger",
      "mods": {
        "crit": 18,
        "asPct": 10
      },
      "triggers": [
        {
          "on": "crit",
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "amount": 10,
              "turns": 99
            }
          ],
          "text": "暴击律动：攻速叠加"
        }
      ]
    },
    {
      "id": "aug_1334",
      "name": "升级：雪球",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1334.png",
      "original": "你的雪球获得技能急速。 击中时会产生一片区域，使其中的敌人受到减速效果，以及在秒的持续时间里每秒造成魔法伤害（魔法伤害）(总计魔法伤害（魔法伤害）)。",
      "desc": "你的雪球造成 <b>20</b> 点额外真实伤害，命中后留下减速区域：敌人减速 <b>30%</b> 并每回合受到 <b>12</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 12,
        "statusAmp": 0.15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "damage",
              "amount": 12,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "升级：雪球：冰霜领域"
        }
      ]
    },
    {
      "id": "aug_1336",
      "name": "升级：无尽之刃",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1336.png",
      "original": "获得500金币。 装备【无尽之刃】后，可使你的暴击造成随机的额外暴击伤害，最高可至你暴击几率的%。 已造成的暴击伤害：",
      "desc": "获得 <b>30%</b> 暴击伤害；装备无尽之刃后，暴击额外造成最多相当于暴击几率 <b>50%</b> 的伤害。",
      "kind": "stat",
      "mods": {
        "critDmg": 30,
        "crit": 15,
        "startGold": 200
      }
    },
    {
      "id": "aug_1338",
      "name": "升级：狂妄",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1338.png",
      "original": "参与击杀时，【狂妄】回复你的%最大生命值+%已损失生命值，并且在增益持续时间提供+移动速度，治疗量和移动速度均随层数增长。 获得+250金币。",
      "desc": "参与击杀后回复 <b>8%</b> 最大生命值和 <b>10%</b> 已损失生命值，并获得 <b>15</b> 点移动速度；立刻获得 <b>250</b> 金币。",
      "kind": "stat",
      "mods": {
        "goldPerKill": 30,
        "roundHeal": 15,
        "startGold": 250
      }
    },
    {
      "id": "aug_1342",
      "name": "雪球扭蛋机",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1342.png",
      "original": "",
      "desc": "每回合开始时投掷一枚雪球，对随机敌人造成 <b>26</b> 点魔法伤害并使其减速 <b>25%</b>，持续 <b>1</b> 回合。",
      "kind": "stat",
      "mods": {
        "roundDamage": 26
      }
    },
    {
      "id": "aug_1345",
      "name": "心灵净化",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/1345.png",
      "original": "参与击杀时，产生一次爆炸，对附近敌人们造成相当于他们%当前生命值的伤害并留下一个减速区域。区域内的敌人们会受到持续秒的%减速。",
      "desc": "参与击杀时引发爆炸，对所有敌人造成其 <b>15%</b> 当前生命值的伤害，并留下减速区域。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ],
          "text": "心灵净化：净化爆发"
        }
      ]
    },
    {
      "id": "aug_1346",
      "name": "吸血习性",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "功能"
      ],
      "icon": "assets/augments/1346.png",
      "original": "你不再能够被友军治疗或获得生命回复。获得%全能吸血。",
      "desc": "每回合开始时回复 <b>12</b> 点生命值；你的治疗和护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 12,
        "healPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "生命回复"
        }
      ]
    },
    {
      "id": "aug_1356",
      "name": "暴击飞弹",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1356.png",
      "original": "当你暴击时，发射1+个飞弹，每个造成魔法伤害（魔法伤害）。 获得 %暴击几率。",
      "desc": "每当你暴击，发射 <b>2</b> 枚飞弹，每枚造成 <b>18</b> 点魔法伤害；获得 <b>18%</b> 暴击几率。",
      "kind": "trigger",
      "mods": {
        "crit": 18
      },
      "triggers": [
        {
          "on": "crit",
          "effects": [
            {
              "type": "damage",
              "amount": 18,
              "dmgType": "magic",
              "target": "randomEnemy",
              "hits": 2
            }
          ],
          "text": "暴击飞弹：飞弹齐射"
        }
      ]
    },
    {
      "id": "aug_1358",
      "name": "弹球",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1358.png",
      "original": "你的雪球获得技能急速，造成额外的 真实伤害（真实伤害）并且可以从墙体上反弹。每次反弹会提升它 %体型、%造成伤害，并且缩短它%冷却时间。 反弹次数：",
      "desc": "每回合开始时投掷弹球，在敌人之间弹射 <b>3</b> 次，每次造成 <b>16</b> 点真实伤害并减速。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 16
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "damage",
              "amount": 16,
              "dmgType": "true",
              "target": "randomEnemy",
              "hits": 3
            }
          ],
          "text": "弹球：弹射"
        }
      ]
    },
    {
      "id": "aug_1373",
      "name": "缩小引擎",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "移速"
      ],
      "icon": "assets/augments/1373.png",
      "original": "参与击杀后会让你变小%，每次提供技能急速和%移动速度。 阵亡时损失%层数。 ------------------------------------------------------------ 你目前有层，为你提供： + 技能急速 + %移动速度",
      "desc": "参与击杀后变小并获得 <b>10</b> 点技能急速和 <b>5%</b> 攻击速度；阵亡时损失 <b>30%</b> 层数。",
      "kind": "trigger",
      "mods": {
        "haste": 10,
        "ms": 8
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "amount": 5,
              "turns": 99
            }
          ],
          "text": "缩小引擎：缩小"
        }
      ]
    },
    {
      "id": "aug_1375",
      "name": "吞噬灵魂",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/1375.png",
      "original": "定身一个敌方英雄时会提供最大生命值。 总生命值获取： 如果是你的第二个强化符文，会自带生命值。",
      "desc": "每当你定身敌人，永久获得 <b>15</b> 点最大生命值；如果这是你的第二个强化符文，额外获得 <b>150</b> 点生命值。",
      "kind": "trigger",
      "mods": {
        "hp": 150
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "maxhp",
              "value": 15
            }
          ],
          "text": "吞噬灵魂：生命积累"
        }
      ]
    },
    {
      "id": "aug_1384",
      "name": "捐赠",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1384.png",
      "original": "收到金币。谢了！ :)",
      "desc": "收到 <b>300</b> 金币。谢了！ :)",
      "kind": "economy",
      "mods": {
        "startGold": 300
      }
    },
    {
      "id": "aug_1391",
      "name": "红包",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "经济"
      ],
      "icon": "assets/augments/1391.png",
      "original": "红包会每秒随机出现在你周围。拾取它们会给你到金币，外加持续秒的移动速度。 你已打开了个红包并且获得了来自它们的金币。 已获得的额外属性： 技能急速： 移动速度： 攻击力： 法术强度： 护甲： 魔法抗性： 生命值： 攻击速度：% 穿甲： 法术穿透：",
      "desc": "每 <b>3</b> 回合开始时获得一个红包：<b>60</b> 到 <b>100</b> 金币，并永久获得 <b>5%</b> 伤害提升。",
      "kind": "economy",
      "mods": {
        "goldPerRound": 60,
        "dmgAmp": 0.05
      }
    },
    {
      "id": "aug_1400",
      "name": "最终都市列车",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1400.png",
      "original": "在你阵亡时，朝击杀你的敌人发动一辆列车，对它命中的每个敌人造成物理伤害（物理伤害）。这个列车不会停下。 你的火车头已对个敌方英雄造成了总计伤害。 它“意外”击杀了个。",
      "desc": "你阵亡时向击杀你的敌人发动列车，对路径上每个敌人造成 <b>40</b> 点物理伤害。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 20
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.1
          },
          "effects": [
            {
              "type": "damage",
              "amount": 40,
              "dmgType": "physical",
              "target": "allEnemies"
            }
          ],
          "text": "最终都市列车：末班车"
        }
      ]
    },
    {
      "id": "aug_1401",
      "name": "生机迸发",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1401.png",
      "original": "获得生机迸发作为一个召唤师技能。 生机迸发会猛然提升你的体型，击飞附近的敌人们秒并提供持续秒的最大生命值。",
      "desc": "获得召唤师技能牌生机迸发：体型暴涨并获得 <b>20%</b> 最大生命值，同时眩晕所有敌人 <b>1</b> 回合。",
      "kind": "stat",
      "mods": {
        "hpPct": 15,
        "statusAmp": 0.15
      }
    },
    {
      "id": "aug_1406",
      "name": "祖母的辣椒油",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/1406.png",
      "original": "普攻和技能在命中敌人时会对其施加一个灼烧，这个效果会在秒内持续造成共魔法伤害（魔法伤害）。施加一个灼烧时，会在附近掉落一滩秒的辣椒油。辣椒油每秒都会回复生命值并灼烧敌人们造成魔法伤害（魔法伤害）。 你施加的每个灼烧都会使辣椒油效果变得更强。 灼烧伤害相当于+x灼烧来源数，至多至10个来源。",
      "desc": "每次普通攻击会点燃目标：每回合结束时受到 <b>14</b> 点魔法伤害，灼烧可无限叠加。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 14,
        "dmgAmp": 0.09
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "点燃目标"
        }
      ]
    },
    {
      "id": "aug_1409",
      "name": "魄罗爆破手",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1409.png",
      "original": "",
      "desc": "每 <b>3</b> 回合投掷一只魄罗炸弹，对 <b>2</b> 名敌人造成 <b>22</b> 点魔法伤害并施加 <b>1</b> 层灼烧。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 22
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 22,
              "dmgType": "magic",
              "target": "randomEnemy",
              "hits": 2
            },
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "魄罗爆破手：爆炸魄罗"
        }
      ]
    },
    {
      "id": "aug_1420",
      "name": "咏叹奏鸣",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "耐久"
      ],
      "icon": "assets/augments/1420.png",
      "original": "每秒，以一个不断交替的旋律来自动施放坚毅咏叹调和迅捷奏鸣曲。 坚毅咏叹调治疗附近友军并提供一个临时的护盾光环。 迅捷奏鸣曲提供一个临时光环来提供额外移动速度。",
      "desc": "获得 <b>12</b> 点移动速度；战斗开始时额外获得 <b>12</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 12
      }
    },
    {
      "id": "aug_1996",
      "name": "升级：耀光",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1996.png",
      "original": "你的咒刃效果造成相当于目标%生命值的额外伤害（物理伤害），并治疗你自身，治疗效果相当于目标%生命值。此外，获得250金币。 已造成的伤害： 已造成的治疗总和：",
      "desc": "你的咒刃效果造成相当于目标 <b>6%</b> 最大生命值的额外物理伤害，并治疗你目标 <b>3%</b> 最大生命值；立刻获得 <b>250</b> 金币。",
      "kind": "stat",
      "mods": {
        "basicBonus": 20,
        "startGold": 250
      }
    },
    {
      "id": "aug_2032",
      "name": "鲨鱼诱饵",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2032.png",
      "original": "阵亡时，变成一个鲨鱼诱饵。你不能采取除了移动之外的任何其它行动，会对附近的敌人们造成%减速。在若干秒之后，一头鲨鱼会浮现，击飞所有附近的敌人们并啃咬他们，对范围内的所有敌人造成 + 已损失生命值的魔法伤害（魔法伤害）。 鲨鱼击杀敌方英雄的次数：",
      "desc": "每回合第一次阵亡时化为鲨鱼诱饵：对所有敌人造成 <b>30</b> 点魔法伤害、击飞并减速 <b>40%</b>。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 20
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.12
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "stun",
              "stacks": 1
            }
          ],
          "text": "鲨鱼诱饵：鲨鱼浮现"
        }
      ]
    },
    {
      "id": "aug_2034",
      "name": "鲨鱼暴风",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2034.png",
      "original": "",
      "desc": "每 <b>3</b> 回合掀起鲨鱼风暴，对所有敌人造成 <b>22</b> 点魔法伤害并使其流血。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 20
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 22,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "bleed",
              "stacks": 1
            }
          ],
          "text": "鲨鱼暴风：血雨腥风"
        }
      ]
    },
    {
      "id": "aug_2042",
      "name": "藏身草丛",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2042.png",
      "original": "",
      "desc": "战斗开始时抢占先机：本回合造成的伤害提高 <b>18%</b>，并获得 <b>15%</b> 暴击几率。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.18,
        "crit": 15
      }
    },
    {
      "id": "aug_2043",
      "name": "自然即是治愈",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/2043.png",
      "original": "",
      "desc": "你的治疗与护盾效果提高 <b>15%</b>；每回合开始时回复 <b>12</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "healPower": 15,
        "roundHeal": 12
      }
    },
    {
      "id": "aug_2064",
      "name": "快步",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2064.png",
      "original": "",
      "desc": "获得 <b>10</b> 点移动速度和 <b>10</b> 点技能急速；每当你打出一张技能牌，额外获得 <b>4%</b> 攻击速度，可叠加 <b>4</b> 层。",
      "kind": "trigger",
      "mods": {
        "ms": 10,
        "haste": 10
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "amount": 4,
              "turns": 99
            }
          ],
          "text": "快步：加速"
        }
      ]
    },
    {
      "id": "aug_2065",
      "name": "惊惧",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2065.png",
      "original": "",
      "desc": "战斗开始时对所有敌人施加 <b>1</b> 回合恐惧（无法攻击），并使其受到的伤害提高 <b>10%</b>。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "battleStart",
          "effects": [
            {
              "type": "status",
              "status": "fear",
              "stacks": 1
            },
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "惊惧：全体恐慌"
        }
      ]
    },
    {
      "id": "aug_2077",
      "name": "贪欲束缚",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2077.png",
      "original": "",
      "desc": "每当你打出一张牌，敌人失去 <b>5</b> 点生命值，你回复 <b>5</b> 点生命值。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 10
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "damage",
              "amount": 5,
              "dmgType": "true",
              "target": "enemy"
            },
            {
              "type": "heal",
              "amount": 5,
              "target": "self"
            }
          ],
          "text": "贪欲束缚：汲取"
        }
      ]
    },
    {
      "id": "aug_2078",
      "name": "连锁反应",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2078.png",
      "original": "如果你用【该技能】技能击退的一个英雄命中了另一个英雄，二者都会被击飞秒并且受到魔法伤害（魔法伤害）。如果敌方英雄们与地形产生碰撞，则会被击飞秒并受到额外伤害（魔法伤害）。 被击飞的敌人数： 墙体命中次数： 击飞时长和高度受益于你的技能的冷却时间。 对于终极技能，该伤害值提升至。",
      "desc": "每当你用控制牌命中敌人，对其附近的敌人造成 <b>20</b> 点魔法伤害并使其眩晕 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.15
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "连锁反应：连环击飞"
        }
      ]
    },
    {
      "id": "aug_2080",
      "name": "冰雪爆裂",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2080.png",
      "original": "",
      "desc": "每 <b>2</b> 回合冻结所有敌人 <b>1</b> 回合，并造成 <b>18</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 18
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 18,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "stun",
              "stacks": 1
            }
          ],
          "text": "冰雪爆裂：冰封"
        }
      ]
    },
    {
      "id": "aug_2082",
      "name": "我们的治疗",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/2082.png",
      "original": "",
      "desc": "每回合开始时回复 <b>12</b> 点生命值；你的治疗和护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 12,
        "healPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "生命回复"
        }
      ]
    },
    {
      "id": "aug_2083",
      "name": "牙仙子",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2083.png",
      "original": "",
      "desc": "每次普通攻击额外造成 <b>12</b> 点物理伤害；击杀敌人时回复 <b>20</b> 点生命值并获得 <b>20</b> 金币。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 10,
        "goldPerKill": 20
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            },
            {
              "type": "gold",
              "value": 20
            }
          ],
          "text": "牙仙子：收集牙齿"
        }
      ]
    },
    {
      "id": "aug_2089",
      "name": "哎哟，我的硬币！",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "经济"
      ],
      "icon": "assets/augments/2089.png",
      "original": "",
      "desc": "每当你的生命值降低 <b>20%</b>，获得 <b>20</b> 金币；每回合额外获得 <b>20</b> 金币。",
      "kind": "economy",
      "mods": {
        "goldPerRound": 20,
        "goldOnLoss": 30
      }
    },
    {
      "id": "aug_2091",
      "name": "无尽大杀四方",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2091.png",
      "original": "在战斗中每秒自动施放一次环形斧头挥舞来造成物理伤害（物理伤害）。被斧刃命中的敌人们受到额外伤害()并治疗你%已损失生命值。用斧刃命中的每个敌人，都会将这个技能的冷却时间缩短10%，最小值为3秒。",
      "desc": "每 <b>3</b> 回合自动挥舞环形斧头，对所有敌人造成 <b>26</b> 点物理伤害，并回复你 <b>15%</b> 已损失生命值。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 26,
        "roundHeal": 16
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 26,
              "dmgType": "physical",
              "target": "allEnemies"
            },
            {
              "type": "heal",
              "amount": 16,
              "target": "self"
            }
          ],
          "text": "无尽大杀四方：旋风斩"
        }
      ]
    },
    {
      "id": "aug_2096",
      "name": "小小的额外帮助",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2096.png",
      "original": "在你的【该技能】技能持续期间获得攻击距离和攻击速度。",
      "desc": "获得 <b>16%</b> 攻击速度；每次普通攻击额外造成 <b>5</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "asPct": 16,
        "basicBonus": 5
      }
    },
    {
      "id": "aug_2097",
      "name": "虚空冲刺",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2097.png",
      "original": "【该技能】技能会在目标终点产生一片【虚空地带】。它会对敌方英雄们造成持续秒的%减速以及魔法伤害（魔法伤害）。 已减速的英雄数：",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.15,
        "dmgAmp": 0.07
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_2100",
      "name": "急速之追求",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "功能",
        "Questline"
      ],
      "icon": "assets/augments/2100.png",
      "original": "",
      "desc": "获得 <b>35</b> 点技能急速；战斗中每打出一张技能牌，该数值再提高 <b>2</b> 点，持续到战斗结束。",
      "kind": "trigger",
      "mods": {
        "haste": 35
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "energy",
              "value": 1
            }
          ],
          "text": "急速之追求：能量回流"
        }
      ]
    },
    {
      "id": "aug_2102",
      "name": "高压锅",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "Questline"
      ],
      "icon": "assets/augments/2102.png",
      "original": "",
      "desc": "每回合结束时，所有带有灼烧的敌人额外受到 <b>20</b> 点魔法伤害；你的灼烧效果提高 <b>20%</b>。",
      "kind": "stat",
      "mods": {
        "basicBurn": 10,
        "statusAmp": 0.2
      }
    },
    {
      "id": "aug_2103",
      "name": "狙神飞星",
      "tier": "gold",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害",
        "任务"
      ],
      "icon": "assets/augments/2103.png",
      "original": "",
      "desc": "每 <b>3</b> 次普通攻击会发射一枚飞星，对目标和它身后的一名敌人造成 <b>18</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 12
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 18,
              "dmgType": "magic",
              "target": "enemy",
              "hits": 2
            }
          ],
          "text": "狙神飞星：飞星命中"
        }
      ]
    },
    {
      "id": "aug_2109",
      "name": "复位",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/2109.png",
      "original": "再次施放【该技能】技能时会产生爆炸，造成魔法伤害，并回到你的原本位置。",
      "desc": "获得 <b>27</b> 点法术强度；每当你打出一张技能牌，额外获得 <b>5</b> 点法术强度，持续到回合结束。",
      "kind": "trigger",
      "mods": {
        "ap": 27
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 5,
              "turns": 1
            }
          ],
          "text": "法术涌动"
        }
      ]
    },
    {
      "id": "aug_2111",
      "name": "邦！",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2111.png",
      "original": "被【该技能】技能强化的攻击或技能会对目标和附近的敌人们造成额外的%伤害。 被“邦”的额外英雄数量：",
      "desc": "每当你打出技能牌，对附近所有敌人造成 <b>26</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.09
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "damage",
              "amount": 26,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "范围爆发"
        }
      ]
    },
    {
      "id": "aug_2116",
      "name": "威能之追求",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "任务"
      ],
      "icon": "assets/augments/2116.png",
      "original": "",
      "desc": "获得 <b>15%</b> 攻击力和 <b>25</b> 点法术强度；每回合第一次击杀额外获得 <b>30</b> 金币。",
      "kind": "stat",
      "mods": {
        "adPct": 15,
        "ap": 25,
        "goldPerKill": 30
      }
    },
    {
      "id": "aug_2119",
      "name": "过量延伸者",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2119.png",
      "original": "你的加农炮发射器的距离、飞行速度和伤害已经得到显著提升。回城并进入到你的加农炮发射器。 旅途经过的单位数：",
      "desc": "你的远程技能牌射程提高 <b>30%</b>；命中远距离目标时额外造成 <b>15</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "range": 60,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_2126",
      "name": "装填",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2126.png",
      "original": "",
      "desc": "每回合开始时额外抽取 <b>1</b> 张牌，手牌上限提高 <b>1</b>。",
      "kind": "economy",
      "mods": {
        "roundDraw": 1
      }
    },
    {
      "id": "aug_2128",
      "name": "炽燃利息",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "经济"
      ],
      "icon": "assets/augments/2128.png",
      "original": "英雄身上的灼烧和持续伤害会生成+%造成伤害的金币。 已生成的金币：",
      "desc": "敌人身上的灼烧和持续伤害每跳一次，为你提供 <b>5</b> 金币；每回合最多 <b>20</b> 金币。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 8,
        "goldPerRound": 20
      },
      "triggers": [
        {
          "on": "turnStart",
          "effects": [
            {
              "type": "gold",
              "value": 5
            }
          ],
          "text": "炽燃利息：灼烧生财"
        }
      ]
    },
    {
      "id": "aug_2129",
      "name": "地形专家",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/2129.png",
      "original": "",
      "desc": "战斗开始时获得 <b>25</b> 点护甲和魔抗；受到伤害时有 <b>20%</b> 几率将其降低 <b>20%</b>。",
      "kind": "stat",
      "mods": {
        "armor": 25,
        "mr": 25,
        "dmgReducePct": 10
      }
    },
    {
      "id": "aug_2132",
      "name": "术士果汁盒",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/2132.png",
      "original": "",
      "desc": "每回合开始时获得 <b>1</b> 层术士强化：法术强度提高 <b>8</b> 点，最多 <b>5</b> 层。",
      "kind": "stat",
      "mods": {
        "ap": 20
      }
    },
    {
      "id": "aug_2133",
      "name": "仁慈打击",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2133.png",
      "original": "在使用【该技能】技能为你的友军提供治疗或护盾之后之后，你的下一次普攻获得额外攻击距离、%攻击速度并造成额外的最大生命值魔法伤害（魔法伤害）。 已造成伤害的总和： 防御塔受到%最大生命值魔法伤害。",
      "desc": "在你为友军提供治疗或护盾后，下一次普通攻击获得 <b>40</b> 点额外攻击距离，并额外造成目标 <b>5%</b> 最大生命值的魔法伤害。",
      "kind": "trigger",
      "mods": {
        "healPower": 10,
        "basicBonus": 12
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "amount": 15,
              "turns": 1
            }
          ],
          "text": "仁慈打击：精准反击"
        }
      ]
    },
    {
      "id": "aug_2137",
      "name": "轻拍背部",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/2137.png",
      "original": "",
      "desc": "战斗开始时为全体友军提供 <b>15</b> 点护盾，并使你的伤害提高 <b>10%</b>。",
      "kind": "stat",
      "mods": {
        "startShield": 15,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_2139",
      "name": "豪猪",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "伤害"
      ],
      "icon": "assets/augments/2139.png",
      "original": "",
      "desc": "每当敌人攻击你，它受到 <b>18</b> 点魔法伤害；你的护甲提高 <b>20</b> 点。",
      "kind": "stat",
      "mods": {
        "thorns": 18,
        "armor": 20
      }
    },
    {
      "id": "aug_2140",
      "name": "升级：贪欲九头蛇",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2140.png",
      "original": "",
      "desc": "你的普通攻击对所有敌人造成 <b>12</b> 点物理伤害，并为你回复 <b>6</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "basicBonus": 12,
        "omnivamp": 8
      }
    },
    {
      "id": "aug_2143",
      "name": "升级：焚天",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2143.png",
      "original": "",
      "desc": "每 <b>2</b> 次普通攻击触发一次强化攻击，额外造成 <b>20</b> 点伤害并回复 <b>8</b> 点生命值。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 10,
        "roundHeal": 8
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "physical",
              "target": "enemy"
            },
            {
              "type": "heal",
              "amount": 8,
              "target": "self"
            }
          ],
          "text": "升级：焚天：强化一击"
        }
      ]
    },
    {
      "id": "aug_3004",
      "name": "罪恶快感！",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3004.png",
      "original": "",
      "desc": "参与击杀后获得 <b>20%</b> 攻击速度，持续 <b>2</b> 回合；获得 <b>12</b> 点移动速度。",
      "kind": "trigger",
      "mods": {
        "ms": 12,
        "asPct": 12
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "amount": 20,
              "turns": 2
            }
          ],
          "text": "罪恶快感：亢奋"
        }
      ]
    },
    {
      "id": "aug_3036",
      "name": "翻倍时间",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3036.png",
      "original": "",
      "desc": "你的普通攻击有 <b>25%</b> 几率额外攻击一次，造成 <b>12</b> 点物理伤害；获得 <b>15%</b> 攻击速度。",
      "kind": "trigger",
      "mods": {
        "asPct": 15,
        "basicBonus": 10
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "chance": 0.25
          },
          "effects": [
            {
              "type": "damage",
              "amount": 12,
              "dmgType": "physical",
              "target": "enemy"
            }
          ],
          "text": "翻倍时间：再来一次"
        }
      ]
    },
    {
      "id": "aug_3039",
      "name": "拯救",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/3039.png",
      "original": "",
      "desc": "每 <b>3</b> 回合，为生命值最低的友军回复 <b>18</b> 点生命值；若其生命值低于 <b>30%</b>，效果翻倍。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 15,
        "healPower": 15
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "heal",
              "amount": 18,
              "target": "lowestAlly"
            }
          ],
          "text": "拯救：圣光庇护"
        }
      ]
    },
    {
      "id": "aug_3049",
      "name": "装甲冲击",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/3049.png",
      "original": "",
      "desc": "获得 <b>30</b> 点护甲；你的护甲每有 <b>100</b> 点，普通攻击就额外造成 <b>12</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "armor": 30,
        "basicBonus": 12
      }
    },
    {
      "id": "aug_3058",
      "name": "嗡嗡怪兽",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/3058.png",
      "original": "",
      "desc": "你的普通攻击使目标移动速度降低 <b>20%</b>，并使其受到的伤害提高 <b>8%</b>。",
      "kind": "stat",
      "mods": {
        "ms": 10,
        "basicVuln": 15
      }
    },
    {
      "id": "aug_3060",
      "name": "单曲红人",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3060.png",
      "original": "",
      "desc": "你的第一张牌伤害提高 <b>30%</b>，之后每张牌伤害提高 <b>5%</b>。",
      "kind": "stat",
      "mods": {
        "firstCardBonus": 30,
        "dmgAmp": 0.05
      }
    },
    {
      "id": "aug_3071",
      "name": "黄铜爆音",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "伤害"
      ],
      "icon": "assets/augments/3071.png",
      "original": "",
      "desc": "每次打出技能牌时，对随机敌人造成 <b>15</b> 点魔法伤害并使其减速 <b>25%</b>，持续 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "magicAmp": 0.1
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "magic",
              "target": "enemy"
            },
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ],
          "text": "黄铜爆音：声波冲击"
        }
      ]
    },
    {
      "id": "aug_3075",
      "name": "反冲",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/3075.png",
      "original": "发射【该技能】技能时会将你向后踢，方向正好与你瞄准的位置相反。",
      "desc": "每当你打出技能牌，获得 <b>12</b> 点护甲和魔抗，持续 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "armor": 12,
        "mr": 12
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "armor",
              "amount": 12,
              "turns": 1
            }
          ],
          "text": "反冲：后坐力护体"
        }
      ]
    },
    {
      "id": "aug_3078",
      "name": "鼓声暴起 低音轰鸣",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/3078.png",
      "original": "",
      "desc": "每回合第一次普通攻击对所有敌人造成 <b>15</b> 点魔法伤害并使其减速 <b>20%</b>。",
      "kind": "trigger",
      "mods": {
        "firstAttackBonus": 15,
        "statusAmp": 0.1
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "once": true
          },
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "鼓声暴起：低音轰鸣"
        }
      ]
    },
    {
      "id": "aug_3081",
      "name": "命运之武器",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/3081.png",
      "original": "",
      "desc": "获得 <b>20</b> 点攻击力和 <b>30</b> 点法术强度；每回合第一次击杀刷新你的技能牌。",
      "kind": "stat",
      "mods": {
        "ad": 20,
        "ap": 30,
        "goldPerKill": 20
      }
    },
    {
      "id": "aug_3086",
      "name": "小蜜蜂！！！",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "伤害"
      ],
      "icon": "assets/augments/3086.png",
      "original": "",
      "desc": "每次对敌人造成伤害时追加 <b>1</b> 次 <b>8</b> 点魔法伤害，每回合最多追加 <b>4</b> 次；你的伤害提高 <b>10%</b>。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "damage",
              "amount": 8,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "小蜜蜂：蜂群出击"
        }
      ]
    },
    {
      "id": "aug_3088",
      "name": "深红钴蓝闪光",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3088.png",
      "original": "",
      "desc": "你的技能牌命中时额外造成 <b>16</b> 点真实伤害；若目标带有灼烧，该伤害翻倍。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.1,
        "trueAmp": 0.1
      }
    },
    {
      "id": "aug_3116",
      "name": "将他们放倒倒倒",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3116.png",
      "original": "",
      "desc": "你的技能牌对生命值低于 <b>50%</b> 的敌人额外造成 <b>18</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "lowHpAmp": 0.15,
        "executeBonus": 18
      }
    },
    {
      "id": "aug_3118",
      "name": "奥术公理",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/3118.png",
      "original": "",
      "desc": "你打出法术牌时，有 <b>30%</b> 几率返还 <b>1</b> 点能量；每回合最多触发 <b>2</b> 次。",
      "kind": "trigger",
      "mods": {
        "roundEnergy": 1,
        "ap": 15
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "chance": 0.3,
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "energy",
              "value": 1
            }
          ],
          "text": "奥术公理：能量回流"
        }
      ]
    },
    {
      "id": "aug_3123",
      "name": "珠光手镯",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3123.png",
      "original": "",
      "desc": "你的技能牌可以暴击（暴击伤害 <b>160%</b>），并获得 <b>20%</b> 暴击几率。",
      "kind": "stat",
      "mods": {
        "spellCrit": true,
        "crit": 20,
        "critDmg": 10
      }
    },
    {
      "id": "aug_3129",
      "name": "吸元秘术",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/3129.png",
      "original": "",
      "desc": "每次普通攻击回复 <b>8</b> 点生命值，并永久提高 <b>5</b> 点最大生命值（最多 <b>20</b> 层）。",
      "kind": "trigger",
      "mods": {
        "lifesteal": 8,
        "hp": 60
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "heal",
              "amount": 8,
              "target": "self"
            },
            {
              "type": "maxhp",
              "value": 5
            }
          ],
          "text": "吸元秘术：汲取元气"
        }
      ]
    },
    {
      "id": "aug_3131",
      "name": "屹立不倒",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/3131.png",
      "original": "",
      "desc": "当生命值首次低于 <b>30%</b> 时，获得 <b>30</b> 点护盾并回复 <b>20</b> 点生命值。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 6
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.3
          },
          "effects": [
            {
              "type": "shield",
              "amount": 30,
              "target": "self"
            },
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ],
          "text": "屹立不倒：绝不倒下"
        }
      ]
    },
    {
      "id": "aug_3132",
      "name": "王冠之重",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/3132.png",
      "original": "",
      "desc": "最大生命值提高 <b>15%</b>；每回合开始时获得 <b>12</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "hpPct": 15,
        "roundShield": 12
      }
    },
    {
      "id": "aug_3150",
      "name": "升级：风暴狂涌",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3150.png",
      "original": "",
      "desc": "你的技能牌额外造成 <b>16</b> 点魔法伤害；目标生命值低于 <b>30%</b> 时改为造成 <b>30</b> 点。",
      "kind": "stat",
      "mods": {
        "magicAmp": 0.12,
        "executeBonus": 14
      }
    },
    {
      "id": "aug_3163",
      "name": "迷人蝴蝶",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3163.png",
      "original": "",
      "desc": "每当你对敌人造成伤害，有 <b>20%</b> 几率使其被魅惑 <b>1</b> 回合；获得 <b>15</b> 点法术强度。",
      "kind": "stat",
      "mods": {
        "statusAmp": 0.2,
        "ap": 15
      }
    },
    {
      "id": "aug_3170",
      "name": "重型",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3170.png",
      "original": "",
      "desc": "你的Q技能牌费用降低 <b>1</b> 点，伤害提高 <b>20%</b>，并获得 <b>15</b> 点技能急速（强化版Q）。",
      "kind": "stat",
      "mods": {
        "qCostReduce": 1,
        "dmgAmp": 0.2,
        "haste": 15
      }
    },
    {
      "id": "aug_3171",
      "name": "力量",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3171.png",
      "original": "",
      "desc": "你的W技能牌费用降低 <b>1</b> 点，伤害提高 <b>20%</b>，并获得 <b>15</b> 点技能急速（强化版W）。",
      "kind": "stat",
      "mods": {
        "wCostReduce": 1,
        "dmgAmp": 0.2,
        "haste": 15
      }
    },
    {
      "id": "aug_3172",
      "name": "鞭挞",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3172.png",
      "original": "",
      "desc": "你的E技能牌费用降低 <b>1</b> 点，伤害提高 <b>20%</b>，并获得 <b>15</b> 点技能急速（强化版E）。",
      "kind": "stat",
      "mods": {
        "eCostReduce": 1,
        "dmgAmp": 0.2,
        "haste": 15
      }
    },
    {
      "id": "aug_3173",
      "name": "厄运",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3173.png",
      "original": "",
      "desc": "你的R技能牌费用降低 <b>2</b> 点，伤害提高 <b>20%</b>，并获得 <b>15</b> 点技能急速（强化版R）。",
      "kind": "stat",
      "mods": {
        "rCostReduce": 2,
        "dmgAmp": 0.2,
        "haste": 15
      }
    },
    {
      "id": "aug_3176",
      "name": "强化版技能",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3176.png",
      "original": "强化版技能获得该技能20技能急速、10%额外伤害、以及10%治疗和护盾效果。",
      "desc": "你的治疗与护盾效果提高 <b>15%</b>；每次治疗或为友军提供护盾时，额外提供 <b>12</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "healPower": 15,
        "shieldPower": 15
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "shield",
              "amount": 12,
              "target": "self"
            }
          ],
          "text": "护佑：额外护盾"
        }
      ]
    },
    {
      "id": "aug_3263",
      "name": "超坚定风采",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3263.png",
      "original": "获得韧性。额外护甲和魔法抗性提升。 当低于最大生命值时，提升至护甲、魔法抗性和韧性。",
      "desc": "获得 <b>20</b> 点护甲和魔抗；每回合开始时再获得 <b>6</b> 点，持续到战斗结束。",
      "kind": "stat",
      "mods": {
        "armor": 20,
        "mr": 20
      }
    },
    {
      "id": "aug_7002",
      "name": "黑切联盟",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7002.png",
      "original": "你可以购买不限量的黑色切割者。在购买时，提升新的黑色切割者的属性，数额相当于%x你已拥有的数量。 即刻获得残暴之力。",
      "desc": "你可以重复购买同一件装备，每多买一件使其属性提高 <b>15%</b>；立刻获得 <b>15</b> 点攻击力和 <b>10</b> 点穿甲。",
      "kind": "economy",
      "mods": {
        "ad": 15,
        "lethality": 10,
        "shopDiscount": 10
      }
    },
    {
      "id": "aug_7007",
      "name": "升级：冥火之拥",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish",
        "伤害"
      ],
      "icon": "assets/augments/7007.png",
      "original": "将冥火之拥的伤害增幅提升至%并将它的冷却时间缩短%。 冥火之拥现在会将你的目标附近半径之内的所有敌方英雄都选为目标。",
      "desc": "冥火之拥的伤害增幅提升至 <b>30%</b>，冷却缩短 <b>30%</b>，并会选中目标附近的所有敌人。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.2,
        "magicAmp": 0.1
      }
    },
    {
      "id": "aug_7009",
      "name": "升级：激发之匣",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish",
        "功能"
      ],
      "icon": "assets/augments/7009.png",
      "original": "将激发之匣的生命值和法力值回复量提升%。 激发之匣会为你的目标附近的所有友方英雄回复生命值和法力值。 如果你以为乌迪尔以前难以被击杀……",
      "desc": "激发之匣的生命值和法力回复量提升 <b>50%</b>，并为目标附近所有友军回复生命值和法力值。",
      "kind": "stat",
      "mods": {
        "roundHeal": 20,
        "healPower": 15
      }
    },
    {
      "id": "aug_7010",
      "name": "时光发条：心之钢",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish",
        "耐久"
      ],
      "icon": "assets/augments/7010.png",
      "original": "在获得额外生命值之后，将手伸入未来然后获得一件心之钢。 【心之钢】不可售出。 横置10能量……",
      "desc": "最大生命值提高 <b>16%</b>；每回合开始时回复 <b>12</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "hpPct": 16,
        "roundHeal": 12
      }
    },
    {
      "id": "aug_7013",
      "name": "主玩打野之精魄",
      "tier": "gold",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7013.png",
      "original": "你拥有的那些打野装的主要属性提升%。 每种打野装仅有一件能够获得属性提升。 破碎幽灵之精魄、远古魔像之精魄、蜥蜴长老之精魄、麦瑞德裂血手套、瑞格之灯、以及烈焰之炬。",
      "desc": "每次普通攻击会点燃目标：每回合结束时受到 <b>14</b> 点魔法伤害，灼烧可无限叠加。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 14,
        "dmgAmp": 0.09
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "点燃目标"
        }
      ]
    },
    {
      "id": "aug_1",
      "name": "加速巫术",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/1.png",
      "original": "使用一个技能时提供技能急速，可无限叠加，这个效果会在每回合重置。",
      "desc": "每当你打出技能牌，获得 <b>6</b> 点技能急速，可无限叠加，每回合重置。",
      "kind": "trigger",
      "mods": {
        "haste": 15
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "dmgAmp",
              "amount": 0.01,
              "turns": 1
            }
          ],
          "text": "加速巫术：越打越快"
        }
      ]
    },
    {
      "id": "aug_4",
      "name": "回归基本功",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/4.png",
      "original": "你的终极技能已被封印。获得%技能伤害、治疗效果、护盾和技能急速。",
      "desc": "封印你的终极技能牌（不再抽取）。作为交换，你造成的技能伤害提高 <b>25%</b>，治疗与护盾效果提高 <b>25%</b>，并获得 <b>40</b> 点技能急速。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.25,
        "healPower": 25,
        "shieldPower": 25,
        "haste": 40
      }
    },
    {
      "id": "aug_6",
      "name": "利刃华尔兹",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/6.png",
      "original": "让你进入不可被选取状态，在此期间对敌人进行突进并造成伤害次（可造成50%攻击特效伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "战斗开始时你进入无法被选中状态，对随机敌人连续斩击 <b>4</b> 次，每次造成 <b>35</b> 点物理伤害。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.12,
        "crit": 15
      },
      "triggers": [
        {
          "on": "battleStart",
          "effects": [
            {
              "type": "damage",
              "amount": 35,
              "dmgType": "physical",
              "target": "randomEnemy",
              "hits": 4
            }
          ],
          "text": "利刃华尔兹：无处可逃"
        }
      ]
    },
    {
      "id": "aug_11",
      "name": "你摸不到",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/11.png",
      "original": "施放你的终极技能会使你进入持续秒的的免疫伤害状态(秒冷却时间)。",
      "desc": "每回合第一次打出终极技能牌后，你免疫接下来受到的 <b>2</b> 次伤害；受到的伤害降低 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 8,
        "ultShield": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "slot": "R",
            "once": true
          },
          "effects": [
            {
              "type": "shield",
              "amount": 30,
              "target": "self"
            }
          ],
          "text": "你摸不到：无敌帧"
        }
      ]
    },
    {
      "id": "aug_14",
      "name": "专属司机",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军",
        "移速"
      ],
      "icon": "assets/augments/14.png",
      "original": "You are attached to your ally and can't move on your own. Your bonus Move Speed is also granted to your ally, and you gain Ability Haste and Attack Speed.",
      "desc": "你与一名友军建立羁绊：双方获得 <b>20%</b> 伤害提升和 <b>25</b> 点护甲与魔抗。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.2,
        "armor": 25,
        "mr": 25
      }
    },
    {
      "id": "aug_15",
      "name": "死亡之环",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/15.png",
      "original": "你造成的治疗效果和生命回复效果会对相距最近的那个敌方英雄造成%该治疗数额的魔法伤害（魔法伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "你造成的治疗和生命回复会转化为伤害：对最近的敌人造成治疗量 <b>18%</b> 的魔法伤害。",
      "kind": "trigger",
      "mods": {
        "healPower": 25
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "治疗转化为伤害"
        }
      ]
    },
    {
      "id": "aug_18",
      "name": "巨像的勇气",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/18.png",
      "original": "定身或缚地一个敌方英雄后获得护盾值。 这个回合已生成的护盾值： 已生成护盾值的总和：",
      "desc": "每当你定身敌人，获得 <b>25</b> 点护盾；护盾效果提高 <b>15%</b>。",
      "kind": "trigger",
      "mods": {
        "shieldPower": 15
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "shield",
              "amount": 25,
              "target": "self"
            }
          ],
          "text": "巨像的勇气：护体"
        }
      ]
    },
    {
      "id": "aug_19",
      "name": "全凭身法",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/19.png",
      "original": "你的冲刺、跳跃、闪烁或传送类技能获得技能急速。",
      "desc": "获得 <b>40</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 40
      }
    },
    {
      "id": "aug_27",
      "name": "大地苏醒",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/27.png",
      "original": "你的冲刺、跳跃、闪烁或传送类技能会留下一条在1秒后爆炸的轨迹，造成物理伤害（物理伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每回合你打出第一张技能牌后，战场留下能量轨迹：结算时对所有敌人造成 <b>35</b> 点物理伤害并使其减速 <b>30%</b>，持续 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.12,
        "ms": 10
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "once": true
          },
          "effects": [
            {
              "type": "damage",
              "amount": 35,
              "dmgType": "physical",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ],
          "text": "大地苏醒：大地开裂"
        }
      ]
    },
    {
      "id": "aug_30",
      "name": "尤里卡",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/30.png",
      "original": "获得技能急速。",
      "desc": "战斗开始时获得 <b>60</b> 点技能急速，并使你的法术强度提高 <b>45</b> 点。",
      "kind": "stat",
      "mods": {
        "haste": 60,
        "ap": 45
      }
    },
    {
      "id": "aug_35",
      "name": "感受燃烧",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能",
        "伤害"
      ],
      "icon": "assets/augments/35.png",
      "original": "对附近的所有敌方英雄施放引燃和虚弱。",
      "desc": "每次普通攻击会点燃目标：每回合结束时受到 <b>27</b> 点魔法伤害，灼烧可无限叠加。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 27,
        "dmgAmp": 0.15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "点燃目标"
        }
      ]
    },
    {
      "id": "aug_41",
      "name": "歌利亚巨人",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "耐久",
        "伤害"
      ],
      "icon": "assets/augments/41.png",
      "original": "体型变大，获得%生命值和%适应之力。",
      "desc": "战斗开始时体型膨胀：最大生命值提高 <b>30%</b>，攻击力提高 <b>15%</b>，并获得 <b>45</b> 点法术强度。",
      "kind": "stat",
      "mods": {
        "hpPct": 30,
        "adPct": 15,
        "ap": 45
      }
    },
    {
      "id": "aug_45",
      "name": "炼狱导管",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "移速"
      ],
      "icon": "assets/augments/45.png",
      "original": "你的技能会施加一层可无限叠加的灼烧，在秒的持续时间里每秒造成魔法伤害（魔法伤害）。 你的所有灼烧效果会在对敌人们造成伤害时使你的各基础技能的冷却时间缩短秒。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "你的技能牌会施加一层可无限叠加的灼烧，每回合造成 <b>10</b> 点魔法伤害；灼烧每跳一次使你的一张技能牌费用降低 <b>1</b> 点（每回合一次）。",
      "kind": "trigger",
      "mods": {
        "roundEnergy": 1,
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "炼狱导管：余烬"
        }
      ]
    },
    {
      "id": "aug_48",
      "name": "珠光护手",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/48.png",
      "original": "你的技能可以造成暴击，造成%总伤害。获得%暴击几率。 获得 暴击几率。",
      "desc": "你的卡牌与技能伤害可以暴击，暴击伤害提高 <b>30%</b>；同时获得 <b>30%</b> 暴击几率。",
      "kind": "stat",
      "mods": {
        "spellCrit": true,
        "crit": 30,
        "critDmg": 30
      }
    },
    {
      "id": "aug_53",
      "name": "科学狂人",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/53.png",
      "original": "在回合开始时，你的体型要么变大(获得%适应之力和%生命值)要么变小(获得技能急速和%移动速度)。",
      "desc": "每回合开始时体型随机变化：变大时获得 <b>25%</b> 适应之力和 <b>25%</b> 最大生命值；变小时获得 <b>30</b> 点技能急速和 <b>20%</b> 移动速度。",
      "kind": "stat",
      "mods": {
        "hpPct": 15,
        "adPct": 10,
        "ms": 10
      }
    },
    {
      "id": "aug_54",
      "name": "物法皆修",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/54.png",
      "original": "你的每次攻击为你提供法术强度 攻击特效 ，并且你的每次技能为你提供攻击力，持续到战斗结束。",
      "desc": "每次普通攻击永久获得 <b>6</b> 点法术强度，每次打出技能牌永久获得 <b>6</b> 点攻击力，持续到战斗结束。",
      "kind": "trigger",
      "mods": {
        "ap": 20,
        "ad": 20
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 6,
              "turns": 99
            }
          ],
          "text": "物法皆修：物攻转法术"
        },
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ad",
              "amount": 6,
              "turns": 99
            }
          ],
          "text": "物法皆修：法术转物攻"
        }
      ]
    },
    {
      "id": "aug_58",
      "name": "秘术冲拳",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/58.png",
      "original": "攻击特效 使你的各个技能的冷却时间缩减秒。",
      "desc": "获得 <b>40</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 40
      }
    },
    {
      "id": "aug_62",
      "name": "全能龙魂",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/62.png",
      "original": "获得个随机龙魂。",
      "desc": "获得 <b>3</b> 种随机元素祝福：每回合获得 <b>20</b> 点护盾，普通攻击额外造成 <b>15</b> 点伤害，并回复 <b>10</b> 点生命值。",
      "kind": "stat",
      "mods": {
        "roundShield": 20,
        "basicBonus": 15,
        "roundHeal": 10
      }
    },
    {
      "id": "aug_66",
      "name": "量子计算",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/66.png",
      "original": "每秒在你周围自动施放一次巨型斩击，造成物理伤害（物理伤害）。被外沿命中的敌人会被施加在秒里持续衰减的%减速，并受到额外的最大生命值的物理伤害（物理伤害）。你回复相当于%已造成英雄伤害的生命值。",
      "desc": "每 <b>3</b> 回合自动施放一次巨型斩击，对所有敌人造成 <b>28</b> 点物理伤害并回复 <b>20</b> 点生命值；战斗中护甲和魔抗提高 <b>15</b> 点。",
      "kind": "trigger",
      "mods": {
        "armor": 15,
        "mr": 15
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 28,
              "dmgType": "physical",
              "target": "allEnemies"
            },
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ],
          "text": "量子计算：巨刃横扫"
        }
      ]
    },
    {
      "id": "aug_75",
      "name": "慢炖",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/75.png",
      "original": "每一秒，对附近的敌方英雄们施加一层可无限叠加的灼烧，在秒的持续时间里每秒造成魔法伤害（魔法伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每回合开始时对所有敌人施加 <b>1</b> 层可无限叠加的灼烧，每回合结束时结算 <b>8</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 8,
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "turnStart",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "慢炖：文火加热"
        }
      ]
    },
    {
      "id": "aug_78",
      "name": "灵魂连接",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "耐久"
      ],
      "icon": "assets/augments/78.png",
      "original": "已转移的伤害值总和： 已造成的治疗效果总和：",
      "desc": "你和生命值最低的友军建立连接：其受到的 <b>30%</b> 伤害转移给你，你每回合为其回复 <b>20</b> 点生命值。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 20,
        "dmgReduce": 6
      },
      "triggers": [
        {
          "on": "turnStart",
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "lowestAlly"
            }
          ],
          "text": "灵魂连接：生命共享"
        }
      ]
    },
    {
      "id": "aug_79",
      "name": "战争交响乐",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "移速"
      ],
      "icon": "assets/augments/79.png",
      "original": "获得致命节奏和征服者基石符文。 - 致命节奏 - 攻击英雄提供攻击速度，至多叠加6层。在6层时，你的攻击发射造成额外伤害的一个弩箭。 - 征服者 - 对英雄的攻击和技能为你提供适应之力，至多叠加12层。在12层时，将你的一部分对敌人的伤害转化为等额的治疗效果。",
      "desc": "战斗开始时获得 <b>6</b> 层致命节奏：每次普通攻击使攻击速度提高 <b>8%</b>（最多 <b>6</b> 层）；叠满后攻击额外造成 <b>30</b> 点伤害。",
      "kind": "trigger",
      "mods": {
        "asPct": 20,
        "basicBonus": 15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "amount": 8,
              "turns": 99
            }
          ],
          "text": "战争交响乐：攻速提升"
        }
      ]
    },
    {
      "id": "aug_81",
      "name": "踢踏舞",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/81.png",
      "original": "你的攻击会为你提供移动速度 攻击特效 。 获得攻击速度。",
      "desc": "获得 <b>15</b> 点移动速度和 <b>10%</b> 攻击速度；每次普通攻击再获得 <b>3%</b> 攻击速度，持续到战斗结束，可无限叠加。",
      "kind": "trigger",
      "mods": {
        "ms": 15,
        "asPct": 10
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "amount": 3,
              "turns": 99
            }
          ],
          "text": "踢踏舞：步步生风"
        }
      ]
    },
    {
      "id": "aug_83",
      "name": "窃贼手套",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/83.png",
      "original": "每回合移除你当前的装备，然后获得随机的装备作为替代。额外属性和装备伤害提升%。",
      "desc": "每回合开始时替换你的装备；装备提供的属性和装备伤害提高 <b>25%</b>。",
      "kind": "economy",
      "mods": {
        "shopDiscount": 25,
        "dmgAmp": 0.08
      }
    },
    {
      "id": "aug_86",
      "name": "精准奇才",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/86.png",
      "original": "在你从码外对一名敌人造成伤害时， 发射一道精准弹幕，造成魔法伤害（魔法伤害）。每个目标秒冷却时间。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "从远距离对敌人造成伤害时额外发射一道精准弹幕，造成 <b>35</b> 点魔法伤害（每个目标每回合一次）。",
      "kind": "trigger",
      "mods": {
        "range": 30,
        "dmgAmp": 0.15
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 35,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "精准奇才：狙击弹幕"
        }
      ]
    },
    {
      "id": "aug_88",
      "name": "终极刷新",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/88.png",
      "original": "每回合一次，在你施放终极技能后将其刷新。",
      "desc": "每回合第一次打出终极技能牌后，该牌立即回到你的手牌；本回合再次打出时费用降低 <b>2</b> 点。",
      "kind": "stat",
      "mods": {
        "firstUltFree": true,
        "ultCostReduce": 2
      }
    },
    {
      "id": "aug_95",
      "name": "风语者的祝福",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能",
        "耐久"
      ],
      "icon": "assets/augments/95.png",
      "original": "你的治疗效果和护盾效果还会提升目标护甲和魔法抗性，这些加成持续3秒。",
      "desc": "每回合开始时获得 <b>25</b> 点护盾；你的护盾效果提高 <b>25%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 25,
        "shieldPower": 25
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 25,
              "target": "self"
            }
          ],
          "text": "护盾就绪"
        }
      ]
    },
    {
      "id": "aug_96",
      "name": "时光之智慧",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/96.png",
      "original": "立刻提升1级，并且每隔1回合额外提升1级。 你的等级上限已被移除。 如果在回合后选取，获得额外等级。 将该强化符文升级会立刻提升你的等级",
      "desc": "立刻提升 <b>1</b> 级，并且每隔 <b>1</b> 回合再提升 <b>1</b> 级；每提升一级获得 <b>8</b> 点法术强度和 <b>10</b> 点最大生命值。",
      "kind": "economy",
      "mods": {
        "ap": 40,
        "hp": 160,
        "goldPerRound": 20
      }
    },
    {
      "id": "aug_99",
      "name": "中娅显灵",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "移速"
      ],
      "icon": "assets/augments/99.png",
      "original": "将你置于持续3秒的凝滞状态，使你在此期间变得不可被选取且免疫伤害但无法进行任何行动，此外，重置你各个基础技能的冷却时间。",
      "desc": "每场战斗仅一次：受到致命伤害时进入 <b>1</b> 回合凝滞（免疫伤害且无法被选中），并刷新你的基础技能牌。",
      "kind": "trigger",
      "mods": {
        "reviveOnce": true,
        "revivePct": 50
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.12
          },
          "effects": [
            {
              "type": "shield",
              "amount": 30,
              "target": "self"
            }
          ],
          "text": "中娅显灵：金身"
        }
      ]
    },
    {
      "id": "aug_115",
      "name": "最万用的瞄准镜",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/115.png",
      "original": "获得攻击距离。",
      "desc": "获得 <b>80</b> 点攻击距离；从远处命中敌人时额外造成 <b>30</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "range": 80
      }
    },
    {
      "id": "aug_123",
      "name": "召唤师峡谷的轮盘",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/123.png",
      "original": "将你的召唤师技能用随机召唤师技能替换。 当你施放了一个召唤师技能后，将其替换为另一个随机召唤师技能并拥有秒冷却时间。",
      "desc": "将你的召唤师技能牌替换为随机召唤师技能；每次施放后再次随机替换，并返还 <b>1</b> 点能量。",
      "kind": "stat",
      "mods": {
        "roundDraw": 1,
        "energyRegen": 2
      }
    },
    {
      "id": "aug_125",
      "name": "副本BOSS",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "伤害"
      ],
      "icon": "assets/augments/125.png",
      "original": "你每个回合开始时都会被封印在竞技场中心，无法进行任何行动。在被封印的状态下，你拥有至多%伤害减免并持续获得体型、生命值、攻击力（物理伤害）和法术强度(最大值为%)。 在秒之后或在达到%生命值时，你会打破封印，击退敌人们并获得%最大生命值的护盾值。",
      "desc": "每回合开始时被封印 <b>1</b> 回合：期间获得 <b>30%</b> 伤害减免并持续变强；解除封印时对所有敌人造成 <b>30</b> 点魔法伤害并获得 <b>30%</b> 最大生命值的护盾。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 12,
        "roundShield": 20
      },
      "triggers": [
        {
          "on": "roundStart",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "shield",
              "amount": 25,
              "target": "self"
            },
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "副本BOSS：破封"
        }
      ]
    },
    {
      "id": "aug_134",
      "name": "亮出你的剑",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/134.png",
      "original": "你现在是近战状态。获得%攻击力（物理伤害）、%生命值、%攻击速度、%生命偷取和%移动速度 (每个属性都已基于攻击距离的损失而进一步提升)。",
      "desc": "你现在视为近战：攻击力提高 <b>30%</b>，最大生命值提高 <b>20%</b>，攻击速度提高 <b>25%</b>，并获得 <b>15%</b> 生命偷取。",
      "kind": "stat",
      "mods": {
        "adPct": 30,
        "hpPct": 20,
        "asPct": 25,
        "lifesteal": 15
      }
    },
    {
      "id": "aug_135",
      "name": "法术苏醒",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/135.png",
      "original": "用主动技能命中敌人时会从你的位置生成一道通向命中敌人位置的震波，来造成魔法伤害（魔法伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每当你用技能牌命中敌人，额外生成一道震波，造成 <b>28</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1,
        "magicAmp": 0.12
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "damage",
              "amount": 28,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "法术苏醒：震波"
        }
      ]
    },
    {
      "id": "aug_156",
      "name": "任务：沃格勒特的巫师帽",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/156.png",
      "original": "立刻：获得无用大棒。 需求：持有灭世者的死亡之帽和中娅沙漏。 奖励:获得沃格勒特的巫师帽。",
      "desc": "立刻获得 <b>40</b> 点法术强度。任务：持有死亡之帽与中娅沙漏。奖励：合成巫师帽，额外获得 <b>60</b> 点法术强度和 <b>20%</b> 技能伤害。",
      "kind": "quest",
      "mods": {
        "ap": 40,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_166",
      "name": "连锁闪电",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/166.png",
      "original": "",
      "desc": "每 <b>3</b> 次普通攻击释放连锁闪电，对 <b>3</b> 名敌人各造成 <b>25</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "magic",
              "target": "enemy",
              "hits": 3
            }
          ],
          "text": "连锁闪电：电光链"
        }
      ]
    },
    {
      "id": "aug_174",
      "name": "镭射眼",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/174.png",
      "original": "你正在面对的方向会出现一道镭射光束，可每秒造成魔法伤害（魔法伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每回合开始时向面前发射镭射：对所有敌人造成 <b>28</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 28,
        "ap": 30
      },
      "triggers": [
        {
          "on": "turnStart",
          "effects": [
            {
              "type": "damage",
              "amount": 28,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "镭射眼：光束扫射"
        }
      ]
    },
    {
      "id": "aug_177",
      "name": "套娃",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/177.png",
      "original": "你在秒后自动开始复活你自己，并且你可以被额外复活次。你每次复活时，都会变得更小并且具有%最大生命值。 在你复活时，击退你周围的敌人们。",
      "desc": "每场战斗仅一次：当你受到致命伤害时不会阵亡，转而回复 <b>60%</b> 生命值。",
      "kind": "stat",
      "mods": {
        "reviveOnce": true,
        "revivePct": 60
      }
    },
    {
      "id": "aug_193",
      "name": "星原之准",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/193.png",
      "original": "多个卫星环绕于你，对途经的敌人们造成魔法伤害（魔法伤害）。 这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "多个卫星环绕你：每回合对所有敌人造成 <b>25</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 25,
        "ap": 30
      },
      "triggers": [
        {
          "on": "turnStart",
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "星原之准：卫星环绕"
        }
      ]
    },
    {
      "id": "aug_194",
      "name": "精怪魔法",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/194.png",
      "original": "你的终极技能的伤害会对敌人造成秒变形效果(秒冷却时间)。",
      "desc": "你的终极技能牌伤害会使敌人变形（无法攻击）<b>1</b> 回合；每场战斗最多 <b>2</b> 次。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.2
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "slot": "R",
            "every": 2
          },
          "effects": [
            {
              "type": "status",
              "status": "silence",
              "stacks": 1
            }
          ],
          "text": "精怪魔法：变形术"
        }
      ]
    },
    {
      "id": "aug_195",
      "name": "巨人杀手",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "移速",
        "伤害"
      ],
      "icon": "assets/augments/195.png",
      "original": "体型变小，获得%移动速度，并基于敌方英雄体型大于你的程度造成%到%额外伤害。",
      "desc": "你变得更小并获得 <b>20%</b> 移动速度；对体型大于你的敌人额外造成 <b>25%</b> 伤害。",
      "kind": "stat",
      "mods": {
        "ms": 20,
        "dmgAmp": 0.15
      }
    },
    {
      "id": "aug_208",
      "name": "轨道镭射",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/208.png",
      "original": "这个回合已造成的伤害： 已造成伤害的总和：",
      "desc": "每 <b>3</b> 回合呼叫轨道镭射，对所有敌人造成 <b>35</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 35
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 35,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "轨道镭射：天基打击"
        }
      ]
    },
    {
      "id": "aug_216",
      "name": "恐惧使者",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/216.png",
      "original": "每秒，从每个附近的敌方英雄那里获得诅咒能量。 获得生命值 (你的%诅咒能量)。",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>25%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.25,
        "dmgAmp": 0.12
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_219",
      "name": "末日预言者",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "通用"
      ],
      "icon": "assets/augments/219.png",
      "original": "用一个技能命中一个英雄，可为你提供永久的诅咒能量。 获得适应之力 (你的%诅咒能量)。",
      "desc": "每次技能牌命中敌人，永久获得 <b>4</b> 点适应之力；并获得 <b>20</b> 点法术强度。",
      "kind": "trigger",
      "mods": {
        "ap": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ad",
              "amount": 4,
              "turns": 99
            }
          ],
          "text": "末日预言者：诅咒累积"
        }
      ]
    },
    {
      "id": "aug_220",
      "name": "连拨击锤",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/220.png",
      "original": "在你攻击敌方英雄时，发射个箭矢，每个造成物理伤害（物理伤害）。每个方向都有单独的秒冷却时间。 每个箭矢都能暴击并且附带%效能的 攻击特效 。",
      "desc": "获得 <b>30%</b> 暴击几率；暴击时额外造成 <b>15</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "crit": 30,
        "critAmp": 0.15
      }
    },
    {
      "id": "aug_224",
      "name": "棱彩蛋",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "经济"
      ],
      "icon": "assets/augments/224.png",
      "original": "Gain stack on takedown, once per champion per round. After stacks, this hatches into a Prismatic Item Anvil, Prismatic Augment, and a Prismatic Stat Anvil.",
      "desc": "每次参与击杀获得 <b>1</b> 层蛋的充能（每个敌方英雄一次）；<b>5</b> 层后孵化，获得 <b>1</b> 个棱彩阶强化符文。",
      "kind": "economy",
      "mods": {
        "extraAugment": 1,
        "goldPerKill": 20
      }
    },
    {
      "id": "aug_225",
      "name": "双刀流",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/225.png",
      "original": "在你攻击时，发射一个弩箭，它造成%伤害并以%效能施加你的 攻击特效 。 获得% 总攻击速度。",
      "desc": "每次普通攻击额外发射一支弩箭，造成 <b>60%</b> 攻击力的物理伤害并附带攻击特效；获得 <b>25%</b> 总攻击速度。",
      "kind": "trigger",
      "mods": {
        "asPct": 25,
        "basicBonus": 18
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "physical",
              "target": "enemy"
            }
          ],
          "text": "双刀流：副手弩箭"
        }
      ]
    },
    {
      "id": "aug_228",
      "name": "属性叠属性叠属性！",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/228.png",
      "original": "获得个【属性锻造器】！",
      "desc": "立刻打开一次属性锻造器，从三块随机属性碎片中选择一块，并额外获得 <b>90</b> 金币。",
      "kind": "economy",
      "mods": {
        "startGold": 90
      }
    },
    {
      "id": "aug_230",
      "name": "弹幕天堂",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/230.png",
      "original": "在你的攻击计时器上，无前摇地自动攻击相距最近的那个敌人。你的攻击还会被替换为飞弹来命中所有周围的敌人，并且每第三颗飞弹造成%伤害。 你依然可以手动攻击植物和陷阱。",
      "desc": "你的普通攻击自动射击最近的敌人，并且每第 <b>3</b> 次射击对所有敌人造成 <b>120%</b> 伤害。",
      "kind": "trigger",
      "mods": {
        "asPct": 30,
        "basicBonus": 15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "physical",
              "target": "allEnemies"
            }
          ],
          "text": "弹幕天堂：弹幕倾泻"
        }
      ]
    },
    {
      "id": "aug_233",
      "name": "终极转盘",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/233.png",
      "original": "将闪人替换成一个随机英雄的终极技能。在施放这个终极技能后，会将它随机替换为另一个终极技能。 这些技能仍然属于终极技能。",
      "desc": "将你的终极技能牌替换为随机英雄的终极技能；每次施放后再次随机替换，并返还 <b>1</b> 点能量。",
      "kind": "stat",
      "mods": {
        "ultCostReduce": 2,
        "firstUltFree": true
      }
    },
    {
      "id": "aug_234",
      "name": "财运锻造器",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "经济"
      ],
      "icon": "assets/augments/234.png",
      "original": "获得金币并降低所有锻造器的价格。 棱彩锻造器：-金币 传说锻造器：-金币 属性锻造器：-金币 从锻造器中获得的装备的售价降低500金币。",
      "desc": "立刻获得 <b>150</b> 金币，并降低所有锻造器的价格：棱彩阶 <b>-100</b>、传说阶 <b>-60</b>、属性 <b>-30</b> 金币。",
      "kind": "economy",
      "mods": {
        "startGold": 150,
        "shopDiscount": 25
      }
    },
    {
      "id": "aug_243",
      "name": "质变：混沌",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/243.png",
      "original": "获得个随机强化符文。",
      "desc": "立刻获得 <b>2</b> 个随机强化符文，并使你已拥有的强化符文效果提高 <b>10%</b>。",
      "kind": "economy",
      "mods": {
        "extraAugment": 2,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_304",
      "name": "献祭：换取棱彩阶",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/304.png",
      "original": "Sacrifice % of your current health. After rounds, gain a bonus Prismatic Augment and restore your health.",
      "desc": "献祭当前生命值的 <b>20%</b>；本局进行 <b>3</b> 回合后，获得 <b>1</b> 个额外的棱彩阶强化符文并回复全部生命值。",
      "kind": "quest",
      "mods": {
        "hpPct": -20,
        "extraAugment": 1
      }
    },
    {
      "id": "aug_310",
      "name": "小丑学院",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/310.png",
      "original": "获得召唤师技能欺诈魔术。 获得背刺被动。 在你阵亡时，生成一个爆炸盒子来对附近的敌人们造成大量真实伤害（真实伤害）和恐惧。",
      "desc": "战斗开始时获得一张欺诈魔术牌：本回合获得 <b>20%</b> 伤害减免，下一次攻击额外造成 <b>30</b> 点物理伤害；阵亡时爆炸，对所有敌人造成 <b>25</b> 点真实伤害并施加恐惧。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.12
          },
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "true",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "fear",
              "stacks": 1
            }
          ],
          "text": "小丑学院：谢幕"
        }
      ]
    },
    {
      "id": "aug_317",
      "name": "潘朵拉的盒子",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/317.png",
      "original": "将你的所有强化符文变为随机的棱彩阶强化符文。",
      "desc": "将你已拥有的全部强化符文变为随机棱彩阶强化符文，并额外获得 <b>1</b> 个棱彩阶强化符文。",
      "kind": "stat",
      "mods": {
        "extraAugment": 1,
        "dmgAmp": 0.2
      }
    },
    {
      "id": "aug_323",
      "name": "地狱三头犬",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/323.png",
      "original": "获得丛刃和强攻基石符文。 - 丛刃 - 你的最初3次攻击获得巨幅提升过的攻击速度。 - 强攻 - 对相同敌人命中3次攻击后，会造成爆发性的伤害并提升你的伤害，直到你离开战斗。",
      "desc": "获得 <b>30%</b> 攻击速度；每次普通攻击额外造成 <b>10</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "asPct": 30,
        "basicBonus": 10
      }
    },
    {
      "id": "aug_328",
      "name": "恶火束链",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/328.png",
      "original": "每秒在每个方向自动施放锁链，造成魔法伤害（魔法伤害）并吸附住敌人们。锁链在秒之后断裂，造成更多魔法伤害（魔法伤害）和持续秒的禁锢。 如果被铐住的敌人离得足够远，那么锁链会提前结束且不产生效果。",
      "desc": "每 <b>3</b> 回合向所有方向发射锁链：造成 <b>25</b> 点魔法伤害并禁锢敌人 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.2
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "root",
              "stacks": 1
            }
          ],
          "text": "恶火束链：锁链缠身"
        }
      ]
    },
    {
      "id": "aug_329",
      "name": "死灵法师",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/329.png",
      "original": "每秒在附近召唤个墓碑(冷却时间随着你的额外法力回复而缩短)。对你自身提供治疗或护盾时，会从墓碑中生成食尸鬼去攻击你的敌人们。 食尸鬼生命值： 食尸鬼攻击力： 食尸鬼移动速度： 食尸鬼攻击速度：",
      "desc": "每 <b>3</b> 回合埋下 <b>2</b> 个墓碑；每当你获得治疗或护盾，墓碑会爆裂，额外造成 <b>20</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 10,
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "shieldGain",
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "magic",
              "target": "randomEnemy"
            }
          ],
          "text": "死灵法师：食尸鬼出击"
        }
      ]
    },
    {
      "id": "aug_332",
      "name": "鲜血法师",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/332.png",
      "original": "你的技能消耗%生命值而非法力值/能量值，并且基于你的已损失生命值造成至多%额外伤害(在%生命值时达到最大值)。获得%全能吸血。",
      "desc": "你的技能牌消耗 <b>10%</b> 生命值而非法力值，并基于已损失生命值额外造成最多 <b>30%</b> 伤害；获得 <b>18%</b> 全能吸血。",
      "kind": "stat",
      "mods": {
        "omnivamp": 18,
        "dmgAmp": 0.15,
        "hpPct": 10
      }
    },
    {
      "id": "aug_333",
      "name": "任务：熔铸之神的仪式",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/333.png",
      "original": "需求：购买个装备锻造器。 奖励：你的所有装备升级为杰作装备，提高其%属性。",
      "desc": "任务：购买 <b>3</b> 个装备锻造器。奖励：你的所有装备升级为杰作装备，属性提高 <b>25%</b>。",
      "kind": "quest",
      "mods": {
        "shopDiscount": 15,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_334",
      "name": "幻像",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "友军"
      ],
      "icon": "assets/augments/334.png",
      "original": "在每个战斗回合开始时，召唤你自己的一个复制体。 复制体受到来自所有来源的%伤害。其造成你%攻击伤害并施加你的攻击特效。可使用Alt+点击来对其下达指令以进行攻击和移动。",
      "desc": "每个战斗回合开始时生成一个幻影协击：它每回合造成你 <b>40%</b> 攻击力的伤害，并让你受到的伤害降低 <b>8%</b>。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 8,
        "basicBonus": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "damage",
              "amount": 12,
              "dmgType": "physical",
              "target": "randomEnemy"
            }
          ],
          "text": "幻像：复制体"
        }
      ]
    },
    {
      "id": "aug_338",
      "name": "蜂巢思维",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/338.png",
      "original": "每回合开始时有只【小蜜蜂】。通过收集花朵来获得【小蜜蜂】。伤害一个敌方英雄时，将派出一只【小蜜蜂】，它在抵达后的秒里持续造成魔法伤害（魔法伤害），然后会折返。",
      "desc": "每回合开始时有 <b>2</b> 只小蜜蜂；每次对敌人造成伤害会派出一只，造成 <b>10</b> 点魔法伤害，每回合最多 <b>4</b> 次。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "damage",
              "amount": 10,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "蜂巢思维：蜂群"
        }
      ]
    },
    {
      "id": "aug_343",
      "name": "正义之怒",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "伤害"
      ],
      "icon": "assets/augments/343.png",
      "original": "每个技能施放、强化符文和装备有秒冷却时间。",
      "desc": "每当你打出技能牌、强化符文或装备主动效果，对随机敌人造成 <b>30</b> 点真实伤害（每回合一次）。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "once": true
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "true",
              "target": "enemy"
            }
          ],
          "text": "正义之怒：审判"
        }
      ]
    },
    {
      "id": "aug_345",
      "name": "魔法少女",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/345.png",
      "original": "每回合，一颗星星在秒里持续坠落。在拾取它后，你会变身为一个魔法少女，击退附近的敌人们，使其跳舞秒，同时为你提供适应之力和护盾值。 作为一个魔法少女，每-秒就会有颗星星从天而降，砸在你和你的每个敌人周围，对命中的敌人造成魔法伤害（魔法伤害）。 正在跳舞的敌人处于伤害免疫状态。 星星会更频繁地降落在处于你码内的敌人上。",
      "desc": "每 <b>3</b> 回合化身为魔法少女：使所有敌人跳舞（无法行动）<b>1</b> 回合，同时获得 <b>30</b> 点适应之力和 <b>25</b> 点护盾。",
      "kind": "trigger",
      "mods": {
        "ap": 20,
        "roundShield": 15
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "status",
              "status": "charm",
              "stacks": 1
            },
            {
              "type": "shield",
              "amount": 25,
              "target": "self"
            }
          ],
          "text": "魔法少女：星光变身"
        }
      ]
    },
    {
      "id": "aug_346",
      "name": "面包三明治",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/346.png",
      "original": "获得技能急速。 施放一个技能持续会提供持续秒的%移动速度。 你已经成为人人恐惧之人，你已经成为食品科学之终极。人们大声要求更多的配料，而你却低声说“不”。",
      "desc": "获得 <b>35</b> 点技能急速；每当你打出技能牌，获得 <b>15%</b> 移动速度，持续 <b>1</b> 回合。",
      "kind": "stat",
      "mods": {
        "haste": 35,
        "ms": 10
      }
    },
    {
      "id": "aug_377",
      "name": "炒饭组合",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/377.png",
      "original": "你的技能提升%伤害、%治疗效果和护盾效果。 失去技能急速。 施放一个技能时获得%移动速度，持续秒。 你已经成为饕餮之盛宴，医生大声要求你吃更多的蔬菜，而你却低声说“不”。",
      "desc": "你的技能牌伤害提高 <b>25%</b>，治疗与护盾效果提高 <b>25%</b>；技能急速降低 <b>15</b> 点。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.25,
        "healPower": 25,
        "shieldPower": 25,
        "haste": -15
      }
    },
    {
      "id": "aug_378",
      "name": "质变：白银阶",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/378.png",
      "original": "将你剩余强化符文的栏位用白银阶强化符文填充。",
      "desc": "将你剩余的强化符文栏位用白银阶强化符文填满（至少 <b>1</b> 个），并获得 <b>1</b> 次免费刷新。",
      "kind": "economy",
      "mods": {
        "extraAugment": 1,
        "freeRerolls": 1
      }
    },
    {
      "id": "aug_379",
      "name": "野火",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/379.png",
      "original": "每秒，自动施放抛出一个弹跳的火球。 这个火球造成魔法伤害（魔法伤害），并且可以在你和敌方英雄间弹射至多次。",
      "desc": "获得 <b>55</b> 点法术强度；每当你打出一张技能牌，额外获得 <b>11</b> 点法术强度，持续到回合结束。",
      "kind": "trigger",
      "mods": {
        "ap": 55
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "amount": 11,
              "turns": 1
            }
          ],
          "text": "法术涌动"
        }
      ]
    },
    {
      "id": "aug_384",
      "name": "法术工艺",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能",
        "伤害"
      ],
      "icon": "assets/augments/384.png",
      "original": "主动：蓄力并释放出一阵爆发性的能量波，在锥形范围内造成魔法伤害（魔法伤害）。 该技能会在你选择额外强化符文时获得增强。 : +伤害（魔法伤害） : +控制 : +治疗",
      "desc": "主动：蓄力释放一道能量波，对所有敌人造成 <b>35</b> 点魔法伤害；每获得一个额外强化符文，该伤害提高 <b>15</b> 点。",
      "kind": "active",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 35,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "法术工艺：能量波"
        }
      ]
    },
    {
      "id": "aug_393",
      "name": "艾卡西亚的陷落",
      "tier": "prismatic",
      "modes": [
        "arena",
        "aram"
      ],
      "tags": [
        "伤害",
        "耐久",
        "任务"
      ],
      "icon": "assets/augments/393.png",
      "original": "即刻：获得1个【斑比的熔渣】。 任务：持有日炎圣盾和 璀璨回响。 奖励：将【日炎圣盾】 和【璀璨回响】 合成为【虚空献祭】 。",
      "desc": "立刻获得 <b>150</b> 点生命值。任务：购买 <b>2</b> 件指定装备。奖励：合成虚空献祭，每回合对附近所有敌人造成 <b>30</b> 点魔法伤害。",
      "kind": "quest",
      "mods": {
        "hp": 150
      },
      "triggers": [
        {
          "on": "roundStart",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "虚空献祭：烈焰灼烧"
        }
      ]
    },
    {
      "id": "aug_396",
      "name": "死亡交易者",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/396.png",
      "original": "",
      "desc": "每回合开始时以 <b>5%</b> 当前生命值为代价，换取 <b>30</b> 金币和 <b>20</b> 点法术强度。",
      "kind": "trigger",
      "mods": {
        "ap": 30,
        "goldPerRound": 30
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "damage",
              "amount": 5,
              "dmgType": "true",
              "target": "self"
            },
            {
              "type": "buff",
              "stat": "ap",
              "amount": 5,
              "turns": 99
            }
          ],
          "text": "死亡交易者：与死神的交易"
        }
      ]
    },
    {
      "id": "aug_397",
      "name": "他们心里有只狗",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "友军"
      ],
      "icon": "assets/augments/397.png",
      "original": "每秒在附近生成一个热狗，可供任何人拾取，从而使其可以喷火秒，每秒造成魔法伤害（魔法伤害）。 如果你在喷火状态下阵亡，那么你会爆炸以造成每层魔法伤害（魔法伤害）。 如果任何敌方英雄拾取了一个热狗，那么其火焰造成%伤害并且会伤害其友军。",
      "desc": "每次普通攻击会点燃目标：每回合结束时受到 <b>27</b> 点魔法伤害，灼烧可无限叠加。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 27,
        "dmgAmp": 0.15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ],
          "text": "点燃目标"
        }
      ]
    },
    {
      "id": "aug_405",
      "name": "强化符文405",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/405.png",
      "original": "你每穿戴一顶帽子，就会获得%伤害。",
      "desc": "你每穿戴一顶帽子，造成的伤害提高 <b>6%</b>；立刻获得 <b>2</b> 顶帽子。",
      "kind": "stat",
      "mods": {
        "ap": 30,
        "dmgAmp": 0.12
      }
    },
    {
      "id": "aug_1001",
      "name": "泰坦的坚决",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "耐久",
        "伤害"
      ],
      "icon": "assets/augments/1001.png",
      "original": "",
      "desc": "战斗开始时，最大生命值提高 <b>30%</b>，护甲和魔抗各提高 <b>30</b> 点；每回合开始时获得 <b>25</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "hpPct": 30,
        "armor": 30,
        "mr": 30,
        "roundShield": 25
      }
    },
    {
      "id": "aug_1154",
      "name": "海牛阿福的勇士",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用",
        "伤害",
        "任务"
      ],
      "icon": "assets/augments/1154.png",
      "original": "参与击杀：",
      "desc": "任务：参与击杀 <b>8</b> 次。奖励：获得 <b>1</b> 个随机强化符文，并永久获得 <b>15%</b> 伤害提升。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "dmgAmp": 0.15
      }
    },
    {
      "id": "aug_1156",
      "name": "沃格勒特的巫师帽",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害",
        "功能",
        "任务"
      ],
      "icon": "assets/augments/1156.png",
      "original": "立刻：获得无用大棒。 需求：持有灭世者的死亡之帽和中娅沙漏。 奖励:获得沃格勒特的巫师帽。",
      "desc": "立刻获得 <b>40</b> 点法术强度。任务：持有死亡之帽与中娅沙漏。奖励：合成巫师帽，额外获得 <b>60</b> 点法术强度和 <b>20%</b> 技能伤害。",
      "kind": "quest",
      "mods": {
        "ap": 40,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_1321",
      "name": "砍伤",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/1321.png",
      "original": "获得%攻击速度。攻击施加 攻击特效 真实伤害（真实伤害） 攻击特效 。 已对英雄造成伤害的总和：",
      "desc": "获得 <b>30%</b> 攻击速度；每次普通攻击额外造成 <b>10</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "asPct": 30,
        "basicBonus": 10
      }
    },
    {
      "id": "aug_1323",
      "name": "残忍",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1323.png",
      "original": "定身或缚地一个敌方英雄时，召唤一颗彗星至敌人上方。彗星会在秒后着陆，对附近的敌人们造成魔法伤害（魔法伤害）。 这个效果对每次技能施放和每个目标都有秒冷却时间。 已造成伤害：",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>25%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.25,
        "dmgAmp": 0.12
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_1324",
      "name": "蛋白粉奶昔",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "功能",
        "耐久"
      ],
      "icon": "assets/augments/1324.png",
      "original": "获得%治疗和护盾强度，基于额外护甲和魔抗。",
      "desc": "你的治疗与护盾效果提高 <b>25%</b>；每次治疗或为友军提供护盾时，额外提供 <b>25</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "healPower": 25,
        "shieldPower": 25
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "shield",
              "amount": 25,
              "target": "self"
            }
          ],
          "text": "护佑：额外护盾"
        }
      ]
    },
    {
      "id": "aug_1325",
      "name": "玻璃大炮",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1325.png",
      "original": "已造成的伤害：",
      "desc": "造成的伤害提高 <b>30%</b>，但最大生命值降低 <b>10%</b>。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.3,
        "hpPct": -10
      }
    },
    {
      "id": "aug_1329",
      "name": "史上最大雪球",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1329.png",
      "original": "你的雪球获得技能急速。 你的雪球现在变得非常大，并且可以穿过小兵。它会对敌人造成持续秒的%减速， 将他们击飞秒，并造成额外伤害（魔法伤害）。 如果你没有雪球，则获得一个雪球。",
      "desc": "每回合开始时投掷一枚巨大的雪球：造成 <b>30</b> 点魔法伤害、击飞 <b>1</b> 回合并减速 <b>40%</b>。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 30
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ],
          "text": "史上最大雪球：横扫"
        }
      ]
    },
    {
      "id": "aug_1331",
      "name": "至高天诺言",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "功能"
      ],
      "icon": "assets/augments/1331.png",
      "original": "获得%治疗和护盾强度。获得至高天诺言作为一个召唤师技能。 警惕 传送至你的友军并在着陆时提供持续秒的护盾值。",
      "desc": "你的治疗与护盾效果提高 <b>25%</b>；每次治疗或为友军提供护盾时，额外提供 <b>25</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "healPower": 25,
        "shieldPower": 25
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "shield",
              "amount": 25,
              "target": "self"
            }
          ],
          "text": "护佑：额外护盾"
        }
      ]
    },
    {
      "id": "aug_1332",
      "name": "不祥契约",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/1332.png",
      "original": "基于已损失生命值，获得法术强度、移动速度和全能吸血，每次你施放技能时会对自身造成伤害。",
      "desc": "基于已损失生命值获得法术强度、移动速度和全能吸血（最多 <b>30</b> 法术强度、<b>20</b> 移动速度、<b>15%</b> 全能吸血）。",
      "kind": "stat",
      "mods": {
        "ap": 30,
        "ms": 20,
        "omnivamp": 15
      }
    },
    {
      "id": "aug_1335",
      "name": "夺金",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1335.png",
      "original": "用攻击或技能对一个英雄造成伤害时会造成额外魔法伤害（魔法伤害），并为你提供金币和持续秒的%移动速度(每个英雄有秒冷却时间)。 已造成的伤害： 已赚得金币：",
      "desc": "获得 <b>20</b> 点移动速度；战斗开始时额外获得 <b>20</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 20
      }
    },
    {
      "id": "aug_1337",
      "name": "尊我为王",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1337.png",
      "original": "当你第一次携带一件传说级装备并乘坐敌人的传送门时，你会加冕为王，升级你的装备并获得一个随机棱彩阶强化符文。",
      "desc": "任务：第一次携带一件传说级装备赢下一个回合。奖励：装备升级为杰作装备（属性 <b>+25%</b>），并获得 <b>1</b> 个随机棱彩阶强化符文。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "dmgAmp": 0.1,
        "startGold": 100
      }
    },
    {
      "id": "aug_1339",
      "name": "激光治疗",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/1339.png",
      "original": "施放一个持续2.5秒的治疗激光，治疗友军生命值，对敌人造成魔法伤害并使敌人减速%。 已造成的伤害： 已造成治疗效果的总和：",
      "desc": "你造成的治疗和生命回复会转化为伤害：对最近的敌人造成治疗量 <b>18%</b> 的魔法伤害。",
      "kind": "trigger",
      "mods": {
        "healPower": 25
      },
      "triggers": [
        {
          "on": "heal",
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "治疗转化为伤害"
        }
      ]
    },
    {
      "id": "aug_1340",
      "name": "升级：米凯尔的祝福",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1340.png",
      "original": "",
      "desc": "每 <b>2</b> 回合，为生命值最低的友军移除所有负面状态并回复 <b>25</b> 点生命值。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 20,
        "healPower": 25
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "heal",
              "amount": 25,
              "target": "lowestAlly"
            },
            {
              "type": "cleanse",
              "target": "lowestAlly"
            }
          ],
          "text": "升级：米凯尔的祝福：净化"
        }
      ]
    },
    {
      "id": "aug_1343",
      "name": "王中王，靴中靴",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "移速"
      ],
      "icon": "assets/augments/1343.png",
      "original": "完成以下的任务即可获得一份超级大奖： 任务1：装备【狂战士胫甲】时，攻击/次 任务2：装备【轻灵之靴】时，移动/步 任务3：装备【明朗之靴】时，施放/次技能 任务4：装备【水银之靴】时，受到控制效果/次 任务5：装备【铁板靴】时，减少/攻击伤害 任务6：装备【法师之靴】时，造成/技能伤害",
      "desc": "任务：装备靴子类装备并完成 <b>6</b> 次对应行动。奖励：获得 <b>1</b> 件传说级靴子和 <b>35</b> 点移动速度。",
      "kind": "quest",
      "mods": {
        "ms": 20,
        "dmgAmp": 0.1,
        "startGold": 150
      }
    },
    {
      "id": "aug_1344",
      "name": "最终形态",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "伤害"
      ],
      "icon": "assets/augments/1344.png",
      "original": "在施放你的终极技能时，获得持续秒的%最大生命值护盾、%全能吸血和%额外移动速度。(秒冷却时间)。",
      "desc": "每当你打出终极技能牌，获得 <b>25%</b> 最大生命值的护盾、<b>18%</b> 全能吸血和 <b>15%</b> 移动速度，持续 <b>2</b> 回合。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 8
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "slot": "R"
          },
          "effects": [
            {
              "type": "shield",
              "amount": 40,
              "target": "self"
            }
          ],
          "text": "最终形态：完全体"
        }
      ]
    },
    {
      "id": "aug_1349",
      "name": "终极唤醒",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1349.png",
      "original": "获得终极技能急速。 在施放你的终极技能后，刷新你的所有基础技能并获得持续秒的基础技能急速。(秒冷却时间)",
      "desc": "获得 <b>30</b> 点终极技能急速；打出终极技能牌后刷新所有基础技能牌，并获得 <b>25</b> 点基础技能急速。",
      "kind": "stat",
      "mods": {
        "haste": 30,
        "ultCostReduce": 2,
        "roundDraw": 1
      }
    },
    {
      "id": "aug_1372",
      "name": "小猫咪找妈妈",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1372.png",
      "original": "站在一个友军的附近并将其标记为你的妈妈。 当朝着妈妈移动时，获得%移动速度。当靠近你的妈妈时，获得%移动速度、治疗和护盾强度。",
      "desc": "获得 <b>20</b> 点移动速度；战斗开始时额外获得 <b>20</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 20
      }
    },
    {
      "id": "aug_1379",
      "name": "升级：花晓之剑",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1379.png",
      "original": "",
      "desc": "你的治疗与护盾效果提高 <b>30%</b>；溢出的治疗会转化为护盾。",
      "kind": "stat",
      "mods": {
        "healPower": 30,
        "shieldPower": 30
      }
    },
    {
      "id": "aug_1388",
      "name": "无限循环往复",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1388.png",
      "original": "获得技能急速，外加每次参与击杀技能急速。 当前技能急速：",
      "desc": "获得 <b>40</b> 点技能急速，并且每次参与击杀额外获得 <b>5</b> 点，持续到本局结束。",
      "kind": "trigger",
      "mods": {
        "haste": 40
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "buff",
              "stat": "dmgAmp",
              "amount": 0.03,
              "turns": 99
            }
          ],
          "text": "无限循环往复：加速"
        }
      ]
    },
    {
      "id": "aug_1389",
      "name": "男爵之手",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1389.png",
      "original": "获得%适应之力。附近友方小兵都获得极大增强。",
      "desc": "获得 <b>25%</b> 适应之力；你的攻击和技能会对所有敌人额外造成 <b>10%</b> 伤害。",
      "kind": "stat",
      "mods": {
        "adPct": 15,
        "ap": 30,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_1392",
      "name": "神圣雪球",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/1392.png",
      "original": "雪球获得技能急速。 你在用【雪球】冲刺后会免疫伤害秒。 如果你没有雪球，获得一个雪球。",
      "desc": "每回合开始时投掷雪球，造成 <b>20</b> 点魔法伤害；投掷后你获得 <b>1</b> 回合伤害免疫。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 20,
        "dmgReduce": 10
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "magic",
              "target": "enemy"
            },
            {
              "type": "shield",
              "amount": 18,
              "target": "self"
            }
          ],
          "text": "神圣雪球：圣光护体"
        }
      ]
    },
    {
      "id": "aug_1413",
      "name": "和我一起困在这里",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/1413.png",
      "original": "在使用你的终极技能后，获得持续秒的伤害减免，然后你嘲讽其中的敌人们秒。 获得终极技能急速。",
      "desc": "每回合第一次打出终极技能牌后，获得 <b>25%</b> 伤害减免并对所有敌人施加 <b>1</b> 回合嘲讽。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 10,
        "ultCostReduce": 1
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "slot": "R",
            "once": true
          },
          "effects": [
            {
              "type": "status",
              "status": "taunt",
              "stacks": 1
            }
          ],
          "text": "和我一起困在这里：无处可逃"
        }
      ]
    },
    {
      "id": "aug_1414",
      "name": "卡皮巴拉空投",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1414.png",
      "original": "",
      "desc": "战斗开始时获得 <b>20</b> 点护盾；每回合开始时为全体友军回复 <b>20</b> 点生命值。",
      "kind": "trigger",
      "mods": {
        "roundHeal": 20,
        "startShield": 20,
        "healPower": 15
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "allAllies"
            }
          ],
          "text": "卡皮巴拉空投：治愈空投"
        }
      ]
    },
    {
      "id": "aug_1421",
      "name": "舞会女王",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/1421.png",
      "original": "每秒，一道闪亮宝冠降临在你身上。当它着陆时，你获得洛的终极技能秒。被你碰到的敌人们会被魅惑秒。",
      "desc": "每 <b>3</b> 回合，一顶闪亮王冠落到你身上：魅惑最近的敌人 <b>1</b> 回合，并为你提供 <b>25</b> 点护盾。",
      "kind": "trigger",
      "mods": {
        "roundShield": 15,
        "statusAmp": 0.2
      },
      "triggers": [
        {
          "on": "roundStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "status",
              "status": "charm",
              "stacks": 1
            },
            {
              "type": "shield",
              "amount": 25,
              "target": "self"
            }
          ],
          "text": "舞会女王：王冠降临"
        }
      ]
    },
    {
      "id": "aug_1424",
      "name": "？？？",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/1424.png",
      "original": "",
      "desc": "每回合开始时随机获得 <b>25%</b> 攻击速度、<b>25</b> 点法术强度或 <b>250</b> 点生命值中的一项，持续到战斗结束。",
      "kind": "stat",
      "mods": {
        "asPct": 15,
        "ap": 20,
        "hp": 150
      }
    },
    {
      "id": "aug_2001",
      "name": "当心小蛋糕！",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2001.png",
      "original": "周期性地出现一个小蛋糕快速飞越整个大桥。接住小蛋糕会获得 金币。小蛋糕还会为你和附近的友军回复 + 已损失生命值，但你们会被施加持续秒的减速。 你的小蛋糕每治疗生命值，就会提供 金币。 获得治疗的总和： 已赚取的金币：",
      "desc": "每 <b>3</b> 回合天降一块小蛋糕：获得 <b>80</b> 金币，并回复全体友军 <b>20</b> 点生命值。",
      "kind": "economy",
      "mods": {
        "goldPerRound": 30,
        "roundHeal": 20,
        "startGold": 100
      }
    },
    {
      "id": "aug_2002",
      "name": "虚空裂隙",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2002.png",
      "original": "用技能对敌人造成伤害时，会制造一道持续秒的虚空伤痕。如果附近有另一道虚空裂痕，则它们都会被消耗，以在它们之间生成一道裂隙，对其中的敌人们造成魔法伤害（魔法伤害）和在秒里持续衰减的减速。(秒冷却时间) 已造成的伤害：",
      "desc": "每当你定身或减速敌人，使其在 <b>1</b> 回合内受到的伤害提高 <b>25%</b>。",
      "kind": "trigger",
      "mods": {
        "statusAmp": 0.25,
        "dmgAmp": 0.12
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "control"
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ],
          "text": "控制生效"
        }
      ]
    },
    {
      "id": "aug_2003",
      "name": "魄罗之王的弹跳",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2003.png",
      "original": "获得魄罗之王的弹跳！ 魄罗之王的弹跳：变形为【魄罗之王】秒！你现在处于不可阻挡和幽灵状态。获得伤害减免和移动速度，但被沉默且无法攻击。 此外，每1秒都会弹跳，在着陆时对附近的敌方英雄们造成物理伤害（物理伤害）和击退。 【魄罗之王】的每次施放仅能对同一敌人造成一次击退。 已防止的伤害： 已造成的伤害： 被弹跳的敌人数：",
      "desc": "每 <b>3</b> 回合变形为魄罗之王：获得 <b>25%</b> 伤害减免和 <b>20%</b> 移动速度，并在落地时对所有敌人造成 <b>30</b> 点物理伤害并使其眩晕 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "dmgReduce": 10,
        "ms": 15
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "physical",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "stun",
              "stacks": 1
            }
          ],
          "text": "魄罗之王：弹跳着陆"
        }
      ]
    },
    {
      "id": "aug_2004",
      "name": "信念者的强化",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2004.png",
      "original": "",
      "desc": "你的治疗与护盾效果提高 <b>30%</b>；每回合开始时获得 <b>20</b> 点护盾。",
      "kind": "stat",
      "mods": {
        "healPower": 30,
        "shieldPower": 30,
        "roundShield": 20
      }
    },
    {
      "id": "aug_2005",
      "name": "扳机炼狱",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2005.png",
      "original": "",
      "desc": "每 <b>2</b> 回合，你的下一次普通攻击引爆炼狱：对所有敌人造成 <b>30</b> 点魔法伤害并施加 <b>2</b> 层灼烧。",
      "kind": "trigger",
      "mods": {
        "basicBurn": 12,
        "dmgAmp": 0.15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "burn",
              "stacks": 2
            }
          ],
          "text": "扳机炼狱：引爆"
        }
      ]
    },
    {
      "id": "aug_2006",
      "name": "飞身踢",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2006.png",
      "original": "",
      "desc": "每回合第一次普通攻击会踢飞目标：造成 <b>30</b> 点物理伤害并使其眩晕 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1,
        "ms": 10
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "once": true
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "physical",
              "target": "enemy"
            },
            {
              "type": "status",
              "status": "stun",
              "stacks": 1
            }
          ],
          "text": "飞身踢：一记飞踢"
        }
      ]
    },
    {
      "id": "aug_2007",
      "name": "你肩上的恶魔",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/2007.png",
      "original": "",
      "desc": "每回合开始时恶魔索取你 <b>4%</b> 当前生命值，作为回报使你的伤害提高 <b>18%</b> 并获得 <b>30</b> 点法术强度。",
      "kind": "stat",
      "mods": {
        "ap": 30,
        "dmgAmp": 0.18
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "damage",
              "amount": 1,
              "dmgType": "true",
              "target": "self"
            }
          ],
          "text": "恶魔的代价"
        }
      ]
    },
    {
      "id": "aug_2010",
      "name": "双发快射",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2010.png",
      "original": "你的暴击施加一次额外的攻击特效。 获得 暴击几率。",
      "desc": "获得 <b>30%</b> 暴击几率；暴击时额外造成 <b>15</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "crit": 30,
        "critAmp": 0.15
      }
    },
    {
      "id": "aug_2031",
      "name": "空投熊",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2031.png",
      "original": "你在每一回合的第一次阵亡会空投头暴怒的魔法巨熊到你的身体上，从而击飞附近的敌人们。 巨熊在生成时拥有生命值并且每次攻击造成物理伤害（物理伤害）。在这头巨熊还存活时，附近的敌人们会受到魔法伤害（魔法伤害）。这头巨熊将持续秒。",
      "desc": "你在每回合第一次阵亡时不会退场，转而获得 <b>25</b> 点伤害减免，并在接下来 <b>2</b> 回合每回合对随机敌人造成 <b>25</b> 点魔法伤害。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 25
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.15
          },
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "magic",
              "target": "randomEnemy"
            },
            {
              "type": "status",
              "status": "stun",
              "stacks": 1
            }
          ],
          "text": "空投熊：巨熊落地"
        }
      ]
    },
    {
      "id": "aug_2046",
      "name": "魄罗蛮冲",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "Questline"
      ],
      "icon": "assets/augments/2046.png",
      "original": "",
      "desc": "战斗开始时冲撞所有敌人：造成 <b>35</b> 点魔法伤害并使其眩晕 <b>1</b> 回合。",
      "kind": "trigger",
      "mods": {
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "battleStart",
          "effects": [
            {
              "type": "damage",
              "amount": 35,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "stun",
              "stacks": 1
            }
          ],
          "text": "魄罗蛮冲：冲锋"
        }
      ]
    },
    {
      "id": "aug_2054",
      "name": "三重射击",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2054.png",
      "original": "额外命中的目标数： 单位从同一技能中承受伤害会减少。",
      "desc": "你的技能牌会额外命中 <b>2</b> 名敌人，每次命中造成 <b>60%</b> 的伤害。",
      "kind": "stat",
      "mods": {
        "multiHitBonus": 35,
        "magicAmp": 0.15
      }
    },
    {
      "id": "aug_2055",
      "name": "多重射击",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害",
        "Questline"
      ],
      "icon": "assets/augments/2055.png",
      "original": "",
      "desc": "你的普通攻击会额外对 <b>1</b> 名敌人发射一支箭矢，造成你攻击力 <b>70%</b> 的物理伤害。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 12,
        "asPct": 15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "physical",
              "target": "randomEnemy"
            }
          ],
          "text": "多重射击：额外箭矢"
        }
      ]
    },
    {
      "id": "aug_2062",
      "name": "回响施放",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2062.png",
      "original": "施放你的【该技能】技能时会朝你的鼠标位置派出一个复制体并且在秒之后再次施放该技能。",
      "desc": "每回合你打出的第一张技能牌会再次回响，重复一次并造成原效果 <b>60%</b> 的伤害。",
      "kind": "trigger",
      "mods": {
        "firstCardBonus": 30,
        "dmgAmp": 0.15,
        "haste": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "once": true
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic",
              "target": "enemy"
            }
          ],
          "text": "回响施放：余音再起"
        }
      ]
    },
    {
      "id": "aug_2063",
      "name": "位面转移",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2063.png",
      "original": "",
      "desc": "每 <b>3</b> 回合可以转移位面一次：将受到的下一次伤害降低 <b>60%</b>，并对随机敌人造成 <b>30</b> 点魔法伤害。",
      "kind": "stat",
      "mods": {
        "dmgReduce": 15,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_2072",
      "name": "咒语裂变",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/2072.png",
      "original": "在命中时、最大距离时或再次施放时，你的【该技能】技能的飞弹会分裂为两部分。",
      "desc": "你的技能牌命中时会分裂：额外对 <b>1</b> 名敌人造成 <b>50%</b> 的伤害。",
      "kind": "stat",
      "mods": {
        "multiHitBonus": 25,
        "dmgAmp": 0.15
      }
    },
    {
      "id": "aug_2087",
      "name": "大法师",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2087.png",
      "original": "施放一个技能会返还另一个随机技能的花费，数额相当于%原技能冷却时间。",
      "desc": "每当你打出一张技能牌，返还 <b>1</b> 点能量；每回合最多触发 <b>2</b> 次，并获得 <b>40</b> 点技能急速。",
      "kind": "trigger",
      "mods": {
        "haste": 40
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "energy",
              "value": 1
            }
          ],
          "text": "大法师：法力回响"
        }
      ]
    },
    {
      "id": "aug_2095",
      "name": "掷骰狂人",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "经济"
      ],
      "icon": "assets/augments/2095.png",
      "original": "",
      "desc": "每回合开始时额外获得 <b>1</b> 次免费刷新，刷新时更容易出现棱彩阶强化符文；立刻获得 <b>300</b> 金币。",
      "kind": "economy",
      "mods": {
        "freeRerolls": 1,
        "goldPerRound": 40,
        "startGold": 300
      }
    },
    {
      "id": "aug_2098",
      "name": "吃过路兵",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2098.png",
      "original": "周期性地识别出敌方英雄身上的破绽。 用攻击或技能命中破绽时，会造成额外的% + 每层%最大生命值真实伤害（真实伤害）、回复 + %已损失生命值，并提供在秒里持续衰减的+每层5%额外移动速度。 连着命中的最大破绽数：",
      "desc": "获得 <b>20</b> 点移动速度；战斗开始时额外获得 <b>20</b> 点，持续 <b>2</b> 回合。",
      "kind": "stat",
      "mods": {
        "ms": 20
      }
    },
    {
      "id": "aug_2099",
      "name": "飞升仪式",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害",
        "功能"
      ],
      "icon": "assets/augments/2099.png",
      "original": "",
      "desc": "战斗开始时展开神圣领域：每回合为全体友军提供 <b>20</b> 点护盾，并使你的技能牌伤害提高 <b>20%</b>。",
      "kind": "trigger",
      "mods": {
        "roundShield": 20,
        "dmgAmp": 0.2
      },
      "triggers": [
        {
          "on": "roundStart",
          "effects": [
            {
              "type": "shield",
              "amount": 20,
              "target": "allAllies"
            }
          ],
          "text": "飞升仪式：神圣领域"
        }
      ]
    },
    {
      "id": "aug_2104",
      "name": "灵魄炸弹",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "友军",
        "耐久"
      ],
      "icon": "assets/augments/2104.png",
      "original": "",
      "desc": "每回合开始时为一个友军附灵，使其获得 <b>25</b> 点护盾；该护盾破裂时对周围敌人造成 <b>30</b> 点真实伤害。",
      "kind": "trigger",
      "mods": {
        "roundShield": 25,
        "shieldRetaliate": 20
      },
      "triggers": [
        {
          "on": "shieldGain",
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "true",
              "target": "randomEnemy"
            }
          ],
          "text": "灵魄炸弹：灵魂爆裂"
        }
      ]
    },
    {
      "id": "aug_2107",
      "name": "濒死悟道",
      "tier": "prismatic",
      "modes": [
        "aram"
      ],
      "tags": [
        "伤害",
        "耐久"
      ],
      "icon": "assets/augments/2107.png",
      "original": "",
      "desc": "当生命值首次低于 <b>30%</b> 时进入狂暴：攻击力提高 <b>45</b> 点，获得 <b>25%</b> 全能吸血，持续到战斗结束。",
      "kind": "trigger",
      "mods": {
        "omnivamp": 8
      },
      "triggers": [
        {
          "on": "lowHp",
          "cond": {
            "once": true,
            "lowHp": 0.3
          },
          "effects": [
            {
              "type": "buff",
              "stat": "ad",
              "amount": 45,
              "turns": 99
            },
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ],
          "text": "濒死悟道：向死而生"
        }
      ]
    },
    {
      "id": "aug_2115",
      "name": "软弹啪叽抓",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/2115.png",
      "original": "",
      "desc": "你的普通攻击使目标攻击力降低 <b>15%</b>，并为你回复 <b>10</b> 点生命值；额外造成 <b>15</b> 点物理伤害。",
      "kind": "stat",
      "mods": {
        "basicBonus": 15,
        "dmgReduce": 8
      }
    },
    {
      "id": "aug_2118",
      "name": "大招工具人",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2118.png",
      "original": "你的技能急速仅作用于终极技能，但效果多50%。获得100技能急速。",
      "desc": "你的技能急速只作用于终极技能牌，但效果提高 <b>50%</b>；获得 <b>100</b> 点技能急速。",
      "kind": "stat",
      "mods": {
        "haste": 100,
        "ultCostReduce": 2
      }
    },
    {
      "id": "aug_2123",
      "name": "超负荷",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/2123.png",
      "original": "",
      "desc": "每回合前 <b>2</b> 次打出技能牌时各获得 <b>15</b> 点能量；你的法术强度提高 <b>45</b> 点。",
      "kind": "trigger",
      "mods": {
        "roundEnergy": 2,
        "ap": 45
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "energy",
              "value": 1
            }
          ],
          "text": "超负荷：能量回响"
        }
      ]
    },
    {
      "id": "aug_2134",
      "name": "电涌力场",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/2134.png",
      "original": "",
      "desc": "每 <b>2</b> 回合，电涌力场对随机 <b>2</b> 名敌人造成 <b>30</b> 点魔法伤害并使其虚弱。",
      "kind": "trigger",
      "mods": {
        "roundDamage": 25
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic",
              "target": "randomEnemy",
              "hits": 2
            },
            {
              "type": "status",
              "status": "weak",
              "stacks": 1
            }
          ],
          "text": "电涌力场：放电"
        }
      ]
    },
    {
      "id": "aug_2135",
      "name": "针插垫",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害",
        "移速"
      ],
      "icon": "assets/augments/2135.png",
      "original": "",
      "desc": "每次普通攻击使目标受到的伤害提高 <b>6%</b>，可叠加 <b>5</b> 层，持续到战斗结束。",
      "kind": "stat",
      "mods": {
        "basicVuln": 20,
        "statusAmp": 0.15
      }
    },
    {
      "id": "aug_2141",
      "name": "终极九头蛇",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "任务",
        "伤害"
      ],
      "icon": "assets/augments/2141.png",
      "original": "",
      "desc": "任务：用技能牌命中敌人 <b>5</b> 次。奖励：普通攻击额外攻击 <b>2</b> 名敌人，各造成 <b>30</b> 点物理伤害。",
      "kind": "quest",
      "mods": {
        "basicBonus": 20,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_3016",
      "name": "伤不过三",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3016.png",
      "original": "",
      "desc": "你的第 <b>3</b> 张技能牌伤害提高 <b>50%</b>。",
      "kind": "stat",
      "mods": {
        "thirdCardBonus": 35,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_3018",
      "name": "大腕",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3018.png",
      "original": "",
      "desc": "你的技能牌伤害提高 <b>20%</b>；若本回合你只打出过 <b>1</b> 张牌，该牌额外造成 <b>35</b> 点伤害。",
      "kind": "stat",
      "mods": {
        "dmgAmp": 0.2,
        "firstCardBonus": 35
      }
    },
    {
      "id": "aug_3048",
      "name": "弹跳蜜蜂",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "伤害"
      ],
      "icon": "assets/augments/3048.png",
      "original": "使用技能后，你的下一次普攻会弹跳至相距最近的那个敌人。 任务：将普攻弹跳至敌方英雄 奖励：每任务等级获得+攻击力（物理伤害）和额外一次弹跳 已获取攻击力的总和：",
      "desc": "每当你打出技能牌，下一次普通攻击会弹跳至最近的敌人，额外造成 <b>20</b> 点伤害；每完成一次弹跳永久获得 <b>3</b> 点攻击力。",
      "kind": "trigger",
      "mods": {
        "basicBonus": 15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "magic",
              "target": "randomEnemy"
            },
            {
              "type": "buff",
              "stat": "ad",
              "amount": 3,
              "turns": 99
            }
          ],
          "text": "弹跳蜜蜂：蜂群弹射"
        }
      ]
    },
    {
      "id": "aug_3053",
      "name": "热舞怪兽",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久",
        "功能"
      ],
      "icon": "assets/augments/3053.png",
      "original": "",
      "desc": "最大生命值提高 <b>30%</b>，受到的伤害降低 <b>6%</b>；每当敌人对你造成伤害，它会受到 <b>20</b> 点魔法伤害并被减速 <b>25%</b>。",
      "kind": "trigger",
      "mods": {
        "hpPct": 30,
        "dmgReduce": 6
      },
      "triggers": [
        {
          "on": "damaged",
          "effects": [
            {
              "type": "damage",
              "amount": 20,
              "dmgType": "magic",
              "target": "randomEnemy"
            }
          ],
          "text": "热舞怪兽：弹开来敌"
        }
      ]
    },
    {
      "id": "aug_3079",
      "name": "死之舞",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/3079.png",
      "original": "",
      "desc": "你的普通攻击会标记目标；击杀被标记的敌人时，对所有敌人造成 <b>35</b> 点魔法伤害，并刷新你的普通攻击。",
      "kind": "trigger",
      "mods": {
        "basicVuln": 15,
        "dmgAmp": 0.1
      },
      "triggers": [
        {
          "on": "kill",
          "effects": [
            {
              "type": "damage",
              "amount": 35,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ],
          "text": "死之舞：亡者之环"
        }
      ]
    },
    {
      "id": "aug_3149",
      "name": "一起抱抱",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "友军"
      ],
      "icon": "assets/augments/3149.png",
      "original": "",
      "desc": "战斗开始时你和全体友军各获得 <b>25</b> 点护盾；每有一名友军存活，你的护甲与魔抗提高 <b>10</b> 点。",
      "kind": "stat",
      "mods": {
        "roundShield": 20,
        "armor": 20,
        "mr": 20
      }
    },
    {
      "id": "aug_3159",
      "name": "登峰造极境",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [],
      "icon": "assets/augments/3159.png",
      "original": "如果你使用【该技能】技能击杀了一个敌方英雄，你可以在秒内再次施放该技能一次。后续每次再次施放都会造成额外伤害。 你可以再次施放至多额外两次，每次造成的额外伤害会比上一次提高。 让他们记住你。",
      "desc": "若你用终极技能牌击杀敌人，可在 <b>2</b> 回合内再次施放一次，额外伤害提高 <b>50%</b>。",
      "kind": "trigger",
      "mods": {
        "ultBonus": 0.5,
        "ultCostReduce": 1
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {
            "slot": "R"
          },
          "effects": [
            {
              "type": "draw",
              "value": 1
            }
          ],
          "text": "登峰造极境：再战一次"
        }
      ]
    },
    {
      "id": "aug_7003",
      "name": "或杀或死",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish",
        "通用"
      ],
      "icon": "assets/augments/7003.png",
      "original": "将梅贾的窃魂卷、利维坦之甲、神秘之剑的最大层数翻倍。 “不不不，嘉文，我说的是，杀，或者，死”",
      "desc": "你的可叠加装备层数上限翻倍；每回合额外获得 <b>10</b> 点法术强度和 <b>100</b> 点最大生命值。",
      "kind": "stat",
      "mods": {
        "ap": 30,
        "hp": 120
      }
    },
    {
      "id": "aug_7005",
      "name": "欲速则不达",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7005.png",
      "original": "获得% 冷却缩减。 将你的冷却缩减上限提升%。",
      "desc": "获得 <b>40</b> 点技能急速；每回合额外抽取 <b>1</b> 张技能牌。",
      "kind": "stat",
      "mods": {
        "haste": 40
      }
    },
    {
      "id": "aug_7008",
      "name": "多兰的最铁粉丝",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7008.png",
      "original": "在第一件多兰之刃、多兰之戒和多兰之盾之后的每次购买都会为原装备提供一个层数。 每层提供%的该装备属性。 这些装备的被动效果不会提升。你的各个多兰系列装备都不再能被售出。 就像30件多兰的装备",
      "desc": "每多购买一件多兰系列装备，使其属性提高 <b>15%</b>；立刻获得 <b>150</b> 点生命值和 <b>15</b> 点法术强度。",
      "kind": "economy",
      "mods": {
        "hp": 150,
        "ap": 15,
        "shopDiscount": 15
      }
    },
    {
      "id": "aug_7011",
      "name": "真正的永恒",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7011.png",
      "original": "你可以购买不限量的时光之杖。你的时光之杖的叠层变得更快，并且它的层数没有上限。获得一个催化神石。 出门装备、核心出装、逆风希望",
      "desc": "每回合获得 <b>15</b> 点法术强度和 <b>80</b> 点最大生命值，没有上限。",
      "kind": "stat",
      "mods": {
        "ap": 40,
        "hp": 200
      }
    },
    {
      "id": "aug_7012",
      "name": "海克斯核心",
      "tier": "prismatic",
      "modes": [
        "arena"
      ],
      "tags": [
        "Classicish"
      ],
      "icon": "assets/augments/7012.png",
      "original": "获得一个海克斯核心原型。花费金币以升级该海克斯核心并永久升级你的技能。",
      "desc": "获得海克斯核心原型：每回合可花费 <b>50</b> 金币永久升级你的技能牌（伤害 +<b>10%</b>，最多 <b>3</b> 次）。",
      "kind": "quest",
      "mods": {
        "shopDiscount": 15,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_340",
      "name": "获得一个棱彩阶属性锻造器",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "StatAnvil"
      ],
      "icon": "assets/augments/340.png",
      "original": "获得一个棱彩阶属性锻造器，提供来自这个列表的任意一项。 +暴击伤害 +生命值和体型提升 +护甲穿透 +法术穿透 +移动速度和体型缩减 +韧性 +治疗和护盾强度 +全能吸血 +金币",
      "desc": "立刻获得 <b>1</b> 个棱彩阶属性锻造器（护甲穿透、暴击伤害、治疗和护盾强度等强力属性之一），并额外获得 <b>250</b> 金币。",
      "kind": "economy",
      "mods": {
        "critDmg": 15,
        "hpPct": 10,
        "startGold": 250
      }
    },
    {
      "id": "aug_341",
      "name": "获得一个强化符文栏位",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/341.png",
      "original": "Unlock your th Augment Slot. In rounds gain a Silver Augment.",
      "desc": "解锁一个额外的强化符文栏位：本局你可以多装备 <b>1</b> 个强化符文。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1
      }
    },
    {
      "id": "aug_342",
      "name": "等级类强化符文",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/342.png",
      "original": "移除一个 强化符文。 获得个随机 强化符文等级。 你拥有个 可升级的强化符文。",
      "desc": "移除你身上的一个强化符文，换取 <b>2</b> 个强化符文等级（每个等级使你的强化符文效果提高 <b>10%</b>），并获得 <b>1</b> 次免费刷新。",
      "kind": "quest",
      "mods": {
        "freeRerolls": 1,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_347",
      "name": "炼金科技纯化器",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/347.png",
      "original": "All damage you do applies Grevious Wounds.",
      "desc": "你造成的所有伤害都会施加 <b>40%</b> 重伤（目标受到的治疗与护盾降低）；立刻获得 <b>450</b> 金币。",
      "kind": "economy",
      "mods": {
        "startGold": 450,
        "statusAmp": 0.15,
        "ap": 20
      }
    },
    {
      "id": "aug_348",
      "name": "夺命剃刀",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/348.png",
      "original": "Dealing damage deals an additional % max health physical damage.",
      "desc": "你的普通攻击额外造成目标 <b>3%</b> 最大生命值的物理伤害；立刻获得 <b>200</b> 金币。",
      "kind": "economy",
      "mods": {
        "basicBonus": 25,
        "startGold": 200
      }
    },
    {
      "id": "aug_349",
      "name": "去质器",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/349.png",
      "original": "Your damage executes champions that are below % Health.",
      "desc": "你的伤害会直接处决生命值低于 <b>12%</b> 的敌人；立刻获得 <b>400</b> 金币。",
      "kind": "economy",
      "mods": {
        "executeBelow": 12,
        "startGold": 400
      }
    },
    {
      "id": "aug_350",
      "name": "附魔药瓶",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/350.png",
      "original": "Gain a Spell Shield every seconds.",
      "desc": "每 <b>3</b> 回合获得一层法术护盾，可格挡下一个敌方技能牌；立刻获得 <b>150</b> 点生命值和 <b>250</b> 金币。",
      "kind": "economy",
      "mods": {
        "hp": 150,
        "startGold": 250,
        "startShield": 10
      }
    },
    {
      "id": "aug_351",
      "name": "冰霜之锤",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/351.png",
      "original": "Dealing damage Slows enemies.",
      "desc": "立刻获得 <b>100</b> 点最大生命值和 <b>15</b> 点攻击力；每次造成伤害会使目标减速 <b>30%</b>，并且每回合额外获得 <b>30</b> 金币。",
      "kind": "economy",
      "mods": {
        "hp": 100,
        "ad": 15,
        "goldPerRound": 30,
        "statusAmp": 0.15
      }
    },
    {
      "id": "aug_354",
      "name": "监视残存物",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/354.png",
      "original": "Reduce the Attack Speed of nearby champions.",
      "desc": "战斗开始时使所有敌人减速 <b>15%</b>，并降低其普通攻击伤害 <b>8%</b>；立刻获得 <b>20</b> 点法术强度与 <b>300</b> 金币。",
      "kind": "economy",
      "mods": {
        "ap": 20,
        "startGold": 300,
        "dmgReduce": 8,
        "statusAmp": 0.1
      }
    },
    {
      "id": "aug_355",
      "name": "获得属性锻造器",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "StatAnvil"
      ],
      "icon": "assets/augments/355.png",
      "original": "Gain a random Stat Anvil.",
      "desc": "立刻获得 <b>1</b> 个属性锻造器（随机提供 <b>+8%</b> 攻击力、<b>+8%</b> 法术强度、<b>+80</b> 生命值或 <b>+10</b> 护甲之一），并额外获得 <b>150</b> 金币。",
      "kind": "economy",
      "mods": {
        "hp": 80,
        "startGold": 150
      }
    },
    {
      "id": "aug_358",
      "name": "狼灵狂热",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "通用"
      ],
      "icon": "assets/augments/358.png",
      "original": "失去你固有的复活。 提升你%生命值。 如果你造成的伤害会使一个英雄跌到%最大生命值以下，则将其处决。",
      "desc": "失去固有复活，但最大生命值提高 <b>25%</b>；若你的伤害会将敌人打到 <b>15%</b> 生命值以下，则直接将其处决。",
      "kind": "economy",
      "mods": {
        "hpPct": 25,
        "executeBelow": 15
      }
    },
    {
      "id": "aug_359",
      "name": "羊灵生息",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "耐久"
      ],
      "icon": "assets/augments/359.png",
      "original": "获得次额外复活，并且将复活所需的时间减半。",
      "desc": "获得 <b>1</b> 次额外复活机会，复活后拥有 <b>100%</b> 生命值；每回合额外获得 <b>20</b> 金币。",
      "kind": "economy",
      "mods": {
        "reviveOnce": true,
        "revivePct": 100,
        "goldPerRound": 20
      }
    },
    {
      "id": "aug_361",
      "name": "与【恶魔】结盟",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/361.png",
      "original": "为你的战队投票，选择与【恶魔】结盟。 与【恶魔】结盟，会在一个【猎人】战队被淘汰时提供一个强化符文等级。",
      "desc": "与恶魔结盟：每当一个猎人战队被淘汰，你获得 <b>1</b> 个强化符文等级；立刻获得 <b>200</b> 金币。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "startGold": 200
      }
    },
    {
      "id": "aug_362",
      "name": "与【猎人】结盟",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "经济"
      ],
      "icon": "assets/augments/362.png",
      "original": "为你的战队投票，选择与【恶魔猎人】结盟。 与【恶魔猎人】结盟，会在你击败一个【恶魔】战队时为你提供+额外金币。",
      "desc": "与猎人结盟：每击败一个恶魔战队，你额外获得 <b>150</b> 金币；立刻获得 <b>300</b> 金币。",
      "kind": "economy",
      "mods": {
        "goldOnWin": 150,
        "startGold": 300
      }
    },
    {
      "id": "aug_364",
      "name": "替换强化符文",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/364.png",
      "original": "将你的其中一个强化符文替换为更高位阶。",
      "desc": "将你的一个强化符文替换为高 <b>1</b> 个位阶的强化符文（白银→黄金→棱彩），并获得 <b>200</b> 金币。",
      "kind": "quest",
      "mods": {
        "extraAugment": 1,
        "startGold": 200,
        "freeRerolls": 1
      }
    },
    {
      "id": "aug_365",
      "name": "戒绝财富",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/365.png",
      "original": "Restore % of the health you've sacrificed to Tahm Kench. Gain + gold.",
      "desc": "放弃与塔姆·肯奇的交易，回复已献祭生命值的 <b>100%</b>，并获得 <b>400</b> 金币。",
      "kind": "economy",
      "mods": {
        "hpPct": 10,
        "startGold": 400
      }
    },
    {
      "id": "aug_366",
      "name": "戒绝权力",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/366.png",
      "original": "Restore % of the health you've sacrificed to Tahm Kench. Gain Silver Stat Anvil.",
      "desc": "放弃与塔姆·肯奇的交易，回复已献祭生命值的 <b>100%</b>，并获得 <b>1</b> 个白银阶属性锻造器（<b>+8%</b> 攻击力或 <b>+8%</b> 法术强度）。",
      "kind": "economy",
      "mods": {
        "hpPct": 10,
        "adPct": 8,
        "startGold": 100
      }
    },
    {
      "id": "aug_367",
      "name": "戒绝风险",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/367.png",
      "original": "Restore % of the health you've sacrificed to Tahm Kench. Instantly gain a Silver Augment.",
      "desc": "放弃与塔姆·肯奇的交易，回复已献祭生命值的 <b>100%</b>，并立刻获得 <b>1</b> 个白银阶强化符文。",
      "kind": "quest",
      "mods": {
        "hpPct": 10,
        "extraAugment": 1
      }
    },
    {
      "id": "aug_368",
      "name": "渴望财富",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/368.png",
      "original": "Sacrifice % of your max health to Tahm Kench. Your total sacrifice will increase to -% max health. Gain + gold.",
      "desc": "向塔姆·肯奇献祭 <b>4%</b> 最大生命值，换取 <b>350</b> 金币。",
      "kind": "economy",
      "mods": {
        "hpPct": -4,
        "startGold": 350
      }
    },
    {
      "id": "aug_369",
      "name": "渴望权力",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/369.png",
      "original": "Sacrifice % of your max health to Tahm Kench. Your total sacrifice will increase to -% max health. Gain Gold Stat Anvil.",
      "desc": "向塔姆·肯奇献祭 <b>4%</b> 最大生命值，换取 <b>1</b> 个黄金阶属性锻造器（<b>+15</b> 攻击力或 <b>+25</b> 法术强度）。",
      "kind": "economy",
      "mods": {
        "hpPct": -4,
        "ad": 15,
        "ap": 25
      }
    },
    {
      "id": "aug_370",
      "name": "渴望风险",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/370.png",
      "original": "Sacrifice % of your max health to Tahm Kench. Your total sacrifice will increase to -% max health. Gain a Gold Augment.",
      "desc": "向塔姆·肯奇献祭 <b>4%</b> 最大生命值，换取 <b>1</b> 个随机黄金阶强化符文。",
      "kind": "quest",
      "mods": {
        "hpPct": -4,
        "extraAugment": 1
      }
    },
    {
      "id": "aug_371",
      "name": "强求财富",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/371.png",
      "original": "Sacrifice % of your max health to Tahm Kench. Your total sacrifice will increase to -% max health. Gain + gold.",
      "desc": "向塔姆·肯奇献祭 <b>8%</b> 最大生命值，换取 <b>600</b> 金币。",
      "kind": "economy",
      "mods": {
        "hpPct": -8,
        "startGold": 600
      }
    },
    {
      "id": "aug_372",
      "name": "强求权力",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/372.png",
      "original": "Sacrifice % of your max health to Tahm Kench. Your total sacrifice will increase to -% max health. Gain Prismatic Stat Anvils.",
      "desc": "向塔姆·肯奇献祭 <b>8%</b> 最大生命值，换取 <b>1</b> 个棱彩阶属性锻造器（永久 <b>+30%</b> 暴击伤害或 <b>+35</b> 护甲穿透）。",
      "kind": "economy",
      "mods": {
        "hpPct": -8,
        "critDmg": 30,
        "armorPenPct": 20
      }
    },
    {
      "id": "aug_373",
      "name": "强求风险",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/373.png",
      "original": "Sacrifice % of your max health to Tahm Kench. Your total sacrifice will increase to -% max health. Gain a Prismatic Augment.",
      "desc": "向塔姆·肯奇献祭 <b>8%</b> 最大生命值，换取 <b>1</b> 个随机棱彩阶强化符文。",
      "kind": "quest",
      "mods": {
        "hpPct": -8,
        "extraAugment": 1,
        "dmgAmp": 0.1
      }
    },
    {
      "id": "aug_392",
      "name": "诈骗者之球",
      "tier": "event",
      "modes": [
        "arena"
      ],
      "tags": [
        "功能"
      ],
      "icon": "assets/augments/392.png",
      "original": "Dealing damage to an enemy champion reduces their shields.",
      "desc": "每次对敌人造成伤害会削减其 <b>30%</b> 护盾；立刻获得 <b>1</b> 次免费刷新和 <b>250</b> 金币。",
      "kind": "quest",
      "mods": {
        "freeRerolls": 1,
        "startGold": 250,
        "dmgAmp": 0.05
      }
    }
  ];

  const byTier = { silver: [], gold: [], prismatic: [], event: [] };
  for (const aug of DATA) {
    if (byTier[aug.tier]) byTier[aug.tier].push(aug);
  }

  global.ArenaData = global.ArenaData || {};
  global.ArenaData.AUGMENTS = DATA;
  global.ArenaData.AUGMENT_BY_ID = Object.fromEntries(DATA.map((x) => [x.id, x]));
  global.ArenaData.AUGMENTS_BY_TIER = byTier;
})(window);
