"use client";
import { useState } from "react";
import {
  Armchair,
  MessageCircle,
  PackageOpen,
  Box,
  Flame,
  TriangleAlert,
  ScrollText,
  BrickWall,
  Eraser,
  EyeOff,
  Eye,
  Undo2,
  Sun,
  Moon,
  CloudRain,
  Check,
  Map as MapIcon,
  PenLine,
  X,
  MousePointer2,
  ChevronRight,
  Trash2,
  RotateCcw,
  LockKeyhole,
  Footprints,
} from "lucide-react";
import { W, pos } from "./grid";
import { names, idx, type Kind, type Item, type Scene } from "./scene";
import { type Cmd, type Game, type Unit, paths, dist } from "./game";
import { Detail } from "./atlas";
import { verb } from "./landmarks";
import { art, artOf, picture } from "./art";
export const symbols = {
  prop: Armchair,
  npc: MessageCircle,
  chest: Box,
  light: Flame,
  trap: TriangleAlert,
  story: ScrollText,
};
export const brushes = {
  wall: BrickWall,
  erase: Eraser,
  hide: EyeOff,
  reveal: Eye,
};
export const labels: Record<string, string> = {
  wall: "石墙",
  erase: "擦墙",
  hide: "密室",
  reveal: "揭开",
  ...names,
  inspect: "选择",
};
export function Inspect({
  item: o,
  game: g,
  u,
  can,
  act,
  edit,
  dm,
}: {
  item: Item;
  game: Game;
  u?: Unit;
  can: boolean;
  act: (c: Cmd) => void;
  edit: () => void;
  dm: boolean;
}) {
  const Icon = symbols[o.kind];
  const key = artOf(o);
  const usable =
    o.kind === "prop" ||
    o.kind === "light" ||
    o.kind === "npc" ||
    (o.kind === "chest" && !o.used);
  const valid = u && u.k < 4 && can && !g.round;
  const near = valid && dist(u, o) <= 5;
  const steps = valid ? paths(g, u) : null;
  // Leave room for tall figures in front of or behind the destination.
  const score = (i: number) => {
    const crowded = g.units.some((t) => t !== u && Math.abs(idx(t) - i) === W);
    const behind = i === idx(o) - W;
    return (steps?.get(i) ?? 0) + (crowded ? 16 : 0) + (behind ? 9 : 0);
  };
  const next =
    steps &&
    Array.from(steps.keys())
      .filter(
        (i) => dist(o, pos(i)) === 5 && !g.units.some((t) => idx(t) === i),
      )
      .sort((a, b) => score(a) - score(b))[0];
  return (
    <>
      {o.fixed ? (
        <Detail o={o} />
      ) : (
        key && (
          <div className="artView">
            <img src={picture(key)} alt={o.name} />
          </div>
        )
      )}
      <div className="inspect">
        {!key && <Icon />}
        <h3>{o.name}</h3>
        <small>
          {names[o.kind]}
          {o.kind === "light"
            ? o.bright
              ? " · 旺盛"
              : " · 微弱"
            : o.used
              ? " · 已互动"
              : ""}
        </small>
      </div>
      {o.kind === "light" && (
        <p>
          添柴可将火光照明半径从 2 格扩大到 4
          格。开启迷雾时，仍受墙壁和队伍视距限制。
        </p>
      )}
      {!!g.round && usable && <p>战斗结束后可继续互动。</p>}
      {o.used && o.text && <p>{o.text}</p>}
      {dm && !o.used && o.kind !== "light" && (
        <p className="note">DM 预览 · {o.text}</p>
      )}
      {dm && o.secret && <p className="note">私密备注 · {o.secret}</p>}
      {usable &&
        !g.round &&
        (valid ? (
          near ? (
            <button
              className="gold"
              onClick={() => act({ op: "interact", id: u.id, target: o.id })}
            >
              {o.kind === "prop" ? (
                <>
                  <Armchair />
                  {verb(o)}
                </>
              ) : o.kind === "light" ? (
                <>
                  <Flame />
                  {o.bright ? "拨散柴火" : "添柴"}
                </>
              ) : o.kind === "npc" ? (
                <>
                  <MessageCircle />与 {o.name} 交谈
                </>
              ) : (
                <>
                  <PackageOpen />
                  打开宝箱
                </>
              )}
            </button>
          ) : (
            <button
              className="gold"
              disabled={next == null}
              onClick={() =>
                next != null &&
                act({
                  op: "move",
                  id: u.id,
                  ...pos(next),
                })
              }
            >
              <Footprints />
              {next == null ? "没有可行路径" : "让 " + u.name + " 靠近"}
            </button>
          )
        ) : (
          <small>先选中可操控的冒险者，再点击此处。</small>
        ))}
      {dm && near && o.fixed && ["stairs", "return"].includes(o.id) && (
        <button className="item" onClick={() => act({ op: "travel" })}>
          <MapIcon />
          全队前往{o.id === "stairs" ? "沉钟地窖" : "余烬渡口"}
          <ChevronRight />
        </button>
      )}
      {dm && !g.round && (
        <button className="item" onClick={edit}>
          <PenLine />
          编辑物件
          <ChevronRight />
        </button>
      )}
    </>
  );
}
export function ItemForm({ item, act }: { item: Item; act: (c: Cmd) => void }) {
  const [o, set] = useState<Item>(() =>
    item.kind === "prop" && !item.id
      ? {
          ...item,
          art: "wagon",
          name: art.wagon.label,
          text: art.wagon.text,
          reward: art.wagon.reward,
        }
      : item,
  );
  const key = artOf(o);
  const choices = Object.entries(art).filter(
    ([, a]) => a.kind === o.kind && o.kind !== "chest",
  );
  function changeArt(k: string) {
    const next = art[k],
      old = art[key];
    set({
      ...o,
      art: k,
      name: !o.name || o.name === old?.label ? next.label : o.name,
      text: !o.text || o.text === old?.text ? next.text : o.text,
      reward: o.reward === old?.reward ? next.reward : o.reward,
    });
  }
  const [confirm, ask] = useState(false);
  const Icon = symbols[o.kind];
  const light = o.kind === "light";
  return (
    <form
      className="thingForm"
      onSubmit={(e) => {
        e.preventDefault();
        act({ op: "item", target: o.id, item: o });
      }}
    >
      <div className="inspect">
        <Icon />
        {names[o.kind]} · 第 {o.x + 1} 列，第 {o.y + 1} 行
        {item.used ? " · 已触发" : ""}
      </div>
      {o.fixed && (
        <>
          <Detail o={o} />
          <small>
            底图已绘制此景物。可以修改互动内容，移除互动后景物仍保留在画中。
          </small>
        </>
      )}
      {!o.fixed && !!choices.length && (
        <div className="propChoices">
          {choices.map(([k, a]) => (
            <button
              type="button"
              key={k}
              aria-pressed={key === k}
              onClick={() => changeArt(k)}
            >
              <img alt="" src={picture(k)} />
              {a.label}
            </button>
          ))}
        </div>
      )}
      {o.kind === "prop" && (
        <label>
          首次互动时放入行囊
          <input
            maxLength={64}
            value={o.reward || ""}
            onChange={(e) => set({ ...o, reward: e.target.value })}
            placeholder="可选，留空则只显示描述"
          />
        </label>
      )}
      <label>
        名称
        <input
          required
          maxLength={18}
          value={o.name}
          onChange={(e) => set({ ...o, name: e.target.value })}
        />
      </label>
      {!light && (
        <label>
          {
            {
              prop: "互动时的描述",
              npc: "交谈时的对白",
              chest: "开启后获得的物品",
              trap: "触发时的描述",
              story: "踏入时向全队朗读",
            }[o.kind as Exclude<Kind, "light">]
          }
          <textarea
            required
            maxLength={360}
            rows={3}
            placeholder="写下玩家将看到的内容"
            value={o.text}
            onChange={(e) => set({ ...o, text: e.target.value })}
          />
        </label>
      )}
      {o.kind === "npc" && (
        <details>
          <summary>后续对白 · 根据队伍行囊触发</summary>
          <label>
            物品关键词
            <input
              maxLength={48}
              placeholder="例如 铜铃"
              value={o.need || ""}
              onChange={(e) => set({ ...o, need: e.target.value })}
            />
          </label>
          <label>
            获得物品后的对白
            <textarea
              rows={3}
              maxLength={260}
              value={o.reply || ""}
              onChange={(e) => set({ ...o, reply: e.target.value })}
            />
          </label>
        </details>
      )}
      {o.kind === "trap" && (
        <div className="two">
          <label>
            敏捷豁免 DC
            <input
              min={1}
              max={30}
              type="number"
              required
              value={o.dc || ""}
              onChange={(e) => set({ ...o, dc: +e.target.value })}
            />
          </label>
          <label>
            失败伤害
            <input
              type="number"
              required
              min={0}
              max={30}
              value={o.damage}
              onChange={(e) => set({ ...o, damage: +e.target.value })}
            />
          </label>
        </div>
      )}
      {!light && (
        <label className="unlock">
          <input
            type="checkbox"
            checked={o.unlock}
            onChange={(e) => set({ ...o, unlock: e.target.checked })}
          />
          触发时揭开当前地图的所有密室
        </label>
      )}
      <label>
        仅 DM 可见的备注
        <input
          maxLength={240}
          value={o.secret}
          placeholder="可选，例如线索、扮演提示"
          onChange={(e) => set({ ...o, secret: e.target.value })}
        />
      </label>
      <button className="gold">
        <Check />
        {o.id ? "保存修改" : "放置" + names[o.kind]}
      </button>
      {!!o.id && (
        <div className="two">
          <button
            className="item danger"
            type="button"
            onClick={() =>
              confirm ? act({ op: "deleteItem", target: o.id }) : ask(true)
            }
          >
            <Trash2 />
            {confirm ? "确认移除" : o.fixed ? "移除互动" : "移除"}
          </button>
          {o.used && (
            <button
              className="item"
              type="button"
              onClick={() => act({ op: "rearm", target: o.id })}
            >
              <RotateCcw />
              重新启用
            </button>
          )}
        </div>
      )}
    </form>
  );
}
type EditorProps = {
  scene: Scene;
  act: (c: Cmd) => void;
  brush: string;
  choose: (s: string) => void;
  close: () => void;
  preview: boolean;
  toggle: () => void;
  open: (o: Item) => void;
};
export function Weather({
  scene: s,
  act,
}: {
  scene: Scene;
  act: (c: Cmd) => void;
}) {
  return (
    <div className="weather">
      {(
        [
          ["day", "日光", Sun],
          ["night", "夜幕", Moon],
          ["rain", "雨雾", CloudRain],
        ] as const
      ).map(([key, label, Icon]) => (
        <button
          key={key}
          className={s.sky === key ? "on" : ""}
          onClick={() => act({ op: "sky", text: key })}
        >
          <Icon />
          {label}
        </button>
      ))}
    </div>
  );
}
export default function Editor({
  scene: s,
  act,
  brush,
  choose,
  close,
  preview,
  toggle,
  open,
}: EditorProps) {
  const [renaming, rename] = useState(false);
  const [name, title] = useState(s.name);
  return (
    <aside className="editor">
      <h2>
        <MapIcon />
        场景编辑
        <button title="退出编辑" onClick={close}>
          <X />
        </button>
      </h2>
      <div className="editorScroll">
        {renaming ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim()) {
                act({ op: "rename", name });
                rename(false);
              }
            }}
          >
            <input
              aria-label="地图名"
              required
              maxLength={16}
              value={name}
              onChange={(e) => title(e.target.value)}
            />
            <button title="保存地图名">
              <Check />
            </button>
          </form>
        ) : (
          <div className="sceneName">
            <b>{s.name}</b>
            <button title="修改地图名" onClick={() => rename(true)}>
              <PenLine />
            </button>
          </div>
        )}
        <button
          className={"portal " + (s.map === "forest" ? "toCrypt" : "toForest")}
          onClick={() => act({ op: "travel" })}
        >
          <span>全队前往</span>
          {s.map === "forest" ? "沉钟地窖" : "余烬渡口"}
          <ChevronRight />
        </button>
        <h3>
          地形 <small>点选一格或拖出矩形</small>
        </h3>
        <div className="palette">
          {Object.entries(brushes).map(([key, Icon]) => (
            <button
              key={key}
              className={!preview && brush === key ? "on" : ""}
              onClick={() => choose(key)}
            >
              <Icon />
              {labels[key]}
            </button>
          ))}
        </div>
        <h3>
          场景物件 <small>选择后点击地图</small>
        </h3>
        <div className="palette items">
          {Object.entries({ inspect: MousePointer2, ...symbols }).map(
            ([key, Icon]) => (
              <button
                key={key}
                className={!preview && brush === key ? "on" : ""}
                onClick={() => choose(key)}
              >
                <Icon />
                {labels[key]}
              </button>
            ),
          )}
        </div>
        <h3>光照与视野</h3>
        <Weather scene={s} act={act} />
        <button
          className="fogSwitch"
          role="switch"
          aria-checked={s.fog}
          onClick={() => act({ op: "fog", value: s.fog ? 0 : 1 })}
        >
          战争迷雾 <i />
        </button>
        <small>
          用「选择」点击轮廓修改互动，可拖动另加的物件。密室在揭开前始终封闭，陷阱和剧情在经过时触发。
        </small>
        <h3>
          已放置 <small>{s.items.length} / 64</small>
        </h3>
        {s.items.map((o) => {
          const Icon = symbols[o.kind];
          return (
            <button key={o.id} className="editRow" onClick={() => open(o)}>
              {o.fixed ? (
                <Detail o={o} />
              ) : artOf(o) ? (
                <img
                  width={26}
                  height={26}
                  style={{ objectFit: "contain" }}
                  src={picture(artOf(o))}
                  alt=""
                />
              ) : (
                <Icon />
              )}
              <span>{o.name}</span>
              {o.used ? (
                <Check />
              ) : s.hidden.includes(idx(o)) ? (
                <LockKeyhole />
              ) : (
                <ChevronRight />
              )}
            </button>
          );
        })}
      </div>
      <div className="editorFoot">
        <button disabled={!s.undo?.length} onClick={() => act({ op: "undo" })}>
          <Undo2 />
          撤销
        </button>
        <button className={preview ? "on" : ""} onClick={toggle}>
          <Eye />
          玩家视角
        </button>
        <button className="gold" onClick={close}>
          完成
        </button>
      </div>
    </aside>
  );
}
