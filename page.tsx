"use client";
import { useState, useEffect, useRef } from "react";
import {
  Crown,
  Users,
  ChevronDown,
  ChevronRight,
  UserPlus,
  BookOpen,
  Shield,
  Footprints,
  Swords,
  X,
  Send,
  ScrollText,
  PanelRight,
  Plus,
  DoorOpen,
  Dices,
  Flame,
  Feather,
  Compass,
  Copy,
  RotateCcw,
  Tent,
  Check,
  Heart,
  Sparkles,
  Castle,
  UserRound,
  Settings2,
  LogIn,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useAmbience } from "./atmosphere";
import { Music, Map as MapIcon, Backpack, Eye, PenLine } from "lucide-react";
import Editor, { ItemForm, Inspect, Weather, labels } from "./editor";
import {
  upgrade,
  melody,
  playerView,
  remember,
  type Item,
  type Kind,
} from "./scene";
import "./adventure.css";
import "./effects.css";
import "./paint.css";
import "./atlas.css";
import "./builder.css";
import { Builder } from "./creator";
import { RecordBook } from "./record";
import { type Build } from "./phb";
import { role, level, skillButton, available, relics } from "./hero";
import { profile } from "./game";
import Wardrobe from "./wardrobe";
import { Shirt } from "lucide-react";
import Board, { Life, Portrait } from "./board";
import {
  fresh,
  apply,
  kinds,
  abilities,
  signed,
  mod,
  type Game,
  type Unit,
  type Cmd,
} from "./game";
type Session = { code: string; token: string; who: string };
type Packet = Session & { game: Game; version: number; error?: string };
const blank = { code: "", token: "", who: "DM" };
const post = async (body: object): Promise<Packet> => {
  if(location.protocol==="file:")throw new Error("离线版可单人试团。多人联机请按 README 启动本地服务。");
  const res = await fetch("/api/room", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  const value = (await res.json()) as Packet;
  if (value.error) throw Error(value.error);
  return value;
};
const read = (key: string) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
};
const save = (key: string, v: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
};
function Die({ n }: { n: number }) {
  const path: Record<number, string> = {
    4: "M20 3 38 35H2Z M2 35 20 30 38 35",
    6: "M4 5H36V36H4Z M4 5 9 10H31L36 5M31 10V31H9V10M4 36 9 31M36 36 31 31",
    8: "M20 2 37 20 20 38 3 20Z M3 20 10 12H30L37 20 30 28H10Z",
    10: "M20 2 38 18 20 38 2 18Z M2 18 10 12 20 2 30 12 38 18 30 29 20 38 10 29Z",
    12: "M20 2 37 14 31 34H9L3 14Z M20 2V9L8 17 3 14M8 17 12 29 9 34M12 29H28L31 34M28 29 32 17 37 14M32 17 20 9",
    20: "M20 2 37 11V30L20 39 3 30V11Z M3 11 12 12 20 2 28 12 37 11 33 29 20 39 7 29 3 11M12 12H28L33 29H7Z",
  };
  return (
    <svg viewBox="0 0 40 41" className="die">
      <path
        d={path[n] || path[20]}
        stroke="currentColor"
        fill="none"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <text
        x="20"
        y={n === 4 ? 26 : 24.5}
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
        fontFamily="Georgia"
        fontWeight="bold"
      >
        {n}
      </text>
    </svg>
  );
}
export default function Table() {
  const [mini, figurines] = useState(true),
    [ambience, amb] = useState(false),
    [volume, setVolume] = useState(35);
  const [editing, edit] = useState(false),
    [preview, look] = useState(false),
    [brush, paint] = useState("inspect"),
    [draft, openDraft] = useState<Item | null>(null);
  const [g, update] = useState<Game>(() => fresh(true)),
    [ready, init] = useState(false);
  const [s, session] = useState<Session>(blank),
    [id, pick] = useState("a"),
    [mode, tool] = useState("move"),
    [dialog, show] = useState(""),
    [side, panel] = useState(true);
  const [spawn, summon] = useState(4),
    [focus, locate] = useState(0),
    [msg, chat] = useState(""),
    [toast, tell] = useState(""),
    [offline, disconnect] = useState(false);
  const [code, setCode] = useState(""),
    [name, setName] = useState(""),
    [title, setTitle] = useState(""),
    [job, setJob] = useState(0),
    [busy, wait] = useState(false);
  const [die, setDie] = useState(20),
    [count, num] = useState(1),
    [bonus, adjust] = useState(0),
    [adv, setAdv] = useState(0),
    [sound, mute] = useState(true);
  const [result, setResult] = useState<{
      n: number;
      key: number;
      label: string;
    } | null>(null),
    [history, list] = useState<Session[]>([]);
  const rev = useRef(0),
    seq = useRef(0),
    timer = useRef<ReturnType<typeof setTimeout>>(undefined),
    rt = useRef<ReturnType<typeof setTimeout>>(undefined);
  const audio = useRef<AudioContext | null>(null),
    book = useRef<HTMLDivElement>(null),
    live = useRef(g);
  useAmbience(audio, g.scene, volume, ambience);
  function flipAudio() {
    try {
      if (!ambience) {
        const ctx = (audio.current ??= new AudioContext());
        void ctx.resume();
      }
      amb(!ambience);
    } catch {
      toastMsg("当前浏览器无法开启环境音");
    }
  }
  const dm = s.who === "DM",
    demo = !s.code,
    heroes = g.units.filter((t) => t.k < 4);
  const current = g.units.find((t) => t.id === g.current),
    fight = g.round > 0;
  const u =
    g.units.find((t) => t.id === id) ||
    g.units.find((t) => t.owner === s.who) ||
    g.units[0];
  const can =
    !!u &&
    !!u.hp &&
    (dm || s.who === u.owner) &&
    (!fight || g.current === u.id);
  const k = u ? profile(u) : null;
  function toastMsg(t: string) {
    tell(t);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => tell(""), 3000);
  }
  function chime(low = false, tune?: number[]) {
    if (!sound) return;
    try {
      const ctx = (audio.current ??= new AudioContext());
      if (ctx.state === "suspended") void ctx.resume();
      (tune ?? (low ? [165, 220, 330] : [440, 659])).forEach((f, i) => {
        const o = ctx.createOscillator(),
          a = ctx.createGain(),
          t = ctx.currentTime + i * (tune ? 0.49 : 0.07),
          decay = tune ? 2.1 : 0.38;
        o.type = "sine";
        o.frequency.value = f;
        a.gain.setValueAtTime(0.055, t);
        a.gain.exponentialRampToValueAtTime(0.0001, t + decay);
        o.connect(a);
        a.connect(ctx.destination);
        o.start(t);
        o.stop(t + decay + 0.01);
      });
    } catch {}
  }
  function accept(game: Game, who = s.who, reset = false) {
    upgrade(game);
    const prior = live.current;
    if (
      !reset &&
      game.echoes &&
      game.echoes.length > (prior.echoes?.length || 0)
    ) {
      const justHeard = melody.find((m) => m.id === game.echoes?.at(-1));
      if (justHeard) {
        chime(
          false,
          game.echoes.length === 3
            ? [...melody.map((t) => t.pitch), 784, 587, 392]
            : [justHeard.pitch],
        );
        toastMsg(
          "归航曲 · " + justHeard.word + "  " + game.echoes.length + " / 3",
        );
      }
    }
    if (game.scene.map !== prior.scene.map || reset) {
      look(false);
      paint("inspect");
      show("");
      openDraft(null);
    }
    if (reset || game.round) {
      edit(false);
      look(false);
    }
    if (
      !reset &&
      game.log.at(-1)?.at !== prior.log.at(-1)?.at &&
      game.log.at(-1)?.type === "story" &&
      window.innerWidth <= 800
    )
      toastMsg(game.log.at(-1)!.text.slice(0, 90));
    live.current = game;
    update(game);
    if (reset || game.turn !== prior.turn) {
      const active = game.units.find((t) => t.id === game.current);
      const mine = game.units.find((t) => t.owner === who);
      pick(
        (who === "DM" ? active || game.units.find((t) => t.k < 4) : mine)?.id ||
          game.units[0]?.id ||
          "",
      );
      tool("move");
      if (!reset && active) locate((f) => f + 1);
    }
    const last = game.log.at(-1);
    if (
      !reset &&
      last?.total !== undefined &&
      last.at !== prior.log.at(-1)?.at
    ) {
      setResult({
        n: last.total,
        key: last.at,
        label: last.text.split(" [")[0],
      });
      clearTimeout(rt.current);
      rt.current = setTimeout(() => setResult(null), 2300);
      chime();
    }
  }
  function enter(packet?: Packet) {
    seq.current++;
    rev.current = packet?.version || 0;
    const next = packet
      ? { code: packet.code, token: packet.token, who: packet.who }
      : blank;
    session(next);
    show("");
    tool("move");
    disconnect(false);
    chat("");
    locate(0);
    if (packet) {
      const h = [
        next,
        ...(read("ember.rooms") || []).filter(
          (x: Session) => x.token !== next.token,
        ),
      ].slice(0, 20);
      save("ember.rooms", h);
      list(h);
    }
    sessionStorage.setItem("ember.last", JSON.stringify(next));
    accept(packet?.game || read("ember.demo") || fresh(true), next.who, true);
    panel(window.innerWidth > 800);
    if (location.hash) window.history.replaceState(null, "", location.pathname);
  }
  async function connect(
    op: string,
    saved?: Session,
    card?: Build,
    roomCode?: string,
  ) {
    wait(true);
    try {
      enter(
        await post(
          saved
            ? { ...saved, op: "sync" }
            : { op, code: roomCode ?? code, name, title, k: job, card },
        ),
      );
      if (op === "create") show("invite");
      chime();
    } catch (e) {
      toastMsg(e instanceof Error ? e.message : "连接失败");
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    init(true);
    figurines(read("ember.mini") !== false);
    panel(window.innerWidth > 800);
    list(read("ember.rooms") || []);
    accept(read("ember.demo") || fresh(true), "DM", true);
    const invite = new URLSearchParams(location.hash.slice(1)).get("join");
    const last = JSON.parse(sessionStorage.getItem("ember.last") || "null");
    if (invite) {
      setCode(invite.toUpperCase());
      show("join");
    } else if (last?.code) void connect("sync", last);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        show("");
        tool("move");
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (!s.code) return;
    const n = seq.current;
    let tid: ReturnType<typeof setTimeout>,
      stop = false;
    const tick = async () => {
      try {
        const a = await post({ ...s, op: "sync", version: rev.current });
        if (!stop && n === seq.current) {
          disconnect(false);
          if (a.game && a.version > rev.current) {
            rev.current = a.version;
            accept(a.game);
          }
        }
      } catch {
        if (!stop) disconnect(true);
      }
      if (!stop) tid = setTimeout(tick, document.hidden ? 2500 : 650);
    };
    void tick();
    return () => {
      stop = true;
      clearTimeout(tid);
    };
  }, [s]);
  useEffect(() => {
    if (book.current) book.current.scrollTop = book.current.scrollHeight;
  }, [g.log.at(-1)?.at, side, ready]);
  async function act(c: Cmd) {
    const n = seq.current;
    const oldIds = new Set(live.current.units.map((t) => t.id));
    c = { map: g.scene.map, ...c };
    try {
      if (demo) {
        const next = structuredClone(live.current);
        apply(next, "DM", { turn: g.turn, ...c });
        remember(next);
        accept(next);
        save("ember.demo", next);
      } else {
        const a = await post({ ...s, op: "act", cmd: { turn: g.turn, ...c } });
        if (n !== seq.current) return;
        if (a.version > rev.current) {
          rev.current = a.version;
          accept(a.game);
        }
      }
      if (c.op === "recruit") {
        const hero = live.current.units.find(
          (t) => !oldIds.has(t.id) && t.owner === "DM" && t.card,
        );
        if (hero) {
          select(hero, true);
          figurines(true);
          save("ember.mini", true);
          toastMsg(hero.name + " 已加入队伍 · 点击左下角查看角色卡");
        }
      }
      if (c.op === "spend") {
        toastMsg("已扣除一次职业资源");
        return;
      }
      if (["armor", "equip", "level"].includes(c.op)) {
        toastMsg(c.op === "level" ? "升级完成" : "已更新装备");
        return;
      }
      if (c.op === "chat") chat("");
      if (
        [
          "item",
          "relocate",
          "deleteItem",
          "rearm",
          "undo",
          "rename",
          "travel",
        ].includes(c.op)
      )
        toastMsg(
          c.op === "travel"
            ? "全队已抵达 " + live.current.scene.name
            : c.op === "undo"
              ? "已撤销上一次编辑"
              : "场景已保存",
        );
      if (c.op === "item" || c.op === "deleteItem") paint("inspect");
      if (c.op === "wear") {
        figurines(true);
        save("ember.mini", true);
        toastMsg("已更新棋子外观");
      }
      if (c.op === "move" && dialog === "inspect") {
        const arrival = live.current.units.find((t) => t.id === c.id);
        if (arrival && (arrival.x !== c.x || arrival.y !== c.y)) {
          const event = live.current.log.at(-1);
          toastMsg(
            "途中停下了 · " + (event?.text.slice(0, 84) || "请检查路线"),
          );
        }
        return;
      }
      if (c.op === "sky" && ["dm", "ambience"].includes(dialog)) return;
      if (c.op === "interact" && !side) {
        const last = live.current.log.at(-1);
        if (last) toastMsg(last.text.slice(0, 120));
      }
      if (c.op !== "chat") {
        tool("move");
        show("");
      }
      if (c.op === "start" || c.op === "end") chime(true);
    } catch (e) {
      toastMsg(e instanceof Error ? e.message : "操作失败");
    }
  }
  function select(t: Unit, center = false) {
    pick(t.id);
    tool("move");
    if (center) locate((v) => v + 1);
    if (window.innerWidth <= 800) panel(false);
  }
  function roll(d: number) {
    void act({ op: "roll", die: d, count: 1, value: 0 });
  }
  function target(op: string) {
    tool(mode === op ? "move" : op);
  }
  const roomLink = ready
    ? location.origin + location.pathname + "#join=" + s.code
    : "";
  function copy(t: string) {
    navigator.clipboard?.writeText(t).then(
      () => toastMsg("已复制到剪贴板"),
      () => toastMsg("请长按或选中链接复制"),
    );
  }
  const logs = ready ? g.log : [];
  const [special, skill] = u ? skillButton(u) : ["", ""];
  const specialReady =
    u &&
    (special === "surge"
      ? !g.action && u.surge
      : special === "magic"
        ? g.action && u.slots
        : special === "lay"
          ? g.action && u.pool
          : g.bonus &&
            (special === "wind"
              ? u.wind
              : special === "word"
                ? u.slots
                : special === "rage"
                  ? u.pool && !u.rage
                  : true));
  const modalTitle: Record<string, string> = {
    creator: "创建角色 · 车卡",
    joinCard: "车卡入团",
    ambience: "画面与声音",
    wardrobe: "棋子换装",
    inspect: "场景互动",
    object: "编辑物件",
    bag: "队伍行囊",
    room: "冒险房间",
    create: "创建房间",
    join: "加入房间",
    invite: "邀请冒险者",
    help: "跑团指南",
    dice: "掷骰台",
    sheet: "角色卡",
    dm: "主持人工具",
    reset: "重置试团",
    stop: "结束战斗",
  };
  function editingMode(value: boolean) {
    edit(value);
    look(false);
    paint("inspect");
    tool("move");
    show("");
    panel(value || window.innerWidth > 800);
  }
  function changeBrush(b: string) {
    look(false);
    paint(b);
    tool("move");
    if (window.innerWidth <= 800) panel(false);
  }
  function openItem(o: Item, modify = false) {
    openDraft(o);
    show(modify ? "object" : "inspect");
  }
  const viewed = editing && preview ? playerView(g) : g;
  const item = draft && g.scene.items.find((o) => o.id === draft.id);
  return (
    <main className={editing ? "editing" : ""}>
      <header>
        <div className="brand">
          <img src="/favicon.svg" alt="" />
          暮火纪事
        </div>
        <button className="roomName" onClick={() => show("room")}>
          <Castle />
          {demo ? "单人试团" : g.title}
          <ChevronDown />
        </button>
        <div className={"phase " + (fight ? "battle" : "")}>
          {fight ? <Swords /> : <Compass />}
          {editing
            ? preview
              ? "玩家视角"
              : "编辑场景"
            : fight
              ? "第 " + g.round + " 轮"
              : "自由探索"}
        </div>
        <div className="headEnd">
          <button
            className="newHero"
            title="创建角色"
            onClick={() => show("creator")}
          >
            <Feather />
            车卡
          </button>
          <button
            className="icon audioOptions"
            title="画面与声音"
            onClick={() => show("ambience")}
          >
            {ambience || sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button
            className="icon extra"
            title="跑团指南"
            onClick={() => show("help")}
          >
            <BookOpen />
          </button>
          {dm && (
            <button
              className="master"
              title="主持人工具"
              onClick={() => {
                if (editing) editingMode(false);
                show("dm");
              }}
            >
              <Crown />
              DM
            </button>
          )}
          <button
            className="invite"
            title="邀请玩家"
            onClick={() => show("invite")}
          >
            <UserPlus />
            <span>邀请玩家</span>
          </button>
          <button
            className="icon"
            title={editing ? "编辑工具" : "队伍与日志"}
            onClick={() => panel(!side)}
          >
            <PanelRight />
          </button>
        </div>
      </header>
      <section className="layout">
        <div className="map">
          <Board
            key={s.token + g.scene.map}
            game={viewed}
            mini={mini}
            dm={dm && !preview}
            editing={editing}
            brush={brush}
            preview={preview}
            editItem={(o) => openItem(o, editing)}
            newItem={(kind, p) =>
              openItem(
                {
                  ...p,
                  kind: kind as Kind,
                  id: "",
                  name: kind === "light" ? "火盆" : "",
                  text: "",
                  secret: "",
                  damage: 3,
                  dc: 12,
                  unlock: false,
                  used: false,
                },
                true,
              )
            }
            u={u}
            select={select}
            can={can && !editing}
            act={act}
            mode={mode}
            setMode={tool}
            spawn={spawn}
            focus={focus}
          />
          {!fight && (
            <div className="sceneTools metal">
              {dm && (
                <button
                  onClick={() => (editing ? look(!preview) : editingMode(true))}
                >
                  {editing ? <Eye /> : <MapIcon />}
                  {editing ? (preview ? "返回编辑" : "玩家视角") : "场景编辑"}
                </button>
              )}
              {!editing && u && (dm || u.owner === s.who) && (
                <button aria-label="换装" onClick={() => show("wardrobe")}>
                  <Shirt />
                  <span>换装</span>
                </button>
              )}
              {!editing && (
                <button title="队伍行囊" onClick={() => show("bag")}>
                  <Backpack />
                  {g.loot.length || (g.echoes?.length ? <Music /> : "")}
                </button>
              )}
            </div>
          )}
          {editing && (
            <div className="editHelp metal">
              <button title="编辑工具" onClick={() => panel(!side)}>
                <PenLine />
                {preview
                  ? "预览中 · 仅可查看"
                  : labels[brush] +
                    (brush === "inspect"
                      ? " · 点击物件编辑"
                      : ["hide", "wall", "reveal", "erase"].includes(brush)
                        ? " · 拖出矩形"
                        : " · 点击空地放置")}
              </button>
              <button
                className={side && !preview ? "doneMini" : "exitEdit"}
                onClick={() => editingMode(false)}
              >
                <Check />
                完成
              </button>
            </div>
          )}
          {fight && (
            <div className="order metal">
              {g.order
                .map((uid) => g.units.find((t) => t.id === uid)!)
                .map((t) => (
                  <button
                    key={t.id}
                    title={t.name + " · 先攻 " + t.init}
                    className={
                      (t === current ? "now " : "") + (t.hp ? "" : "fallen")
                    }
                    onClick={() => select(t, true)}
                  >
                    <Portrait k={t.k} unit={t} />
                    <small>{t.init}</small>
                  </button>
                ))}
              <b>{current?.name} 行动中</b>
            </div>
          )}
          {!editing && (
            <div className="dock">
              {u && k ? (
                <button
                  className="player"
                  title="查看角色卡"
                  onClick={() => show("sheet")}
                >
                  <Portrait k={u.k} unit={u} />
                  <div>
                    <strong>{u.name}</strong>
                    <small>
                      {u.k < 4 ? "Lv." + level(u) + " " : ""}
                      {k.title}
                    </small>
                    <div className="stats">
                      <Heart />
                      {u.hp}/{k.hp}
                      <Shield />
                      {k.ac}
                      <Footprints />
                      {fight && current === u ? g.move : k.speed}尺
                    </div>
                  </div>
                </button>
              ) : (
                <button onClick={() => show("dm")}>添加角色</button>
              )}
              {!fight ? (
                <div className="tray metal">
                  {[4, 6, 8, 10, 12, 20].map((n) => (
                    <button
                      key={n}
                      title={"投掷 d" + n}
                      onClick={() => roll(n)}
                    >
                      <Die n={n} />
                    </button>
                  ))}
                  <i />
                  <button title="自定义掷骰" onClick={() => show("dice")}>
                    <Settings2 />
                  </button>
                </div>
              ) : (
                <div className="actions metal">
                  {can && u ? (
                    <>
                      <button
                        disabled={!g.action}
                        className={mode === "attack" ? "on" : ""}
                        onClick={() => target("attack")}
                      >
                        <Swords />
                        攻击
                      </button>
                      <button
                        disabled={!g.action}
                        onClick={() => act({ op: "dash", id: u.id })}
                      >
                        <Footprints />
                        疾走
                      </button>
                      <button
                        disabled={!g.action}
                        onClick={() => act({ op: "dodge", id: u.id })}
                      >
                        <Shield />
                        闪避
                      </button>
                      {skill && (
                        <button
                          disabled={!specialReady}
                          className={"magic " + (mode === special ? "on" : "")}
                          onClick={() =>
                            ["magic", "word", "lay"].includes(special)
                              ? target(special)
                              : act({ op: special, id: u.id })
                          }
                        >
                          <Sparkles />
                          {skill}
                        </button>
                      )}
                      {role(u) === 0 && u.surge && u.wind && (
                        <button
                          disabled={g.action}
                          onClick={() => act({ op: "surge", id: u.id })}
                        >
                          <Sparkles />
                          动作如潮
                        </button>
                      )}
                      {role(u) === 7 && (
                        <button
                          disabled={!g.bonus || g.monk !== g.turn}
                          onClick={() => target("martial")}
                        >
                          <Sparkles />
                          武艺
                        </button>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        if (current) select(current, true);
                      }}
                    >
                      查看 {current?.name} 的回合
                    </button>
                  )}
                </div>
              )}
              <div className="combat">
                {fight ? (
                  <button
                    className="gold"
                    disabled={!dm && current?.owner !== s.who}
                    onClick={() => act({ op: "end", id: g.current })}
                  >
                    <Check />
                    结束回合
                  </button>
                ) : dm ? (
                  <button
                    className="gold"
                    onClick={() =>
                      heroes.length ? act({ op: "start" }) : show("dm")
                    }
                  >
                    <Swords />
                    开始战斗
                  </button>
                ) : (
                  <button className="gold" onClick={() => show("sheet")}>
                    <UserRound />
                    角色卡
                  </button>
                )}
                {fight && dm && (
                  <button className="endFight" onClick={() => show("stop")}>
                    结束战斗
                  </button>
                )}
              </div>
            </div>
          )}
          {result && (
            <div className="result" key={result.key}>
              <b>{result.n}</b>
              <span>{result.label}</span>
            </div>
          )}
        </div>
        {side && editing && !preview && (
          <Editor
            key={g.scene.map}
            scene={g.scene}
            act={act}
            brush={brush}
            choose={changeBrush}
            preview={preview}
            toggle={() => {
              look(!preview);
              if (window.innerWidth <= 800) panel(false);
            }}
            close={() => editingMode(false)}
            open={(o) => openItem(o, true)}
          />
        )}
        {side && editing && preview && (
          <aside className="editor viewInfo">
            <h2>
              <Eye />
              玩家视角
            </h2>
            <p>
              地图只显示全队可见的信息。预览期间可拖动和缩放，不能移动角色。
            </p>
            <button className="gold" onClick={() => look(false)}>
              返回编辑
            </button>
          </aside>
        )}
        {side && !editing && (
          <aside>
            <div className="party">
              <h2>
                <Users />
                冒险小队<em>{heroes.length}</em>
                <button title="邀请玩家" onClick={() => show("invite")}>
                  <Plus />
                </button>
                <button className="mobile" onClick={() => panel(false)}>
                  <X />
                </button>
              </h2>
              <div className="roster">
                {heroes.map((t) => (
                  <button
                    key={t.id}
                    className={"member " + (u === t ? "chosen" : "")}
                    onClick={() => {
                      select(t, true);
                      if (u === t) show("sheet");
                    }}
                  >
                    <Portrait k={t.k} unit={t} />
                    <div>
                      <div className="names">
                        <b>
                          {t.name}
                          {t.owner === s.who && !dm ? " (你)" : ""}
                        </b>
                        <small>
                          Lv.{level(t)} {profile(t).title}
                        </small>
                      </div>
                      <Life u={t} />
                    </div>
                    <span>
                      {t.hp}
                      <small> / {profile(t).hp}</small>
                    </span>
                  </button>
                ))}
                {!heroes.length && (
                  <button className="empty" onClick={() => show("invite")}>
                    等待冒险者加入 · 复制邀请链接
                  </button>
                )}
              </div>
            </div>
            <div className="journal">
              <h2>
                <ScrollText />
                冒险日志
                <button title="自定义掷骰" onClick={() => show("dice")}>
                  <Dices />
                </button>
              </h2>
              <div className="entries" ref={book}>
                {logs.map((l, i) => (
                  <article key={l.at + "-" + i} className={l.type}>
                    {l.type === "system" ? (
                      <p>{l.text}</p>
                    ) : (
                      <>
                        <div className="author">
                          {l.type === "story" ? (
                            <Crown />
                          ) : l.type === "roll" ? (
                            <Dices />
                          ) : l.type === "combat" ? (
                            <Swords />
                          ) : (
                            <Feather />
                          )}
                          {l.by}
                          <time>
                            {new Date(l.at).toLocaleTimeString("zh-CN", {
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: false,
                            })}
                          </time>
                        </div>
                        {l.type === "roll" ? (
                          <div className="rollBox">
                            <Die
                              n={Number(l.text.match(/d(\d+)/)?.[1] || 20)}
                            />
                            <span>{l.text}</span>
                            <b>{l.total}</b>
                          </div>
                        ) : (
                          <p>{l.text}</p>
                        )}
                      </>
                    )}
                  </article>
                ))}
              </div>
              <form
                className="input"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (msg.trim()) void act({ op: "chat", text: msg });
                }}
              >
                <button
                  type="button"
                  title="掷骰台"
                  onClick={() => show("dice")}
                >
                  <Dices />
                </button>
                <input
                  placeholder={dm ? "描述场景或发送消息…" : "说点什么…"}
                  value={msg}
                  maxLength={280}
                  onChange={(e) => chat(e.target.value)}
                />
                <button aria-label="发送消息" disabled={!msg.trim()}>
                  <Send />
                </button>
              </form>
            </div>
          </aside>
        )}
      </section>
      {dialog && (
        <div
          className="overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) show("");
          }}
        >
          <section
            className={
              "modal " +
              (["creator", "joinCard"].includes(dialog) ? "bookModal" : "")
            }
            role="dialog"
            aria-modal="true"
            aria-label={modalTitle[dialog]}
          >
            <h2>
              <img src="/favicon.svg" alt="" />
              {modalTitle[dialog]}
              <button title="关闭" onClick={() => show("")}>
                <X />
              </button>
            </h2>
            <div className="content">
              {["creator", "joinCard"].includes(dialog) && (
                <Builder
                  key={dialog}
                  busy={busy}
                  initialCode={dialog === "joinCard" ? code : undefined}
                  cta={
                    dialog === "joinCard"
                      ? "车卡入团"
                      : dm && !fight
                        ? "加入当前队伍"
                        : ""
                  }
                  submit={(card, roomCode) => {
                    if (dialog === "joinCard") {
                      setCode(roomCode);
                      void connect("join", undefined, card, roomCode);
                    } else void act({ op: "recruit", card });
                  }}
                />
              )}
              {dialog === "ambience" && (
                <>
                  <h3>地图棋子</h3>
                  <div className="choices">
                    {["动态模型", "角色肖像"].map((n, i) => (
                      <button
                        key={n}
                        className={mini === (i === 0) ? "on" : ""}
                        onClick={() => {
                          figurines(!i);
                          save("ember.mini", !i);
                        }}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <button
                    className="fogSwitch"
                    role="switch"
                    aria-checked={sound}
                    onClick={() => mute(!sound)}
                  >
                    掷骰与回合提示音
                    <i />
                  </button>
                  <button
                    className="fogSwitch"
                    role="switch"
                    aria-checked={ambience}
                    onClick={flipAudio}
                  >
                    <Music />
                    环境音 ·{" "}
                    {g.scene.sky === "rain"
                      ? "雨雾"
                      : g.scene.map === "crypt"
                        ? "地窖钟声"
                        : g.scene.sky === "day"
                          ? "溪流与鸟鸣"
                          : "溪流与虫鸣"}
                    <i />
                  </button>
                  <label>
                    环境音量 · {volume}%
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={(e) => setVolume(+e.target.value)}
                    />
                  </label>
                  <small>
                    环境音仅在当前设备播放，切换场景或天气时自动变化。
                  </small>
                  {dm && (
                    <>
                      <h3>全队光照与天气</h3>
                      <Weather scene={g.scene} act={act} />
                    </>
                  )}
                  <button className="gold" onClick={() => show("")}>
                    完成
                  </button>
                </>
              )}
              {dialog === "wardrobe" && u && (dm || u.owner === s.who) && (
                <Wardrobe key={u.id} unit={u} act={act} fight={fight} />
              )}
              {dialog === "object" && draft && dm && (
                <ItemForm item={draft} act={act} />
              )}
              {dialog === "inspect" &&
                (item ? (
                  <Inspect
                    game={g}
                    item={item}
                    u={u}
                    can={can}
                    dm={dm}
                    act={act}
                    edit={() => openItem(item, true)}
                  />
                ) : (
                  <p>物件不在视野内。</p>
                ))}
              {dialog === "bag" &&
                u &&
                u.k < 4 &&
                relics.some((_, i) => available(g, i)) && (
                  <button className="item" onClick={() => show("sheet")}>
                    <Shirt />
                    可佩戴遗物 · 在角色卡的装备页查看
                    <ChevronRight />
                  </button>
                )}
              {dialog === "bag" && !!g.echoes?.length && (
                <div className="song">
                  <h3>
                    <Music />
                    归航曲 <small>{g.echoes.length} / 3</small>
                  </h3>
                  <p>
                    {g.echoes.length === 3
                      ? "三段回声，终于拼成一首摆渡人唱给归客的歌。"
                      : "寻找三座古钟，拼出摆渡人失传的旋律。"}
                  </p>
                  {melody.map((m) => (
                    <div
                      key={m.id}
                      className={g.echoes?.includes(m.id) ? "heard" : ""}
                    >
                      {g.echoes?.includes(m.id) ? <Check /> : <Music />}
                      {m.name}
                      <span>
                        {g.echoes?.includes(m.id) ? m.word : "未聆听"}
                      </span>
                    </div>
                  ))}
                  {g.echoes.length === 3 && (
                    <button
                      className="item"
                      onClick={() =>
                        sound
                          ? chime(false, [392, 494, 587, 784, 587, 392])
                          : toastMsg("请在画面与声音中开启音效")
                      }
                    >
                      <Music />
                      重听归航曲
                    </button>
                  )}
                </div>
              )}
              {dialog === "bag" &&
                (g.loot.length ? (
                  g.loot.map((l, i) => (
                    <p className="loot" key={i}>
                      <Backpack />
                      {l}
                    </p>
                  ))
                ) : (
                  <p>
                    探索时得到的物品会收在这里。试试翻找渡口的篷车，或去东岸的钟庭听一听钟声。
                  </p>
                ))}
              {dialog === "room" && (
                <>
                  <button className="item" onClick={() => show("create")}>
                    <Plus />
                    创建房间，成为 DM
                    <ChevronRight />
                  </button>
                  <button
                    className="item"
                    onClick={() => {
                      setCode("");
                      show("join");
                    }}
                  >
                    <DoorOpen />
                    使用房间码加入
                    <ChevronRight />
                  </button>
                  <button
                    className="item"
                    onClick={() => (demo ? show("reset") : enter())}
                  >
                    <Flame />
                    {demo ? "重置单人试团" : "返回单人试团"}
                    <ChevronRight />
                  </button>
                  {history.length > 0 && (
                    <>
                      <h3>此设备的房间</h3>
                      {history.map((h) => (
                        <button
                          className="item"
                          key={h.token}
                          disabled={busy}
                          onClick={() => connect("sync", h)}
                        >
                          {h.who === "DM" ? <Crown /> : <UserRound />}
                          {h.code} · {h.who === "DM" ? "主持人" : "玩家"}
                          {s.token === h.token ? " · 当前" : ""}
                          <LogIn />
                        </button>
                      ))}
                    </>
                  )}
                  <button className="item" onClick={() => show("help")}>
                    <BookOpen />
                    跑团指南
                    <ChevronRight />
                  </button>
                </>
              )}
              {dialog === "invite" &&
                (demo ? (
                  <>
                    <p>
                      你正在单人试团，可以操控所有角色。创建独立房间后，就能生成邀请链接并分配玩家角色。
                    </p>
                    <button className="gold" onClick={() => show("create")}>
                      创建联机房间
                    </button>
                    <button className="item" onClick={() => show("join")}>
                      已有房间码，加入房间
                      <ChevronRight />
                    </button>
                  </>
                ) : (
                  <>
                    <p>房间码 · {g.title}</p>
                    <button className="code" onClick={() => copy(s.code)}>
                      {s.code}
                      <Copy />
                    </button>
                    <input
                      readOnly
                      value={roomLink}
                      onFocus={(e) => e.target.select()}
                    />
                    <button className="gold" onClick={() => copy(roomLink)}>
                      <Copy />
                      复制邀请链接
                    </button>
                    <a
                      className="item"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={roomLink}
                    >
                      <UserRound />
                      在新标签页以玩家身份加入
                      <ChevronRight />
                    </a>
                    <small>
                      仅有网站访问权限的人能加入。请只向队友分享房间码。
                    </small>
                  </>
                ))}
              {dialog === "create" && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void connect("create");
                  }}
                >
                  <label>
                    冒险名称
                    <input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      maxLength={20}
                      placeholder="余烬渡口"
                    />
                  </label>
                  <p>
                    你将以 DM
                    身份进入，场景保留两只敌人。冒险者可凭码加入，也可以由你在地图上放置。
                  </p>
                  <button className="gold" disabled={busy}>
                    <Crown />
                    {busy ? "正在创建…" : "创建房间"}
                  </button>
                </form>
              )}
              {dialog === "join" && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void connect("join");
                  }}
                >
                  <label>
                    房间码
                    <input
                      required
                      maxLength={8}
                      value={code}
                      placeholder="输入 8 位房间码"
                      onChange={(e) =>
                        setCode(e.target.value.trim().toUpperCase())
                      }
                    />
                  </label>
                  <button
                    className="item"
                    type="button"
                    onClick={() => show("joinCard")}
                  >
                    <Feather />
                    使用卡册或创建角色入团
                    <ChevronRight />
                  </button>
                  <h3>快速加入 · 预设角色</h3>
                  <label>
                    角色名
                    <input
                      required
                      maxLength={12}
                      value={name}
                      placeholder="你的冒险者叫什么？"
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <div className="choices">
                    {kinds.slice(0, 4).map((a, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setJob(i)}
                        className={job === i ? "on" : ""}
                      >
                        <Portrait k={i} />
                        {a.title}
                      </button>
                    ))}
                  </div>
                  <p>
                    {kinds[job].race} · 1 级 · {kinds[job].hp} HP · AC{" "}
                    {kinds[job].ac}
                  </p>
                  <button disabled={busy} className="gold">
                    加入冒险
                  </button>
                </form>
              )}
              {dialog === "help" && (
                <>
                  <h3>车卡与成长</h3>
                  <p>
                    点击「车卡」选择 2014 年版 PHB 种族、职业与背景。单人试团或
                    DM
                    在探索时可以直接把角色加入队伍。玩家请从「加入房间」进入车卡。点击左下角色卡可检定、佩戴遗物或由
                    DM 确认升级。入团时使用 1 级模板，房间内各自成长。
                  </p>
                  <h3>渡口的秘密</h3>
                  <p>
                    找西南营地的米菈交谈，打开桥头的旧木匣。过桥后，主持人可带队靠近东边石阶进入沉钟地窖，或通过「场景编辑」直接切换地图。选择冒险者，点击场景物件，靠近后即可互动。
                  </p>
                  <h3>探索与换装</h3>
                  <p>
                    点击左侧星光按钮或按住 Alt
                    显示互动轮廓。翻找篷车、查看渡船，部分发现会进入行囊。拖动小地图查看其他区域，点击定位返回选中角色。点击右上角「换装」可在简约小人与二次元职业装之间切换。切换画风会保留属性和装备，队友也能看到变化。
                  </p>
                  <h3>创作与视野</h3>
                  <p>
                    主持人选择石墙或密室，拖出矩形。密室封闭且不可见，可用「揭开」或事件解锁。在玩家视角检查迷雾。开启迷雾后，全队共享视野，日光
                    6 格、雨雾 5 格、夜间 4 格。火光可照亮视距外 3
                    格内的地面。战斗开始时仅可见敌人加入先攻。
                  </p>
                  <h3>从渡口出发</h3>
                  <p>
                    单人试团中，你同时扮演
                    DM、四名冒险者和敌人。选中头像，点击空地移动。拖动地图平移，滚轮缩放。左侧工具可测距、标记和切换网格。点击左下角色卡可做属性检定。
                  </p>
                  <h3>光影与声音</h3>
                  <p>
                    点顶部扬声器，可在动态模型和角色肖像间切换，并开启本机环境音。DM
                    可在此切换全队天气。雨雾和夜幕会缩短迷雾下的视距。
                  </p>
                  <h3>与朋友跑团</h3>
                  <p>
                    点左上房间名创建房间，再从「邀请玩家」复制链接。探索时可加入新角色。DM
                    可以代管全部单位。身份保存在本浏览器，刷新可重连，切换房间后可从历史返回。
                  </p>
                  <h3>战斗 · 5e 基础规则（2014）</h3>
                  <p>
                    按先攻顺序轮流行动。每格 5
                    尺，可拆分移动，每回合有一个动作和一个附赠动作。点击攻击或法术后再选目标。按
                    Esc 取消。点击结束回合交棒，敌人由 DM 操控。
                  </p>
                  <p>
                    过桥须走桥面，其他地形由 DM
                    裁定。生命归零会倒地并跳过回合，一方全倒地则自动结束战斗。反应、借机攻击、掩护、死亡豁免和未收录的法术由
                    DM 掷骰裁定并手动调血。
                  </p>
                </>
              )}
              {dialog === "dice" && (
                <>
                  <div className="choices diceList">
                    {[4, 6, 8, 10, 12, 20, 100].map((n) => (
                      <button
                        className={die === n ? "on" : ""}
                        key={n}
                        onClick={() => {
                          setDie(n);
                          setAdv(0);
                        }}
                      >
                        d{n}
                      </button>
                    ))}
                  </div>
                  <div className="two">
                    <label>
                      数量
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={count}
                        disabled={!!adv}
                        onChange={(e) => num(+e.target.value)}
                      />
                    </label>
                    <label>
                      调整值
                      <input
                        type="number"
                        min="-99"
                        max="99"
                        value={bonus}
                        onChange={(e) => adjust(+e.target.value)}
                      />
                    </label>
                  </div>
                  {die === 20 && (
                    <div className="choices">
                      {["劣势", "正常", "优势"].map((a, i) => (
                        <button
                          key={a}
                          className={i - 1 === adv ? "on" : ""}
                          onClick={() => setAdv(i - 1)}
                        >
                          {a}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    className="gold"
                    onClick={() =>
                      act({
                        op: "roll",
                        die,
                        count: adv ? 1 : count,
                        value: bonus,
                        mode: adv,
                      })
                    }
                  >
                    <Dices />
                    投掷 {adv ? 1 : count}d{die}
                    {bonus ? signed(bonus) : ""}
                  </button>
                </>
              )}
              {dialog === "dm" && dm && (
                <>
                  {!fight && (
                    <button className="gold" onClick={() => editingMode(true)}>
                      <MapIcon />
                      场景编辑 · {g.scene.name}
                    </button>
                  )}
                  <Weather scene={g.scene} act={act} />
                  <button className="item" onClick={() => show("creator")}>
                    <Feather />
                    创建角色或导入卡册
                    <ChevronRight />
                  </button>
                  <h3>选择单位，再点击地图放置</h3>
                  <div className="choices spawn">
                    {kinds.map((a, i) => (
                      <button
                        key={i}
                        disabled={fight}
                        onClick={() => {
                          summon(i);
                          tool("add");
                          show("");
                          panel(window.innerWidth > 800);
                        }}
                      >
                        <Portrait k={i} />
                        {a.title}
                      </button>
                    ))}
                  </div>
                  {fight && <small>战斗结束后可增减单位或长休。</small>}
                  {u && (
                    <button className="item" onClick={() => show("sheet")}>
                      <Heart />
                      调整生命 · {u.name}
                      <ChevronRight />
                    </button>
                  )}
                  <button
                    className="item"
                    disabled={fight}
                    onClick={() => act({ op: "shortRest" })}
                  >
                    <Tent />
                    全队短休 · 恢复部分职业资源
                  </button>
                  <button
                    className="item"
                    disabled={fight}
                    onClick={() => act({ op: "rest" })}
                  >
                    <Tent />
                    全队长休
                  </button>
                  {fight && (
                    <button className="item" onClick={() => show("stop")}>
                      <Swords />
                      结束战斗
                    </button>
                  )}
                  {demo && (
                    <button className="item" onClick={() => show("reset")}>
                      <RotateCcw />
                      重置试团
                    </button>
                  )}
                </>
              )}
              {dialog === "sheet" && k && u && (
                <>
                  <div className="profile">
                    <Portrait k={u.k} unit={u} />
                    <div>
                      <strong>{u.name}</strong>
                      <p>
                        {k.race} · {k.title} · 护甲 {k.ac} · 速度 {k.speed} 尺
                      </p>
                      <Life u={u} />
                    </div>
                  </div>
                  {(dm || u.owner === s.who) && (
                    <button className="item" onClick={() => show("wardrobe")}>
                      <Shirt />
                      棋子换装
                      <ChevronRight />
                    </button>
                  )}
                  {u.k < 4 && (
                    <RecordBook
                      key={u.id + ":" + level(u)}
                      g={g}
                      u={u}
                      dm={dm}
                      own={dm || u.owner === s.who}
                      act={act}
                    />
                  )}
                  <div className="choices attrs">
                    {abilities.map((a, i) => (
                      <button
                        key={a}
                        disabled={!dm && u.owner !== s.who}
                        onClick={() =>
                          act({
                            op: "roll",
                            id: u.id,
                            die: 20,
                            count: 1,
                            ability: i,
                            value: mod(k.stats[i]),
                          })
                        }
                      >
                        {a} {k.stats[i]}
                        <b>{signed(mod(k.stats[i]))}</b>
                      </button>
                    ))}
                  </div>
                  <small>
                    点击属性进行检定。{k.attack} · 命中 {signed(k.hit)} ·{" "}
                    {u.k === 5 ? 2 : 1}d{k.die}
                    {k.plus ? signed(k.plus) : ""} · {k.range} 尺
                  </small>
                  {u.k >= 4 && (
                    <p>
                      {u.k === 5
                        ? "有同伴在目标 5 尺内时，攻击具有优势。"
                        : "由 DM 控制。"}
                    </p>
                  )}
                  {dm ? (
                    <form
                      className="adjust"
                      onSubmit={(e) => {
                        e.preventDefault();
                        void act({
                          op: "hp",
                          id: u.id,
                          value: Number(
                            new FormData(e.currentTarget).get("hp"),
                          ),
                        });
                      }}
                    >
                      生命
                      <input
                        type="number"
                        name="hp"
                        required
                        min={0}
                        max={k.hp}
                        defaultValue={u.hp}
                      />{" "}
                      / {k.hp}
                      <button className="gold">调整生命</button>
                    </form>
                  ) : (
                    <p>
                      生命 {u.hp} / {k.hp}
                    </p>
                  )}
                  {dm && !fight && u.owner === "DM" && (
                    <button
                      className="item danger"
                      onClick={() => act({ op: "remove", id: u.id })}
                    >
                      从场景中移除 {u.name}
                    </button>
                  )}
                </>
              )}
              {dialog === "reset" && (
                <>
                  <p>将重置本机试团的角色和日志。联机房间不受影响。</p>
                  <button
                    className="gold"
                    onClick={() => {
                      save("ember.demo", fresh(true));
                      enter();
                    }}
                  >
                    重置单人试团
                  </button>
                </>
              )}
              {dialog === "stop" && (
                <>
                  <p>结束先攻顺序并恢复自由探索，保留当前生命值和法术位。</p>
                  <button className="gold" onClick={() => act({ op: "stop" })}>
                    结束战斗
                  </button>
                </>
              )}
            </div>
          </section>
        </div>
      )}
      {(toast || offline) && (
        <div className="toast" role="status">
          {toast || "连接中断，正在重连…"}
        </div>
      )}
    </main>
  );
}
