(function (global) {
  'use strict';

  /* 斗魂牌局 v2 · 装备数据（250 件）
     由 tools/build_items.py 生成，请勿手工修改。 */
  const DATA = [
    {
      "id": "1001",
      "name": "鞋子",
      "cost": 300,
      "icon": "assets/items/1001.png",
      "tier": "boots",
      "tags": [
        "boots",
        "ms"
      ],
      "stats": {
        "ms": 25
      },
      "desc": "获得 <b>25</b> 点移动速度。",
      "original": "25 移动速度",
      "mods": {
        "ms": 25
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1004",
      "name": "仙女护符",
      "cost": 200,
      "icon": "assets/items/1004.png",
      "tier": "basic",
      "tags": [
        "mana"
      ],
      "stats": {
        "mpRegen": 5
      },
      "desc": "每 <b>2</b> 回合结束时获得 <b>1</b> 点能量。",
      "original": "50% 基础法力回复",
      "mods": {},
      "triggers": [
        {
          "on": "turnEnd",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "energy",
              "amount": 1
            }
          ]
        }
      ],
      "passiveName": ""
    },
    {
      "id": "1006",
      "name": "治疗宝珠",
      "cost": 300,
      "icon": "assets/items/1006.png",
      "tier": "basic",
      "tags": [
        "regen"
      ],
      "stats": {
        "hpRegen": 10
      },
      "desc": "每回合结束时回复 <b>10</b> 点生命值。",
      "original": "100% 基础生命回复",
      "mods": {
        "roundHeal": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1011",
      "name": "巨人腰带",
      "cost": 900,
      "icon": "assets/items/1011.png",
      "tier": "epic",
      "tags": [
        "hp"
      ],
      "stats": {
        "hp": 350
      },
      "desc": "装备后获得 生命值 <b>+350</b>。",
      "original": "350 生命值",
      "mods": {
        "hp": 350
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1018",
      "name": "灵巧披风",
      "cost": 600,
      "icon": "assets/items/1018.png",
      "tier": "epic",
      "tags": [
        "crit"
      ],
      "stats": {
        "crit": 15
      },
      "desc": "装备后获得 暴击几率 <b>+15%</b>。",
      "original": "15% 暴击几率",
      "mods": {
        "crit": 15
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1026",
      "name": "爆裂魔杖",
      "cost": 850,
      "icon": "assets/items/1026.png",
      "tier": "epic",
      "tags": [
        "ap"
      ],
      "stats": {
        "ap": 45
      },
      "desc": "装备后获得 法术强度 <b>+45</b>。",
      "original": "45 法术强度",
      "mods": {
        "ap": 45
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1027",
      "name": "蓝水晶",
      "cost": 300,
      "icon": "assets/items/1027.png",
      "tier": "basic",
      "tags": [
        "mana"
      ],
      "stats": {
        "mp": 300
      },
      "desc": "装备后获得 法力 <b>+300</b>。",
      "original": "300 法力",
      "mods": {
        "mp": 300
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1028",
      "name": "红水晶",
      "cost": 400,
      "icon": "assets/items/1028.png",
      "tier": "basic",
      "tags": [
        "hp"
      ],
      "stats": {
        "hp": 150
      },
      "desc": "装备后获得 生命值 <b>+150</b>。",
      "original": "150 生命值",
      "mods": {
        "hp": 150
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1029",
      "name": "布甲",
      "cost": 300,
      "icon": "assets/items/1029.png",
      "tier": "basic",
      "tags": [
        "armor"
      ],
      "stats": {
        "armor": 15
      },
      "desc": "装备后获得 护甲 <b>+15</b>。",
      "original": "15 护甲",
      "mods": {
        "armor": 15
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1031",
      "name": "锁子甲",
      "cost": 800,
      "icon": "assets/items/1031.png",
      "tier": "epic",
      "tags": [
        "armor"
      ],
      "stats": {
        "armor": 40
      },
      "desc": "装备后获得 护甲 <b>+40</b>。",
      "original": "40 护甲",
      "mods": {
        "armor": 40
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1033",
      "name": "抗魔斗篷",
      "cost": 400,
      "icon": "assets/items/1033.png",
      "tier": "basic",
      "tags": [
        "mr"
      ],
      "stats": {
        "mr": 20
      },
      "desc": "装备后获得 魔法抗性 <b>+20</b>。",
      "original": "20 魔法抗性",
      "mods": {
        "mr": 20
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1036",
      "name": "长剑",
      "cost": 350,
      "icon": "assets/items/1036.png",
      "tier": "basic",
      "tags": [
        "ad",
        "lane"
      ],
      "stats": {
        "ad": 10
      },
      "desc": "装备后获得 攻击力 <b>+10</b>。",
      "original": "10 攻击力",
      "mods": {
        "ad": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1037",
      "name": "十字镐",
      "cost": 875,
      "icon": "assets/items/1037.png",
      "tier": "epic",
      "tags": [
        "ad"
      ],
      "stats": {
        "ad": 25
      },
      "desc": "装备后获得 攻击力 <b>+25</b>。",
      "original": "25 攻击力",
      "mods": {
        "ad": 25
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1038",
      "name": "暴风之剑",
      "cost": 1300,
      "icon": "assets/items/1038.png",
      "tier": "epic",
      "tags": [
        "ad"
      ],
      "stats": {
        "ad": 40
      },
      "desc": "装备后获得 攻击力 <b>+40</b>。",
      "original": "40 攻击力",
      "mods": {
        "ad": 40
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1040",
      "name": "黑曜石锋刃",
      "cost": 350,
      "icon": "assets/items/1040.png",
      "tier": "basic",
      "tags": [
        "lifesteal",
        "omnivamp",
        "jungle"
      ],
      "stats": {},
      "desc": "获得 <b>5%</b> 生命偷取；击杀野怪后回复 <b>20</b> 点生命值。",
      "original": "8% 对野怪的全能吸血 烙印： 对野怪造成伤害时会灼烧它们，在5秒里持续造成共 0魔法伤害 。 自动之途： 在使用5次【惩戒】后，会将这件装备 吞噬 ，并将你的【惩戒】升级为【攻击惩戒】，使其对野怪的伤害提升至 900 。 狩猎人： 击杀大型野怪会提供额外经验值。 取食于野： 在野区或河道时，每秒至多回复 0法力值 。(基于已损失法力值) 吞噬 这件装备时会永久提供它的所有效果并提升【惩戒】对野…",
      "mods": {
        "lifesteal": 5
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "烙印·自动之途"
    },
    {
      "id": "1042",
      "name": "短剑",
      "cost": 250,
      "icon": "assets/items/1042.png",
      "tier": "basic",
      "tags": [
        "as"
      ],
      "stats": {
        "asPct": 10
      },
      "desc": "装备后获得 攻击速度 <b>+10%</b>。",
      "original": "10% 攻击速度",
      "mods": {
        "asPct": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1043",
      "name": "反曲之弓",
      "cost": 700,
      "icon": "assets/items/1043.png",
      "tier": "epic",
      "tags": [
        "as",
        "onhit"
      ],
      "stats": {
        "asPct": 15
      },
      "desc": "普通攻击额外造成 <b>15</b> 点物理伤害。",
      "original": "15% 攻击速度 叮刺 攻击附带 15额外物理伤害 攻击特效 。",
      "mods": {
        "asPct": 15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "physical"
            }
          ]
        }
      ],
      "passiveName": "叮刺"
    },
    {
      "id": "1052",
      "name": "增幅典籍",
      "cost": 400,
      "icon": "assets/items/1052.png",
      "tier": "basic",
      "tags": [
        "ap"
      ],
      "stats": {
        "ap": 20
      },
      "desc": "装备后获得 法术强度 <b>+20</b>。",
      "original": "20 法术强度",
      "mods": {
        "ap": 20
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1053",
      "name": "吸血鬼节杖",
      "cost": 900,
      "icon": "assets/items/1053.png",
      "tier": "epic",
      "tags": [
        "ad",
        "lifesteal"
      ],
      "stats": {
        "ad": 15,
        "lifesteal": 7
      },
      "desc": "装备后获得 攻击力 <b>+15</b>，生命偷取 <b>+7%</b>。",
      "original": "15 攻击力 7% 生命偷取",
      "mods": {
        "ad": 15,
        "lifesteal": 7
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1054",
      "name": "多兰之盾",
      "cost": 450,
      "icon": "assets/items/1054.png",
      "tier": "basic",
      "tags": [
        "hp",
        "regen",
        "lane"
      ],
      "stats": {
        "hp": 110,
        "hpRegen": 4
      },
      "desc": "每 5 秒回复 <b>4</b> 点生命值；受到英雄攻击时减少 <b>5</b> 点伤害。",
      "original": "110 生命值 耐久专注 每5秒回复 4生命值 。 在承受来自英雄的伤害后，在8秒里回复 生命值 。 帮助之手 攻击对小兵造成 5额外物理伤害 。",
      "mods": {
        "hp": 110,
        "dmgReduce": 5
      },
      "triggers": [],
      "passiveName": "耐久专注·帮助之手"
    },
    {
      "id": "1055",
      "name": "多兰之刃",
      "cost": 450,
      "icon": "assets/items/1055.png",
      "tier": "basic",
      "tags": [
        "hp",
        "ad",
        "lifesteal",
        "omnivamp",
        "lane"
      ],
      "stats": {
        "hp": 80,
        "ad": 10,
        "omnivamp": 2.5
      },
      "desc": "装备后获得 生命值 <b>+80</b>，攻击力 <b>+10</b>，全能吸血 <b>+2.5%</b>。",
      "original": "10 攻击力 80 生命值 2.5% 全能吸血",
      "mods": {
        "hp": 80,
        "ad": 10,
        "omnivamp": 2.5
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1056",
      "name": "多兰之戒",
      "cost": 400,
      "icon": "assets/items/1056.png",
      "tier": "basic",
      "tags": [
        "hp",
        "lane",
        "mana",
        "ap"
      ],
      "stats": {
        "hp": 90,
        "ap": 18,
        "mpRegen": 5
      },
      "desc": "装备后获得 生命值 <b>+90</b>，法术强度 <b>+18</b>，每 5 秒回复 <b>5</b> 点法力。",
      "original": "18 法术强度 90 生命值 汲取 每秒回复 1法力值 ，在对一名敌方英雄造成伤害后，提升至每秒 2法力值 ，持续5秒。如果你不能获得法力值，则转而 治疗45% 此数值的生命值。 帮助之手 攻击会对小兵造成 5额外物理伤害 。",
      "mods": {
        "hp": 90,
        "ap": 18
      },
      "triggers": [],
      "passiveName": "汲取·帮助之手"
    },
    {
      "id": "1057",
      "name": "负极斗篷",
      "cost": 850,
      "icon": "assets/items/1057.png",
      "tier": "epic",
      "tags": [
        "mr"
      ],
      "stats": {
        "mr": 45
      },
      "desc": "装备后获得 魔法抗性 <b>+45</b>。",
      "original": "45 魔法抗性",
      "mods": {
        "mr": 45
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1058",
      "name": "无用大棒",
      "cost": 1200,
      "icon": "assets/items/1058.png",
      "tier": "epic",
      "tags": [
        "ap"
      ],
      "stats": {
        "ap": 65
      },
      "desc": "装备后获得 法术强度 <b>+65</b>。",
      "original": "65 法术强度",
      "mods": {
        "ap": 65
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1082",
      "name": "黑暗封印",
      "cost": 350,
      "icon": "assets/items/1082.png",
      "tier": "basic",
      "tags": [
        "hp",
        "ap",
        "lane"
      ],
      "stats": {
        "hp": 50,
        "ap": 15
      },
      "desc": "参与击杀后获得 <b>4</b> 点法术强度（至多 <b>20</b> 点）。",
      "original": "15 法术强度 50 生命值 荣耀 参与击杀 后提供 荣耀 层数，至多至10层。阵亡时损失5层 荣耀 。 每层 荣耀 提供 4法术强度 。",
      "mods": {
        "hp": 50,
        "ap": 15
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "turns": 99,
              "target": "self",
              "amount": 4
            }
          ]
        }
      ],
      "passiveName": "荣耀"
    },
    {
      "id": "1083",
      "name": "萃取",
      "cost": 450,
      "icon": "assets/items/1083.png",
      "tier": "basic",
      "tags": [
        "ad",
        "onhit",
        "lane"
      ],
      "stats": {
        "ad": 7
      },
      "desc": "击杀获得 <b>3</b> 金币；普通攻击额外造成 <b>3</b> 点物理伤害。",
      "original": "7 攻击力 收割 回复 3生命值 攻击特效 。 击杀小兵时提供 1金币 ，至多至 100 。达到上限时提供额外的 350金币 。",
      "mods": {
        "ad": 7,
        "goldPerKill": 3,
        "basicBonus": 3
      },
      "triggers": [],
      "passiveName": "收割"
    },
    {
      "id": "1086",
      "name": "多兰之弓",
      "cost": 400,
      "icon": "assets/items/1086.png",
      "tier": "basic",
      "tags": [
        "ad",
        "as",
        "omnivamp",
        "lane"
      ],
      "stats": {
        "ad": 7,
        "asPct": 15,
        "omnivamp": 1.5
      },
      "desc": "装备后获得 攻击力 <b>+7</b>，攻击速度 <b>+15%</b>，全能吸血 <b>+1.5%</b>。",
      "original": "7 攻击力 15% 攻击速度 1.5% 全能吸血",
      "mods": {
        "ad": 7,
        "asPct": 15,
        "omnivamp": 1.5
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1090",
      "name": "任务：上路",
      "cost": 0,
      "icon": "assets/items/1090.png",
      "tier": "basic",
      "tags": [
        "lane"
      ],
      "stats": {},
      "desc": "每回合获得 <b>1</b> 金币。",
      "original": "",
      "mods": {
        "goldPerRound": 1
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1091",
      "name": "任务：中路",
      "cost": 0,
      "icon": "assets/items/1091.png",
      "tier": "basic",
      "tags": [
        "lane"
      ],
      "stats": {},
      "desc": "每回合获得 <b>1</b> 金币。",
      "original": "",
      "mods": {
        "goldPerRound": 1
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1092",
      "name": "任务：下路",
      "cost": 0,
      "icon": "assets/items/1092.png",
      "tier": "basic",
      "tags": [
        "lane"
      ],
      "stats": {},
      "desc": "每回合获得 <b>1</b> 金币。",
      "original": "",
      "mods": {
        "goldPerRound": 1
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1093",
      "name": "任务：辅助",
      "cost": 0,
      "icon": "assets/items/1093.png",
      "tier": "basic",
      "tags": [
        "lane"
      ],
      "stats": {},
      "desc": "每回合获得 <b>1</b> 金币。",
      "original": "",
      "mods": {
        "goldPerRound": 1
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1094",
      "name": "任务：打野",
      "cost": 0,
      "icon": "assets/items/1094.png",
      "tier": "basic",
      "tags": [
        "lane"
      ],
      "stats": {},
      "desc": "每回合获得 <b>1</b> 金币。",
      "original": "",
      "mods": {
        "goldPerRound": 1
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "1101",
      "name": "焰爪猫幼崽",
      "cost": 450,
      "icon": "assets/items/1101.png",
      "tier": "basic",
      "tags": [
        "jungle"
      ],
      "stats": {},
      "desc": "获得 <b>50</b> 点生命值；击杀野怪后回复 <b>20</b> 点生命值。",
      "original": "灵兽同伴 召唤一个 焰爪猫 来协助你对抗野怪。 这个灵兽同伴会随着你狩猎野怪而成长，从而强化你的 惩戒 。在完全成长时，它会完成你的打野任务并且周期性地为你的下一个攻击或技能进行注魔，以对敌人造成灼烧和 减速 效果。击杀大型野怪后会让这个效果立刻就绪。",
      "mods": {
        "hp": 50
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "灵兽同伴"
    },
    {
      "id": "1102",
      "name": "风行狐幼体",
      "cost": 450,
      "icon": "assets/items/1102.png",
      "tier": "basic",
      "tags": [
        "jungle"
      ],
      "stats": {},
      "desc": "获得 <b>50</b> 点生命值；击杀野怪后回复 <b>20</b> 点生命值。",
      "original": "灵兽同伴 召唤一个 风行狐 来协助你对抗野怪。 这个灵兽同伴会随着你狩猎野怪而成长，从而强化你的 惩戒 。在完全成长时，它会完成你的打野任务并且在进入草丛的同时提供 移动速度 ，移动速度的数额会在击杀大型野怪后提升。",
      "mods": {
        "hp": 50
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "灵兽同伴"
    },
    {
      "id": "1103",
      "name": "踏苔蜥幼苗",
      "cost": 450,
      "icon": "assets/items/1103.png",
      "tier": "basic",
      "tags": [
        "jungle"
      ],
      "stats": {},
      "desc": "获得 <b>50</b> 点生命值；击杀野怪后回复 <b>20</b> 点生命值。",
      "original": "灵兽同伴 召唤一个 踏苔蜥 来协助你对抗野怪。 这个灵兽同伴会随着你狩猎野怪而成长，从而强化你的 惩戒 。在完全成长时，它会完成你的打野任务并且在脱离战斗时和击杀野怪后提供一个护盾。",
      "mods": {
        "hp": 50
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "灵兽同伴"
    },
    {
      "id": "1105",
      "name": "踏苔蜥幼苗",
      "cost": 450,
      "icon": "assets/items/1105.png",
      "tier": "basic",
      "tags": [
        "jungle"
      ],
      "stats": {},
      "desc": "获得 <b>50</b> 点生命值；击杀野怪后回复 <b>20</b> 点生命值。",
      "original": "灵兽同伴 召唤一个 踏苔蜥 来协助你对抗野怪。 这个灵兽同伴会随着你狩猎野怪而成长，从而强化你的 惩戒 。在完全成长时，它会完成你的打野任务并且在脱离战斗时和击杀野怪后提供一个护盾。",
      "mods": {
        "hp": 50
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "灵兽同伴"
    },
    {
      "id": "1106",
      "name": "风行狐幼体",
      "cost": 450,
      "icon": "assets/items/1106.png",
      "tier": "basic",
      "tags": [
        "jungle"
      ],
      "stats": {},
      "desc": "获得 <b>50</b> 点生命值；击杀野怪后回复 <b>20</b> 点生命值。",
      "original": "灵兽同伴 召唤一个 风行狐 来协助你对抗野怪。 这个灵兽同伴会随着你狩猎野怪而成长，从而强化你的 惩戒 。在完全成长时，它会完成你的打野任务并且在进入草丛的同时提供 移动速度 ，移动速度的数额会在击杀大型野怪后提升。",
      "mods": {
        "hp": 50
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "灵兽同伴"
    },
    {
      "id": "1107",
      "name": "焰爪猫幼崽",
      "cost": 450,
      "icon": "assets/items/1107.png",
      "tier": "basic",
      "tags": [
        "jungle"
      ],
      "stats": {},
      "desc": "获得 <b>50</b> 点生命值；击杀野怪后回复 <b>20</b> 点生命值。",
      "original": "灵兽同伴 召唤一个 焰爪猫 来协助你对抗野怪。 这个灵兽同伴会随着你狩猎野怪而成长，从而强化你的 惩戒 。在完全成长时，它会完成你的打野任务并且周期性地为你的下一个攻击或技能进行注魔，以对敌人造成灼烧和 减速 效果。击杀大型野怪后会让这个效果立刻就绪。",
      "mods": {
        "hp": 50
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "灵兽同伴"
    },
    {
      "id": "1120",
      "name": "多兰之盔",
      "cost": 450,
      "icon": "assets/items/1120.png",
      "tier": "basic",
      "tags": [
        "hp",
        "mr",
        "armor",
        "lane"
      ],
      "stats": {
        "hp": 150,
        "armor": 8,
        "mr": 8
      },
      "desc": "装备后获得 生命值 <b>+150</b>，护甲 <b>+8</b>，魔法抗性 <b>+8</b>。",
      "original": "150 生命值 8 护甲 8 魔法抗性 帮助之手 攻击会对小兵造成 5额外物理伤害 。",
      "mods": {
        "hp": 150,
        "armor": 8,
        "mr": 8
      },
      "triggers": [],
      "passiveName": "帮助之手"
    },
    {
      "id": "2003",
      "name": "生命药水",
      "cost": 50,
      "icon": "assets/items/2003.png",
      "tier": "basic",
      "tags": [
        "regen",
        "consumable",
        "lane",
        "jungle"
      ],
      "stats": {},
      "desc": "战斗开始时回复 <b>120</b> 点生命值。",
      "original": "消耗 在15秒里持续回复共 120生命值 。",
      "mods": {},
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 120,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": ""
    },
    {
      "id": "2019",
      "name": "钢铁印章",
      "cost": 1100,
      "icon": "assets/items/2019.png",
      "tier": "epic",
      "tags": [
        "armor",
        "ad"
      ],
      "stats": {
        "ad": 15,
        "armor": 30
      },
      "desc": "装备后获得 攻击力 <b>+15</b>，护甲 <b>+30</b>。",
      "original": "15 攻击力 30 护甲",
      "mods": {
        "ad": 15,
        "armor": 30
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2020",
      "name": "残暴之力",
      "cost": 1337,
      "icon": "assets/items/2020.png",
      "tier": "epic",
      "tags": [
        "ad",
        "haste",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 25,
        "haste": 10,
        "lethality": 5
      },
      "desc": "装备后获得 攻击力 <b>+25</b>，技能急速 <b>+10</b>，穿甲 <b>+5</b>。",
      "original": "25 攻击力 10 技能急速 5 穿甲",
      "mods": {
        "ad": 25,
        "haste": 10,
        "lethality": 5
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2021",
      "name": "掘道钻头",
      "cost": 1150,
      "icon": "assets/items/2021.png",
      "tier": "epic",
      "tags": [
        "hp",
        "ad"
      ],
      "stats": {
        "hp": 250,
        "ad": 15
      },
      "desc": "装备后获得 生命值 <b>+250</b>，攻击力 <b>+15</b>。",
      "original": "15 攻击力 250 生命值",
      "mods": {
        "hp": 250,
        "ad": 15
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2022",
      "name": "荧尘",
      "cost": 250,
      "icon": "assets/items/2022.png",
      "tier": "basic",
      "tags": [
        "haste"
      ],
      "stats": {
        "haste": 5
      },
      "desc": "装备后获得 技能急速 <b>+5</b>。",
      "original": "5 技能急速",
      "mods": {
        "haste": 5
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2031",
      "name": "复用型药水",
      "cost": 150,
      "icon": "assets/items/2031.png",
      "tier": "basic",
      "tags": [
        "regen",
        "consumable",
        "active",
        "lane",
        "jungle"
      ],
      "stats": {},
      "desc": "战斗开始时回复 <b>100</b> 点生命值。",
      "original": "主动 (2层) 在12秒里持续回复共 100生命值 。 在访问商店时重新补满层数。",
      "mods": {},
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 100,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": ""
    },
    {
      "id": "2049",
      "name": "守护者护符",
      "cost": 500,
      "icon": "assets/items/2049.png",
      "tier": "epic",
      "tags": [
        "ap",
        "mana",
        "haste",
        "lane"
      ],
      "stats": {
        "ap": 20,
        "haste": 20,
        "mpRegen": 10,
        "healPower": 15,
        "shieldPower": 15
      },
      "desc": "装备后获得 法术强度 <b>+20</b>，技能急速 <b>+20</b>，治疗和护盾强度 <b>+15%</b>，每 5 秒回复 <b>10</b> 点法力。",
      "original": "15% 治疗和护盾强度 20 法术强度 20 技能急速 复原力 每5秒回复 10法力值 。如果你不能获得法力值，则转而回复 3生命值 。",
      "mods": {
        "ap": 20,
        "haste": 20,
        "healPower": 0.15,
        "shieldPower": 0.15
      },
      "triggers": [],
      "passiveName": "复原力"
    },
    {
      "id": "2050",
      "name": "守护者法衣",
      "cost": 500,
      "icon": "assets/items/2050.png",
      "tier": "epic",
      "tags": [
        "hp",
        "ap",
        "haste",
        "lane"
      ],
      "stats": {
        "hp": 300,
        "ap": 35,
        "haste": 15
      },
      "desc": "装备后获得 生命值 <b>+300</b>，法术强度 <b>+35</b>，技能急速 <b>+15</b>。",
      "original": "300 生命值 35 法术强度 15 技能急速",
      "mods": {
        "hp": 300,
        "ap": 35,
        "haste": 15
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2051",
      "name": "守护者号角",
      "cost": 950,
      "icon": "assets/items/2051.png",
      "tier": "epic",
      "tags": [
        "hp",
        "regen",
        "lane"
      ],
      "stats": {
        "hp": 150,
        "hpRegen": 20
      },
      "desc": "受到英雄攻击时减少 <b>8</b> 点伤害；每 5 秒回复 <b>20</b> 点生命值。",
      "original": "150 生命值 复原力： 每5秒回复 20生命值 。 不屈不挠： 格挡来自英雄的攻击和技能的15伤害(对抗持续伤害技能时的效能为25%)。",
      "mods": {
        "hp": 150,
        "dmgReduce": 8
      },
      "triggers": [],
      "passiveName": "复原力·不屈不挠"
    },
    {
      "id": "2055",
      "name": "控制守卫",
      "cost": 75,
      "icon": "assets/items/2055.png",
      "tier": "basic",
      "tags": [
        "consumable",
        "lane",
        "stealth",
        "vision"
      ],
      "stats": {},
      "desc": "战斗开始时获得 <b>30</b> 点护盾。",
      "original": "消耗 放置一个控制守卫，它可以提供视野并显形敌方的侦察守卫、陷阱和 伪装 状态的敌人。",
      "mods": {
        "startShield": 30
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2065",
      "name": "舒瑞娅的战歌",
      "cost": 2200,
      "icon": "assets/items/2065.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana",
        "active",
        "haste",
        "ms"
      ],
      "stats": {
        "ap": 50,
        "haste": 15,
        "ms": 13,
        "mpRegen": 12
      },
      "desc": "战斗开始时，你和友军获得 <b>10</b> 点移动速度和 <b>10%</b> 攻击速度，持续 1 回合。",
      "original": "50 法术强度 15 技能急速 4% 移动速度 125% 基础法力回复 鼓舞演讲 为附近友军们提供持续4秒的 30%移动速度 。",
      "mods": {
        "ap": 50,
        "haste": 15,
        "ms": 23
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "turns": 1,
              "target": "allAllies",
              "amount": 10
            }
          ]
        }
      ],
      "passiveName": "鼓舞演讲"
    },
    {
      "id": "2138",
      "name": "钢铁合剂",
      "cost": 500,
      "icon": "assets/items/2138.png",
      "tier": "epic",
      "tags": [
        "hp",
        "consumable",
        "ms",
        "tenacity"
      ],
      "stats": {},
      "desc": "战斗开始时获得 <b>150</b> 点生命值和 <b>15</b> 点移动速度，持续 1 场战斗。",
      "original": "消耗 获得 300生命值 ，25%韧性，并提升体型，持续3分钟。在合剂生效期间，你会在身后留下一条道路，友方英雄在这条道路上会 提升15%移动速度 。",
      "mods": {
        "hp": 150,
        "ms": 15
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2139",
      "name": "巫术合剂",
      "cost": 500,
      "icon": "assets/items/2139.png",
      "tier": "epic",
      "tags": [
        "consumable",
        "mana",
        "ap"
      ],
      "stats": {},
      "desc": "获得 <b>25</b> 点法术强度；每 <b>3</b> 次普通攻击额外造成 <b>25</b> 点真实伤害。",
      "original": "消耗 获得 50法术强度 和 15%法力回复 ，持续3分钟。在合剂生效期间，对英雄或防御塔造成伤害时会造成 25额外真实伤害 (对英雄的冷却为5秒)。",
      "mods": {
        "ap": 25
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
              "dmgType": "true"
            }
          ]
        }
      ],
      "passiveName": ""
    },
    {
      "id": "2140",
      "name": "愤怒合剂",
      "cost": 500,
      "icon": "assets/items/2140.png",
      "tier": "epic",
      "tags": [
        "consumable",
        "ad",
        "lifesteal",
        "omnivamp"
      ],
      "stats": {},
      "desc": "获得 <b>15</b> 点攻击力和 <b>8%</b> 生命偷取。",
      "original": "消耗 获得 30攻击力 和 12%物理吸血 (对英雄)，持续3分钟。",
      "mods": {
        "ad": 15,
        "lifesteal": 8
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2141",
      "name": "帽子饮品",
      "cost": 300,
      "icon": "assets/items/2141.png",
      "tier": "basic",
      "tags": [
        "ad",
        "consumable"
      ],
      "stats": {},
      "desc": "获得 <b>20</b> 点法术强度和 <b>12</b> 点攻击力。",
      "original": "帮助你出人头地。 主动 - 消耗： 这个饮品什么也不做。",
      "mods": {
        "ap": 20,
        "ad": 12
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2142",
      "name": "威能饮品",
      "cost": 500,
      "icon": "assets/items/2142.png",
      "tier": "epic",
      "tags": [
        "ap",
        "consumable"
      ],
      "stats": {},
      "desc": "战斗开始时获得 <b>20</b> 点法术强度和 <b>12</b> 点攻击力，持续 1 场战斗。",
      "original": "饮品不会自我叠加，但你可以同时激活多个不同的饮品。 主动 - 消耗： 在战斗开始时自动激活。饮用以在下一个回合获得 30 + 10%额外法术强度 或 18 + 10%额外攻击力 。 原料是100%真樱桃。警告：可能会导致饮用者造成成吨的伤害。",
      "mods": {
        "ap": 20,
        "ad": 12
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2143",
      "name": "活力饮品",
      "cost": 500,
      "icon": "assets/items/2143.png",
      "tier": "epic",
      "tags": [
        "hp",
        "consumable"
      ],
      "stats": {},
      "desc": "战斗开始时获得 <b>150</b> 点生命值，持续 1 场战斗。",
      "original": "饮品不会自我叠加，但你可以同时激活多个不同的饮品。 主动 - 消耗： 在战斗开始时自动激活。饮用以在下一个回合获得 300 + 10%生命值 。 事实证明，我们专门配制的蔬菜调制饮品可以硬化您的皮肤，甚至能抵御最强烈的攻击！",
      "mods": {
        "hp": 150
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2144",
      "name": "急速饮品",
      "cost": 500,
      "icon": "assets/items/2144.png",
      "tier": "epic",
      "tags": [
        "consumable",
        "haste"
      ],
      "stats": {},
      "desc": "战斗开始时获得 <b>10</b> 点技能急速，持续 1 场战斗。",
      "original": "饮品不会自我叠加，但你可以同时激活多个不同的饮品。 主动 - 消耗： 在战斗开始时自动激活。饮用以在下一个回合获得 20 + 15%技能急速 。 适合那些需要快速行动的人。用闪电制成。真正的闪电！",
      "mods": {
        "haste": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2147",
      "name": "强化符文等级",
      "cost": 1250,
      "icon": "assets/items/2147.png",
      "tier": "epic",
      "tags": [
        "consumable"
      ],
      "stats": {},
      "desc": "获得 <b>1</b> 个额外强化符文。",
      "original": "主动 - 消耗： 获得1强化符文等级。 挺不错。",
      "mods": {
        "extraAugment": 1
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2161",
      "name": "班德尔威能饮品",
      "cost": 1000,
      "icon": "assets/items/2161.png",
      "tier": "epic",
      "tags": [
        "ap",
        "consumable"
      ],
      "stats": {},
      "desc": "获得 <b>30</b> 点法术强度和 <b>18</b> 点攻击力。",
      "original": "饮用以永久获得 20 + 3%额外法术强度 或 12 + 3%额外攻击力 。以及一顶帽子！ 原料是100%真樱桃。警告：可能导致饮用者造成成吨的伤害。",
      "mods": {
        "ap": 30,
        "ad": 18
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2162",
      "name": "班德尔活力饮品",
      "cost": 1000,
      "icon": "assets/items/2162.png",
      "tier": "epic",
      "tags": [
        "hp",
        "consumable"
      ],
      "stats": {},
      "desc": "获得 <b>200</b> 点生命值。",
      "original": "饮用以永久获得 200 + 3%生命值 。以及一顶帽子！ 事实证明，我们专门配制的蔬菜调制饮品可以硬化您的皮肤，甚至能抵御最强烈的攻击！",
      "mods": {
        "hp": 200
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2163",
      "name": "班德尔急速饮品",
      "cost": 1000,
      "icon": "assets/items/2163.png",
      "tier": "epic",
      "tags": [
        "consumable",
        "haste"
      ],
      "stats": {},
      "desc": "获得 <b>10</b> 点技能急速。",
      "original": "饮用以永久获得 10 + 5%技能急速 。以及一顶帽子！ 适合那些需要快速行动的人。用闪电制成。真正的闪电！",
      "mods": {
        "haste": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "2420",
      "name": "探索者的护臂",
      "cost": 1600,
      "icon": "assets/items/2420.png",
      "tier": "epic",
      "tags": [
        "armor",
        "ap",
        "active"
      ],
      "stats": {
        "ap": 40,
        "armor": 25
      },
      "desc": "生命值低于 <b>30%</b> 时获得 <b>120</b> 点护盾（每场战斗一次）。",
      "original": "40 法术强度 25 护甲 时间停止 (单次使用) 进入 凝滞 状态2.5秒。",
      "mods": {
        "ap": 40,
        "armor": 25
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "lowHp": 0.3,
            "once": true
          },
          "effects": [
            {
              "type": "shield",
              "amount": 120,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "时间停止"
    },
    {
      "id": "2421",
      "name": "碎裂的护臂",
      "cost": 1600,
      "icon": "assets/items/2421.png",
      "tier": "epic",
      "tags": [
        "ap",
        "armor"
      ],
      "stats": {
        "ap": 40,
        "armor": 25
      },
      "desc": "获得 <b>25</b> 点护甲。",
      "original": "40 法术强度 25 护甲 支离破碎的时间 【护臂】目前是破碎状态，但仍然可以用于升级。 在打破一个【护臂】后，商店主人就只会卖给你 碎裂的护臂 了。",
      "mods": {
        "ap": 40,
        "armor": 25
      },
      "triggers": [],
      "passiveName": "支离破碎的时间"
    },
    {
      "id": "2501",
      "name": "霸王血铠",
      "cost": 3300,
      "icon": "assets/items/2501.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad"
      ],
      "stats": {
        "hp": 550,
        "ad": 40
      },
      "desc": "获得 <b>30</b> 点额外攻击力；生命值低于 <b>50%</b> 时，再获得 <b>25</b> 点攻击力。",
      "original": "40 攻击力 550 生命值 专横 获得相当于你2.5% 额外生命值 的 攻击力 。 报复 获得基于你的百分比已损失生命值的10% 攻击力 提升。",
      "mods": {
        "hp": 550,
        "ad": 70
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "lowHp": 0.5
          },
          "effects": [
            {
              "type": "buff",
              "stat": "ad",
              "turns": 2,
              "target": "self",
              "amount": 25
            }
          ]
        }
      ],
      "passiveName": "专横·报复"
    },
    {
      "id": "2502",
      "name": "无终恨意",
      "cost": 2800,
      "icon": "assets/items/2502.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "armor",
        "haste"
      ],
      "stats": {
        "hp": 400,
        "armor": 50,
        "haste": 15
      },
      "desc": "战斗中每 <b>2</b> 回合，对敌方全体造成 <b>40</b> 点魔法伤害，并回复 <b>20</b> 点生命值。",
      "original": "400 生命值 50 护甲 15 技能急速 苦楚 在与英雄的战斗状态下，每4秒对附近的敌方英雄们造成 魔法伤害 ，并治疗自身 相当于250%已造成伤害的生命值 。",
      "mods": {
        "hp": 400,
        "armor": 50,
        "haste": 15
      },
      "triggers": [
        {
          "on": "turnEnd",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "damage",
              "amount": 40,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "苦楚"
    },
    {
      "id": "2503",
      "name": "黯炎火炬",
      "cost": 2800,
      "icon": "assets/items/2503.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "mp": 600,
        "ap": 80,
        "haste": 20
      },
      "desc": "获得 <b>20</b> 点额外法术强度；伤害型技能会施加 <b>1</b> 层灼烧。",
      "original": "80 法术强度 600 法力 20 技能急速 邪焰 伤害型技能造成 额外魔法伤害 ，持续3秒。 黯炎 被你的 邪焰 影响的每个敌方英雄、史诗级野怪和大型野怪都会为你提供 4%法术强度 。",
      "mods": {
        "mp": 600,
        "ap": 100,
        "haste": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "邪焰·黯炎"
    },
    {
      "id": "2504",
      "name": "败魔",
      "cost": 2900,
      "icon": "assets/items/2504.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "regen"
      ],
      "stats": {
        "hp": 400,
        "mr": 80,
        "hpRegen": 10
      },
      "desc": "战斗开始时获得 <b>150</b> 点护盾；每回合开始时再获得 <b>80</b> 点护盾。",
      "original": "400 生命值 80 魔法抗性 100% 基础生命回复 法师之祸 如果连续15秒没有受到魔法伤害，获得 魔法护盾 。",
      "mods": {
        "hp": 400,
        "mr": 80,
        "startShield": 150
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {},
          "effects": [
            {
              "type": "shield",
              "amount": 80,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "法师之祸"
    },
    {
      "id": "2508",
      "name": "命定灰烬",
      "cost": 900,
      "icon": "assets/items/2508.png",
      "tier": "epic",
      "tags": [
        "ap"
      ],
      "stats": {
        "ap": 30
      },
      "desc": "伤害型技能施加 <b>1</b> 层灼烧，持续 <b>3</b> 回合。",
      "original": "30 法术强度 激燃 伤害型技能在3秒里持续造成 15额外魔法伤害 。 对野怪造成额外的 45魔法伤害 。",
      "mods": {
        "ap": 30
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "激燃"
    },
    {
      "id": "2510",
      "name": "黄昏与黎明",
      "cost": 3100,
      "icon": "assets/items/2510.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "as",
        "ap",
        "onhit",
        "haste"
      ],
      "stats": {
        "hp": 300,
        "ap": 60,
        "asPct": 20,
        "haste": 20
      },
      "desc": "施放技能后，你的下一次普通攻击额外造成 <b>45</b> 点魔法伤害并回复 <b>30</b> 点生命值。",
      "original": "300 生命值 60 法术强度 20 技能急速 20% 攻击速度 咒刃 施放技能后，你的下一次攻击会造成 0额外魔法伤害 并 治疗你自身0 攻击特效 然后将 攻击特效 施加额外的一次。",
      "mods": {
        "hp": 300,
        "ap": 60,
        "asPct": 20,
        "haste": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "damage",
              "amount": 45,
              "dmgType": "magic"
            },
            {
              "type": "heal",
              "amount": 30,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "咒刃"
    },
    {
      "id": "2512",
      "name": "猎魔人弩箭",
      "cost": 2650,
      "icon": "assets/items/2512.png",
      "tier": "legendary",
      "tags": [
        "crit",
        "as",
        "ms",
        "haste"
      ],
      "stats": {
        "asPct": 45,
        "crit": 25,
        "ms": 13
      },
      "desc": "施放终极技能后，获得 <b>50%</b> 攻击速度和 <b>25%</b> 暴击几率，持续 1 回合。",
      "original": "45% 攻击速度 25% 暴击几率 4% 移动速度 守夜 获得30终极技能急速。 开战弹幕 在施放你的终极技能后，你的下3次攻击获得 50%攻击速度 并且必定产生暴击，造成你的80%常规暴击伤害，持续8秒。如果一次攻击本应暴击，则此攻击转而造成 15%额外真实伤害 。",
      "mods": {
        "asPct": 45,
        "crit": 25,
        "ms": 13
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "ultimate"
          },
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "turns": 1,
              "target": "self",
              "amount": 50
            },
            {
              "type": "buff",
              "stat": "crit",
              "turns": 1,
              "target": "self",
              "amount": 25
            }
          ]
        }
      ],
      "passiveName": "守夜·开战弹幕"
    },
    {
      "id": "2517",
      "name": "无穷饥渴",
      "cost": 3100,
      "icon": "assets/items/2517.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "lifesteal",
        "omnivamp",
        "tenacity",
        "haste"
      ],
      "stats": {
        "ad": 65,
        "omnivamp": 5
      },
      "desc": "获得 <b>10%</b> 额外全能吸血；参与击杀后获得 <b>10</b> 点攻击力。",
      "original": "65 攻击力 5% 全能吸血 20% 韧性 饥馑 获得技能急速，基于你的额外攻击力。 盛宴 如果一名在近期曾被你造成过伤害的英雄阵亡，则获得持续适中时长的全能吸血。",
      "mods": {
        "ad": 65,
        "omnivamp": 15
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "buff",
              "stat": "ad",
              "turns": 99,
              "target": "self",
              "amount": 10
            }
          ]
        }
      ],
      "passiveName": "饥馑·盛宴"
    },
    {
      "id": "2520",
      "name": "破垒者",
      "cost": 3000,
      "icon": "assets/items/2520.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "armorpen",
        "haste",
        "lethality"
      ],
      "stats": {
        "ad": 55,
        "haste": 15,
        "lethality": 18
      },
      "desc": "对英雄造成技能伤害时，额外造成 <b>30</b> 点真实伤害（每 <b>2</b> 次伤害触发一次）。",
      "original": "55 攻击力 18 穿甲 15 技能急速 成型炸药 (0秒) 对一个英雄或史诗级野怪造成技能伤害时，会造成额外的 0真实伤害 。 破坏 参与击杀一个在3秒内被你造成过伤害的英雄后，提供持续25000秒的【蓄意破坏】。在你拥有【蓄意破坏】时，你对史诗级野怪或防御塔的下一次攻击会在3秒里持续造成额外 0真实伤害 。",
      "mods": {
        "ad": 55,
        "haste": 15,
        "lethality": 18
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
              "amount": 30,
              "dmgType": "true"
            }
          ]
        }
      ],
      "passiveName": "成型炸药·破坏"
    },
    {
      "id": "2522",
      "name": "实现器",
      "cost": 2800,
      "icon": "assets/items/2522.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "mp": 300,
        "ap": 90,
        "haste": 10
      },
      "desc": "战斗开始时获得 <b>150</b> 点额外法力；你造成的伤害提高 <b>10%</b>。",
      "original": "90 法术强度 300 法力 10 技能急速 法力成真 (0秒) 在8秒的持续期间里，你的法力值获得强化。在强化状态下，你的技能花费100%额外法力值，你获得额外的0技能伤害、护盾值、治疗效果，并且你的基础技能的冷却时间转速加快30%。",
      "mods": {
        "mp": 450,
        "ap": 90,
        "haste": 10,
        "dmgAmp": 0.1
      },
      "triggers": [],
      "passiveName": "法力成真"
    },
    {
      "id": "2523",
      "name": "海克斯镜片 C44",
      "cost": 2800,
      "icon": "assets/items/2523.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "crit"
      ],
      "stats": {
        "ad": 55,
        "crit": 25
      },
      "desc": "获得 <b>60</b> 点攻击距离；你造成的伤害提高 <b>8%</b>。",
      "original": "55 攻击力 25% 暴击几率 高倍望远镜 攻击造成至多10%额外伤害，基于敌人离你有多远 (在500码时达到最大伤害)。 奥术瞄准 当一个你在3秒内造成过伤害的英雄阵亡时，你获得持续8秒的100额外攻击距离。",
      "mods": {
        "ad": 55,
        "crit": 25,
        "range": 60,
        "dmgAmp": 0.08
      },
      "triggers": [],
      "passiveName": "高倍望远镜·奥术瞄准"
    },
    {
      "id": "2524",
      "name": "班德尔音管",
      "cost": 2300,
      "icon": "assets/items/2524.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "armor",
        "as",
        "ms",
        "haste"
      ],
      "stats": {
        "hp": 200,
        "armor": 20,
        "mr": 20,
        "haste": 15
      },
      "desc": "打出控制牌时，你和友军获得 <b>15%</b> 攻击速度，持续 1 回合；获得 <b>10</b> 点移动速度。",
      "original": "200 生命值 15 技能急速 20 护甲 20 魔法抗性 嘹亮旋律 减速 或 定身 一个敌方英雄时会提供一个持续0秒的【嘹亮旋律】。【嘹亮旋律】会为你提供 20移动速度 。当你拥有【嘹亮旋律】时，附近的友军，包括你自己，获得 0攻击速度 。",
      "mods": {
        "hp": 200,
        "armor": 20,
        "mr": 20,
        "haste": 15,
        "ms": 10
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
              "stat": "asPct",
              "turns": 1,
              "target": "allAllies",
              "amount": 15
            }
          ]
        }
      ],
      "passiveName": "嘹亮旋律"
    },
    {
      "id": "2525",
      "name": "原生质护带",
      "cost": 2600,
      "icon": "assets/items/2525.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ms",
        "tenacity",
        "haste"
      ],
      "stats": {
        "hp": 600,
        "haste": 20
      },
      "desc": "生命值首次低于 <b>30%</b> 时，获得 <b>180</b> 点护盾并回复 <b>80</b> 点生命值。",
      "original": "600 生命值 20 技能急速 救主灵刃 (0秒) 在受到将使你的生命值跌到30%以下的伤害时，获得持续5秒的 0最大生命值 ，然后在此期间持续治疗 0生命值 。在回复生命值状态下，你获得15%体型增长、10%移动速度、以及25%韧性。",
      "mods": {
        "hp": 600,
        "haste": 20,
        "startShield": 80
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "lowHp": 0.3,
            "once": true
          },
          "effects": [
            {
              "type": "shield",
              "amount": 180,
              "target": "self"
            },
            {
              "type": "heal",
              "amount": 80,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "救主灵刃"
    },
    {
      "id": "2526",
      "name": "耳语头环",
      "cost": 2250,
      "icon": "assets/items/2526.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mana"
      ],
      "stats": {
        "hp": 200,
        "mp": 300,
        "mpRegen": 8,
        "healPower": 8,
        "shieldPower": 8
      },
      "desc": "获得 <b>15%</b> 额外治疗和护盾强度与 <b>150</b> 点额外法力。",
      "original": "200 生命值 8% 治疗和护盾强度 75% 基础法力回复 300 法力 和谐 获得0%治疗和护盾强度。 法力流 (8秒，最大5层) 技能在命中时会提供 4最大法力值 (对英雄时翻倍)。 在 360最大法力值 时转变为 歌之权冠 。",
      "mods": {
        "hp": 200,
        "mp": 450,
        "healPower": 0.22999999999999998,
        "shieldPower": 0.22999999999999998
      },
      "triggers": [],
      "passiveName": "和谐·法力流"
    },
    {
      "id": "3003",
      "name": "大天使之杖",
      "cost": 2900,
      "icon": "assets/items/3003.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "mp": 600,
        "ap": 70,
        "haste": 25
      },
      "desc": "获得 <b>150</b> 点额外法力和 <b>30</b> 点额外法术强度（法力流成长）。",
      "original": "70 法术强度 600 法力 25 技能急速 敬畏 获得相当于 1%额外法力值 的法术强度。 法力流 (8秒，最大5层充能) 技能在命中时提供 5最大法力值 (对英雄时翻倍)。 在 360最大法力值 时转变为 炽天使之拥 。",
      "mods": {
        "mp": 750,
        "ap": 100,
        "haste": 25
      },
      "triggers": [],
      "passiveName": "敬畏·法力流"
    },
    {
      "id": "3004",
      "name": "魔宗",
      "cost": 2900,
      "icon": "assets/items/3004.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "mana",
        "haste",
        "onhit"
      ],
      "stats": {
        "mp": 500,
        "ad": 35,
        "haste": 15
      },
      "desc": "获得 <b>25</b> 点额外攻击力；普通攻击额外造成 <b>15</b> 点物理伤害。",
      "original": "35 攻击力 500 法力 15 技能急速 敬畏 获得 0额外攻击力 。 法力流 (8秒，最大4层) 普攻和技能在命中时会提供 3最大法力值 (对英雄时翻倍)。 在 360最大法力值 时转变为 魔切 。",
      "mods": {
        "mp": 500,
        "ad": 60,
        "haste": 15,
        "basicBonus": 15
      },
      "triggers": [],
      "passiveName": "敬畏·法力流"
    },
    {
      "id": "3005",
      "name": "鬼蟹",
      "cost": 1000,
      "icon": "assets/items/3005.png",
      "tier": "boots",
      "tags": [
        "boots",
        "ms"
      ],
      "stats": {
        "ms": 45
      },
      "desc": "获得 <b>65</b> 点移动速度。",
      "original": "45 移动速度 墙体行走 (0秒) 获得持续6秒的穿越墙体能力。在墙体内时，获得 125移动速度 。施放一个技能或进行攻击将结束这个效果.",
      "mods": {
        "ms": 65
      },
      "triggers": [],
      "passiveName": "墙体行走"
    },
    {
      "id": "3006",
      "name": "狂战士胫甲",
      "cost": 1100,
      "icon": "assets/items/3006.png",
      "tier": "boots",
      "tags": [
        "as",
        "boots",
        "ms"
      ],
      "stats": {
        "asPct": 30,
        "ms": 45
      },
      "desc": "获得 <b>45</b> 点移动速度和 <b>30%</b> 攻击速度。",
      "original": "30% 攻击速度 45 移动速度",
      "mods": {
        "asPct": 30,
        "ms": 45
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3008",
      "name": "暴食胫甲",
      "cost": 1100,
      "icon": "assets/items/3008.png",
      "tier": "boots",
      "tags": [
        "lifesteal",
        "omnivamp",
        "boots",
        "ms"
      ],
      "stats": {
        "omnivamp": 4,
        "ms": 45
      },
      "desc": "获得 <b>45</b> 点移动速度和 <b>4%</b> 全能吸血。",
      "original": "45 移动速度 4% 全能吸血 杀戮 参与击杀英雄后获得0.6%全能吸血，可叠加至多10次。",
      "mods": {
        "omnivamp": 4,
        "ms": 45
      },
      "triggers": [],
      "passiveName": "杀戮"
    },
    {
      "id": "3009",
      "name": "轻灵之靴",
      "cost": 1000,
      "icon": "assets/items/3009.png",
      "tier": "boots",
      "tags": [
        "boots",
        "ms"
      ],
      "stats": {
        "ms": 55
      },
      "desc": "获得 <b>55</b> 点移动速度。",
      "original": "55 移动速度 迅捷步 将 减速 效果的效能降低25%。",
      "mods": {
        "ms": 55
      },
      "triggers": [],
      "passiveName": "迅捷步"
    },
    {
      "id": "3020",
      "name": "法师之靴",
      "cost": 1100,
      "icon": "assets/items/3020.png",
      "tier": "boots",
      "tags": [
        "boots",
        "magicpen",
        "ms"
      ],
      "stats": {
        "ms": 45,
        "magicPenPct": 12
      },
      "desc": "获得 <b>45</b> 点移动速度和 <b>12%</b> 法术穿透。",
      "original": "12 法术穿透 45 移动速度",
      "mods": {
        "ms": 45,
        "magicPenPct": 0.12
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3024",
      "name": "冰川圆盾",
      "cost": 900,
      "icon": "assets/items/3024.png",
      "tier": "epic",
      "tags": [
        "armor",
        "mana",
        "haste"
      ],
      "stats": {
        "mp": 300,
        "armor": 25,
        "haste": 10
      },
      "desc": "装备后获得 法力 <b>+300</b>，护甲 <b>+25</b>，技能急速 <b>+10</b>。",
      "original": "25 护甲 300 法力 10 技能急速",
      "mods": {
        "mp": 300,
        "armor": 25,
        "haste": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3026",
      "name": "守护天使",
      "cost": 3200,
      "icon": "assets/items/3026.png",
      "tier": "legendary",
      "tags": [
        "armor",
        "ad"
      ],
      "stats": {
        "ad": 55,
        "armor": 45
      },
      "desc": "受到致命伤害时，原地复活并回复 <b>50%</b> 生命值（每场战斗一次）。",
      "original": "55 攻击力 45 护甲 重生 你的英雄在受到致命伤害时，会在 凝滞 4秒后原地复活，恢复 50%基础生命值 和 100%最大法力值 。",
      "mods": {
        "ad": 55,
        "armor": 45,
        "reviveOnce": true,
        "revivePct": 0.5
      },
      "triggers": [],
      "passiveName": "重生"
    },
    {
      "id": "3031",
      "name": "无尽之刃",
      "cost": 3500,
      "icon": "assets/items/3031.png",
      "tier": "legendary",
      "tags": [
        "crit",
        "ad"
      ],
      "stats": {
        "ad": 75,
        "crit": 25,
        "critDmg": 30
      },
      "desc": "你的暴击伤害提高 <b>30%</b>；暴击时额外造成 <b>30</b> 点真实伤害。",
      "original": "75 攻击力 25% 暴击几率 30% 暴击伤害",
      "mods": {
        "ad": 75,
        "crit": 25,
        "critDmg": 30
      },
      "triggers": [
        {
          "on": "crit",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "true"
            }
          ]
        }
      ],
      "passiveName": ""
    },
    {
      "id": "3032",
      "name": "育恩塔尔荒野箭",
      "cost": 3000,
      "icon": "assets/items/3032.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "crit",
        "as"
      ],
      "stats": {
        "ad": 50,
        "asPct": 45
      },
      "desc": "获得 <b>10%</b> 暴击几率；暴击后获得 <b>30%</b> 攻击速度，持续 1 回合。",
      "original": "50 攻击力 45% 攻击速度 0% 暴击几率 熟能生巧 攻击时，永久获得暴击几率，至多至25%。 疾风骤雨 攻击一个敌方英雄时，获得持续6秒的30%攻击速度(30秒冷却时间)。 攻击可使这个冷却时间缩短1秒，这个缩减值会在暴击时提升至2秒。",
      "mods": {
        "ad": 50,
        "asPct": 45,
        "crit": 10
      },
      "triggers": [
        {
          "on": "crit",
          "cond": {},
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "turns": 1,
              "target": "self",
              "amount": 30
            }
          ]
        }
      ],
      "passiveName": "熟能生巧·疾风骤雨"
    },
    {
      "id": "3033",
      "name": "凡性的提醒",
      "cost": 3000,
      "icon": "assets/items/3033.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "crit",
        "armorpen"
      ],
      "stats": {
        "ad": 35,
        "crit": 25,
        "armorPenPct": 30
      },
      "desc": "对敌方英雄造成物理伤害时施加 <b>1</b> 层流血（每 <b>2</b> 次伤害触发一次），持续 3 回合。",
      "original": "35 攻击力 30% 护甲穿透 25% 暴击几率 重伤 对敌方英雄造成物理伤害时会施加 40%重伤 效果，持续3秒。",
      "mods": {
        "ad": 35,
        "crit": 25,
        "armorPenPct": 0.3
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "status",
              "status": "bleed",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "重伤"
    },
    {
      "id": "3035",
      "name": "最后的轻语",
      "cost": 1450,
      "icon": "assets/items/3035.png",
      "tier": "epic",
      "tags": [
        "armorpen",
        "ad"
      ],
      "stats": {
        "ad": 20,
        "armorPenPct": 18
      },
      "desc": "装备后获得 攻击力 <b>+20</b>，护甲穿透 <b>+18%</b>。",
      "original": "20 攻击力 18% 护甲穿透",
      "mods": {
        "ad": 20,
        "armorPenPct": 0.18
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3036",
      "name": "多米尼克领主的致意",
      "cost": 3300,
      "icon": "assets/items/3036.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "crit",
        "armorpen"
      ],
      "stats": {
        "ad": 35,
        "crit": 25,
        "armorPenPct": 35
      },
      "desc": "对最大生命值高于你的敌人造成的伤害提高 <b>10%</b>。",
      "original": "35 攻击力 35% 护甲穿透 25% 暴击几率 巨人杀手 基于敌方英雄的额外生命值，对其至多造成15%额外伤害。最大伤害加成在1500额外生命值时达成。",
      "mods": {
        "ad": 35,
        "crit": 25,
        "armorPenPct": 0.35,
        "dmgAmp": 0.1
      },
      "triggers": [],
      "passiveName": "巨人杀手"
    },
    {
      "id": "3039",
      "name": "阿塔玛的清算",
      "cost": 2900,
      "icon": "assets/items/3039.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "crit",
        "haste"
      ],
      "stats": {
        "hp": 700,
        "crit": 20,
        "haste": 10
      },
      "desc": "获得 <b>10%</b> 额外暴击几率。",
      "original": "700 生命值 20% 暴击几率 10 技能急速 大手 获得 0-30%暴击几率，受益于你的 额外生命值 。",
      "mods": {
        "hp": 700,
        "crit": 30,
        "haste": 10
      },
      "triggers": [],
      "passiveName": "大手"
    },
    {
      "id": "3041",
      "name": "梅贾的窃魂卷",
      "cost": 1500,
      "icon": "assets/items/3041.png",
      "tier": "epic",
      "tags": [
        "hp",
        "ap",
        "ms"
      ],
      "stats": {
        "hp": 100,
        "ap": 20
      },
      "desc": "获得 <b>30</b> 点额外法术强度；参与击杀后获得 <b>5</b> 点法术强度（至多 <b>25</b> 点）。",
      "original": "20 法术强度 100 生命值 荣耀 参与击杀 后提供 荣耀 层数，至多至25层。阵亡时损失10层 荣耀 。 每层 荣耀 提供 5法术强度 ，并在10层或以上 荣耀 时提供 10%移动速度 。",
      "mods": {
        "hp": 100,
        "ap": 50
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "turns": 99,
              "target": "self",
              "amount": 5
            }
          ]
        }
      ],
      "passiveName": "荣耀"
    },
    {
      "id": "3044",
      "name": "净蚀",
      "cost": 1100,
      "icon": "assets/items/3044.png",
      "tier": "epic",
      "tags": [
        "hp",
        "ad",
        "ms"
      ],
      "stats": {
        "hp": 200,
        "ad": 15
      },
      "desc": "普通攻击后获得 <b>10</b> 点移动速度，持续 1 回合。",
      "original": "15 攻击力 200 生命值 狂怒 攻击会提供持续2秒的 移动速度 。",
      "mods": {
        "hp": 200,
        "ad": 15,
        "ms": 10
      },
      "triggers": [],
      "passiveName": "狂怒"
    },
    {
      "id": "3046",
      "name": "幻影之舞",
      "cost": 2650,
      "icon": "assets/items/3046.png",
      "tier": "legendary",
      "tags": [
        "crit",
        "as",
        "ms"
      ],
      "stats": {
        "asPct": 65,
        "crit": 25,
        "ms": 33
      },
      "desc": "生命值低于 <b>50%</b> 时获得 <b>100</b> 点护盾（每场战斗一次）；获得 <b>10</b> 点额外移动速度。",
      "original": "65% 攻击速度 25% 暴击几率 10% 移动速度 幽影华尔兹 变为 幽灵 状态。",
      "mods": {
        "asPct": 65,
        "crit": 25,
        "ms": 43
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "lowHp": 0.5,
            "once": true
          },
          "effects": [
            {
              "type": "shield",
              "amount": 100,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "幽影华尔兹"
    },
    {
      "id": "3047",
      "name": "铁板靴",
      "cost": 1200,
      "icon": "assets/items/3047.png",
      "tier": "boots",
      "tags": [
        "armor",
        "boots",
        "ms"
      ],
      "stats": {
        "armor": 25,
        "ms": 45
      },
      "desc": "获得 <b>45</b> 点移动速度和 <b>25</b> 点护甲；受到的攻击伤害降低 <b>10%</b>。",
      "original": "25 护甲 45 移动速度 镀板 使即将到来的攻击伤害降低10%。",
      "mods": {
        "armor": 25,
        "ms": 45,
        "dmgReducePct": 0.1
      },
      "triggers": [],
      "passiveName": "镀板"
    },
    {
      "id": "3050",
      "name": "基克的聚合",
      "cost": 2200,
      "icon": "assets/items/3050.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "armor",
        "haste"
      ],
      "stats": {
        "hp": 300,
        "armor": 25,
        "mr": 25,
        "haste": 10
      },
      "desc": "施放终极技能后，对敌方全体造成 <b>30</b> 点魔法伤害并施加 <b>1</b> 层减速。",
      "original": "300 生命值 25 护甲 25 魔法抗性 10 技能急速 霜火风暴 施放你的终极技能时会召唤一个风暴环绕于你5秒。这个风暴对敌方英雄们造成每秒 30魔法伤害 和30% 减速 。",
      "mods": {
        "hp": 300,
        "armor": 25,
        "mr": 25,
        "haste": 10
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "ultimate"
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
              "status": "slow",
              "stacks": 1,
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "霜火风暴"
    },
    {
      "id": "3051",
      "name": "缚炉之斧",
      "cost": 1200,
      "icon": "assets/items/3051.png",
      "tier": "epic",
      "tags": [
        "ad",
        "as"
      ],
      "stats": {
        "ad": 20,
        "asPct": 20
      },
      "desc": "装备后获得 攻击力 <b>+20</b>，攻击速度 <b>+20%</b>。",
      "original": "20 攻击力 20% 攻击速度",
      "mods": {
        "ad": 20,
        "asPct": 20
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3053",
      "name": "斯特拉克的挑战护手",
      "cost": 3200,
      "icon": "assets/items/3053.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "tenacity"
      ],
      "stats": {
        "hp": 400
      },
      "desc": "获得 <b>40</b> 点额外攻击力；生命值低于 <b>30%</b> 时获得 <b>200</b> 点护盾（每场战斗一次）。",
      "original": "400 生命值 20% 韧性 抓人双爪 获得 额外攻击力 。 救主灵刃 在受到将使你的生命值跌到30%以下的伤害时，提供持续4.5秒的 不断衰减的护盾值 。",
      "mods": {
        "hp": 400,
        "ad": 40
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "lowHp": 0.3,
            "once": true
          },
          "effects": [
            {
              "type": "shield",
              "amount": 200,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "抓人双爪·救主灵刃"
    },
    {
      "id": "3057",
      "name": "耀光",
      "cost": 900,
      "icon": "assets/items/3057.png",
      "tier": "epic",
      "tags": [
        "onhit",
        "haste"
      ],
      "stats": {
        "haste": 10
      },
      "desc": "施放技能后，你的下一次普通攻击额外造成 <b>25</b> 点物理伤害。",
      "original": "10 技能急速 咒刃 施放技能后，你的下一次普通攻击会造成 额外物理伤害 攻击特效 。",
      "mods": {
        "haste": 10
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "physical"
            }
          ]
        }
      ],
      "passiveName": "咒刃"
    },
    {
      "id": "3065",
      "name": "振奋盔甲",
      "cost": 2700,
      "icon": "assets/items/3065.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "regen",
        "haste"
      ],
      "stats": {
        "hp": 400,
        "mr": 50,
        "haste": 10,
        "hpRegen": 10
      },
      "desc": "你受到的治疗和护盾效果提高 <b>25%</b>。",
      "original": "400 生命值 50 魔法抗性 10 技能急速 100% 基础生命回复 无拘活力 你身上的治疗和护盾效果提升25%。",
      "mods": {
        "hp": 400,
        "mr": 50,
        "haste": 10,
        "healPower": 0.25,
        "shieldPower": 0.25
      },
      "triggers": [],
      "passiveName": "无拘活力"
    },
    {
      "id": "3066",
      "name": "带翼的月板甲",
      "cost": 800,
      "icon": "assets/items/3066.png",
      "tier": "epic",
      "tags": [
        "hp",
        "ms"
      ],
      "stats": {
        "hp": 200,
        "ms": 13
      },
      "desc": "装备后获得 生命值 <b>+200</b>，移动速度 <b>+13</b>。",
      "original": "200 生命值 4% 移动速度",
      "mods": {
        "hp": 200,
        "ms": 13
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3067",
      "name": "燃烧宝石",
      "cost": 800,
      "icon": "assets/items/3067.png",
      "tier": "epic",
      "tags": [
        "hp",
        "haste"
      ],
      "stats": {
        "hp": 200,
        "haste": 10
      },
      "desc": "装备后获得 生命值 <b>+200</b>，技能急速 <b>+10</b>。",
      "original": "200 生命值 10 技能急速",
      "mods": {
        "hp": 200,
        "haste": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3068",
      "name": "日炎圣盾",
      "cost": 2800,
      "icon": "assets/items/3068.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "armor",
        "aura",
        "haste"
      ],
      "stats": {
        "hp": 350,
        "armor": 50,
        "haste": 10
      },
      "desc": "每回合结束时，对敌方全体造成 <b>35</b> 点魔法伤害并施加 <b>1</b> 层灼烧。",
      "original": "350 生命值 50 护甲 10 技能急速 献祭 承受或造成伤害后，每秒对附近敌人造成 魔法伤害 ，持续3秒。",
      "mods": {
        "hp": 350,
        "armor": 50,
        "haste": 10
      },
      "triggers": [
        {
          "on": "turnEnd",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 35,
              "dmgType": "magic",
              "target": "allEnemies"
            },
            {
              "type": "status",
              "status": "burn",
              "stacks": 1,
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "献祭"
    },
    {
      "id": "3070",
      "name": "女神之泪",
      "cost": 400,
      "icon": "assets/items/3070.png",
      "tier": "basic",
      "tags": [
        "mana"
      ],
      "stats": {
        "mp": 240
      },
      "desc": "获得 <b>240</b> 点法力，并额外获得 <b>100</b> 点法力（法力流成长）。",
      "original": "240 法力 法力流 (8秒，最大4层) 技能在命中时会提供 3最大法力值 (对英雄时翻倍)，至多至 360 。 帮助之手 攻击会对小兵造成额外的 5物理伤害 。",
      "mods": {
        "mp": 340
      },
      "triggers": [],
      "passiveName": "法力流·帮助之手"
    },
    {
      "id": "3071",
      "name": "黑色切割者",
      "cost": 3000,
      "icon": "assets/items/3071.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "haste",
        "onhit",
        "ms",
        "armorpen"
      ],
      "stats": {
        "hp": 400,
        "ad": 45,
        "haste": 20
      },
      "desc": "对敌方英雄造成物理伤害时施加 <b>1</b> 层易伤（每 <b>2</b> 次伤害触发一次，至多 <b>5</b> 层）。",
      "original": "45 攻击力 400 生命值 20 技能急速 切割 对英雄造成 物理伤害 时会将该目标的 护甲降低6% ，持续6秒(可叠加5次)。 热烈 造成 物理伤害 时会提供持续2秒的 0移动速度 。",
      "mods": {
        "hp": 400,
        "ad": 45,
        "haste": 20
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "切割·热烈"
    },
    {
      "id": "3072",
      "name": "饮血剑",
      "cost": 3400,
      "icon": "assets/items/3072.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "lifesteal"
      ],
      "stats": {
        "ad": 80,
        "lifesteal": 15
      },
      "desc": "获得 <b>15%</b> 生命偷取；战斗开始时获得 <b>100</b> 点护盾。",
      "original": "80 攻击力 15% 生命偷取 灵液护盾 将来自你的生命偷取的溢出治疗效果转化为 护盾值 。",
      "mods": {
        "ad": 80,
        "lifesteal": 15,
        "startShield": 100
      },
      "triggers": [],
      "passiveName": "灵液护盾"
    },
    {
      "id": "3073",
      "name": "海克斯注力刚壁",
      "cost": 3000,
      "icon": "assets/items/3073.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "as",
        "haste",
        "ms"
      ],
      "stats": {
        "hp": 450,
        "ad": 40,
        "asPct": 20
      },
      "desc": "获得 <b>15</b> 点额外技能急速；施放终极技能后获得 <b>30%</b> 攻击速度和 <b>10</b> 点移动速度。",
      "original": "40 攻击力 20% 攻击速度 450 生命值 海克斯充能 获得30终极技能急速。 过载 在施放你的终极技能后，获得持续8秒的 0%攻击速度 和 0%移动速度 。",
      "mods": {
        "hp": 450,
        "ad": 40,
        "asPct": 20,
        "haste": 15,
        "ms": 10
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "ultimate"
          },
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "turns": 1,
              "target": "self",
              "amount": 30
            }
          ]
        }
      ],
      "passiveName": "海克斯充能·过载"
    },
    {
      "id": "3074",
      "name": "贪欲九头蛇",
      "cost": 3300,
      "icon": "assets/items/3074.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "lifesteal",
        "haste",
        "onhit"
      ],
      "stats": {
        "ad": 65,
        "haste": 15,
        "lifesteal": 12
      },
      "desc": "普通攻击额外对敌方全体造成 <b>25</b> 点物理伤害。",
      "original": "65 攻击力 15 技能急速 12% 生命偷取 顺劈 攻击会对附近的敌人们造成 物理伤害 。 血斩 对你周围的敌人们造成 物理伤害 。 你的生命偷取会作用于此伤害。",
      "mods": {
        "ad": 65,
        "haste": 15,
        "lifesteal": 12
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "physical",
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "顺劈·血斩"
    },
    {
      "id": "3075",
      "name": "荆棘之甲",
      "cost": 2450,
      "icon": "assets/items/3075.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "armor"
      ],
      "stats": {
        "hp": 150,
        "armor": 75
      },
      "desc": "受到普通攻击时，对攻击者造成 <b>25</b> 点魔法伤害。",
      "original": "150 生命值 75 护甲 荆棘 在被一次攻击命中后，对攻击者造成 魔法伤害 ，并且如果目标是英雄，还会施加持续3秒的40% 重伤 效果。",
      "mods": {
        "hp": 150,
        "armor": 75,
        "thorns": 25
      },
      "triggers": [],
      "passiveName": "荆棘"
    },
    {
      "id": "3076",
      "name": "棘刺背心",
      "cost": 800,
      "icon": "assets/items/3076.png",
      "tier": "epic",
      "tags": [
        "armor"
      ],
      "stats": {
        "armor": 30
      },
      "desc": "受到普通攻击时对攻击者造成 <b>15</b> 点魔法伤害。",
      "original": "30 护甲 荆棘 在被一次攻击命中后，对攻击者造成 0魔法伤害 并且如果目标是英雄，还会对其施加持续3秒的 40%重伤 效果。",
      "mods": {
        "armor": 30,
        "thorns": 15
      },
      "triggers": [],
      "passiveName": "荆棘"
    },
    {
      "id": "3077",
      "name": "提亚马特",
      "cost": 1200,
      "icon": "assets/items/3077.png",
      "tier": "epic",
      "tags": [
        "ad",
        "onhit"
      ],
      "stats": {
        "ad": 25
      },
      "desc": "普通攻击额外对敌方全体造成 <b>15</b> 点物理伤害。",
      "original": "25 攻击力 顺劈 攻击会对附近的敌人们造成 物理伤害 。 新月 对你周围的敌人们造成 物理伤害 。",
      "mods": {
        "ad": 25
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "physical",
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "顺劈·新月"
    },
    {
      "id": "3078",
      "name": "三相之力",
      "cost": 3333,
      "icon": "assets/items/3078.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "as",
        "haste",
        "onhit",
        "ms"
      ],
      "stats": {
        "hp": 333,
        "ad": 36,
        "asPct": 30,
        "haste": 15
      },
      "desc": "普通攻击额外造成 <b>20</b> 点物理伤害；获得 <b>10</b> 点额外移动速度。",
      "original": "36 攻击力 30% 攻击速度 333 生命值 15 技能急速 咒刃 施放技能后，你的下一次普通攻击会造成 额外物理伤害 攻击特效 。 加快 攻击一个单位时会提供持续2秒的 20移动速度 。",
      "mods": {
        "hp": 333,
        "ad": 36,
        "asPct": 30,
        "haste": 15,
        "basicBonus": 20,
        "ms": 10
      },
      "triggers": [],
      "passiveName": "咒刃·加快"
    },
    {
      "id": "3082",
      "name": "守望者铠甲",
      "cost": 1000,
      "icon": "assets/items/3082.png",
      "tier": "epic",
      "tags": [
        "armor"
      ],
      "stats": {
        "armor": 40
      },
      "desc": "使所受的普通攻击伤害降低 <b>8</b> 点。",
      "original": "40 护甲 坚如磐石 使所受的来自攻击的伤害降低。",
      "mods": {
        "armor": 40,
        "dmgReduce": 8
      },
      "triggers": [],
      "passiveName": "坚如磐石"
    },
    {
      "id": "3083",
      "name": "狂徒铠甲",
      "cost": 3100,
      "icon": "assets/items/3083.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "regen"
      ],
      "stats": {
        "hp": 1000,
        "hpRegen": 10
      },
      "desc": "获得 <b>1000</b> 点最大生命值；每回合结束时回复 <b>60</b> 点生命值。",
      "original": "1000 生命值 100% 基础生命回复 狂徒之心 如果你拥有2000额外生命值，并且在8秒内没有受到伤害，则每秒回复 0 生命值。 狂徒之活力 获得额外生命值，相当于你12%的装备生命值( 0 )。",
      "mods": {
        "hp": 1000,
        "roundHeal": 60
      },
      "triggers": [],
      "passiveName": "狂徒之心·狂徒之活力"
    },
    {
      "id": "3084",
      "name": "心之钢",
      "cost": 3000,
      "icon": "assets/items/3084.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "regen"
      ],
      "stats": {
        "hp": 900,
        "hpRegen": 10
      },
      "desc": "参与击杀后永久获得 <b>12</b> 点最大生命值，并回复 <b>60</b> 点生命值。",
      "original": "900 生命值 100% 基础生命回复 庞然吞食 每个目标 (0秒) 如果一个敌方英雄在附近度过了若干秒，那么你的下一次对其打出的攻击会造成 70外加你的6% 最大生命值的 额外物理伤害 ，并为你提供相当于 10% 该伤害的 最大生命值 。 歌利亚巨人 每有 1000最大生命值 ，获得3%体型提升，至多至30%。",
      "mods": {
        "hp": 900
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "maxhp",
              "value": 12
            },
            {
              "type": "heal",
              "amount": 60,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "庞然吞食·歌利亚巨人"
    },
    {
      "id": "3085",
      "name": "卢安娜的飓风",
      "cost": 2650,
      "icon": "assets/items/3085.png",
      "tier": "legendary",
      "tags": [
        "crit",
        "as",
        "onhit",
        "ms"
      ],
      "stats": {
        "asPct": 40,
        "crit": 25,
        "ms": 16
      },
      "desc": "普通攻击额外命中 <b>2</b> 个敌人，造成 <b>15</b> 点物理伤害。",
      "original": "40% 攻击速度 25% 暴击几率 5% 移动速度 风怒 攻击对目标附近的2个额外敌人发射弩箭。 每根弩箭造成 物理伤害 并施加 攻击特效 。",
      "mods": {
        "asPct": 40,
        "crit": 25,
        "ms": 16
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 15,
              "dmgType": "physical",
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "风怒"
    },
    {
      "id": "3086",
      "name": "狂热",
      "cost": 1200,
      "icon": "assets/items/3086.png",
      "tier": "epic",
      "tags": [
        "crit",
        "as",
        "ms"
      ],
      "stats": {
        "asPct": 15,
        "crit": 15,
        "ms": 13
      },
      "desc": "装备后获得 攻击速度 <b>+15%</b>，暴击几率 <b>+15%</b>，移动速度 <b>+13</b>。",
      "original": "15% 攻击速度 15% 暴击几率 4% 移动速度",
      "mods": {
        "asPct": 15,
        "crit": 15,
        "ms": 13
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3087",
      "name": "斯塔缇克电刃",
      "cost": 3000,
      "icon": "assets/items/3087.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "as",
        "ap",
        "onhit",
        "ms"
      ],
      "stats": {
        "ad": 45,
        "ap": 45,
        "asPct": 30,
        "ms": 13
      },
      "desc": "每 <b>3</b> 次普通攻击释放连锁闪电，对敌方全体造成 <b>60</b> 点魔法伤害。",
      "original": "45 攻击力 45 法术强度 30% 攻击速度 4% 移动速度 电火花 你的 盈能攻击 会发射连锁闪电，造成 附带攻击 特效，并且对附近的目标们造成 魔法伤害 。 电疗 普通攻击提供额外 盈能 层数。",
      "mods": {
        "ad": 45,
        "ap": 45,
        "asPct": 30,
        "ms": 13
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
              "amount": 60,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "电火花·电疗"
    },
    {
      "id": "3089",
      "name": "灭世者的死亡之帽",
      "cost": 3500,
      "icon": "assets/items/3089.png",
      "tier": "legendary",
      "tags": [
        "ap"
      ],
      "stats": {
        "ap": 130
      },
      "desc": "你的法术强度提高 <b>30%</b>（本作折算为所有伤害提高 <b>15%</b>）。",
      "original": "130 法术强度 魔法乐章 使你的总 法术强度提升30% 。",
      "mods": {
        "ap": 130,
        "dmgAmp": 0.15
      },
      "triggers": [],
      "passiveName": "魔法乐章"
    },
    {
      "id": "3091",
      "name": "智慧末刃",
      "cost": 2800,
      "icon": "assets/items/3091.png",
      "tier": "legendary",
      "tags": [
        "mr",
        "as",
        "onhit",
        "tenacity"
      ],
      "stats": {
        "mr": 45,
        "asPct": 50
      },
      "desc": "普通攻击额外造成 <b>30</b> 点魔法伤害，并为你回复 <b>10</b> 点生命值。",
      "original": "50% 攻击速度 45 魔法抗性 20% 韧性 喧争 普攻造成 额外魔法伤害 攻击特效 。",
      "mods": {
        "mr": 45,
        "asPct": 50
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic"
            },
            {
              "type": "heal",
              "amount": 10,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "喧争"
    },
    {
      "id": "3094",
      "name": "疾射火炮",
      "cost": 2650,
      "icon": "assets/items/3094.png",
      "tier": "legendary",
      "tags": [
        "crit",
        "as",
        "ms"
      ],
      "stats": {
        "asPct": 35,
        "crit": 25,
        "ms": 13
      },
      "desc": "获得 <b>60</b> 点攻击距离；每 <b>4</b> 次普通攻击额外造成 <b>40</b> 点魔法伤害。",
      "original": "35% 攻击速度 25% 暴击几率 4% 移动速度 神射手 你的 盈能攻击 造成 40额外魔法伤害 并获得35%额外攻击距离。",
      "mods": {
        "asPct": 35,
        "crit": 25,
        "ms": 13,
        "range": 60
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
              "amount": 40,
              "dmgType": "magic"
            }
          ]
        }
      ],
      "passiveName": "神射手"
    },
    {
      "id": "3095",
      "name": "岚切",
      "cost": 3200,
      "icon": "assets/items/3095.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "crit",
        "as",
        "ms"
      ],
      "stats": {
        "ad": 50,
        "asPct": 25,
        "crit": 25
      },
      "desc": "每 <b>3</b> 次普通攻击额外造成 <b>45</b> 点魔法伤害；获得 <b>10</b> 点移动速度。",
      "original": "50 攻击力 25% 攻击速度 25% 暴击几率 盈能 移动和攻击会生成一次 盈能攻击 。 弩箭 你的 盈能攻击 附带 0额外魔法伤害 并提供持续1.5秒的 45%移动速度 。",
      "mods": {
        "ad": 50,
        "asPct": 25,
        "crit": 25,
        "ms": 10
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
              "amount": 45,
              "dmgType": "magic"
            }
          ]
        }
      ],
      "passiveName": "盈能·弩箭"
    },
    {
      "id": "3100",
      "name": "巫妖之祸",
      "cost": 2900,
      "icon": "assets/items/3100.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "onhit",
        "ms",
        "haste"
      ],
      "stats": {
        "ap": 100,
        "haste": 10,
        "ms": 20
      },
      "desc": "施放技能后，你的下一次普通攻击额外造成 <b>40</b> 点魔法伤害。",
      "original": "100 法术强度 6% 移动速度 10 技能急速 咒刃 施放技能后，你的下一次攻击会造成 额外魔法伤害 攻击特效 。",
      "mods": {
        "ap": 100,
        "haste": 10,
        "ms": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "damage",
              "amount": 40,
              "dmgType": "magic"
            }
          ]
        }
      ],
      "passiveName": "咒刃"
    },
    {
      "id": "3102",
      "name": "女妖面纱",
      "cost": 3000,
      "icon": "assets/items/3102.png",
      "tier": "legendary",
      "tags": [
        "mr",
        "ap"
      ],
      "stats": {
        "ap": 105,
        "mr": 40
      },
      "desc": "战斗开始时获得 <b>120</b> 点护盾。",
      "original": "105 法术强度 40 魔法抗性 废除 提供一层法术护盾来格挡下一个敌方技能。",
      "mods": {
        "ap": 105,
        "mr": 40,
        "startShield": 120
      },
      "triggers": [],
      "passiveName": "废除"
    },
    {
      "id": "3105",
      "name": "军团圣盾",
      "cost": 1100,
      "icon": "assets/items/3105.png",
      "tier": "epic",
      "tags": [
        "mr",
        "armor",
        "haste"
      ],
      "stats": {
        "armor": 25,
        "mr": 25,
        "haste": 10
      },
      "desc": "装备后获得 护甲 <b>+25</b>，魔法抗性 <b>+25</b>，技能急速 <b>+10</b>。",
      "original": "25 护甲 25 魔法抗性 10 技能急速",
      "mods": {
        "armor": 25,
        "mr": 25,
        "haste": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3107",
      "name": "救赎",
      "cost": 2300,
      "icon": "assets/items/3107.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "ap": 30,
        "haste": 15,
        "mpRegen": 10,
        "healPower": 10,
        "shieldPower": 10
      },
      "desc": "每 <b>3</b> 回合结束时，为友方全体回复 <b>60</b> 点生命值，并对敌方全体造成 <b>40</b> 点真实伤害。",
      "original": "30 法术强度 15 技能急速 100% 基础法力回复 10% 治疗和护盾强度 干涉 在2.5秒后，为友方单位们回复 150 - 350生命值 ，并对敌方英雄们造成 10%最大生命值的真实伤害 。",
      "mods": {
        "ap": 30,
        "haste": 15,
        "healPower": 0.1,
        "shieldPower": 0.1
      },
      "triggers": [
        {
          "on": "turnEnd",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "heal",
              "amount": 60,
              "target": "allAllies"
            },
            {
              "type": "damage",
              "amount": 40,
              "dmgType": "true",
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "干涉"
    },
    {
      "id": "3108",
      "name": "恶魔法典",
      "cost": 850,
      "icon": "assets/items/3108.png",
      "tier": "epic",
      "tags": [
        "ap",
        "haste"
      ],
      "stats": {
        "ap": 25,
        "haste": 10
      },
      "desc": "装备后获得 法术强度 <b>+25</b>，技能急速 <b>+10</b>。",
      "original": "25 法术强度 10 技能急速",
      "mods": {
        "ap": 25,
        "haste": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3109",
      "name": "骑士之誓",
      "cost": 2300,
      "icon": "assets/items/3109.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "regen",
        "armor",
        "aura",
        "active",
        "haste"
      ],
      "stats": {
        "hp": 200,
        "armor": 40,
        "haste": 10,
        "hpRegen": 10
      },
      "desc": "战斗开始时，为生命值最低的友军提供 <b>100</b> 点护盾；你获得 <b>10%</b> 额外治疗强度。",
      "original": "200 生命值 40 护甲 10 技能急速 100% 基础生命回复 牺牲 当你的 誓约者 在附近时，将其所受的14%伤害转移到你身上，并为你提供相当于其对英雄的12%已造成伤害值的 治疗效果 。 立誓 (0秒) 指定一名友方英雄作为你的 誓约者 。",
      "mods": {
        "hp": 200,
        "armor": 40,
        "haste": 10,
        "healPower": 0.1
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "shield",
              "amount": 100,
              "target": "lowestAlly"
            }
          ]
        }
      ],
      "passiveName": "牺牲·立誓"
    },
    {
      "id": "3110",
      "name": "冰霜之心",
      "cost": 2500,
      "icon": "assets/items/3110.png",
      "tier": "legendary",
      "tags": [
        "armor",
        "mana",
        "aura",
        "haste"
      ],
      "stats": {
        "mp": 400,
        "armor": 75,
        "haste": 20
      },
      "desc": "敌方全体攻击速度降低 <b>20%</b>（本作折算为你受到的伤害降低 <b>8%</b>）。",
      "original": "75 护甲 400 法力 20 技能急速 凛冬之抚 使附近敌方英雄的 攻击速度 降低 20% 。",
      "mods": {
        "mp": 400,
        "armor": 75,
        "haste": 20,
        "dmgReducePct": 0.08
      },
      "triggers": [],
      "passiveName": "凛冬之抚"
    },
    {
      "id": "3111",
      "name": "水银之靴",
      "cost": 1250,
      "icon": "assets/items/3111.png",
      "tier": "boots",
      "tags": [
        "boots",
        "mr",
        "tenacity",
        "ms"
      ],
      "stats": {
        "mr": 20,
        "ms": 45
      },
      "desc": "获得 <b>45</b> 点移动速度、<b>20</b> 点魔法抗性；受到的控制时长降低 <b>30%</b>（折算为受到的伤害降低 <b>6%</b>）。",
      "original": "20 魔法抗性 45 移动速度 30% 韧性",
      "mods": {
        "mr": 20,
        "ms": 45,
        "dmgReducePct": 0.06
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3112",
      "name": "守护者法球",
      "cost": 950,
      "icon": "assets/items/3112.png",
      "tier": "epic",
      "tags": [
        "hp",
        "ap",
        "mana",
        "lane"
      ],
      "stats": {
        "hp": 150,
        "ap": 50
      },
      "desc": "装备后获得 生命值 <b>+150</b>，法术强度 <b>+50</b>。",
      "original": "50 法术强度 150 生命值 复原力： 每5秒回复 10法力值 。如果你不能获得法力值，则转而回复 15生命值 。",
      "mods": {
        "hp": 150,
        "ap": 50
      },
      "triggers": [],
      "passiveName": "复原力"
    },
    {
      "id": "3113",
      "name": "以太精魂",
      "cost": 900,
      "icon": "assets/items/3113.png",
      "tier": "epic",
      "tags": [
        "ms",
        "ap"
      ],
      "stats": {
        "ap": 30,
        "ms": 13
      },
      "desc": "装备后获得 法术强度 <b>+30</b>，移动速度 <b>+13</b>。",
      "original": "30 法术强度 4% 移动速度",
      "mods": {
        "ap": 30,
        "ms": 13
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3114",
      "name": "禁忌雕像",
      "cost": 600,
      "icon": "assets/items/3114.png",
      "tier": "epic",
      "tags": [
        "mana"
      ],
      "stats": {
        "mpRegen": 5,
        "healPower": 8,
        "shieldPower": 8
      },
      "desc": "装备后获得 治疗和护盾强度 <b>+8%</b>，每 5 秒回复 <b>5</b> 点法力。",
      "original": "50% 基础法力回复 8% 治疗和护盾强度",
      "mods": {
        "healPower": 0.08,
        "shieldPower": 0.08
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3115",
      "name": "纳什之牙",
      "cost": 2900,
      "icon": "assets/items/3115.png",
      "tier": "legendary",
      "tags": [
        "as",
        "ap",
        "onhit",
        "haste"
      ],
      "stats": {
        "ap": 80,
        "asPct": 50,
        "haste": 15
      },
      "desc": "普通攻击额外造成 <b>25</b> 点魔法伤害。",
      "original": "80 法术强度 50% 攻击速度 15 技能急速 艾卡西亚之咬 普攻造成 额外魔法伤害 攻击特效 。",
      "mods": {
        "ap": 80,
        "asPct": 50,
        "haste": 15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "magic"
            }
          ]
        }
      ],
      "passiveName": "艾卡西亚之咬"
    },
    {
      "id": "3116",
      "name": "瑞莱的冰晶节杖",
      "cost": 2600,
      "icon": "assets/items/3116.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ap",
        "slow"
      ],
      "stats": {
        "hp": 400,
        "ap": 65
      },
      "desc": "伤害型技能会对敌人施加 <b>1</b> 层减速，持续 1 回合。",
      "original": "65 法术强度 400 生命值 凝霜 伤害型技能会使敌人 减速 30%，持续1秒。",
      "mods": {
        "hp": 400,
        "ap": 65
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "凝霜"
    },
    {
      "id": "3118",
      "name": "残疫",
      "cost": 2700,
      "icon": "assets/items/3118.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "mp": 600,
        "ap": 90,
        "haste": 15
      },
      "desc": "终极技能命中后，施加 <b>2</b> 层灼烧和 <b>1</b> 层易伤。",
      "original": "90 法术强度 600 法力 15 技能急速 蔑视 获得20终极技能急速。 憎恨之雾 在用你的终极技能对一个英雄造成伤害时，灼烧其脚下的地面3秒，每秒造成 魔法伤害 并削减其 魔法抗性 。",
      "mods": {
        "mp": 600,
        "ap": 90,
        "haste": 15
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "ultimate"
          },
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 2
            },
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "蔑视·憎恨之雾"
    },
    {
      "id": "3119",
      "name": "凛冬之临",
      "cost": 2400,
      "icon": "assets/items/3119.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mana",
        "haste"
      ],
      "stats": {
        "hp": 550,
        "mp": 500,
        "haste": 15
      },
      "desc": "获得 <b>200</b> 点额外生命值和 <b>150</b> 点额外法力（法力流成长）。",
      "original": "550 生命值 500 法力 15 技能急速 敬畏 获得 0生命值 。 法力流 (8秒，最大4层) 普攻和技能在命中时会提供 3最大法力值 (对英雄时翻倍)。 在 360最大法力值 时转变为 末日寒冬 。",
      "mods": {
        "hp": 750,
        "mp": 650,
        "haste": 15
      },
      "triggers": [],
      "passiveName": "敬畏·法力流"
    },
    {
      "id": "3123",
      "name": "死刑宣告",
      "cost": 800,
      "icon": "assets/items/3123.png",
      "tier": "epic",
      "tags": [
        "ad"
      ],
      "stats": {
        "ad": 15
      },
      "desc": "对敌方英雄造成物理伤害时施加 <b>1</b> 层流血（每 <b>2</b> 次伤害触发一次）。",
      "original": "15 攻击力 重伤 对敌方英雄造成物理伤害时会施加持续3秒的 40%重伤 效果。",
      "mods": {
        "ad": 15
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "status",
              "status": "bleed",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "重伤"
    },
    {
      "id": "3124",
      "name": "鬼索的狂暴之刃",
      "cost": 3000,
      "icon": "assets/items/3124.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "as",
        "ap",
        "onhit"
      ],
      "stats": {
        "ad": 30,
        "ap": 30,
        "asPct": 25
      },
      "desc": "普通攻击额外造成 <b>30</b> 点魔法伤害，并获得 <b>8%</b> 攻击速度（可叠加至 <b>32%</b>）。",
      "original": "30 攻击力 30 法术强度 25% 攻击速度 怨怒 攻击造成 30额外魔法伤害 攻击特效 。 沸腾打击 攻击会提供 8%攻击速度 ，持续4秒(可叠加4次)。 在满层状态下，每第三次攻击会附带2次 攻击特效 。",
      "mods": {
        "ad": 30,
        "ap": 30,
        "asPct": 25
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic"
            },
            {
              "type": "buff",
              "stat": "asPct",
              "turns": 2,
              "target": "self",
              "amount": 8
            }
          ]
        }
      ],
      "passiveName": "怨怒·沸腾打击"
    },
    {
      "id": "3128",
      "name": "冥火之拥",
      "cost": 2900,
      "icon": "assets/items/3128.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "haste"
      ],
      "stats": {
        "ap": 120,
        "haste": 10
      },
      "desc": "战斗开始时，对生命值最高的敌人造成 <b>50</b> 点魔法伤害并施加 <b>1</b> 层易伤。",
      "original": "120 法术强度 10 技能急速 主动 - 沉默： 造成相当于目标 15%最大生命值 的魔法伤害，然后使其所受伤害增幅15%，持续4秒(90 (0秒))。",
      "mods": {
        "ap": 120,
        "haste": 10
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 50,
              "dmgType": "magic",
              "target": "highestEnemy"
            },
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1,
              "target": "highestEnemy"
            }
          ]
        }
      ],
      "passiveName": "沉默"
    },
    {
      "id": "3131",
      "name": "神圣之剑",
      "cost": 2300,
      "icon": "assets/items/3131.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "crit",
        "as",
        "lethality"
      ],
      "stats": {
        "ad": 30,
        "asPct": 25,
        "lethality": 18
      },
      "desc": "战斗开始时获得 <b>100%</b> 攻击速度和 <b>100%</b> 暴击几率，持续 1 回合（每场战斗一次）。",
      "original": "30 攻击力 25% 攻击速度 18 穿甲 主动 - 神圣祝福： 提供 100%攻击速度 和100%暴击几率，持续3秒或3次普攻(90 (0秒))。",
      "mods": {
        "ad": 30,
        "asPct": 25,
        "lethality": 18
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "turns": 1,
              "target": "self",
              "amount": 100
            },
            {
              "type": "buff",
              "stat": "crit",
              "turns": 1,
              "target": "self",
              "amount": 100
            }
          ]
        }
      ],
      "passiveName": "神圣祝福"
    },
    {
      "id": "3133",
      "name": "考尔菲德的战锤",
      "cost": 1050,
      "icon": "assets/items/3133.png",
      "tier": "epic",
      "tags": [
        "ad",
        "haste"
      ],
      "stats": {
        "ad": 20,
        "haste": 10
      },
      "desc": "装备后获得 攻击力 <b>+20</b>，技能急速 <b>+10</b>。",
      "original": "20 攻击力 10 技能急速",
      "mods": {
        "ad": 20,
        "haste": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3134",
      "name": "锯齿短匕",
      "cost": 1000,
      "icon": "assets/items/3134.png",
      "tier": "epic",
      "tags": [
        "ad",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 20,
        "lethality": 10
      },
      "desc": "装备后获得 攻击力 <b>+20</b>，穿甲 <b>+10</b>。",
      "original": "20 攻击力 10 穿甲",
      "mods": {
        "ad": 20,
        "lethality": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3135",
      "name": "虚空之杖",
      "cost": 3000,
      "icon": "assets/items/3135.png",
      "tier": "legendary",
      "tags": [
        "magicpen",
        "ap"
      ],
      "stats": {
        "ap": 95,
        "magicPenPct": 40
      },
      "desc": "你的法术穿透提高 <b>40%</b>；对敌方英雄造成的伤害提高 <b>5%</b>。",
      "original": "95 法术强度 40% 法术穿透",
      "mods": {
        "ap": 95,
        "magicPenPct": 0.4,
        "dmgAmp": 0.05
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3137",
      "name": "蜕生",
      "cost": 3000,
      "icon": "assets/items/3137.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "magicpen",
        "haste"
      ],
      "stats": {
        "ap": 75,
        "haste": 20,
        "magicPenPct": 30
      },
      "desc": "参与击杀后，为生命值最低的友军回复 <b>80</b> 点生命值。",
      "original": "75 法术强度 30% 法术穿透 20 技能急速 死中焕生 每当一个敌方英雄在被你造成伤害后的3秒内阵亡时，在其所在位置生成一个新星，来为友军们 治疗生命值 。",
      "mods": {
        "ap": 75,
        "haste": 20,
        "magicPenPct": 0.3
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 80,
              "target": "lowestAlly"
            }
          ]
        }
      ],
      "passiveName": "死中焕生"
    },
    {
      "id": "3139",
      "name": "水银弯刀",
      "cost": 3200,
      "icon": "assets/items/3139.png",
      "tier": "legendary",
      "tags": [
        "mr",
        "ad",
        "lifesteal",
        "active",
        "ms",
        "tenacity"
      ],
      "stats": {
        "ad": 50,
        "mr": 35,
        "lifesteal": 10
      },
      "desc": "战斗开始时解除自身所有控制效果；获得 <b>15</b> 点额外移动速度。",
      "original": "50 攻击力 35 魔法抗性 10% 生命偷取 主动 水银 移除所有控制类减益效果( 浮空 除外)，并提供移动速度。",
      "mods": {
        "ad": 50,
        "mr": 35,
        "lifesteal": 10,
        "ms": 15
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "cleanse",
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "水银"
    },
    {
      "id": "3140",
      "name": "水银饰带",
      "cost": 1300,
      "icon": "assets/items/3140.png",
      "tier": "epic",
      "tags": [
        "active",
        "mr"
      ],
      "stats": {
        "mr": 30
      },
      "desc": "战斗开始时解除自身所有控制效果（每场战斗 <b>1</b> 次）。",
      "original": "30 魔法抗性 水银 移除所有控制类减益效果( 滞空 除外)。",
      "mods": {
        "mr": 30
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "cleanse",
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "水银"
    },
    {
      "id": "3142",
      "name": "幽梦之灵",
      "cost": 2800,
      "icon": "assets/items/3142.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "active",
        "ms",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 55,
        "ms": 13,
        "lethality": 18
      },
      "desc": "获得 <b>20</b> 点额外移动速度和 <b>10</b> 点额外穿甲。",
      "original": "55 攻击力 18 穿甲 4% 移动速度 鬼影萦绕 非战斗状态期间获得 0移动速度 。 鬼魂步伐 提供 移动速度 和 幽灵状态 ，持续0秒。",
      "mods": {
        "ad": 55,
        "ms": 33,
        "lethality": 28
      },
      "triggers": [],
      "passiveName": "鬼影萦绕·鬼魂步伐"
    },
    {
      "id": "3143",
      "name": "兰顿之兆",
      "cost": 2700,
      "icon": "assets/items/3143.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "armor",
        "active",
        "slow"
      ],
      "stats": {
        "hp": 350,
        "armor": 75
      },
      "desc": "暴击对你造成的伤害降低 <b>30%</b>；战斗开始时获得 <b>40</b> 点护盾。",
      "original": "350 生命值 75 护甲 复原力 所受的来自暴击的伤害降低30%。 谦卑 对附近敌人造成持续2秒的70% 减速 。",
      "mods": {
        "hp": 350,
        "armor": 75,
        "dmgReduceCrit": 0.3,
        "startShield": 40
      },
      "triggers": [],
      "passiveName": "复原力·谦卑"
    },
    {
      "id": "3144",
      "name": "斥候弹弓",
      "cost": 600,
      "icon": "assets/items/3144.png",
      "tier": "epic",
      "tags": [
        "as"
      ],
      "stats": {
        "asPct": 20
      },
      "desc": "每 <b>3</b> 次普通攻击额外造成 <b>25</b> 点魔法伤害。",
      "original": "20% 攻击速度 靶心 对一名敌方英雄造成伤害时会造成 额外魔法伤害 。 攻击可使这个冷却时间缩减1秒。",
      "mods": {
        "asPct": 20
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
              "dmgType": "magic"
            }
          ]
        }
      ],
      "passiveName": "靶心"
    },
    {
      "id": "3145",
      "name": "海克斯科技发电机",
      "cost": 1100,
      "icon": "assets/items/3145.png",
      "tier": "epic",
      "tags": [
        "ap"
      ],
      "stats": {
        "ap": 45
      },
      "desc": "施放技能后，对敌方造成 <b>30</b> 点魔法伤害。",
      "original": "45 法术强度 转速加快 对一名敌方英雄造成伤害时会造成 额外魔法伤害 。",
      "mods": {
        "ap": 45
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic"
            }
          ]
        }
      ],
      "passiveName": "转速加快"
    },
    {
      "id": "3146",
      "name": "海克斯科技枪刃",
      "cost": 3000,
      "icon": "assets/items/3146.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "lifesteal",
        "ap",
        "active",
        "omnivamp"
      ],
      "stats": {
        "ad": 40,
        "ap": 80,
        "omnivamp": 10
      },
      "desc": "战斗开始时，对生命值最高的敌人造成 <b>60</b> 点魔法伤害并施加 <b>1</b> 层减速。",
      "original": "80 法术强度 40 攻击力 10% 全能吸血 主动 (0秒) 闪电弹 震击目标敌方英雄，造成0魔法伤害和持续1.5秒的25%减速。",
      "mods": {
        "ad": 40,
        "ap": 80,
        "omnivamp": 10
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 60,
              "dmgType": "magic",
              "target": "highestEnemy"
            },
            {
              "type": "status",
              "status": "slow",
              "stacks": 1,
              "target": "highestEnemy"
            }
          ]
        }
      ],
      "passiveName": "闪电弹"
    },
    {
      "id": "3147",
      "name": "幽魂面具",
      "cost": 1300,
      "icon": "assets/items/3147.png",
      "tier": "epic",
      "tags": [
        "hp",
        "ap"
      ],
      "stats": {
        "hp": 200,
        "ap": 30
      },
      "desc": "你造成的伤害提高 <b>6%</b>。",
      "original": "30 法术强度 200 生命值 癫狂 在与敌方英雄作战时，每过1秒，就会造成2%额外伤害，至多至6%。",
      "mods": {
        "hp": 200,
        "ap": 30,
        "dmgAmp": 0.06
      },
      "triggers": [],
      "passiveName": "癫狂"
    },
    {
      "id": "3152",
      "name": "海克斯科技火箭腰带",
      "cost": 2650,
      "icon": "assets/items/3152.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ap",
        "active",
        "haste",
        "ms"
      ],
      "stats": {
        "hp": 350,
        "ap": 60,
        "haste": 10
      },
      "desc": "战斗开始时，对敌方全体造成 <b>50</b> 点魔法伤害。",
      "original": "60 法术强度 350 生命值 10 技能急速 超音速 朝着目标方向冲刺，释放多颗魔法弹，魔法弹造成 魔法伤害 。",
      "mods": {
        "hp": 350,
        "ap": 60,
        "haste": 10
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 50,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "超音速"
    },
    {
      "id": "3153",
      "name": "破败王者之刃",
      "cost": 3200,
      "icon": "assets/items/3153.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "as",
        "lifesteal",
        "slow",
        "onhit"
      ],
      "stats": {
        "ad": 40,
        "asPct": 25,
        "lifesteal": 10
      },
      "desc": "普通攻击额外造成 <b>30</b> 点物理伤害；每 <b>3</b> 次普通攻击使目标减速 1 回合。",
      "original": "40 攻击力 25% 攻击速度 10% 生命偷取 雾之锋 攻击造成 一部分 敌人当前生命值的 额外物理伤害 攻击特效 。 抓挠之影 攻击一位英雄3次会对其造成持续1秒的30% 减速 。",
      "mods": {
        "ad": 40,
        "asPct": 25,
        "lifesteal": 10
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "physical"
            }
          ]
        },
        {
          "on": "basicAttack",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "雾之锋·抓挠之影"
    },
    {
      "id": "3155",
      "name": "海克斯饮魔刀",
      "cost": 1300,
      "icon": "assets/items/3155.png",
      "tier": "epic",
      "tags": [
        "ad",
        "mr"
      ],
      "stats": {
        "ad": 25,
        "mr": 25
      },
      "desc": "生命值低于 <b>30%</b> 时获得 <b>100</b> 点护盾（每场战斗一次）。",
      "original": "25 攻击力 25 魔法抗性 救主灵刃 在受到将使你的生命值跌到30%以下的魔法伤害时，提供持续2.5秒的 魔法伤害护盾 。",
      "mods": {
        "ad": 25,
        "mr": 25
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "lowHp": 0.3,
            "once": true
          },
          "effects": [
            {
              "type": "shield",
              "amount": 100,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "救主灵刃"
    },
    {
      "id": "3156",
      "name": "玛莫提乌斯之噬",
      "cost": 3100,
      "icon": "assets/items/3156.png",
      "tier": "legendary",
      "tags": [
        "mr",
        "ad",
        "lifesteal",
        "omnivamp",
        "haste"
      ],
      "stats": {
        "ad": 60,
        "mr": 40,
        "haste": 15
      },
      "desc": "生命值低于 <b>30%</b> 时获得 <b>150</b> 点护盾和 <b>10%</b> 额外全能吸血（每场战斗一次）。",
      "original": "60 攻击力 15 技能急速 40 魔法抗性 救主灵刃 在受到将使你的生命值跌到30%以下的魔法伤害时，提供持续3秒的 魔法伤害护盾 和持续到战斗状态结束的 10%全能吸血 。",
      "mods": {
        "ad": 60,
        "mr": 40,
        "haste": 15,
        "omnivamp": 10
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "lowHp": 0.3,
            "once": true
          },
          "effects": [
            {
              "type": "shield",
              "amount": 150,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "救主灵刃"
    },
    {
      "id": "3157",
      "name": "中娅沙漏",
      "cost": 3250,
      "icon": "assets/items/3157.png",
      "tier": "legendary",
      "tags": [
        "armor",
        "ap",
        "active"
      ],
      "stats": {
        "ap": 105,
        "armor": 50
      },
      "desc": "生命值低于 <b>30%</b> 时获得 <b>150</b> 点护盾（每场战斗一次）。",
      "original": "105 法术强度 50 护甲 时间停止 进入 凝滞 状态2.5秒。",
      "mods": {
        "ap": 105,
        "armor": 50
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "lowHp": 0.3,
            "once": true
          },
          "effects": [
            {
              "type": "shield",
              "amount": 150,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "时间停止"
    },
    {
      "id": "3158",
      "name": "明朗之靴",
      "cost": 900,
      "icon": "assets/items/3158.png",
      "tier": "boots",
      "tags": [
        "boots",
        "haste",
        "ms"
      ],
      "stats": {
        "haste": 10,
        "ms": 45
      },
      "desc": "获得 <b>45</b> 点移动速度和 <b>10</b> 点技能急速。",
      "original": "10 技能急速 45 移动速度 艾欧尼亚的洞悉 获得10召唤师技能急速。",
      "mods": {
        "haste": 10,
        "ms": 45
      },
      "triggers": [],
      "passiveName": "艾欧尼亚的洞悉"
    },
    {
      "id": "3161",
      "name": "朔极之矛",
      "cost": 3100,
      "icon": "assets/items/3161.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "haste"
      ],
      "stats": {
        "hp": 450,
        "ad": 45
      },
      "desc": "获得 <b>25</b> 点额外技能急速；你造成的伤害提高 <b>6%</b>。",
      "original": "45 攻击力 450 生命值 龙之力量 获得25基础技能急速。 专注意志 使用技能造成伤害会使你的英雄技能和被动伤害提升3%，持续6秒。（叠加4次）。",
      "mods": {
        "hp": 450,
        "ad": 45,
        "haste": 25,
        "dmgAmp": 0.06
      },
      "triggers": [],
      "passiveName": "龙之力量·专注意志"
    },
    {
      "id": "3165",
      "name": "莫雷洛秘典",
      "cost": 2850,
      "icon": "assets/items/3165.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ap",
        "haste"
      ],
      "stats": {
        "hp": 350,
        "ap": 75,
        "haste": 15
      },
      "desc": "对敌方英雄造成魔法伤害时施加 <b>1</b> 层灼烧（每 <b>2</b> 次伤害触发一次）。",
      "original": "75 法术强度 350 生命值 15 技能急速 重伤 对敌方英雄造成 魔法伤害 时会施加持续3秒的 40%重伤 效果。",
      "mods": {
        "hp": 350,
        "ap": 75,
        "haste": 15
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "重伤"
    },
    {
      "id": "3168",
      "name": "不朽之路",
      "cost": 1100,
      "icon": "assets/items/3168.png",
      "tier": "boots",
      "tags": [
        "lifesteal",
        "omnivamp",
        "boots",
        "ms"
      ],
      "stats": {
        "omnivamp": 4,
        "ms": 45
      },
      "desc": "获得 <b>45</b> 点移动速度和 <b>4%</b> 全能吸血；生命值高于 <b>50%</b> 时伤害提高 <b>4%</b>。",
      "original": "45 移动速度 4% 全能吸血 杀戮 参与击杀英雄后获得0.6%全能吸血，可叠加至多10次。 现在到永远 在一半生命值以上时，造成4%额外伤害。 在一半生命值以下时，获得12%额外治疗值、护盾值和回复。",
      "mods": {
        "omnivamp": 4,
        "ms": 45,
        "dmgAmp": 0.04
      },
      "triggers": [],
      "passiveName": "杀戮·现在到永远"
    },
    {
      "id": "3170",
      "name": "迅速进军",
      "cost": 1000,
      "icon": "assets/items/3170.png",
      "tier": "boots",
      "tags": [
        "boots",
        "ms"
      ],
      "stats": {
        "ms": 65
      },
      "desc": "获得 <b>65</b> 点移动速度。",
      "original": "65 移动速度 迅捷步 将 减速 效果的效能降低25%。 诺克萨斯的狂热 获得相当于你5% 移动速度 的适应之力。",
      "mods": {
        "ms": 65
      },
      "triggers": [],
      "passiveName": "迅捷步·诺克萨斯的狂热"
    },
    {
      "id": "3171",
      "name": "猩红明朗",
      "cost": 900,
      "icon": "assets/items/3171.png",
      "tier": "boots",
      "tags": [
        "haste",
        "boots",
        "ms"
      ],
      "stats": {
        "haste": 20,
        "ms": 45
      },
      "desc": "获得 <b>45</b> 点移动速度和 <b>20</b> 点技能急速。",
      "original": "20 技能急速 45 移动速度 艾欧尼亚的洞悉 获得20召唤师技能急速。 诺克萨斯的急速 用技能增强或保护友军、用技能对敌军造成伤害或者施放召唤师技能会提供持续4秒的 0移动速度 。 【诺克萨斯的急速】每次施放技能只能被触发1次。",
      "mods": {
        "haste": 20,
        "ms": 45
      },
      "triggers": [],
      "passiveName": "艾欧尼亚的洞悉·诺克萨斯的急速"
    },
    {
      "id": "3172",
      "name": "炮铜胫甲",
      "cost": 1100,
      "icon": "assets/items/3172.png",
      "tier": "epic",
      "tags": [
        "as",
        "lifesteal",
        "ms"
      ],
      "stats": {
        "asPct": 45,
        "lifesteal": 5,
        "ms": 45
      },
      "desc": "装备后获得 攻击速度 <b>+45%</b>，生命偷取 <b>+5%</b>，移动速度 <b>+45</b>。",
      "original": "45% 攻击速度 45 移动速度 5% 生命偷取",
      "mods": {
        "asPct": 45,
        "lifesteal": 5,
        "ms": 45
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3173",
      "name": "带链碾碎者",
      "cost": 1250,
      "icon": "assets/items/3173.png",
      "tier": "boots",
      "tags": [
        "mr",
        "boots",
        "tenacity",
        "ms"
      ],
      "stats": {
        "mr": 25,
        "ms": 45
      },
      "desc": "获得 <b>45</b> 点移动速度、<b>25</b> 点魔法抗性；受到的魔法伤害降低 <b>6%</b>。",
      "original": "25 魔法抗性 45 移动速度 30% 韧性 诺克萨斯的不懈 (0秒) 在受到来自英雄的魔法伤害后，获得一个持续5秒的 0 魔法 护盾 。",
      "mods": {
        "mr": 25,
        "ms": 45,
        "dmgReducePct": 0.06
      },
      "triggers": [],
      "passiveName": "诺克萨斯的不懈"
    },
    {
      "id": "3174",
      "name": "装甲战靴",
      "cost": 1200,
      "icon": "assets/items/3174.png",
      "tier": "boots",
      "tags": [
        "armor",
        "boots",
        "ms"
      ],
      "stats": {
        "armor": 35,
        "ms": 45
      },
      "desc": "获得 <b>45</b> 点移动速度、<b>35</b> 点护甲；受到的攻击伤害降低 <b>10%</b>。",
      "original": "35 护甲 45 移动速度 镀板 使即将到来的攻击伤害降低10%。 诺克萨斯的耐久 (0秒) 在受到来自英雄的物理伤害后，获得一个持续5秒的 0 物理 护盾 。",
      "mods": {
        "armor": 35,
        "ms": 45,
        "dmgReducePct": 0.1
      },
      "triggers": [],
      "passiveName": "镀板·诺克萨斯的耐久"
    },
    {
      "id": "3175",
      "name": "灵能使之靴",
      "cost": 1100,
      "icon": "assets/items/3175.png",
      "tier": "boots",
      "tags": [
        "boots",
        "magicpen",
        "ms"
      ],
      "stats": {
        "ms": 45,
        "magicPenPct": 20
      },
      "desc": "获得 <b>45</b> 点移动速度和 <b>20%</b> 法术穿透。",
      "original": "20 法术穿透 8% 法术穿透 45 移动速度",
      "mods": {
        "ms": 45,
        "magicPenPct": 0.2
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3177",
      "name": "守护者之刃",
      "cost": 950,
      "icon": "assets/items/3177.png",
      "tier": "epic",
      "tags": [
        "hp",
        "ad",
        "lane",
        "haste"
      ],
      "stats": {
        "hp": 150,
        "ad": 30,
        "haste": 15
      },
      "desc": "装备后获得 生命值 <b>+150</b>，攻击力 <b>+30</b>，技能急速 <b>+15</b>。",
      "original": "30 攻击力 150 生命值 15 技能急速",
      "mods": {
        "hp": 150,
        "ad": 30,
        "haste": 15
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3179",
      "name": "黯影阔剑",
      "cost": 2800,
      "icon": "assets/items/3179.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "vision",
        "haste",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 60,
        "haste": 15,
        "lethality": 18
      },
      "desc": "对英雄的第一次普通攻击额外造成 <b>40</b> 点真实伤害；获得 <b>10</b> 点额外穿甲。",
      "original": "60 攻击力 18 穿甲 15 技能急速 夜行者 未被敌人看见达一小段时间后，你对英雄的下一次攻击造成额外 真实伤害 。 封锁 在你处在敌方侦察守卫和陷阱附近时，将其短暂显形。在显形守卫状态下，你的攻击对其造成额外伤害。",
      "mods": {
        "ad": 60,
        "haste": 15,
        "lethality": 28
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
              "amount": 40,
              "dmgType": "true"
            }
          ]
        }
      ],
      "passiveName": "夜行者·封锁"
    },
    {
      "id": "3181",
      "name": "破舰者",
      "cost": 3000,
      "icon": "assets/items/3181.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "ms"
      ],
      "stats": {
        "hp": 500,
        "ad": 40,
        "ms": 13
      },
      "desc": "对英雄的每第 <b>5</b> 次普通攻击额外造成 <b>60</b> 点物理伤害；获得 <b>20</b> 点额外护甲和魔法抗性。",
      "original": "40 攻击力 500 生命值 4% 移动速度 船长 对英雄和史诗级野怪的每第五次攻击造成 额外物理伤害 ，对建筑物造成更多伤害。 登舰小组 附近的友军攻城兵和超级士兵获得 护甲 和 魔法抗性 。",
      "mods": {
        "hp": 500,
        "ad": 40,
        "ms": 13,
        "armor": 20,
        "mr": 20
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {
            "every": 5
          },
          "effects": [
            {
              "type": "damage",
              "amount": 60,
              "dmgType": "physical"
            }
          ]
        }
      ],
      "passiveName": "船长·登舰小组"
    },
    {
      "id": "3184",
      "name": "守护者战锤",
      "cost": 950,
      "icon": "assets/items/3184.png",
      "tier": "epic",
      "tags": [
        "hp",
        "ad",
        "lifesteal",
        "lane"
      ],
      "stats": {
        "hp": 150,
        "ad": 25,
        "lifesteal": 5
      },
      "desc": "装备后获得 生命值 <b>+150</b>，攻击力 <b>+25</b>，生命偷取 <b>+5%</b>。",
      "original": "25 攻击力 150 生命值 5% 生命偷取",
      "mods": {
        "hp": 150,
        "ad": 25,
        "lifesteal": 5
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3190",
      "name": "钢铁烈阳之匣",
      "cost": 2200,
      "icon": "assets/items/3190.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "armor",
        "aura",
        "active",
        "haste"
      ],
      "stats": {
        "hp": 200,
        "armor": 30,
        "mr": 30,
        "haste": 10
      },
      "desc": "战斗开始时，为友方全体提供 <b>120</b> 点护盾。",
      "original": "200 生命值 30 护甲 30 魔法抗性 10 技能急速 虔诚 为附近友军提供 290 - 360护盾值 ，在2.5秒里持续衰减。",
      "mods": {
        "hp": 200,
        "armor": 30,
        "mr": 30,
        "haste": 10
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "shield",
              "amount": 120,
              "target": "allAllies"
            }
          ]
        }
      ],
      "passiveName": "虔诚"
    },
    {
      "id": "3211",
      "name": "幽魂斗篷",
      "cost": 1250,
      "icon": "assets/items/3211.png",
      "tier": "epic",
      "tags": [
        "hp",
        "regen",
        "mr"
      ],
      "stats": {
        "hp": 200,
        "mr": 35,
        "hpRegen": 10
      },
      "desc": "装备后获得 生命值 <b>+200</b>，魔法抗性 <b>+35</b>，每 5 秒回复 <b>10</b> 点生命值。",
      "original": "200 生命值 35 魔法抗性 100% 基础生命回复",
      "mods": {
        "hp": 200,
        "mr": 35
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3222",
      "name": "米凯尔的祝福",
      "cost": 2300,
      "icon": "assets/items/3222.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mana",
        "active",
        "haste",
        "tenacity"
      ],
      "stats": {
        "hp": 250,
        "haste": 15,
        "mpRegen": 10,
        "healPower": 12,
        "shieldPower": 12
      },
      "desc": "战斗开始时，解除生命值最低友军的所有控制并为其回复 <b>100</b> 点生命值。",
      "original": "250 生命值 100% 基础法力回复 12% 治疗和护盾强度 15 技能急速 纯化 移除一名友方英雄身上的所有控制类减益效果( 滞空 和 压制 除外)并为其回复 100 - 250生命值 。",
      "mods": {
        "hp": 250,
        "haste": 15,
        "healPower": 0.12,
        "shieldPower": 0.12
      },
      "triggers": [
        {
          "on": "battleStart",
          "cond": {},
          "effects": [
            {
              "type": "cleanse",
              "target": "lowestAlly"
            },
            {
              "type": "heal",
              "amount": 100,
              "target": "lowestAlly"
            }
          ]
        }
      ],
      "passiveName": "纯化"
    },
    {
      "id": "3302",
      "name": "界弓",
      "cost": 3000,
      "icon": "assets/items/3302.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "as",
        "onhit",
        "magicpen",
        "armorpen"
      ],
      "stats": {
        "ad": 30,
        "asPct": 35
      },
      "desc": "获得 <b>15</b> 点额外护甲和魔法抗性，以及 <b>10%</b> 护甲与法术穿透。",
      "original": "30 攻击力 35% 攻击速度 晦影 攻击造成 0额外魔法伤害 攻击特效 。 交相 对抗英雄时，在 光明 特效和 黑暗 特效之间轮换： 附带 光明 特效的攻击提供持续5秒的 护甲 和 魔抗 。 附带 黑暗 特效的攻击提供持续5秒的10% 护甲穿透 和 法术穿透 。",
      "mods": {
        "ad": 30,
        "asPct": 35,
        "armor": 15,
        "mr": 15,
        "armorPenPct": 0.1,
        "magicPenPct": 0.1
      },
      "triggers": [],
      "passiveName": "晦影·交相"
    },
    {
      "id": "3330",
      "name": "草间人",
      "cost": 0,
      "icon": "assets/items/3330.png",
      "tier": "basic",
      "tags": [
        "active",
        "jungle",
        "lane",
        "trinket",
        "vision"
      ],
      "stats": {},
      "desc": "战斗开始时获得 <b>20</b> 点护盾。",
      "original": "不能售出 主动 - 饰品： 放置一个持续0秒的草间人，并且现身于敌人视野时会对敌人做出和费德提克一样的动作。每0秒储存1层充能，至多可储存2层充能。 敌方英雄在接近草间人时会将其激活，使该草间人假装进行一个随机的动作，然后该草间人会四分五裂。",
      "mods": {
        "startShield": 20
      },
      "triggers": [],
      "passiveName": "饰品"
    },
    {
      "id": "3340",
      "name": "侦察守卫",
      "cost": 0,
      "icon": "assets/items/3340.png",
      "tier": "basic",
      "tags": [
        "active",
        "jungle",
        "lane",
        "trinket",
        "vision"
      ],
      "stats": {},
      "desc": "战斗开始时获得 <b>20</b> 点护盾。",
      "original": "主动 ( 210 - 90 秒，最大2层充能) 放置一个 隐形 的侦察守卫来提供视野，持续 90 - 120 秒。",
      "mods": {
        "startShield": 20
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3363",
      "name": "远见改造",
      "cost": 0,
      "icon": "assets/items/3363.png",
      "tier": "basic",
      "tags": [
        "active",
        "trinket",
        "vision"
      ],
      "stats": {},
      "desc": "战斗开始时获得 <b>20</b> 点护盾和 <b>20</b> 点攻击距离。",
      "original": "主动 ( 198 - 99 秒) 显形一个远方区域2秒并留下一个守卫，这个守卫会在侦测到一个敌方英雄后到期。",
      "mods": {
        "startShield": 20,
        "range": 20
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3364",
      "name": "神谕透镜",
      "cost": 0,
      "icon": "assets/items/3364.png",
      "tier": "basic",
      "tags": [
        "active",
        "trinket",
        "vision"
      ],
      "stats": {},
      "desc": "战斗开始时获得 <b>20</b> 点护盾。",
      "original": "主动 ( 160 - 100 秒，最大2层充能) 显形你周围的敌方侦察守卫和陷阱，持续8秒。",
      "mods": {
        "startShield": 20
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3430",
      "name": "毁坏仪式",
      "cost": 2500,
      "icon": "assets/items/3430.png",
      "tier": "legendary",
      "tags": [
        "crit",
        "ap",
        "haste"
      ],
      "stats": {
        "ap": 50,
        "crit": 25,
        "haste": 15
      },
      "desc": "获得 <b>5%</b> 额外暴击几率；暴击时为生命值最低的友军提供 <b>50</b> 点护盾。",
      "original": "50 法术强度 15 技能急速 25% 暴击几率 怒火与破坏 在施放技能时，获得持续6秒的 2.5%暴击几率 ，最多可叠加至 20%。 打捞残骸 你的技能有几率(等同于你的 暴击几率 )给你或你的目标友军提供持续3秒的 0护盾值 。",
      "mods": {
        "ap": 50,
        "crit": 30,
        "haste": 15
      },
      "triggers": [
        {
          "on": "crit",
          "cond": {},
          "effects": [
            {
              "type": "shield",
              "amount": 50,
              "target": "lowestAlly"
            }
          ]
        }
      ],
      "passiveName": "怒火与破坏·打捞残骸"
    },
    {
      "id": "3504",
      "name": "炽热香炉",
      "cost": 2200,
      "icon": "assets/items/3504.png",
      "tier": "legendary",
      "tags": [
        "as",
        "ap",
        "mana",
        "ms"
      ],
      "stats": {
        "ap": 45,
        "ms": 13,
        "mpRegen": 12,
        "healPower": 10,
        "shieldPower": 10
      },
      "desc": "为友军提供治疗或护盾时，友方全体获得 <b>25%</b> 攻击速度，持续 1 回合。",
      "original": "45 法术强度 10% 治疗和护盾强度 125% 基础法力回复 4% 移动速度 圣洁化 对一名友方英雄施加治疗或护盾时，会使你们两个都获得持续6秒的强化，提供 25%攻击速度 和 20魔法伤害 攻击特效 。",
      "mods": {
        "ap": 45,
        "ms": 13,
        "healPower": 0.1,
        "shieldPower": 0.1
      },
      "triggers": [
        {
          "on": "shieldGain",
          "cond": {},
          "effects": [
            {
              "type": "buff",
              "stat": "asPct",
              "turns": 1,
              "target": "allAllies",
              "amount": 25
            }
          ]
        }
      ],
      "passiveName": "圣洁化"
    },
    {
      "id": "3508",
      "name": "夺萃之镰",
      "cost": 3050,
      "icon": "assets/items/3508.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "crit",
        "mana",
        "haste",
        "onhit"
      ],
      "stats": {
        "ad": 50,
        "crit": 25,
        "haste": 20
      },
      "desc": "施放技能后，你的下一次普通攻击额外造成 <b>40</b> 点物理伤害。",
      "original": "50 攻击力 20 技能急速 25% 暴击几率 咒刃 施放技能后，你的下一次普通攻击会造成 额外物理伤害 并提供 法力值 攻击特效 。",
      "mods": {
        "ad": 50,
        "crit": 25,
        "haste": 20
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "damage",
              "amount": 40,
              "dmgType": "physical"
            }
          ]
        }
      ],
      "passiveName": "咒刃"
    },
    {
      "id": "3599",
      "name": "卡莉丝塔的黑色长矛",
      "cost": 0,
      "icon": "assets/items/3599.png",
      "tier": "basic",
      "tags": [
        "consumable"
      ],
      "stats": {},
      "desc": "获得 <b>10%</b> 攻击速度。",
      "original": "主动 - 消耗： 选择一位友军进行绑定，让该友军在该局的剩余时间里成为誓约者。誓约者在你附近时，你和誓约者彼此都会得到强化。",
      "mods": {
        "asPct": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3600",
      "name": "卡莉丝塔的黑色长矛",
      "cost": 0,
      "icon": "assets/items/3600.png",
      "tier": "basic",
      "tags": [
        "consumable"
      ],
      "stats": {},
      "desc": "获得 <b>10%</b> 攻击速度。",
      "original": "主动 - 消耗： 选择一位友军进行绑定，让该友军在该局的剩余时间里成为誓约者。誓约者在你附近时，你和誓约者彼此都会得到强化。 需要使用 卡莉丝塔 的终极技能。",
      "mods": {
        "asPct": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3742",
      "name": "亡者的板甲",
      "cost": 2900,
      "icon": "assets/items/3742.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "armor",
        "slow",
        "ms"
      ],
      "stats": {
        "hp": 350,
        "armor": 55,
        "ms": 13
      },
      "desc": "获得 <b>20</b> 点额外移动速度；普通攻击额外造成 <b>25</b> 点物理伤害。",
      "original": "350 生命值 55 护甲 4% 移动速度 沉船者 在移动时，积攒至多 20额外移动速度 。你的下一次攻击会释放掉已积攒的移动速度来造成 额外物理伤害 。 永不沉没 使所受的 减速 效果的效能降低15%。",
      "mods": {
        "hp": 350,
        "armor": 55,
        "ms": 33,
        "basicBonus": 25
      },
      "triggers": [],
      "passiveName": "沉船者·永不沉没"
    },
    {
      "id": "3748",
      "name": "巨型九头蛇",
      "cost": 3300,
      "icon": "assets/items/3748.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "regen",
        "ad",
        "onhit"
      ],
      "stats": {
        "hp": 600,
        "ad": 40
      },
      "desc": "普通攻击额外对敌方全体造成 <b>30</b> 点物理伤害，并为你回复 <b>15</b> 点生命值。",
      "original": "40 攻击力 600 生命值 顺劈 攻击附带 物理伤害 并对目标身后的敌人们造成物理伤害。 刚斩 强化你的下一次 顺劈 ，使其造成 额外物理伤害 攻击特效 并对目标身后的敌人们造成 额外物理伤害 。",
      "mods": {
        "hp": 600,
        "ad": 40
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "physical",
              "target": "allEnemies"
            },
            {
              "type": "heal",
              "amount": 15,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "顺劈·刚斩"
    },
    {
      "id": "3801",
      "name": "晶体护腕",
      "cost": 800,
      "icon": "assets/items/3801.png",
      "tier": "epic",
      "tags": [
        "hp",
        "regen"
      ],
      "stats": {
        "hp": 200,
        "hpRegen": 10
      },
      "desc": "装备后获得 生命值 <b>+200</b>，每 5 秒回复 <b>10</b> 点生命值。",
      "original": "200 生命值 100% 基础生命回复",
      "mods": {
        "hp": 200
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3802",
      "name": "遗失的章节",
      "cost": 1200,
      "icon": "assets/items/3802.png",
      "tier": "epic",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "mp": 300,
        "ap": 40,
        "haste": 10
      },
      "desc": "获得 <b>100</b> 点额外法力；每回合开始时回复 <b>10</b> 点生命值。",
      "original": "40 法术强度 300 法力 10 技能急速 启蒙 升级时会在3秒里持续回复共 20%最大法力值 。",
      "mods": {
        "mp": 400,
        "ap": 40,
        "haste": 10
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 10,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "启蒙"
    },
    {
      "id": "3803",
      "name": "万世催化石",
      "cost": 1300,
      "icon": "assets/items/3803.png",
      "tier": "epic",
      "tags": [
        "hp",
        "regen",
        "mana"
      ],
      "stats": {
        "hp": 300,
        "mp": 375
      },
      "desc": "施放技能时回复 <b>20</b> 点生命值。",
      "original": "300 生命值 375 法力 永恒 将来自英雄的 10%所受伤害 回复为 法力值 。 施放一个技能时， 治疗自身相当于25%法力 消耗的生命值。",
      "mods": {
        "hp": 300,
        "mp": 375
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 20,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "永恒"
    },
    {
      "id": "3814",
      "name": "夜之锋刃",
      "cost": 3000,
      "icon": "assets/items/3814.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "hp": 250,
        "ad": 50,
        "lethality": 15
      },
      "desc": "战斗开始时获得 <b>120</b> 点护盾。",
      "original": "50 攻击力 15 穿甲 250 生命值 废除 提供一层法术护盾来格挡下一个敌方技能。",
      "mods": {
        "hp": 250,
        "ad": 50,
        "lethality": 15,
        "startShield": 120
      },
      "triggers": [],
      "passiveName": "废除"
    },
    {
      "id": "3865",
      "name": "云游图鉴",
      "cost": 400,
      "icon": "assets/items/3865.png",
      "tier": "basic",
      "tags": [
        "hp",
        "mana",
        "vision",
        "gold",
        "lane"
      ],
      "stats": {},
      "desc": "每回合获得 <b>1</b> 金币；战斗开始时获得 <b>20</b> 点护盾。",
      "original": "",
      "mods": {
        "goldPerRound": 1,
        "startShield": 20
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "3869",
      "name": "星界据守",
      "cost": 400,
      "icon": "assets/items/3869.png",
      "tier": "basic",
      "tags": [
        "hp",
        "regen",
        "mana",
        "vision",
        "gold",
        "lane"
      ],
      "stats": {
        "hp": 200,
        "hpRegen": 8,
        "mpRegen": 8
      },
      "desc": "每回合获得 <b>1</b> 金币；战斗开始时获得 <b>40</b> 点护盾。",
      "original": "200 生命值 75% 基础生命回复 75% 基础法力回复 9 金币/10秒 神峰庇佑 使所承受的来自英雄的伤害降低，受到来自英雄的伤害后会存留2秒。当这个效果结束时，对附近敌人造成持续1.5秒的50%减速。 主动 (4层充能) 放置一个 隐形 的侦察守卫来提供视野。",
      "mods": {
        "hp": 200,
        "goldPerRound": 1,
        "startShield": 40
      },
      "triggers": [],
      "passiveName": "神峰庇佑"
    },
    {
      "id": "3870",
      "name": "圆梦使者",
      "cost": 400,
      "icon": "assets/items/3870.png",
      "tier": "basic",
      "tags": [
        "hp",
        "regen",
        "mana",
        "vision",
        "gold",
        "lane"
      ],
      "stats": {
        "hp": 200,
        "hpRegen": 8,
        "mpRegen": 8
      },
      "desc": "每回合获得 <b>1</b> 金币；战斗开始时获得 <b>40</b> 点护盾。",
      "original": "200 生命值 75% 基础生命回复 75% 基础法力回复 9 金币/10秒 圆梦使者 为另一个友军提供治疗或护盾时，美梦泡泡会飞向目标队友，持续3秒。该友军的下一次攻击造成 额外魔法伤害 攻击特效 并且所受的下一段伤害降低。 主动 (4层充能) 放置一个 隐形 的侦察守卫来提供视野。",
      "mods": {
        "hp": 200,
        "goldPerRound": 1,
        "startShield": 40
      },
      "triggers": [],
      "passiveName": "圆梦使者"
    },
    {
      "id": "3871",
      "name": "扎兹沙克的溃口",
      "cost": 400,
      "icon": "assets/items/3871.png",
      "tier": "basic",
      "tags": [
        "hp",
        "regen",
        "mana",
        "vision",
        "gold",
        "lane"
      ],
      "stats": {
        "hp": 200,
        "hpRegen": 8,
        "mpRegen": 8
      },
      "desc": "每回合获得 <b>1</b> 金币；战斗开始时获得 <b>40</b> 点护盾。",
      "original": "200 生命值 75% 基础生命回复 75% 基础法力回复 9 金币/10秒 虚空扩爆 对英雄造成技能伤害会引发一次爆炸，造成 魔法伤害 。 主动 (4层充能) 放置一个 隐形 的侦察守卫来提供视野。",
      "mods": {
        "hp": 200,
        "goldPerRound": 1,
        "startShield": 40
      },
      "triggers": [],
      "passiveName": "虚空扩爆"
    },
    {
      "id": "3876",
      "name": "摩天雪橇",
      "cost": 400,
      "icon": "assets/items/3876.png",
      "tier": "basic",
      "tags": [
        "hp",
        "regen",
        "mana",
        "vision",
        "gold",
        "lane"
      ],
      "stats": {
        "hp": 200,
        "hpRegen": 8,
        "mpRegen": 8
      },
      "desc": "每回合获得 <b>1</b> 金币；战斗开始时获得 <b>40</b> 点护盾。",
      "original": "200 生命值 75% 基础生命回复 75% 基础法力回复 9 金币/10秒 雪橇出击 减速 或 定身 一名处在友军附近的敌方英雄时，会为你和附近的一名友军回复 生命值 并提供在2.5秒里持续衰减的 20%移动速度 。 主动 (4层充能) 放置一个 隐形 的侦察守卫来提供视野。",
      "mods": {
        "hp": 200,
        "goldPerRound": 1,
        "startShield": 40
      },
      "triggers": [],
      "passiveName": "雪橇出击"
    },
    {
      "id": "3877",
      "name": "血鸣",
      "cost": 400,
      "icon": "assets/items/3877.png",
      "tier": "basic",
      "tags": [
        "hp",
        "regen",
        "mana",
        "vision",
        "gold",
        "lane"
      ],
      "stats": {
        "hp": 200,
        "hpRegen": 8,
        "mpRegen": 8
      },
      "desc": "每回合获得 <b>1</b> 金币；战斗开始时获得 <b>40</b> 点护盾。",
      "original": "200 生命值 75% 基础生命回复 75% 基础法力回复 9 金币/10秒 咒刃 施放技能后，你的下一次普通攻击会造成 额外物理伤害 攻击特效 。如果目标是英雄，则使其承受的伤害提升，持续4秒。 主动 (4层充能) 放置一个 隐形 的侦察守卫来提供视野。",
      "mods": {
        "hp": 200,
        "goldPerRound": 1,
        "startShield": 40
      },
      "triggers": [],
      "passiveName": "咒刃"
    },
    {
      "id": "3916",
      "name": "湮灭宝珠",
      "cost": 800,
      "icon": "assets/items/3916.png",
      "tier": "epic",
      "tags": [
        "ap"
      ],
      "stats": {
        "ap": 25
      },
      "desc": "对敌方英雄造成魔法伤害时施加 <b>1</b> 层灼烧（每 <b>2</b> 次伤害触发一次）。",
      "original": "25 法术强度 重伤 对敌方英雄造成 魔法伤害 时会施加持续3秒的 40%重伤 效果。",
      "mods": {
        "ap": 25
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "重伤"
    },
    {
      "id": "4003",
      "name": "救生索",
      "cost": 1600,
      "icon": "assets/items/4003.png",
      "tier": "epic",
      "tags": [
        "ad",
        "ms",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 25,
        "ms": 13,
        "lethality": 5
      },
      "desc": "获得 <b>15</b> 点移动速度。",
      "original": "25 攻击力 5 穿甲 4% 移动速度 主动 - 灵魂之锚 (0秒) 标记你的当前位置。在4秒后，回到被标记的位置。 你可以在 灵魂之锚 期间的任一时间点进行重新施放以提前回到你标记的位置。",
      "mods": {
        "ad": 25,
        "ms": 28,
        "lethality": 5
      },
      "triggers": [],
      "passiveName": "灵魂之锚"
    },
    {
      "id": "4004",
      "name": "幽魂弯刀",
      "cost": 2800,
      "icon": "assets/items/4004.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "ms",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 50,
        "ms": 13,
        "lethality": 15
      },
      "desc": "获得 <b>15</b> 点额外移动速度和 <b>10</b> 点额外穿甲。",
      "original": "50 攻击力 15 穿甲 4% 移动速度 主动 - 灵魂之锚 (0秒) 标记你的当前位置。在4秒后，回到被标记的位置。 你可以在 灵魂之锚 期间的任一时间点进行重新施放以提前回到你标记的位置。",
      "mods": {
        "ad": 50,
        "ms": 28,
        "lethality": 25
      },
      "triggers": [],
      "passiveName": "灵魂之锚"
    },
    {
      "id": "4005",
      "name": "帝国指令",
      "cost": 2400,
      "icon": "assets/items/4005.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "ap": 60,
        "haste": 15,
        "mpRegen": 15
      },
      "desc": "对敌人施加控制效果时，使其获得 <b>1</b> 层易伤，持续 2 回合；获得 <b>20</b> 点额外技能急速。",
      "original": "60 法术强度 15 技能急速 150% 基础法力回复 控制 你的带有 定身 效果的那些技能获得 20技能急速。 命令 在 定身 一个敌方英雄时，为其打上标记，施加持续4秒的7% 易损 。",
      "mods": {
        "ap": 60,
        "haste": 35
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
          ]
        }
      ],
      "passiveName": "控制·命令"
    },
    {
      "id": "4010",
      "name": "放血者的诅咒",
      "cost": 2500,
      "icon": "assets/items/4010.png",
      "tier": "legendary",
      "tags": [
        "mr",
        "ap",
        "haste",
        "magicpen",
        "hp"
      ],
      "stats": {
        "hp": 350,
        "ap": 60,
        "haste": 15
      },
      "desc": "获得 <b>15%</b> 额外法术穿透；造成魔法伤害时施加 <b>1</b> 层易伤。",
      "original": "60 法术强度 350 生命值 15 技能急速 恶劣衰朽 用技能或被动对英雄造成 魔法伤害 时，会对其造成持续6秒的 7.5%魔法抗性削减 。(可叠加4次)。",
      "mods": {
        "hp": 350,
        "ap": 60,
        "haste": 15,
        "magicPenPct": 0.15
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "status",
              "status": "vulnerable",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "恶劣衰朽"
    },
    {
      "id": "4011",
      "name": "花晓之剑",
      "cost": 2500,
      "icon": "assets/items/4011.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ap",
        "haste",
        "onhit"
      ],
      "stats": {
        "hp": 200,
        "ap": 45,
        "haste": 15,
        "healPower": 12,
        "shieldPower": 12
      },
      "desc": "普通攻击为生命值最低的友军回复 <b>25</b> 点生命值；获得 <b>15%</b> 额外治疗强度。",
      "original": "45 法术强度 200 生命值 12% 治疗和护盾强度 15 技能急速 欢腾 你每拥有 1%治疗和护盾强度 ，就会获得+ 1.2%攻击速度 。 薄荷 攻击特效 ，为你附近 生命值最低的那个友方英雄治疗 0生命值，优先治疗更低生命值的友军。",
      "mods": {
        "hp": 200,
        "ap": 45,
        "haste": 15,
        "healPower": 0.27,
        "shieldPower": 0.12
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 25,
              "target": "lowestAlly"
            }
          ]
        }
      ],
      "passiveName": "欢腾·薄荷"
    },
    {
      "id": "4012",
      "name": "食罪者",
      "cost": 3000,
      "icon": "assets/items/4012.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "armor",
        "tenacity"
      ],
      "stats": {
        "hp": 300,
        "armor": 45,
        "mr": 45
      },
      "desc": "战斗开始时获得 <b>200</b> 点护盾。",
      "original": "300 生命值 45 护甲 45 魔法抗性 30% 韧性 盛宴： 每当一个附近的友方英雄受到一个定身类控制效果的影响时，你会转而晕眩，时长相当于该控制效果的时长(20 (0秒))。",
      "mods": {
        "hp": 300,
        "armor": 45,
        "mr": 45,
        "startShield": 200
      },
      "triggers": [],
      "passiveName": "盛宴"
    },
    {
      "id": "4013",
      "name": "闪电穗带",
      "cost": 3000,
      "icon": "assets/items/4013.png",
      "tier": "legendary",
      "tags": [
        "mr",
        "armor",
        "ap",
        "tenacity"
      ],
      "stats": {
        "ap": 70,
        "armor": 30,
        "mr": 30
      },
      "desc": "技能伤害会连锁至另一名敌人，额外造成 <b>40</b> 点魔法伤害；你的技能伤害降低 <b>10%</b>。",
      "original": "70 法术强度 30 护甲 30 魔法抗性 30% 韧性 连锁闪电： 你造成的技能伤害降低20%。受到过你的技能伤害的那些敌人，每过1秒就会将你对其造成的66.6%技能伤害连锁给一名附近的敌人，优先选择英雄。",
      "mods": {
        "ap": 70,
        "armor": 30,
        "mr": 30,
        "magicAmp": -0.1
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "damage",
              "amount": 40,
              "dmgType": "magic",
              "target": "randomEnemy"
            }
          ]
        }
      ],
      "passiveName": "连锁闪电"
    },
    {
      "id": "4015",
      "name": "困惑",
      "cost": 2500,
      "icon": "assets/items/4015.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "haste",
        "ms",
        "magicpen",
        "armorpen",
        "mana"
      ],
      "stats": {
        "ap": 60,
        "ms": 16,
        "armorPenPct": 22,
        "magicPenPct": 30,
        "mpRegen": 50
      },
      "desc": "对最大生命值高于你的敌人造成的伤害提高 <b>12%</b>。",
      "original": "60 法术强度 5% 移动速度 22% 护甲穿透 30% 法术穿透 500% 基础法力回复 巨人杀手 对最大生命值高于你的敌方英雄至多造成15%额外伤害。 当最大生命值差异大于3000时，即可达到最大伤害值提升。",
      "mods": {
        "ap": 60,
        "ms": 16,
        "armorPenPct": 0.22,
        "magicPenPct": 0.3,
        "dmgAmp": 0.12
      },
      "triggers": [],
      "passiveName": "巨人杀手"
    },
    {
      "id": "4016",
      "name": "无言承诺",
      "cost": 2500,
      "icon": "assets/items/4016.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "haste"
      ],
      "stats": {
        "ap": 50,
        "haste": 25,
        "healPower": 15,
        "shieldPower": 15
      },
      "desc": "获得 <b>10</b> 点额外法术强度和 <b>10</b> 点额外技能急速。",
      "original": "50 法术强度 15% 治疗和护盾强度 25 技能急速 承诺 获得被你 承诺 的 友军的10% 法术强度 ，并为被你 承诺 的友军提供你的10% 技能急速。 主动 (0秒) 承诺 对一名友军做出 承诺 。",
      "mods": {
        "ap": 60,
        "haste": 35,
        "healPower": 0.15,
        "shieldPower": 0.15
      },
      "triggers": [],
      "passiveName": "承诺"
    },
    {
      "id": "4017",
      "name": "恶火小斧",
      "cost": 2500,
      "icon": "assets/items/4017.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 40,
        "lethality": 12
      },
      "desc": "技能命中后施加 <b>2</b> 层灼烧。",
      "original": "40 攻击力 12 穿甲 烧焦 每个目标 (0秒) 你的下一个技能在命中时，会 灼烧 敌人，在4秒里持续造成 共0到0当前生命值的物理伤害 ，基于目标超过你的 最大生命值 而提升。 额外伤害的最大值会在3000生命值差异时达到",
      "mods": {
        "ad": 40,
        "lethality": 12
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 2
            }
          ]
        }
      ],
      "passiveName": "烧焦"
    },
    {
      "id": "4401",
      "name": "自然之力",
      "cost": 2800,
      "icon": "assets/items/4401.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "ms"
      ],
      "stats": {
        "hp": 400,
        "mr": 55,
        "ms": 13
      },
      "desc": "获得 <b>15</b> 点额外移动速度；每 <b>2</b> 回合开始时获得 <b>20</b> 点魔法抗性，持续 2 回合。",
      "original": "400 生命值 55 魔法抗性 4% 移动速度 坚定 受到8次来自英雄的魔法伤害后，获得 70魔法抗性 和 6%额外移动速度 。",
      "mods": {
        "hp": 400,
        "mr": 55,
        "ms": 28
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "buff",
              "stat": "mr",
              "turns": 2,
              "target": "self",
              "amount": 20
            }
          ]
        }
      ],
      "passiveName": "坚定"
    },
    {
      "id": "4402",
      "name": "激发之匣",
      "cost": 2950,
      "icon": "assets/items/4402.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "mana",
        "haste"
      ],
      "stats": {
        "hp": 400,
        "mp": 300,
        "ad": 30,
        "haste": 10
      },
      "desc": "每回合开始时回复 <b>15</b> 点生命值；施放技能时回复 <b>40</b> 点生命值。",
      "original": "30 攻击力 400 生命值 300 法力 10 技能急速 永恒： 承受来自英雄的伤害时，你会回复相当于15%折前伤害值的法力值；花费法力时，你会回复相当于25%法力消耗的生命值，每次施法每秒最多治疗20生命值。 激发： 在使用一次技能后，在3秒里持续回复共 3%已损失生命值 和 3%已损失法力值 。 “挫败那些诺克萨斯人” - 神庙守卫鲍迪尔",
      "mods": {
        "hp": 400,
        "mp": 300,
        "ad": 30,
        "haste": 10
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 15,
              "target": "self"
            }
          ]
        },
        {
          "on": "cardPlayed",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 40,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "永恒·激发"
    },
    {
      "id": "4403",
      "name": "金铲铲",
      "cost": 7187,
      "icon": "assets/items/4403.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "regen",
        "armor",
        "ad",
        "crit",
        "as",
        "lifesteal"
      ],
      "stats": {
        "hp": 250,
        "mp": 250,
        "ad": 70,
        "ap": 120,
        "armor": 30,
        "mr": 30,
        "asPct": 50,
        "crit": 30,
        "haste": 20,
        "lifesteal": 10,
        "ms": 33,
        "hpRegen": 10,
        "mpRegen": 10
      },
      "desc": "你造成的伤害提高 <b>25%</b>；每回合开始时对敌方全体造成 <b>40</b> 点真实伤害。",
      "original": "70 攻击力 120 法术强度 50% 攻击速度 30% 暴击几率 250 生命值 30 护甲 30 魔法抗性 250 法力 20 技能急速 10% 移动速度 10% 生命偷取 100% 基础生命回复 100% 基础法力回复 正在搞事： 你正处在永久的火力全开中！ “它必须做点儿什么……” “错了，它什么都做得到！”",
      "mods": {
        "hp": 250,
        "mp": 250,
        "ad": 70,
        "ap": 120,
        "armor": 30,
        "mr": 30,
        "asPct": 50,
        "crit": 30,
        "haste": 20,
        "lifesteal": 10,
        "ms": 33,
        "dmgAmp": 0.25
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 40,
              "dmgType": "true",
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "正在搞事"
    },
    {
      "id": "4628",
      "name": "视界专注",
      "cost": 2700,
      "icon": "assets/items/4628.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "haste"
      ],
      "stats": {
        "ap": 75,
        "haste": 25
      },
      "desc": "对距离较远的敌人造成的伤害提高 <b>12%</b>。",
      "original": "75 法术强度 25 技能急速 高能射击 在对600码或更远的英雄造成技能伤害时，将其 显形 6秒。 专注 在 高能射击 触发时， 显形 目标1400码内的所有其它敌方英雄3秒。",
      "mods": {
        "ap": 75,
        "haste": 25,
        "dmgAmp": 0.12
      },
      "triggers": [],
      "passiveName": "高能射击·专注"
    },
    {
      "id": "4629",
      "name": "星界驱驰",
      "cost": 3000,
      "icon": "assets/items/4629.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ap",
        "ms",
        "haste"
      ],
      "stats": {
        "hp": 350,
        "ap": 70,
        "haste": 25,
        "ms": 13
      },
      "desc": "获得 <b>15</b> 点额外移动速度；造成魔法伤害时，你的伤害提高 <b>5%</b>，持续 1 回合。",
      "original": "70 法术强度 350 生命值 25 技能急速 4% 移动速度 咒舞 对英雄造成 魔法伤害 或 真实伤害 时会提供 移动速度 ，持续4秒。",
      "mods": {
        "hp": 350,
        "ap": 70,
        "haste": 25,
        "ms": 28,
        "dmgAmp": 0.05
      },
      "triggers": [],
      "passiveName": "咒舞"
    },
    {
      "id": "4630",
      "name": "枯萎珠宝",
      "cost": 1100,
      "icon": "assets/items/4630.png",
      "tier": "epic",
      "tags": [
        "magicpen",
        "ap"
      ],
      "stats": {
        "ap": 25,
        "magicPenPct": 13
      },
      "desc": "装备后获得 法术强度 <b>+25</b>，法术穿透 <b>+13%</b>。",
      "original": "25 法术强度 13% 法术穿透",
      "mods": {
        "ap": 25,
        "magicPenPct": 0.13
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "4632",
      "name": "翠绿屏障",
      "cost": 1600,
      "icon": "assets/items/4632.png",
      "tier": "epic",
      "tags": [
        "mr",
        "ap"
      ],
      "stats": {
        "ap": 40,
        "mr": 25
      },
      "desc": "战斗开始时获得 <b>80</b> 点护盾。",
      "original": "40 法术强度 25 魔法抗性 废除 提供一层法术护盾来格挡下一个敌方技能。",
      "mods": {
        "ap": 40,
        "mr": 25,
        "startShield": 80
      },
      "triggers": [],
      "passiveName": "废除"
    },
    {
      "id": "4633",
      "name": "裂隙制造者",
      "cost": 3100,
      "icon": "assets/items/4633.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ap",
        "haste",
        "omnivamp"
      ],
      "stats": {
        "hp": 350,
        "ap": 70,
        "haste": 15
      },
      "desc": "你造成的伤害提高 <b>5%</b>；每回合结束时回复 <b>15</b> 点生命值。",
      "original": "70 法术强度 350 生命值 15 技能急速 虚空腐蚀 在与敌方英雄作战时，每过1秒，就会造成2%额外伤害，至多至8%。在最大强度时，获得 全能吸血 。 虚空灌注 获得相当于你2% 额外生命值 的 法术强度 。",
      "mods": {
        "hp": 350,
        "ap": 70,
        "haste": 15,
        "dmgAmp": 0.05,
        "roundHeal": 15
      },
      "triggers": [],
      "passiveName": "虚空腐蚀·虚空灌注"
    },
    {
      "id": "4638",
      "name": "戒备眼石",
      "cost": 1100,
      "icon": "assets/items/4638.png",
      "tier": "epic",
      "tags": [
        "hp",
        "mr",
        "armor",
        "vision",
        "active",
        "haste"
      ],
      "stats": {
        "hp": 150,
        "armor": 10,
        "mr": 15,
        "haste": 10
      },
      "desc": "战斗开始时获得 <b>60</b> 点护盾；每回合结束时回复 <b>10</b> 点生命值。",
      "original": "150 生命值 10 技能急速 10 护甲 15 魔法抗性 奥术窖藏 这件装备至多可储存3个已购买的控制守卫。",
      "mods": {
        "hp": 150,
        "armor": 10,
        "mr": 15,
        "haste": 10,
        "startShield": 60,
        "roundHeal": 10
      },
      "triggers": [],
      "passiveName": "奥术窖藏"
    },
    {
      "id": "4642",
      "name": "班德尔玻璃镜",
      "cost": 900,
      "icon": "assets/items/4642.png",
      "tier": "epic",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "ap": 20,
        "haste": 10,
        "mpRegen": 10
      },
      "desc": "装备后获得 法术强度 <b>+20</b>，技能急速 <b>+10</b>，每 5 秒回复 <b>10</b> 点法力。",
      "original": "20 法术强度 100% 基础法力回复 10 技能急速",
      "mods": {
        "ap": 20,
        "haste": 10
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "4643",
      "name": "警觉眼石",
      "cost": 2300,
      "icon": "assets/items/4643.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "armor",
        "vision",
        "active",
        "haste"
      ],
      "stats": {
        "hp": 250,
        "armor": 25,
        "mr": 30,
        "haste": 20
      },
      "desc": "战斗开始时获得 <b>60</b> 点护盾；每回合结束时回复 <b>15</b> 点生命值。",
      "original": "250 生命值 20 技能急速 25 护甲 30 魔法抗性 奥术窖藏 这件装备至多可储存3个已购买的控制守卫。 注视： 使你的侦察守卫和控制守卫的放置上限提升1。",
      "mods": {
        "hp": 250,
        "armor": 25,
        "mr": 30,
        "haste": 20,
        "startShield": 60,
        "roundHeal": 15
      },
      "triggers": [],
      "passiveName": "奥术窖藏·注视"
    },
    {
      "id": "4645",
      "name": "影焰",
      "cost": 3200,
      "icon": "assets/items/4645.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "magicpen"
      ],
      "stats": {
        "ap": 110,
        "magicPenPct": 15
      },
      "desc": "对生命值低于 <b>40%</b> 的敌人造成的伤害提高 <b>20%</b>。",
      "original": "110 法术强度 15 法术穿透 余烬绽放 魔法伤害 和 真实伤害 会 暴击 低于40%生命值的敌人，造成20%提升伤害。",
      "mods": {
        "ap": 110,
        "magicPenPct": 0.15,
        "lowHpAmp": 0.2
      },
      "triggers": [],
      "passiveName": "余烬绽放"
    },
    {
      "id": "4646",
      "name": "风暴狂涌",
      "cost": 2800,
      "icon": "assets/items/4646.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "gold",
        "ms",
        "magicpen"
      ],
      "stats": {
        "ap": 90,
        "ms": 20,
        "magicPenPct": 15
      },
      "desc": "每造成 <b>3</b> 次伤害，对敌方造成 <b>60</b> 点魔法伤害。",
      "original": "90 法术强度 15 法术穿透 6% 移动速度 风暴掠袭 在2.5秒内对一个英雄造成相当于其25%最大生命值的伤害时，对其施加 风啸 。 风啸 在2秒后，造成 魔法伤害 。如果目标在 风啸 触发前阵亡，那么它会对附近的敌人们造成伤害。",
      "mods": {
        "ap": 90,
        "ms": 20,
        "magicPenPct": 0.15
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
              "amount": 60,
              "dmgType": "magic"
            }
          ]
        }
      ],
      "passiveName": "风暴掠袭·风啸"
    },
    {
      "id": "6333",
      "name": "死亡之舞",
      "cost": 3300,
      "icon": "assets/items/6333.png",
      "tier": "legendary",
      "tags": [
        "armor",
        "ad",
        "haste"
      ],
      "stats": {
        "ad": 60,
        "armor": 50,
        "haste": 15
      },
      "desc": "你受到的伤害降低 <b>10%</b>；参与击杀后回复 <b>80</b> 点生命值。",
      "original": "60 攻击力 50 护甲 15 技能急速 无视痛苦 所受的一部分伤害会以流血形式在3秒里持续扣除。 蔑视 如果一名在过去3秒内曾被你造成过伤害的英雄阵亡，会净化 无视痛苦 的剩余伤害，并在2秒里持续为你回复 生命值 。",
      "mods": {
        "ad": 60,
        "armor": 50,
        "haste": 15,
        "dmgReducePct": 0.1
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 80,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "无视痛苦·蔑视"
    },
    {
      "id": "6609",
      "name": "炼金朋克链锯剑",
      "cost": 3000,
      "icon": "assets/items/6609.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "haste"
      ],
      "stats": {
        "hp": 450,
        "ad": 45,
        "haste": 15
      },
      "desc": "对敌方英雄造成物理伤害时施加 <b>1</b> 层流血（每 <b>2</b> 次伤害触发一次）。",
      "original": "45 攻击力 450 生命值 15 技能急速 劈削 对敌方英雄造成物理伤害时会施加 40%重伤 效果，持续3秒。",
      "mods": {
        "hp": 450,
        "ad": 45,
        "haste": 15
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "status",
              "status": "bleed",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "劈削"
    },
    {
      "id": "6610",
      "name": "焚天",
      "cost": 3100,
      "icon": "assets/items/6610.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "haste"
      ],
      "stats": {
        "hp": 400,
        "ad": 40,
        "haste": 10
      },
      "desc": "对英雄的第一次普通攻击额外造成 <b>40</b> 点物理伤害，同时回复 <b>60</b> 点生命值。",
      "original": "40 攻击力 400 生命值 10 技能急速 光盾打击 你对一个英雄打出的第一次攻击会 暴击 并 回复生命值 。",
      "mods": {
        "hp": 400,
        "ad": 40,
        "haste": 10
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
              "amount": 40,
              "dmgType": "physical"
            },
            {
              "type": "heal",
              "amount": 60,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "光盾打击"
    },
    {
      "id": "6616",
      "name": "流水法杖",
      "cost": 2250,
      "icon": "assets/items/6616.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "ap": 35,
        "haste": 10,
        "mpRegen": 12,
        "healPower": 10,
        "shieldPower": 10
      },
      "desc": "为友军提供治疗或护盾时，友方全体获得 <b>30</b> 点法术强度，持续 1 回合。",
      "original": "35 法术强度 10% 治疗和护盾强度 125% 基础法力回复 10 技能急速 湍流 当你为一名友军提供治疗或护盾效果时，你和你的目标都会获得持续6秒的 40法术强度 和 15技能急速 。",
      "mods": {
        "ap": 35,
        "haste": 10,
        "healPower": 0.1,
        "shieldPower": 0.1
      },
      "triggers": [
        {
          "on": "shieldGain",
          "cond": {},
          "effects": [
            {
              "type": "buff",
              "stat": "ap",
              "turns": 1,
              "target": "allAllies",
              "amount": 30
            }
          ]
        }
      ],
      "passiveName": "湍流"
    },
    {
      "id": "6617",
      "name": "月石再生器",
      "cost": 2200,
      "icon": "assets/items/6617.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "hp": 200,
        "ap": 25,
        "haste": 20,
        "mpRegen": 12
      },
      "desc": "每回合结束时，为生命值最低的友军回复 <b>40</b> 点生命值；获得 <b>15%</b> 额外治疗和护盾强度。",
      "original": "25 法术强度 200 生命值 20 技能急速 125% 基础法力回复 星光恩典 对一名友军的治疗或护盾会连锁至另一名友方英雄(你自己除外)，提供相当于 30% 原治疗值的治疗效果或 35% 原护盾值的护盾效果。",
      "mods": {
        "hp": 200,
        "ap": 25,
        "haste": 20,
        "healPower": 0.15,
        "shieldPower": 0.15
      },
      "triggers": [
        {
          "on": "turnEnd",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 40,
              "target": "lowestAlly"
            }
          ]
        }
      ],
      "passiveName": "星光恩典"
    },
    {
      "id": "6620",
      "name": "海力亚的回响",
      "cost": 2200,
      "icon": "assets/items/6620.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "hp": 200,
        "ap": 35,
        "haste": 20,
        "mpRegen": 12
      },
      "desc": "每 <b>2</b> 次伤害后，为生命值最低的友军回复 <b>30</b> 点生命值；获得 <b>10%</b> 额外治疗强度。",
      "original": "35 法术强度 200 生命值 20 技能急速 125% 基础法力回复 灵魂吸取 获得【灵魂充能】，数额相当于对英雄的30%折前伤害值。为一位友军提供治疗或护盾时，会消耗所有 灵魂充能 来回复 生命值 。",
      "mods": {
        "hp": 200,
        "ap": 35,
        "haste": 20,
        "healPower": 0.1
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "heal",
              "amount": 30,
              "target": "lowestAlly"
            }
          ]
        }
      ],
      "passiveName": "灵魂吸取·灵魂充能"
    },
    {
      "id": "6621",
      "name": "黎明核心",
      "cost": 2500,
      "icon": "assets/items/6621.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana"
      ],
      "stats": {
        "ap": 45,
        "mpRegen": 10,
        "healPower": 16,
        "shieldPower": 16
      },
      "desc": "获得 <b>15%</b> 额外治疗和护盾强度与 <b>20</b> 点额外技能急速。",
      "original": "45 法术强度 16% 治疗和护盾强度 100% 基础法力回复 最初之光 每100%基础法力回复获得 2%治疗和护盾强度 和 15法术强度 。",
      "mods": {
        "ap": 45,
        "healPower": 0.31,
        "shieldPower": 0.31,
        "haste": 20
      },
      "triggers": [],
      "passiveName": "最初之光"
    },
    {
      "id": "6631",
      "name": "挺进破坏者",
      "cost": 3300,
      "icon": "assets/items/6631.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ad",
        "as",
        "slow"
      ],
      "stats": {
        "hp": 450,
        "ad": 40,
        "asPct": 25
      },
      "desc": "普通攻击对敌方全体造成 <b>25</b> 点物理伤害；每 <b>3</b> 次普通攻击施加 <b>1</b> 层减速。",
      "original": "40 攻击力 25% 攻击速度 450 生命值 顺劈 攻击会对附近的敌人们造成 物理伤害 。 破阵冲击波 对附近的敌人们造成 物理伤害 和35% 减速 。 每命中一个英雄就会获得 持续衰减的35%移动速度 ，持续3秒。",
      "mods": {
        "hp": 450,
        "ad": 40,
        "asPct": 25,
        "ms": 10
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 25,
              "dmgType": "physical",
              "target": "allEnemies"
            }
          ]
        },
        {
          "on": "basicAttack",
          "cond": {
            "every": 3
          },
          "effects": [
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "顺劈·破阵冲击波"
    },
    {
      "id": "6653",
      "name": "兰德里的折磨",
      "cost": 3000,
      "icon": "assets/items/6653.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "ap"
      ],
      "stats": {
        "hp": 300,
        "ap": 60
      },
      "desc": "伤害型技能施加 <b>2</b> 层灼烧；你造成的伤害提高 <b>5%</b>。",
      "original": "60 法术强度 300 生命值 折磨 伤害型技能会灼烧敌人，每秒造成 2%最大生命值的魔法伤害 ，持续3秒。 受苦 在与敌方英雄作战时，每过1秒，就会造成2%额外伤害，至多至6%。",
      "mods": {
        "hp": 300,
        "ap": 60,
        "dmgAmp": 0.05
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 2
            }
          ]
        }
      ],
      "passiveName": "折磨·受苦"
    },
    {
      "id": "6655",
      "name": "卢登的回声",
      "cost": 2750,
      "icon": "assets/items/6655.png",
      "tier": "legendary",
      "tags": [
        "ap",
        "mana",
        "haste"
      ],
      "stats": {
        "mp": 600,
        "ap": 100,
        "haste": 10
      },
      "desc": "每回合第一张技能牌额外造成 <b>28</b> 点魔法伤害。",
      "original": "100 法术强度 600 法力 10 技能急速 回声 伤害型技能会发射6道回声，对目标和附近的敌人造成 额外魔法伤害 。剩余回声会对主要目标发射，造成20%伤害。",
      "mods": {
        "mp": 600,
        "ap": 100,
        "haste": 10,
        "firstCardBonus": 28
      },
      "triggers": [],
      "passiveName": "回声"
    },
    {
      "id": "6657",
      "name": "时光之杖",
      "cost": 2600,
      "icon": "assets/items/6657.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "regen",
        "ap",
        "mana"
      ],
      "stats": {
        "hp": 350,
        "mp": 500,
        "ap": 45
      },
      "desc": "获得 <b>100</b> 点额外生命值、<b>100</b> 点额外法力和 <b>20</b> 点额外法术强度（时光成长）；施放技能时回复 <b>15</b> 点生命值。",
      "original": "45 法术强度 350 生命值 500 法力 时无限 这件装备每60秒获得 10生命值 、 30法力值 和 3法术强度 ，至多至10层。在达到最大层数时，还会使英雄等级提升1级。 永恒 承受来自英雄的伤害时，回复相当于 10% 伤害值的 法力值 。 施放一个技能时， 为自身治疗相当于25%法力消耗的生命值 。",
      "mods": {
        "hp": 450,
        "mp": 600,
        "ap": 65
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {},
          "effects": [
            {
              "type": "heal",
              "amount": 15,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "时无限·永恒"
    },
    {
      "id": "6660",
      "name": "斑比的熔渣",
      "cost": 900,
      "icon": "assets/items/6660.png",
      "tier": "epic",
      "tags": [
        "hp",
        "haste"
      ],
      "stats": {
        "hp": 150,
        "haste": 5
      },
      "desc": "每回合结束时对敌方全体施加 <b>1</b> 层灼烧。",
      "original": "150 生命值 5 技能急速 献祭 承受或造成伤害后，对附近敌人造成 魔法伤害 ，持续3秒。",
      "mods": {
        "hp": 150,
        "haste": 5
      },
      "triggers": [
        {
          "on": "turnEnd",
          "cond": {},
          "effects": [
            {
              "type": "status",
              "status": "burn",
              "stacks": 1,
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "献祭"
    },
    {
      "id": "6662",
      "name": "冰脉护手",
      "cost": 2900,
      "icon": "assets/items/6662.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "armor",
        "haste",
        "slow",
        "onhit"
      ],
      "stats": {
        "hp": 300,
        "armor": 50,
        "haste": 15
      },
      "desc": "施放技能后，你的下一次普通攻击额外造成 <b>40</b> 点物理伤害并施加 <b>1</b> 层减速。",
      "original": "300 生命值 50 护甲 15 技能急速 咒刃 在施放一个技能后，你的下一次攻击造成 额外物理伤害 攻击特效 并生成一个持续2秒的冰冷地带，这个地带可造成 减速 。",
      "mods": {
        "hp": 300,
        "armor": 50,
        "haste": 15
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack"
          },
          "effects": [
            {
              "type": "damage",
              "amount": 40,
              "dmgType": "physical"
            },
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "咒刃"
    },
    {
      "id": "6664",
      "name": "璀璨回响",
      "cost": 2800,
      "icon": "assets/items/6664.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "regen",
        "aura",
        "haste"
      ],
      "stats": {
        "hp": 400,
        "mr": 40,
        "haste": 10,
        "hpRegen": 10
      },
      "desc": "每回合结束时对敌方全体造成 <b>30</b> 点魔法伤害；参与击杀时对敌方全体造成 <b>40</b> 点魔法伤害。",
      "original": "400 生命值 40 魔法抗性 10 技能急速 100% 基础生命回复 献祭 承受或造成伤害后，每秒对附近敌人造成 魔法伤害 ，持续3秒。 荒弃 击杀一个敌人时，会在其周围造成 魔法伤害 。",
      "mods": {
        "hp": 400,
        "mr": 40,
        "haste": 10
      },
      "triggers": [
        {
          "on": "turnEnd",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ]
        },
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 40,
              "dmgType": "magic",
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "献祭·荒弃"
    },
    {
      "id": "6665",
      "name": "千变者贾修",
      "cost": 3200,
      "icon": "assets/items/6665.png",
      "tier": "legendary",
      "tags": [
        "hp",
        "mr",
        "armor"
      ],
      "stats": {
        "hp": 350,
        "armor": 45,
        "mr": 45
      },
      "desc": "护甲和魔法抗性提高 <b>25</b> 点。",
      "original": "350 生命值 45 护甲 45 魔法抗性 虚空生物的复原力 在与英雄战斗5秒后，使你的额外 护甲 和 魔法抗性 提升30%，持续到战斗结束为止。",
      "mods": {
        "hp": 350,
        "armor": 70,
        "mr": 70
      },
      "triggers": [],
      "passiveName": "虚空生物的复原力"
    },
    {
      "id": "6670",
      "name": "正午箭袋",
      "cost": 1300,
      "icon": "assets/items/6670.png",
      "tier": "epic",
      "tags": [
        "ad",
        "crit"
      ],
      "stats": {
        "ad": 15,
        "crit": 20
      },
      "desc": "装备后获得 攻击力 <b>+15</b>，暴击几率 <b>+20%</b>。",
      "original": "15 攻击力 20% 暴击几率",
      "mods": {
        "ad": 15,
        "crit": 20
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "6672",
      "name": "海妖杀手",
      "cost": 3000,
      "icon": "assets/items/6672.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "as",
        "onhit",
        "ms"
      ],
      "stats": {
        "ad": 45,
        "asPct": 40,
        "ms": 13
      },
      "desc": "每第 <b>3</b> 次普通攻击额外造成 <b>60</b> 点物理伤害。",
      "original": "45 攻击力 40% 攻击速度 4% 移动速度 放倒它 每第三次攻击造成 额外物理伤害 攻击特效 ，这个伤害会基于目标的已损失生命值获得提升。",
      "mods": {
        "ad": 45,
        "asPct": 40,
        "ms": 13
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
              "amount": 60,
              "dmgType": "physical"
            }
          ]
        }
      ],
      "passiveName": "放倒它"
    },
    {
      "id": "6673",
      "name": "不朽盾弓",
      "cost": 3000,
      "icon": "assets/items/6673.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "crit"
      ],
      "stats": {
        "ad": 55,
        "crit": 25
      },
      "desc": "生命值低于 <b>30%</b> 时获得 <b>180</b> 点护盾（每场战斗一次）；获得 <b>10%</b> 额外护盾强度。",
      "original": "55 攻击力 25% 暴击几率 救主灵刃 在受到将使你的生命值跌到30%以下的伤害时，提供持续3秒的 护盾值 。",
      "mods": {
        "ad": 55,
        "crit": 25,
        "shieldPower": 0.1
      },
      "triggers": [
        {
          "on": "turnStart",
          "cond": {
            "lowHp": 0.3,
            "once": true
          },
          "effects": [
            {
              "type": "shield",
              "amount": 180,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "救主灵刃"
    },
    {
      "id": "6675",
      "name": "纳沃利烁刃",
      "cost": 2650,
      "icon": "assets/items/6675.png",
      "tier": "legendary",
      "tags": [
        "crit",
        "as",
        "ms"
      ],
      "stats": {
        "asPct": 40,
        "crit": 25,
        "ms": 13
      },
      "desc": "普通攻击使你的技能冷却缩短 <b>1</b> 回合；获得 <b>15</b> 点额外技能急速。",
      "original": "40% 攻击速度 25% 暴击几率 4% 移动速度 超凡入圣 攻击会使各基础技能的冷却时间缩短 15% 剩余冷却时间。",
      "mods": {
        "asPct": 40,
        "crit": 25,
        "ms": 13,
        "haste": 15
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "cooldown",
              "value": 1
            }
          ]
        }
      ],
      "passiveName": "超凡入圣"
    },
    {
      "id": "6676",
      "name": "收集者",
      "cost": 3000,
      "icon": "assets/items/6676.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "crit",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 50,
        "crit": 25,
        "lethality": 10
      },
      "desc": "你的伤害处决生命值低于 <b>5%</b> 的敌人；击杀英雄获得 <b>25</b> 金币。",
      "original": "50 攻击力 10 穿甲 25% 暴击几率 死 你的伤害会处决低于5%生命值的英雄。 税 击杀英雄时提供 25额外金币 。",
      "mods": {
        "ad": 50,
        "crit": 25,
        "lethality": 10,
        "executeBelow": 0.05,
        "goldPerKill": 25
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "targetLowHp": 0.05
          },
          "effects": [
            {
              "type": "execute",
              "value": 0.05
            }
          ]
        }
      ],
      "passiveName": "死·税"
    },
    {
      "id": "6690",
      "name": "剑翎",
      "cost": 775,
      "icon": "assets/items/6690.png",
      "tier": "epic",
      "tags": [
        "ad",
        "ms"
      ],
      "stats": {
        "ad": 15,
        "ms": 13
      },
      "desc": "装备后获得 攻击力 <b>+15</b>，移动速度 <b>+13</b>。",
      "original": "15 攻击力 4% 移动速度",
      "mods": {
        "ad": 15,
        "ms": 13
      },
      "triggers": [],
      "passiveName": ""
    },
    {
      "id": "6692",
      "name": "星蚀",
      "cost": 2900,
      "icon": "assets/items/6692.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "haste"
      ],
      "stats": {
        "ad": 60,
        "haste": 15
      },
      "desc": "每 <b>2</b> 次独立伤害后，获得 <b>120</b> 点护盾，持续 1 回合。",
      "original": "60 攻击力 15 技能急速 永升之月 在2秒内用2次独立的攻击或技能命中一名英雄时，会为你提供持续2秒的 护盾值 。",
      "mods": {
        "ad": 60,
        "haste": 15
      },
      "triggers": [
        {
          "on": "damageDealt",
          "cond": {
            "every": 2
          },
          "effects": [
            {
              "type": "shield",
              "amount": 120,
              "target": "self"
            }
          ]
        }
      ],
      "passiveName": "永升之月"
    },
    {
      "id": "6694",
      "name": "赛瑞尔达的怨恨",
      "cost": 3000,
      "icon": "assets/items/6694.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "haste",
        "armorpen"
      ],
      "stats": {
        "ad": 45,
        "haste": 15,
        "armorPenPct": 35
      },
      "desc": "伤害型技能对生命值低于 <b>50%</b> 的敌人施加 <b>1</b> 层减速。",
      "original": "45 攻击力 35% 护甲穿透 15 技能急速 严寒 伤害型技能会对低于50%生命值的敌人造成持续1秒的30% 减速 。",
      "mods": {
        "ad": 45,
        "haste": 15,
        "armorPenPct": 0.35
      },
      "triggers": [
        {
          "on": "cardPlayed",
          "cond": {
            "cardType": "attack",
            "targetLowHp": 0.5
          },
          "effects": [
            {
              "type": "status",
              "status": "slow",
              "stacks": 1
            }
          ]
        }
      ],
      "passiveName": "严寒"
    },
    {
      "id": "6695",
      "name": "巨蛇之牙",
      "cost": 2500,
      "icon": "assets/items/6695.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 55,
        "lethality": 15
      },
      "desc": "对敌方英雄造成伤害时额外造成 <b>30</b> 点真实伤害（每 <b>2</b> 次触发一次）。",
      "original": "55 攻击力 15 穿甲 掠盾者 对一名敌方英雄造成伤害时，会使其获得的护盾值降低0%，持续3秒。 如果该敌方英雄尚未被 掠盾者 影响，会使其身上的所有护盾降低0%。",
      "mods": {
        "ad": 55,
        "lethality": 15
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
              "amount": 30,
              "dmgType": "true"
            }
          ]
        }
      ],
      "passiveName": "掠盾者"
    },
    {
      "id": "6696",
      "name": "公理圆弧",
      "cost": 2750,
      "icon": "assets/items/6696.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "armorpen",
        "haste",
        "lethality"
      ],
      "stats": {
        "ad": 55,
        "haste": 20,
        "lethality": 18
      },
      "desc": "终极技能费用降低 <b>1</b> 点；获得 <b>10</b> 点额外技能急速。",
      "original": "55 攻击力 18 穿甲 20 技能急速 涌动 在你对一名敌方英雄造成伤害后，如果该英雄在3秒内阵亡，则会返还你的终极技能的一些总冷却时间。",
      "mods": {
        "ad": 55,
        "haste": 30,
        "lethality": 18,
        "ultCostReduce": 1
      },
      "triggers": [],
      "passiveName": "涌动"
    },
    {
      "id": "6697",
      "name": "狂妄",
      "cost": 2800,
      "icon": "assets/items/6697.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "active",
        "haste",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 55,
        "haste": 10,
        "lethality": 18
      },
      "desc": "获得 <b>20</b> 点额外攻击力；参与击杀后额外获得 <b>8</b> 点攻击力（至多 <b>5</b> 层）。",
      "original": "55 攻击力 18 穿甲 10 技能急速 盛名 如果一名在过去3秒内曾被你造成过伤害的英雄阵亡，则获得持续90秒的 0+0x已击杀英雄数的攻击力 。",
      "mods": {
        "ad": 75,
        "haste": 10,
        "lethality": 18
      },
      "triggers": [
        {
          "on": "kill",
          "cond": {},
          "effects": [
            {
              "type": "buff",
              "stat": "ad",
              "turns": 99,
              "target": "self",
              "amount": 8
            }
          ]
        }
      ],
      "passiveName": "盛名"
    },
    {
      "id": "6698",
      "name": "亵渎九头蛇",
      "cost": 2850,
      "icon": "assets/items/6698.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "active",
        "haste",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 55,
        "haste": 10,
        "lethality": 18
      },
      "desc": "普通攻击额外对敌方全体造成 <b>30</b> 点物理伤害。",
      "original": "55 攻击力 18 穿甲 10 技能急速 顺劈 攻击会对附近的敌人们造成 物理伤害 。 邪斩 对你附近的敌人们造成 物理伤害 。",
      "mods": {
        "ad": 55,
        "haste": 10,
        "lethality": 18
      },
      "triggers": [
        {
          "on": "basicAttack",
          "cond": {},
          "effects": [
            {
              "type": "damage",
              "amount": 30,
              "dmgType": "physical",
              "target": "allEnemies"
            }
          ]
        }
      ],
      "passiveName": "顺劈·邪斩"
    },
    {
      "id": "6699",
      "name": "电震涡流剑",
      "cost": 3000,
      "icon": "assets/items/6699.png",
      "tier": "legendary",
      "tags": [
        "ad",
        "active",
        "haste",
        "armorpen",
        "lethality"
      ],
      "stats": {
        "ad": 55,
        "haste": 10,
        "lethality": 10
      },
      "desc": "每 <b>3</b> 次普通攻击额外造成 <b>50</b> 点物理伤害。",
      "original": "55 攻击力 10 穿甲 10 技能急速 通电 用技能对一名敌人造成伤害会触发 盈能 (充能完毕时)。 苍穹 你的 盈能攻击 造成相当于 %目标当前生命值的额外物理伤害 ，并为你提供持续4秒的 额外穿甲 。",
      "mods": {
        "ad": 55,
        "haste": 10,
        "lethality": 10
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
              "amount": 50,
              "dmgType": "physical"
            }
          ]
        }
      ],
      "passiveName": "通电·苍穹"
    }
  ];

  global.ArenaData = global.ArenaData || {};
  global.ArenaData.ITEMS = DATA;
  global.ArenaData.ITEM_BY_ID = Object.fromEntries(DATA.map((x) => [x.id, x]));
})(window);
