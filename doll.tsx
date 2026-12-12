import type { Unit } from "./game";
import { faceNames, faceIds, jobs, races } from "./phb";
import { role } from "./hero";
import {
  origin,
  localFace,
  faceIndex,
  gearIndex,
  buildOf,
  armorNames,
  atlas,
} from "./appearance";

export function Face({ i, cls = "" }: { i: number; cls?: string }) {
  return (
    <span
      aria-hidden="true"
      className={"kin " + cls}
      style={{
        backgroundPosition: atlas(i, 8),
        transform: "translateY(" + chin[i] / 3.2 + "%)",
      }}
    />
  );
}
export function Faces({
  unit,
  onPick,
}: {
  unit: Unit;
  onPick: (v: number) => void;
}) {
  const ids = faceIds(origin(unit)),
    chosen = localFace(unit);
  return (
    <div className="faceSelect">
      {ids.map((id, i) => (
        <button
          key={id}
          type="button"
          title={faceNames[id]}
          aria-label={faceNames[id]}
          aria-pressed={i === chosen}
          onClick={() => onPick(i)}
        >
          <Face i={id} />
        </button>
      ))}
    </div>
  );
}
// Distance from the bottom of each 320px portrait cell to the chin.
const chin = [
  5, 6, 10, 32, 37, 42, 40, 22, 12, 42, 14, 43, 6, 36, 31, 4, 27, 48, 30, 27,
  22, 19, 12, 23, 10, 11, 18, 5, 32, 7, 4, 20,
];
export function Doll({
  unit,
  cls = "",
  kit,
}: {
  unit: Unit;
  cls?: string;
  kit?: number;
}) {
  const race = origin(unit),
    i = faceIndex(unit),
    gear = kit ?? gearIndex(unit);
  return (
    <span
      role="img"
      aria-label={
        races[race].name +
        " · " +
        faceNames[i] +
        " · " +
        (kit === undefined ? jobs[role(unit)].name + " · " : "") +
        armorNames[gear]
      }
      className={"doll " + cls}
    >
      <span className={"mannequin " + buildOf(race) + " face" + i}>
        <span
          className={"gear gear" + gear}
          style={{ backgroundPosition: atlas(gear, 6) }}
        />
        <Face i={i} />
      </span>
    </span>
  );
}
