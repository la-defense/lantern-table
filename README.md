# 暮火纪事 · Lantern Table

一张中文奇幻跑团桌。四名旅人在余烬渡口集合，桥上的木匣、失踪的铜铃和沉钟地窖里的三段旋律，把他们引向同一件往事。

默认使用简约动态小人。角色可以单独切换为二次元职业装，画风选择会在房间内同步。

## 直接试玩

下载 [index.html](https://github.com/la-defense/lantern-table/raw/refs/heads/main/index.html)，保存后用桌面浏览器打开。地图、界面和美术都在这个文件里，单人模式不用安装依赖。也可以从仓库的 **Code → Download ZIP** 下载后解压，双击里面的 index.html。

1. 在「车卡」里选择种族、职业和棋子风格，再选择属性与熟练项。到「定稿」将角色加入队伍。
2. 选择棋子，点击地面移动，按住 Alt 查看场景中的可交互物品。先去西南营地找米菈，过桥后用 DM 工具进入地窖。
3. 用「换装」穿脱防具，左下角角色卡可检定、查看法术或升级。进入战斗后按先攻行动。单人试玩时你也负责敌人与 DM 的决定。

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
| creator.tsx、phb.ts、hero.ts、record.tsx | 车卡、职业、升级和角色卡 |
| appearance.ts、doll.tsx、doll.css、wardrobe.tsx | 按种族定位头部、按职业与穿戴状态叠加服装 |
| kin.webp、gear.webp | 32 张面孔与 24 套服装的透明图集 |
| scene.ts、terrain.ts、landmarks.ts、editor.tsx | 地图、互动轮廓、任务和 DM 编辑器 |
| game.ts、route.ts、sqlite.mjs、server.mjs | 回合、指令校验、房间接口与本地存储 |
| bundle.mjs、main.tsx | 浏览器打包与入口 |
| [lantern-site.zip](lantern-site.zip) | 已部署版本的完整框架源码和美术，使用 Worker 与 D1，已移除私密站点标识，不含账号、密钥和房间数据 |

根目录为方便试玩的本机版本。修改后重新启动服务，运行 `npm run offline` 可重新生成离线 HTML。运行 `npm test` 进行规则、外观和地图测试。运行 `npm run test:rooms` 前请先启动本地服务，测试会创建独立测试房间。

## 欢迎反馈

欢迎在 [Issues](https://github.com/la-defense/lantern-table/issues) 留下你的角色组合、操作步骤、期望结果和实际表现。尤其想知道小尺寸下能否辨认职业，不同体型的领口和衣摆是否自然，以及车卡和战斗中哪里最容易卡住。请勿附带真实房间码、邀请链接或私人聊天记录。

这是非官方试玩项目。第三方前端依赖说明见 [THIRD-PARTY.txt](THIRD-PARTY.txt)。
