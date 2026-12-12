"use client";
import { useState } from "react";
import { Check, Shield, Shirt } from "lucide-react";
import { type Cmd, type Unit, profile } from "./game";
import { figure, look, styles, type Style } from "./art";
import { Miniature, TokenChoice } from "./mini";
import { Doll, Faces } from "./doll";
import { loadout, hasArmor, role } from "./hero";
import {
  usesLayers,
  origin,
  localFace,
  gearIndex,
  armorNames,
} from "./appearance";
import { jobs, races } from "./phb";
export default function Wardrobe({
  unit: u,
  act,
  fight,
}: {
  unit: Unit;
  act: (c: Cmd) => void;
  fight: boolean;
}) {
  const [style, choose] = useState<Style>(
    u.k < 4 ? (usesLayers(u) ? "anime" : "classic") : u.style || look(),
  );
  const [visage, pick] = useState(localFace(u));
  if (u.k >= 4)
    return (
      <>
        <div className="fitting">
          {style === "classic" ? (
            <Miniature k={u.k} />
          ) : (
            <img alt={u.name} src={figure(u.k, style, 0)} />
          )}
          <b>{u.name}</b>
        </div>
        <div className="artStyles">
          {(Object.keys(styles) as Style[]).map((k) => (
            <button
              key={k}
              aria-pressed={k === style}
              onClick={() => choose(k)}
            >
              {styles[k]}
            </button>
          ))}
        </div>
        <button
          className="gold"
          onClick={() => act({ op: "wear", id: u.id, style, outfit: 0 })}
        >
          <Shirt />
          应用外观
        </button>
      </>
    );
  const race = races[origin(u)],
    job = jobs[role(u)],
    next = profile({ ...u, armorOff: !u.armorOff });
  return (
    <>
      <div className="fitting heroFitting">
        {style === "anime" ? (
          <Doll unit={{ ...u, visage }} />
        ) : (
          <Miniature k={u.k} />
        )}
        <b>
          {u.name} · {race.name}
          {job.name}
        </b>
      </div>
      <TokenChoice
        layered={style === "anime"}
        onChange={(v) => choose(v ? "anime" : "classic")}
      />
      {style === "anime" ? (
        <>
          <h3>
            容貌 <small> · {race.name}</small>
          </h3>
          <Faces unit={{ ...u, visage }} onPick={pick} />
        </>
      ) : (
        <small>使用最初的动态小人。切换风格会保留选好的容貌与装备。</small>
      )}
      <button
        className="gold"
        onClick={() => act({ op: "wear", id: u.id, visage, style })}
      >
        <Check />
        应用外观
      </button>
      <h3>
        {style === "anime"
          ? (u.armorOff ? "便装" : "职业装") + " · " + armorNames[gearIndex(u)]
          : "装备 · " + (u.armorOff ? "已卸下防具" : job.name)}
      </h3>
      <small>
        {u.card
          ? "起始装备 · " + loadout(u)
          : "预设角色 · " + profile(u).attack}
        。{style === "anime" && "造型随职业与防具变化。"}
      </small>
      {hasArmor(u) && (
        <button
          className="item"
          disabled={fight}
          onClick={() =>
            act({ op: "armor", id: u.id, value: u.armorOff ? 1 : 0 })
          }
        >
          <Shield />
          <span>
            {u.armorOff ? "穿上" : "卸下"}整套防具
            <small>
              {fight
                ? "仅可在探索阶段更换"
                : "立即生效 · AC " +
                  profile(u).ac +
                  " → " +
                  next.ac +
                  " · 速度 " +
                  next.speed +
                  " 尺"}
            </small>
          </span>
        </button>
      )}
    </>
  );
}
