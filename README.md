# 暮火纪事 · Lantern Table

## Godot 0.7 · 午夜当铺

本分支的 [EmberFord](EmberFord/) 包含 Godot 客户端、房间服务、地图和测试。安装 Node.js 22 或更新版本，用 Godot 4.5.1 导入 [project.godot](EmberFord/project.godot) 并运行项目。选择「午夜当铺」，按 1 选中「碧鳞之吻」，再点右侧的灰狼。按 J 打开 DM 遗物工坊。

Windows 和 Web 导出共用一套规则。当前房间服务仅支持本机，允许同机多窗口联调。详见 [启动、玩法、构建与测试说明](EmberFord/README.md)。

## 原版网页试玩

下面的单文件演练和根目录启动命令适用于之前的网页版本。Godot 新功能请从上方的工程入口体验。

一张中文奇幻跑团桌。四名旅人在余烬渡口集合，桥上的木匣、失踪的铜铃和沉钟地窖里的三段旋律，把他们引向同一件往事。

默认使用简约动态小人。角色可以单独切换为二次元职业装，画风选择会在房间内同步。

## 渡口演练 · 快速试玩

[下载单文件试玩版 index.html](https://github.com/la-defense/lantern-table/raw/refs/heads/main/index.html) · [反馈体验](https://github.com/la-defense/lantern-table/issues)

下载后用桌面浏览器打开，无需安装或登录。也可以通过 **Code → Download ZIP** 下载仓库，解压后双击根目录的 index.html。

你可以操控战斗双方。刷新会重开演练，点左上「退出」可进入普通冒险。演练与单人冒险的存档互相独立。

1. 法师希尔薇先手。点「火焰箭」查看敌人上方的命中率。按 Esc 取消，再选「粉碎音波」瞄准灰狼，留意凯恩脚下的误伤提示。
2. 试着向左上方的空地走，观察哥布林的借机攻击。若护盾术足以挡住命中，系统会询问你是否使用反应。
3. 点「结束回合」切换到龙裔艾登，朝右试试直线龙息。下一位牧师阿玛拉可以用治愈真言救起蕾娜。
4. 在「声明」中试试自创行动，例如假装问路，再顺走钥匙。你也可以扮演 DM，设置欺瞒和巧手检定，掷骰后叙述结果。

快捷栏上的绿色菱形、琥珀三角、蓝色圆环分别代表动作、附赠动作和反应。悬停查看消耗和效果，按数字键 1 至 0 选择前十个技能。标有 DM 的选项只登记消耗，具体效果交给主持人。系统开启减少动态效果时，战斗特效改为静态提示。

## 自由探索

在「车卡」里选择种族、职业和棋子风格。将角色加入队伍后点击地面移动，按住 Alt 查看互动轮廓。先去西南营地找米菈，过桥后用 DM 工具进入地窖。左下角角色卡可检定、换装或升级。

此版本以 2014 版 5e 为参照，提供 9 个基础种族、12 个职业、13 个背景和 1 至 3 级的成长。起始装备与法术采用预设，部分效果需 DM 裁定。服装按职业和部分战斗风格绘制，装饰细节不额外赋予装备或属性。探索遗物属于本团规则。

<details>
<summary>可选外观 · 二次元职业装</summary>

在车卡的「出身」页或地图上的「换装」中选择「二次元职业装」。已入队角色需点击「应用外观」。切回简约小人时保留面孔、属性和装备。

![可选的十二职业造型](party.webp)

</details>

## 运行本地房间

先安装 Node.js 22.13 或以上版本，推荐 24。在源码目录运行

```sh
npm install
npm start
```

打开 [本地跑团桌](http://127.0.0.1:5173/)。第一个标签页点房间名创建房间，第二个独立窗口用房间码加入。可以同时检查 DM 和玩家的视野、同步状态与回合权限。

本地服务只监听本机回环地址。房间存放在当前用户目录下的 `.lantern-table/rooms.sqlite` 中，卡册和单人试玩进度保存在浏览器里。请勿把含有真实房间的数据库提交到仓库。直接打开 HTML 的方式仅支持单人模式。

## 项目结构

| 文件 | 内容 |
| --- | --- |
| page.tsx、board.tsx、mini.tsx | 跑团主界面、棋盘与移动 |
| battlebar.tsx、hotbar.ts、sigils.tsx | 战斗快捷栏、职业选项与命中率预览 |
| combat.ts、spells.ts、requests.ts | 反应、状态、救援、施法与自由行动检定 |
| practice.ts、combat-fx.tsx | 独立演练与战斗特效 |
| creator.tsx、phb.ts、hero.ts、record.tsx | 车卡、职业、升级和角色卡 |
| appearance.ts、doll.tsx、doll.css、wardrobe.tsx | 按种族定位头部、按职业与穿戴状态叠加服装 |
| kin.webp、gear.webp | 32 张面孔与 24 套服装的透明图集 |
| scene.ts、terrain.ts、landmarks.ts、editor.tsx | 地图、互动轮廓、任务和 DM 编辑器 |
| game.ts、route.ts、sqlite.mjs、server.mjs | 回合、指令校验、房间接口与本地存储 |
| bundle.mjs、main.tsx | 浏览器打包与入口 |
| [lantern-site.zip](lantern-site.zip) | 已部署版本的完整框架源码和美术，使用 Worker 与 D1，已移除私密站点标识，不含账号、密钥和房间数据 |

根目录为方便试玩的本机版本。修改后重新启动服务，运行 `npm run offline` 可重新生成离线 HTML。运行 `npm test` 进行规则、外观和地图测试。运行 `npm run test:rooms` 前请先启动本地服务，测试会创建独立测试房间。

## 欢迎反馈

欢迎在 [Issues](https://github.com/la-defense/lantern-table/issues) 留下你的角色组合、操作步骤、期望结果和实际表现。尤其想知道你在哪一步犹豫过、能否看懂法术消耗和误伤提示、动画是否挡住棋子。请注明浏览器与屏幕尺寸。请勿附带真实房间码、邀请链接或私人聊天记录。

这是非官方试玩项目。第三方前端依赖说明见 [THIRD-PARTY.txt](THIRD-PARTY.txt)。
