"use client";
import { useState } from "react";
import { Check, Shield, Shirt } from "lucide-react";
import { type Cmd, type Unit, profile } from "./game";
import { figure, look, styles, type Style } from "./art";
import { Miniature } from "./mini";
import { Doll, Faces } from "./doll";
import { loadout, hasArmor, role } from "./hero";
import { origin, localFace, gearIndex, armorNames } from "./appearance";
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
  const [style, choose] = useState<Style>(u.style || look(u.k));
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
        <Doll unit={{ ...u, visage }} />
        <b>
          {u.name} · {race.name}
          {job.name}
        </b>
      </div>
      <h3>
        容貌 <small> · {race.name}</small>
      </h3>
      <Faces unit={{ ...u, visage }} onPick={pick} />
      <button
        className="gold"
        onClick={() => act({ op: "wear", id: u.id, visage })}
      >
        <Check />
        应用容貌
      </button>
      <h3>
        {u.armorOff ? "便装" : "职业装"} · {armorNames[gearIndex(u)]}
      </h3>
      <small>
        {u.card
          ? "起始装备 · " + loadout(u)
          : "预设角色 · " + profile(u).attack}
        。造型随职业与防具变化。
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
