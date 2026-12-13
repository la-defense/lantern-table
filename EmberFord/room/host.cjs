var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all2) => {
  for (var name in all2)
    __defProp(target, name, { get: all2[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod4, isNodeMode, target) => (target = mod4 != null ? __create(__getProtoOf(mod4)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod4 || !mod4.__esModule ? __defProp(target, "default", { value: mod4, enumerable: true }) : target,
  mod4
));
var __toCommonJS = (mod4) => __copyProps(__defProp({}, "__esModule", { value: true }), mod4);

// v:host.ts
var host_exports = {};
__export(host_exports, {
  run: () => run
});
module.exports = __toCommonJS(host_exports);

// v:lib/kits.ts
var supply = (name, lbs, count = 1, use) => ({ name, lbs, count, use });
var bag = supply("\u80CC\u56CA", 5);
var roll = supply("\u94FA\u76D6\u5377", 7);
var tinder = supply("\u706B\u7ED2\u76D2", 1);
var torch = supply("\u706B\u628A", 1, 10, "\u70B9\u71C3");
var food = (n) => supply("\u53E3\u7CAE\uFF081 \u65E5\uFF09", 2, n, "\u98DF\u7528");
var water = supply("\u6C34\u888B\uFF08\u76DB\u6EE1\uFF09", 5);
var rope = supply("\u9EBB\u7EF3\uFF0850 \u5C3A\uFF09", 10);
var candle = (n) => supply("\u8721\u70DB", 0.05, n, "\u70B9\u71C3");
var bar = supply("\u64AC\u68CD", 5);
var hammer = supply("\u9524\u5B50", 3);
var spike = supply("\u5CA9\u9489", 0.25, 10, "\u6253\u5165");
var ink = supply("\u58A8\u6C34\uFF081 \u74F6\uFF09", 0.1, 1, "\u7528\u5C3D");
var pen = supply("\u58A8\u6C34\u7B14", 0.05);
var oil = supply("\u706F\u6CB9\uFF081 \u74F6\uFF09", 1, 2, "\u7528\u6389");
var kits = {
  \u63A2\u7D22\u5957\u7EC4: [
    bag,
    roll,
    supply("\u9910\u5177\u76D2", 1),
    tinder,
    torch,
    food(10),
    water,
    rope
  ],
  \u5730\u57CE\u5957\u7EC4: [bag, bar, hammer, spike, torch, tinder, food(10), water, rope],
  \u827A\u4EBA\u5957\u7EC4: [
    bag,
    roll,
    supply("\u620F\u670D", 4, 2),
    candle(5),
    food(5),
    water,
    supply("\u6613\u5BB9\u5DE5\u5177", 3)
  ],
  \u5B66\u8005\u5957\u7EC4: [
    bag,
    supply("\u5B66\u8BC6\u5178\u7C4D", 5),
    ink,
    pen,
    supply("\u7F8A\u76AE\u7EB8", 0.01, 10, "\u4E66\u5199"),
    supply("\u4E00\u5C0F\u888B\u6C99", 0.25, 1, "\u7528\u5C3D"),
    supply("\u5C0F\u5200", 0.25)
  ],
  \u7A83\u8D3C\u5957\u7EC4: [
    bag,
    supply("\u6EDA\u73E0\u888B\uFF081,000 \u9897\uFF09", 2, 1, "\u6492\u51FA"),
    supply("\u7EC6\u7EF3\uFF0810 \u5C3A\uFF09", 0.1),
    supply("\u94C3\u94DB", 0.1),
    candle(5),
    bar,
    hammer,
    spike,
    supply("\u9644\u76D6\u63D0\u706F", 2),
    oil,
    food(5),
    tinder,
    water,
    rope
  ],
  \u796D\u53F8\u5957\u7EC4: [
    bag,
    supply("\u6BDB\u6BEF", 3),
    candle(10),
    tinder,
    supply("\u65BD\u820D\u7BB1", 1),
    supply("\u718F\u9999\u5757", 0.1, 2, "\u711A\u9999"),
    supply("\u9999\u7089", 1),
    supply("\u796D\u670D", 4),
    food(2),
    water
  ],
  \u5916\u4EA4\u5B98\u5957\u7EC4: [
    supply("\u7BB1\u5B50", 25),
    supply("\u5730\u56FE\u6216\u5377\u8F74\u5323", 1, 2),
    supply("\u9AD8\u6863\u670D\u88C5", 6),
    ink,
    pen,
    supply("\u6CB9\u706F", 1),
    oil,
    supply("\u7EB8\u5F20", 0.01, 5, "\u4E66\u5199"),
    supply("\u9999\u6C34\uFF081 \u74F6\uFF09", 0.1, 1, "\u7528\u5C3D"),
    supply("\u5C01\u8721", 0.1, 1, "\u7528\u5C3D"),
    supply("\u80A5\u7682", 0.1, 1, "\u7528\u5C3D")
  ]
};
var kitOf = (base) => Object.hasOwn(kits, base) ? kits[base] : void 0;
var kitBases = Object.fromEntries(
  Object.entries(kits).map(([key, parts]) => [
    key,
    { weight: roundWeight(parts.reduce((sum, p) => sum + p.lbs * p.count, 0)) }
  ])
);
function roundWeight(n) {
  return Math.round(n * 100) / 100;
}
function contents(v) {
  return kitOf(v.base)?.map((p, index2) => {
    const used = v.parts?.[index2]?.used || 0, out = v.parts?.[index2]?.out || 0;
    return { ...p, index: index2, used, out, left: p.count - used - out };
  });
}
var kitWeight = (v) => roundWeight(contents(v).reduce((sum, p) => sum + p.lbs * p.left, 0));

// v:lib/phb.ts
var attrs = ["\u529B\u91CF", "\u654F\u6377", "\u4F53\u8D28", "\u667A\u529B", "\u611F\u77E5", "\u9B45\u529B"];
var skills = "\u8FD0\u52A8 \u4F53\u64CD \u5DE7\u624B \u9690\u533F \u5965\u79D8 \u5386\u53F2 \u8C03\u67E5 \u81EA\u7136 \u5B97\u6559 \u9A6F\u517D \u6D1E\u6089 \u533B\u836F \u5BDF\u89C9 \u6C42\u751F \u6B3A\u7792 \u5A01\u5413 \u8868\u6F14 \u6E38\u8BF4".split(
  " "
);
var governs = [0, 1, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 5];
var all = skills.map((_, i) => i);
var faceIds = (race2) => race2 === 0 ? [0, 14, 16, 30, 31, 15] : [race2, 16 + race2];
var faceNames = "\u6817\u53D1\u84DD\u7738 \u94DC\u987B \u91D1\u6263\u94F6\u987B \u6708\u6842\u91D1\u53F6 \u79CB\u53F6 \u94F6\u53D1\u7EA2\u77B3 \u6817\u8272\u5377\u53D1 \u91D1\u8272\u9B08\u53D1 \u8D64\u9CDE \u7FE0\u53D1 \u94DC\u955C \u7EA2\u68D5\u5377\u53D1 \u4E4C\u53D1\u7360\u7259 \u7D2B\u53D1\u5F2F\u89D2 \u8910\u53D1\u7425\u73C0\u773C \u7D20\u9996 \u9ED1\u53D1\u7425\u73C0\u773C \u94DC\u8272\u53CC\u8FAB \u96EA\u8272\u53CC\u8FAB \u91D1\u53D1\u78A7\u7738 \u9752\u53F6 \u971C\u53D1\u7EA2\u77B3 \u871C\u91D1\u77ED\u53D1 \u8910\u8272\u5377\u53D1 \u82CD\u9CDE \u7EFF\u987B \u91D1\u6846\u773C\u955C \u6817\u53D1\u9752\u77B3 \u9752\u8272\u53D1\u8FAB \u9ED1\u53D1\u5F2F\u89D2 \u9ED1\u8272\u77ED\u5377\u53D1 \u85E4\u7D2B\u77ED\u53D1".split(
  " "
);
var array = [15, 14, 13, 12, 10, 8];
var prices = [0, 1, 2, 3, 4, 5, 7, 9];
var cost = (a) => a.reduce((s, v) => s + (prices[v - 8] ?? 99), 0);
var mod = (s) => Math.floor((s - 10) / 2);
var langs = "\u77EE\u4EBA\u8BED \u7CBE\u7075\u8BED \u5DE8\u4EBA\u8BED \u4F8F\u5112\u8BED \u5730\u7CBE\u8BED \u534A\u8EAB\u4EBA\u8BED \u517D\u4EBA\u8BED \u9F99\u8BED \u6DF1\u6E0A\u8BED \u5929\u754C\u8BED \u6DF1\u6F5C\u8BED \u70BC\u72F1\u8BED \u539F\u521D\u8BED \u6728\u65CF\u8BED \u5730\u5E95\u901A\u7528\u8BED".split(
  " "
);
var race = (group, name, bonus, speed, language, traits, extra = 0) => ({
  group,
  name,
  bonus: bonus.split("").map(Number),
  speed,
  language,
  traits,
  extra
});
var races = [
  race("\u4EBA\u7C7B", "\u4EBA\u7C7B", "111111", 30, "", "\u591A\u624D\u591A\u827A \xB7 \u81EA\u9009\u4E00\u79CD\u989D\u5916\u8BED\u8A00", 1),
  race(
    "\u77EE\u4EBA",
    "\u4E18\u9675\u77EE\u4EBA",
    "002010",
    25,
    "\u77EE\u4EBA\u8BED",
    "\u9ED1\u6697\u89C6\u89C9 \xB7 \u77EE\u4EBA\u97E7\u6027 \xB7 \u6BCF\u7EA7\u751F\u547D +1"
  ),
  race(
    "\u77EE\u4EBA",
    "\u5C71\u5730\u77EE\u4EBA",
    "202000",
    25,
    "\u77EE\u4EBA\u8BED",
    "\u9ED1\u6697\u89C6\u89C9 \xB7 \u77EE\u4EBA\u97E7\u6027 \xB7 \u8F7B\u4E2D\u7532\u8BAD\u7EC3"
  ),
  race(
    "\u7CBE\u7075",
    "\u9AD8\u7B49\u7CBE\u7075",
    "020100",
    30,
    "\u7CBE\u7075\u8BED",
    "\u9ED1\u6697\u89C6\u89C9 \xB7 \u654F\u9510\u611F\u5B98 \xB7 \u7CBE\u7C7B\u8840\u7EDF \xB7 \u6CD5\u5E08\u620F\u6CD5",
    1
  ),
  race(
    "\u7CBE\u7075",
    "\u6728\u7CBE\u7075",
    "020010",
    35,
    "\u7CBE\u7075\u8BED",
    "\u9ED1\u6697\u89C6\u89C9 \xB7 \u654F\u9510\u611F\u5B98 \xB7 \u91CE\u6027\u9762\u5177"
  ),
  race(
    "\u7CBE\u7075",
    "\u5353\u5C14\u7CBE\u7075",
    "020001",
    30,
    "\u7CBE\u7075\u8BED",
    "\u5353\u8D8A\u9ED1\u6697\u89C6\u89C9 \xB7 \u654F\u9510\u611F\u5B98 \xB7 \u65E5\u5149\u654F\u611F \xB7 \u821E\u5149\u672F"
  ),
  race(
    "\u534A\u8EAB\u4EBA",
    "\u8F7B\u8DB3\u534A\u8EAB\u4EBA",
    "020001",
    25,
    "\u534A\u8EAB\u4EBA\u8BED",
    "\u5C0F\u578B \xB7 \u5E78\u8FD0 \xB7 \u52C7\u6C14 \xB7 \u5929\u751F\u5584\u85CF"
  ),
  race(
    "\u534A\u8EAB\u4EBA",
    "\u5F3A\u5FC3\u534A\u8EAB\u4EBA",
    "021000",
    25,
    "\u534A\u8EAB\u4EBA\u8BED",
    "\u5C0F\u578B \xB7 \u5E78\u8FD0 \xB7 \u52C7\u6C14 \xB7 \u5F3A\u5FC3\u97E7\u6027"
  ),
  race("\u9F99\u88D4", "\u9F99\u88D4", "200001", 30, "\u9F99\u8BED", "\u9F99\u65CF\u8840\u7EDF \xB7 \u5410\u606F \xB7 \u4F24\u5BB3\u6297\u6027"),
  race(
    "\u4F8F\u5112",
    "\u68EE\u6797\u4F8F\u5112",
    "010200",
    25,
    "\u4F8F\u5112\u8BED",
    "\u5C0F\u578B \xB7 \u9ED1\u6697\u89C6\u89C9 \xB7 \u4F8F\u5112\u72E1\u9EE0 \xB7 \u6B21\u7EA7\u5E7B\u5F71"
  ),
  race(
    "\u4F8F\u5112",
    "\u5CA9\u4F8F\u5112",
    "001200",
    25,
    "\u4F8F\u5112\u8BED",
    "\u5C0F\u578B \xB7 \u9ED1\u6697\u89C6\u89C9 \xB7 \u4F8F\u5112\u72E1\u9EE0 \xB7 \u5DE5\u5320\u5B66\u8BC6"
  ),
  race(
    "\u534A\u7CBE\u7075",
    "\u534A\u7CBE\u7075",
    "000002",
    30,
    "\u7CBE\u7075\u8BED",
    "\u9ED1\u6697\u89C6\u89C9 \xB7 \u7CBE\u7C7B\u8840\u7EDF \xB7 \u81EA\u9009\u4E24\u9879\u6280\u80FD",
    1
  ),
  race(
    "\u534A\u517D\u4EBA",
    "\u534A\u517D\u4EBA",
    "201000",
    30,
    "\u517D\u4EBA\u8BED",
    "\u9ED1\u6697\u89C6\u89C9 \xB7 \u5A01\u5413\u719F\u7EC3 \xB7 \u575A\u97E7\u4E0D\u5C48 \xB7 \u51F6\u86EE\u653B\u51FB"
  ),
  race(
    "\u63D0\u592B\u6797",
    "\u63D0\u592B\u6797",
    "000102",
    30,
    "\u70BC\u72F1\u8BED",
    "\u9ED1\u6697\u89C6\u89C9 \xB7 \u706B\u7130\u6297\u6027 \xB7 \u5947\u672F"
  )
];
var dragons = "\u9ED1\u9F99\xB7\u5F3A\u9178 \u84DD\u9F99\xB7\u95EA\u7535 \u9EC4\u94DC\u9F99\xB7\u706B\u7130 \u9752\u94DC\u9F99\xB7\u95EA\u7535 \u8D64\u94DC\u9F99\xB7\u5F3A\u9178 \u91D1\u9F99\xB7\u706B\u7130 \u7EFF\u9F99\xB7\u6BD2\u7D20 \u7EA2\u9F99\xB7\u706B\u7130 \u94F6\u9F99\xB7\u5BD2\u51B7 \u767D\u9F99\xB7\u5BD2\u51B7".split(
  " "
);
var alignments = "\u5B88\u5E8F\u5584\u826F \u4E2D\u7ACB\u5584\u826F \u6DF7\u4E71\u5584\u826F \u5B88\u5E8F\u4E2D\u7ACB \u7EDD\u5BF9\u4E2D\u7ACB \u6DF7\u4E71\u4E2D\u7ACB \u5B88\u5E8F\u90AA\u6076 \u4E2D\u7ACB\u90AA\u6076 \u6DF7\u4E71\u90AA\u6076".split(
  " "
);
function bg(name, a, b, gold, extra, feature2, tools) {
  return { name, skills: [a, b], gold, extra, feature: feature2, tools };
}
var backgrounds = [
  bg("\u58EB\u5175", 0, 15, 10, 0, "\u519B\u8854", "\u6E38\u620F\u5957\u7EC4\u3001\u9646\u8FD0\u8F7D\u5177"),
  bg("\u4F8D\u50E7", 10, 8, 15, 2, "\u4FE1\u5F92\u5E87\u62A4", ""),
  bg("\u9A97\u5B50", 14, 2, 15, 0, "\u7B2C\u4E8C\u8EAB\u4EFD", "\u6613\u5BB9\u5DE5\u5177\u3001\u4F2A\u9020\u5DE5\u5177"),
  bg("\u7F6A\u72AF", 14, 3, 15, 0, "\u72AF\u7F6A\u8054\u7CFB\u4EBA", "\u6E38\u620F\u5957\u7EC4\u3001\u76D7\u8D3C\u5DE5\u5177"),
  bg("\u827A\u4EBA", 1, 16, 15, 0, "\u5E7F\u53D7\u6B22\u8FCE", "\u6613\u5BB9\u5DE5\u5177\u3001\u4E50\u5668"),
  bg("\u5E73\u6C11\u82F1\u96C4", 9, 13, 10, 0, "\u5E73\u6C11\u4E4B\u8C0A", "\u5DE5\u5320\u5DE5\u5177\u3001\u9646\u8FD0\u8F7D\u5177"),
  bg("\u884C\u4F1A\u5DE5\u5320", 10, 17, 15, 1, "\u884C\u4F1A\u6210\u5458", "\u5DE5\u5320\u5DE5\u5177"),
  bg("\u9690\u58EB", 11, 8, 5, 1, "\u72EC\u7279\u53D1\u73B0", "\u8349\u836F\u5DE5\u5177"),
  bg("\u8D35\u65CF", 5, 17, 25, 1, "\u7279\u6743\u5730\u4F4D", "\u6E38\u620F\u5957\u7EC4"),
  bg("\u5316\u5916\u4E4B\u6C11", 0, 13, 10, 1, "\u6F2B\u6E38\u8005", "\u4E50\u5668"),
  bg("\u667A\u8005", 4, 5, 10, 2, "\u7814\u7A76\u5458", ""),
  bg("\u6C34\u624B", 0, 12, 10, 0, "\u8239\u4E0A\u901A\u884C", "\u9886\u822A\u5DE5\u5177\u3001\u6C34\u8FD0\u8F7D\u5177"),
  bg("\u6D41\u6D6A\u513F", 2, 3, 10, 0, "\u57CE\u5E02\u79D8\u5BC6", "\u6613\u5BB9\u5DE5\u5177\u3001\u76D7\u8D3C\u5DE5\u5177")
];
function job(name, k, hd, priority, saves, count, pool, branchAt, branches, features, gear, cast2 = -1) {
  return {
    name,
    k,
    hd,
    priority: priority.split("").map(Number),
    saves,
    count,
    pool,
    branchAt,
    branches: branches.split(" "),
    features: features.split("|"),
    gear,
    cast: cast2
  };
}
var jobs = [
  job(
    "\u6218\u58EB",
    0,
    10,
    "021453",
    [0, 2],
    2,
    [1, 9, 0, 5, 10, 15, 12, 13],
    3,
    "\u52C7\u58EB \u6218\u6597\u5927\u5E08 \u5965\u6CD5\u9A91\u58EB",
    "\u6218\u6597\u98CE\u683C \xB7 \u56DE\u6C14|\u52A8\u4F5C\u5982\u6F6E|\u6B66\u672F\u8303\u578B",
    "\u94FE\u7532\u3001\u76FE\u724C\u3001\u957F\u5251\u3001\u63A2\u7D22\u5957\u7EC4"
  ),
  job(
    "\u6CD5\u5E08",
    1,
    6,
    "312450",
    [3, 4],
    2,
    [4, 5, 10, 6, 11, 8],
    2,
    "\u9632\u62A4\u5B66\u6D3E \u5492\u6CD5\u5B66\u6D3E \u9884\u8A00\u5B66\u6D3E \u60D1\u63A7\u5B66\u6D3E \u5851\u80FD\u5B66\u6D3E \u5E7B\u672F\u5B66\u6D3E \u6B7B\u7075\u5B66\u6D3E \u53D8\u5316\u5B66\u6D3E",
    "\u65BD\u6CD5 \xB7 \u5965\u672F\u56DE\u60F3|\u5965\u672F\u4F20\u627F|\u4E8C\u73AF\u6CD5\u672F",
    "\u6CD5\u672F\u4E66\u3001\u5965\u672F\u6CD5\u5668\u3001\u957F\u68CD\u3001\u5B66\u8005\u5957\u7EC4",
    3
  ),
  job(
    "\u6E38\u8361\u8005",
    2,
    8,
    "124350",
    [1, 3],
    4,
    [1, 0, 14, 10, 15, 6, 12, 16, 17, 2, 3],
    3,
    "\u76D7\u8D3C \u523A\u5BA2 \u8BE1\u672F\u5E08",
    "\u4E13\u7CBE \xB7 \u5077\u88AD \xB7 \u76D7\u8D3C\u9ED1\u8BDD|\u7075\u5DE7\u52A8\u4F5C|\u6E38\u8361\u8005\u8303\u578B",
    "\u76AE\u7532\u3001\u77ED\u5F13\u3001\u523A\u5251\u3001\u76D7\u8D3C\u5DE5\u5177\u3001\u7A83\u8D3C\u5957\u7EC4"
  ),
  job(
    "\u7267\u5E08",
    3,
    8,
    "420135",
    [4, 5],
    2,
    [5, 10, 11, 17, 8],
    1,
    "\u751F\u547D\u9886\u57DF \u5149\u660E\u9886\u57DF \u77E5\u8BC6\u9886\u57DF \u81EA\u7136\u9886\u57DF \u98CE\u66B4\u9886\u57DF \u8BE1\u672F\u9886\u57DF \u6218\u4E89\u9886\u57DF",
    "\u65BD\u6CD5 \xB7 \u795E\u5723\u9886\u57DF|\u5F15\u5BFC\u795E\u529B|\u4E8C\u73AF\u6CD5\u672F",
    "\u9CDE\u7532\u3001\u76FE\u724C\u3001\u786C\u5934\u9524\u3001\u5723\u5FBD\u3001\u796D\u53F8\u5957\u7EC4",
    4
  ),
  job(
    "\u91CE\u86EE\u4EBA",
    0,
    12,
    "021435",
    [0, 2],
    2,
    [9, 0, 15, 7, 12, 13],
    3,
    "\u72C2\u6218\u58EB\u9053\u9014 \u56FE\u817E\u6218\u58EB\u9053\u9014",
    "\u72C2\u66B4 \xB7 \u65E0\u7532\u9632\u5FA1|\u9C81\u83BD\u653B\u51FB \xB7 \u5371\u9669\u611F\u77E5|\u539F\u521D\u9053\u9014",
    "\u5DE8\u65A7\u3001\u63A2\u7D22\u5957\u7EC4\u3001\u624B\u65A7"
  ),
  job(
    "\u541F\u6E38\u8BD7\u4EBA",
    2,
    8,
    "512430",
    [1, 5],
    3,
    all,
    3,
    "\u9038\u95FB\u5B66\u9662 \u52C7\u6C14\u5B66\u9662",
    "\u65BD\u6CD5 \xB7 \u8BD7\u4EBA\u6FC0\u52B1|\u4E07\u4E8B\u901A \xB7 \u4F11\u61A9\u66F2|\u8BD7\u4EBA\u5B66\u9662 \xB7 \u4E13\u7CBE",
    "\u76AE\u7532\u3001\u523A\u5251\u3001\u9C81\u7279\u7434\u3001\u827A\u4EBA\u5957\u7EC4",
    5
  ),
  job(
    "\u5FB7\u9C81\u4F0A",
    3,
    8,
    "421305",
    [3, 4],
    2,
    [4, 9, 10, 11, 7, 12, 8, 13],
    2,
    "\u5927\u5730\u7ED3\u793E \u6708\u4EAE\u7ED3\u793E",
    "\u5FB7\u9C81\u4F0A\u8BED \xB7 \u65BD\u6CD5|\u8352\u91CE\u5F62\u6001 \xB7 \u5FB7\u9C81\u4F0A\u7ED3\u793E|\u4E8C\u73AF\u6CD5\u672F",
    "\u76AE\u7532\u3001\u6728\u76FE\u3001\u5F2F\u5200\u3001\u5FB7\u9C81\u4F0A\u6CD5\u5668\u3001\u63A2\u7D22\u5957\u7EC4",
    4
  ),
  job(
    "\u6B66\u50E7",
    2,
    8,
    "142035",
    [0, 1],
    2,
    [1, 0, 5, 10, 8, 3],
    3,
    "\u6563\u6253\u5B97 \u6697\u5F71\u5B97 \u56DB\u8C61\u5B97",
    "\u6B66\u827A \xB7 \u65E0\u7532\u9632\u5FA1|\u6C14 \xB7 \u65E0\u7532\u79FB\u52A8|\u5B97\u6D3E \xB7 \u62E8\u6321\u98DE\u5F39",
    "\u77ED\u5251\u3001\u98DE\u9556\u3001\u63A2\u7D22\u5957\u7EC4"
  ),
  job(
    "\u5723\u6B66\u58EB",
    0,
    10,
    "052143",
    [4, 5],
    2,
    [0, 10, 15, 11, 17, 8],
    3,
    "\u5949\u732E\u4E4B\u8A93 \u53E4\u8D24\u4E4B\u8A93 \u590D\u4EC7\u4E4B\u8A93",
    "\u795E\u5723\u611F\u77E5 \xB7 \u5723\u7597|\u6218\u6597\u98CE\u683C \xB7 \u65BD\u6CD5 \xB7 \u81F3\u5723\u65A9|\u795E\u5723\u8A93\u8A00 \xB7 \u795E\u4F51",
    "\u94FE\u7532\u3001\u76FE\u724C\u3001\u957F\u5251\u3001\u5723\u5FBD\u3001\u796D\u53F8\u5957\u7EC4",
    5
  ),
  job(
    "\u6E38\u4FA0",
    2,
    10,
    "142035",
    [0, 1],
    3,
    [9, 0, 10, 6, 7, 12, 3, 13],
    3,
    "\u730E\u4EBA \u9A6F\u517D\u5E08",
    "\u5BBF\u654C \xB7 \u81EA\u7136\u63A2\u7D22\u8005|\u6218\u6597\u98CE\u683C \xB7 \u65BD\u6CD5|\u6E38\u4FA0\u8303\u578B \xB7 \u539F\u521D\u610F\u8BC6",
    "\u76AE\u7532\u3001\u957F\u5F13\u3001\u4E24\u628A\u77ED\u5251\u3001\u63A2\u7D22\u5957\u7EC4",
    4
  ),
  job(
    "\u672F\u58EB",
    1,
    6,
    "512430",
    [2, 5],
    2,
    [4, 14, 10, 15, 17, 8],
    1,
    "\u9F99\u65CF\u8840\u8109 \u72C2\u91CE\u9B54\u6CD5",
    "\u65BD\u6CD5 \xB7 \u672F\u6CD5\u8D77\u6E90|\u9B54\u529B\u6CC9\u6D8C|\u8D85\u9B54",
    "\u5965\u672F\u6CD5\u5668\u3001\u5315\u9996\u3001\u63A2\u7D22\u5957\u7EC4",
    5
  ),
  job(
    "\u90AA\u672F\u5E08",
    1,
    8,
    "521430",
    [4, 5],
    2,
    [4, 14, 5, 15, 6, 7, 8],
    1,
    "\u90AA\u9B54\u5B97\u4E3B \u81F3\u9AD8\u5996\u7CBE \u65E7\u65E5\u652F\u914D\u8005",
    "\u5F02\u754C\u5B97\u4E3B \xB7 \u5951\u7EA6\u9B54\u6CD5|\u9B54\u80FD\u7948\u5524|\u5951\u7EA6\u6069\u8D50",
    "\u76AE\u7532\u3001\u5965\u672F\u6CD5\u5668\u3001\u5315\u9996\u3001\u5730\u57CE\u5957\u7EC4",
    5
  )
];
var arcana = "\u706B\u7130\u7BAD \u5149\u4EAE\u672F \u6CD5\u5E08\u4E4B\u624B \u6B21\u7EA7\u5E7B\u5F71 \u51B7\u51BB\u5C04\u7EBF \u9B54\u6CD5\u4F0E\u4FE9 \u4FEE\u590D\u672F \u4F20\u8BAF\u672F \u9178\u6DB2\u98DE\u6E85 \u7535\u722A \u821E\u5149\u672F \u4EA4\u53CB\u672F \u6BD2\u6C14\u55B7\u6E85 \u514B\u654C\u673A\u5148".split(
  " "
);
var stylesFor = (j) => j === 0 ? ["\u9632\u5FA1", "\u5BF9\u51B3", "\u4FDD\u62A4", "\u7BAD\u672F", "\u5DE8\u6B66\u5668\u6218\u6597", "\u53CC\u6B66\u5668\u6218\u6597"] : j === 8 ? ["\u9632\u5FA1", "\u5BF9\u51B3", "\u4FDD\u62A4", "\u5DE8\u6B66\u5668\u6218\u6597"] : j === 9 ? ["\u7BAD\u672F", "\u9632\u5FA1", "\u5BF9\u51B3", "\u53CC\u6B66\u5668\u6218\u6597"] : [];
var natureMagic = "\u5FB7\u9C81\u4F0A\u4F0E\u4FE9 \u795E\u5BFC\u672F \u4FEE\u590D\u672F \u6BD2\u6C14\u55B7\u6E85 \u71C3\u706B \u63D0\u5347\u6297\u6027 \u6A61\u68CD\u672F \u8346\u68D8\u4E4B\u97AD".split(" ");
var terrains = "\u6781\u5730 \u6D77\u5CB8 \u6C99\u6F20 \u68EE\u6797 \u8349\u539F \u5C71\u5730 \u6CBC\u6CFD \u5E7D\u6697\u5730\u57DF".split(
  " "
);
var favored = "\u5F02\u602A \u91CE\u517D \u5929\u754C\u751F\u7269 \u6784\u88C5\u751F\u7269 \u9F99\u7C7B \u5143\u7D20\u751F\u7269 \u7CBE\u7C7B \u90AA\u9B54 \u5DE8\u4EBA \u602A\u517D \u6CE5\u602A \u690D\u7269 \u4EA1\u7075 \u4E24\u79CD\u7C7B\u4EBA\u751F\u7269".split(
  " "
);
var peoples = "\u4EBA\u7C7B \u77EE\u4EBA \u7CBE\u7075 \u534A\u8EAB\u4EBA \u4F8F\u5112 \u517D\u4EBA \u5730\u7CBE \u5927\u5730\u7CBE \u8C7A\u72FC\u4EBA \u72D7\u5934\u4EBA \u8725\u8734\u4EBA \u9C7C\u4EBA \u718A\u5730\u7CBE".split(
  " "
);
var spellSets = {
  1: [
    [
      "\u706B\u7130\u7BAD \u6CD5\u5E08\u4E4B\u624B \u9B54\u6CD5\u4F0E\u4FE9",
      "\u9B54\u6CD5\u98DE\u5F39 \u62A4\u76FE\u672F \u4FA6\u6D4B\u9B54\u6CD5 \u6CD5\u5E08\u62A4\u7532 \u7761\u7720\u672F \u7FBD\u843D\u672F"
    ],
    [
      "\u706B\u7130\u7BAD \u6B21\u7EA7\u5E7B\u5F71 \u5149\u4EAE\u672F",
      "\u9B54\u6CD5\u98DE\u5F39 \u7FBD\u843D\u672F \u5BFB\u83B7\u9B54\u5BA0 \u6CB9\u817B\u672F \u65E0\u58F0\u5E7B\u5F71 \u9274\u5B9A\u672F"
    ]
  ],
  3: [
    ["\u795E\u5BFC\u672F \u5723\u706B\u672F \u5947\u672F", "\u6CBB\u6108\u771F\u8A00 \u795D\u798F\u672F \u7597\u4F24\u672F \u547D\u4EE4\u672F"],
    ["\u5149\u4EAE\u672F \u5723\u706B\u672F \u7EF4\u751F\u672F", "\u6CBB\u6108\u771F\u8A00 \u8654\u8BDA\u62A4\u76FE \u707E\u7978\u672F \u4FA6\u6D4B\u9B54\u6CD5"]
  ],
  5: [
    ["\u6076\u8A00\u76F8\u52A0 \u6CD5\u5E08\u4E4B\u624B", "\u6CBB\u6108\u771F\u8A00 \u4E0D\u8C10\u4F4E\u8BED \u5996\u706B \u7761\u7720\u672F"],
    ["\u6076\u8A00\u76F8\u52A0 \u4F20\u8BAF\u672F", "\u6CBB\u6108\u771F\u8A00 \u5854\u838E\u72C2\u7B11\u672F \u9B45\u60D1\u4EBA\u7C7B \u82F1\u96C4\u6C14\u6982"]
  ],
  6: [
    ["\u71C3\u706B \u795E\u5BFC\u672F", "\u6CBB\u6108\u771F\u8A00 \u7EA0\u7F20\u672F \u795E\u8393\u672F \u5996\u706B"],
    ["\u5FB7\u9C81\u4F0A\u4F0E\u4FE9 \u6A61\u68CD\u672F", "\u6CBB\u6108\u771F\u8A00 \u7597\u4F24\u672F \u52A8\u7269\u4EA4\u8C08 \u8DF3\u8DC3\u672F"]
  ],
  10: [
    ["\u706B\u7130\u7BAD \u6CD5\u5E08\u4E4B\u624B \u9B54\u6CD5\u4F0E\u4FE9 \u5149\u4EAE\u672F", "\u9B54\u6CD5\u98DE\u5F39 \u62A4\u76FE\u672F"],
    ["\u706B\u7130\u7BAD \u6B21\u7EA7\u5E7B\u5F71 \u51B7\u51BB\u5C04\u7EBF \u7535\u722A", "\u9B54\u6CD5\u98DE\u5F39 \u7761\u7720\u672F"]
  ],
  11: [
    ["\u9B54\u80FD\u7206 \u4EA4\u53CB\u672F", "\u8106\u5F31\u8BC5\u5492 \u827E\u5609\u897F\u65AF\u4E4B\u94E0"],
    ["\u9B54\u80FD\u7206 \u6CD5\u5E08\u4E4B\u624B", "\u70BC\u72F1\u53F1\u559D \u9B45\u60D1\u4EBA\u7C7B"]
  ]
};
function bonuses(c) {
  const b = [...races[c.race].bonus];
  if (c.race === 11) for (const i of c.extra) b[i]++;
  return b;
}
function stats(c) {
  const b = bonuses(c);
  return c.base.map((v, i) => v + b[i]);
}
function recommend(j, values = array) {
  const out = [];
  jobs[j].priority.forEach(
    (a, i) => out[a] = [...values].sort((a2, b) => b - a2)[i]
  );
  return out;
}
function racialSkills(c) {
  return races[c.race].group === "\u7CBE\u7075" ? [12] : c.race === 12 ? [15] : [];
}
function granted(c) {
  return Array.from(
    /* @__PURE__ */ new Set([
      ...backgrounds[c.bg].skills,
      ...racialSkills(c),
      ...c.job === 3 && c.branch === 2 ? c.school : [],
      ...c.job === 3 && c.branch === 3 ? [c.nature] : []
    ])
  );
}
function flexCount(c) {
  return (c.race === 11 ? 2 : 0) + 2 + racialSkills(c).length + (c.job === 3 && c.branch === 2 ? 2 : c.job === 3 && c.branch === 3 ? 1 : 0) - granted(c).length;
}
var known = (c) => [...granted(c), ...c.trained, ...c.flex];
var crafts = "\u94C1\u5320\u5DE5\u5177 \u917F\u9152\u5DE5\u5177 \u77F3\u5320\u5DE5\u5177 \u70BC\u91D1\u5DE5\u5177 \u4E66\u6CD5\u5DE5\u5177 \u6728\u5320\u5DE5\u5177 \u5236\u56FE\u5DE5\u5177 \u978B\u5320\u5DE5\u5177 \u53A8\u5E08\u5DE5\u5177 \u73BB\u7483\u5320\u5DE5\u5177 \u73E0\u5B9D\u5320\u5DE5\u5177 \u76AE\u5320\u5DE5\u5177 \u753B\u5177 \u9676\u5320\u5DE5\u5177 \u4FEE\u8865\u5DE5\u5177 \u7EC7\u5E03\u5DE5\u5177 \u6728\u96D5\u5DE5\u5177".split(
  " "
);
var music = "\u9C81\u7279\u7434 \u7AD6\u7434 \u7B1B\u5B50 \u98CE\u7B1B \u9F13 \u6392\u7BAB \u8096\u59C6\u7BA1 \u53F7\u89D2 \u63D0\u7434 \u626C\u7434".split(" ");
var games = "\u9AB0\u5B50 \u9F99\u68CB \u6251\u514B\u724C \u4E09\u9F99\u724C".split(" ");
var toolGroups = {
  \u6E38\u620F\u5957\u7EC4: games,
  \u5DE5\u5320\u5DE5\u5177: crafts,
  \u4E50\u5668: music
};
function toolPools(c) {
  const pools = [];
  if (races[c.race].group === "\u77EE\u4EBA") pools.push(crafts.slice(0, 3));
  if (c.job === 5) pools.push(music, music, music);
  if (c.job === 7) pools.push([...crafts, ...music]);
  if (c.job === 2) pools.push(["\u76D7\u8D3C\u5DE5\u5177"]);
  if (c.job === 6) pools.push(["\u8349\u836F\u5DE5\u5177"]);
  if (c.race === 10) pools.push(["\u4FEE\u8865\u5DE5\u5177"]);
  for (const tag2 of backgrounds[c.bg].tools.split("\u3001").filter(Boolean)) {
    if (pools.some((p) => p.length === 1 && p[0] === tag2))
      pools.push([
        ...crafts,
        ...music,
        ...games,
        "\u9886\u822A\u5DE5\u5177",
        "\u6613\u5BB9\u5DE5\u5177",
        "\u4F2A\u9020\u5DE5\u5177",
        "\u8349\u836F\u5DE5\u5177",
        "\u76D7\u8D3C\u5DE5\u5177",
        "\u6BD2\u836F\u5DE5\u5177"
      ]);
    else pools.push(toolGroups[tag2] || [tag2]);
  }
  return pools;
}
var fixedLanguages = (c) => [
  ...new Set(
    [
      "\u901A\u7528\u8BED",
      races[c.race].language,
      c.job === 10 && c.branch === 0 ? "\u9F99\u8BED" : "",
      c.job === 9 ? c.tongue : "",
      c.job === 6 ? "\u5FB7\u9C81\u4F0A\u8BED" : "",
      c.job === 2 ? "\u76D7\u8D3C\u9ED1\u8BDD" : ""
    ].filter(Boolean)
  )
];
var extraLang = (c) => races[c.race].extra + backgrounds[c.bg].extra + (c.job === 3 && c.branch === 2 ? 2 : 0);
function suggest(c) {
  const j = jobs[c.job], locked = granted(c);
  const trained2 = j.pool.filter((i) => !locked.includes(i)).slice(0, j.count);
  const flex = all.filter((i) => !locked.includes(i) && !trained2.includes(i)).slice(0, flexCount(c));
  const languages = langs.filter((l) => !fixedLanguages(c).includes(l)).slice(0, extraLang(c));
  const tools = [];
  for (const pool of toolPools(c))
    tools.push(pool.find((x) => !tools.includes(x)));
  return {
    ...c,
    tools,
    trained: trained2,
    flex,
    languages,
    expert: c.job === 2 ? [trained2[0], trained2[1]] : []
  };
}
function sample(j = 0) {
  const race2 = [0, 3, 6, 1, 12, 11, 4, 0, 8, 4, 8, 13][j];
  return suggest({
    natureSpell: 0,
    tools: [],
    lineage: 5,
    terrain: 3,
    foe: 8,
    tongue: "\u5DE8\u4EBA\u8BED",
    people: [5, 6],
    job: j,
    race: race2,
    face: 0,
    layered: false,
    bg: [0, 10, 3, 1, 9, 4, 7, 7, 8, 9, 5, 2][j],
    name: "",
    branch: 0,
    style: 0,
    extra: [1, 2],
    base: recommend(j),
    method: 0,
    dice: [],
    trained: [],
    flex: [],
    expert: [],
    languages: [],
    alignment: 1,
    bio: "",
    dragon: 0,
    trick: 1,
    school: [4, 5],
    nature: 7,
    kit: 0
  });
}
var totalRoll = (r) => r.reduce((a, b) => a + b, 0) - Math.min(...r);
var index = (v, n) => Number.isInteger(v) && v >= 0 && v < n;
var same = (a, b) => [...a].sort().join() === [...b].sort().join();
function need(value, text) {
  if (!value) throw Error(text);
}
function validate(c) {
  need(
    c && index(c.race, races.length) && index(c.job, jobs.length) && index(c.bg, backgrounds.length) && index(c.face, 12),
    "\u8BF7\u9009\u62E9 PHB \u79CD\u65CF\u3001\u804C\u4E1A\u548C\u80CC\u666F"
  );
  const j = jobs[c.job];
  need(
    index(c.branch, j.branches.length) && index(c.alignment, 9) && index(c.kit, 2) && index(c.dragon, 10) && index(c.trick, arcana.length) && index(c.style, stylesFor(c.job).length || 1),
    "\u8BF7\u68C0\u67E5\u804C\u4E1A\u9009\u9879"
  );
  need(
    typeof c.name === "string" && c.name.trim() && c.name.length <= 12 && typeof c.bio === "string" && c.bio.length <= 220,
    "\u8BF7\u586B\u5199\u89D2\u8272\u540D\uFF0C\u8EAB\u4E16\u6700\u591A 220 \u5B57"
  );
  const list = (v, length, allowed) => Array.isArray(v) && v.length === length && new Set(v).size === length && v.every((i) => allowed.includes(i));
  need(list(c.extra, 2, [0, 1, 2, 3, 4]), "\u534A\u7CBE\u7075\u987B\u9009\u62E9\u4E24\u9879\u4E0D\u540C\u5C5E\u6027");
  need(
    list(c.school, 2, [4, 5, 7, 8]) && [9, 7, 13].includes(c.nature),
    "\u8BF7\u9009\u62E9\u9886\u57DF\u6280\u80FD"
  );
  need(
    index(c.natureSpell, natureMagic.length) && index(c.lineage, 10) && index(c.terrain, terrains.length) && index(c.foe, favored.length) && list(
      c.people,
      2,
      peoples.map((_, i) => i)
    ) && (c.tongue === "" || langs.includes(c.tongue)),
    "\u8BF7\u68C0\u67E5\u9F99\u65CF\u5148\u7956\u6216\u5BBF\u654C\u9009\u9879"
  );
  const tools = toolPools(c);
  need(
    Array.isArray(c.tools) && c.tools.length === tools.length && new Set(c.tools).size === tools.length && c.tools.every((v, i) => tools[i].includes(v)),
    "\u8BF7\u68C0\u67E5\u5DE5\u5177\u719F\u7EC3"
  );
  need(
    index(c.method, 3) && Array.isArray(c.base) && c.base.length === 6 && c.base.every(Number.isInteger),
    "\u5C5E\u6027\u683C\u5F0F\u9519\u8BEF"
  );
  if (c.method === 0) need(same(c.base, array), "\u6807\u51C6\u6570\u7EC4\u6BCF\u4E2A\u6570\u503C\u53EA\u80FD\u4F7F\u7528\u4E00\u6B21");
  if (c.method === 1)
    need(
      c.base.every((v) => v >= 8 && v <= 15) && cost(c.base) <= 27,
      "\u8D2D\u70B9\u4E0D\u80FD\u8D85\u8FC7 27 \u70B9"
    );
  if (c.method === 2)
    need(
      Array.isArray(c.dice) && c.dice.length === 6 && c.dice.every(
        (r) => Array.isArray(r) && r.length === 4 && r.every((d) => index(d - 1, 6) && typeof d === "number")
      ) && same(c.dice.map(totalRoll), c.base),
      "\u5C5E\u6027\u4E0E\u63B7\u9AB0\u8BB0\u5F55\u4E0D\u7B26"
    );
  need(
    list(c.trained, j.count, j.pool) && list(c.flex, flexCount(c), all) && new Set(known(c)).size === known(c).length,
    "\u8BF7\u8865\u9F50\u719F\u7EC3\u6280\u80FD\uFF0C\u4E0D\u80FD\u91CD\u590D"
  );
  need(
    list(c.expert, c.job === 2 ? 2 : 0, [...known(c), 18]),
    "\u8BF7\u9009\u62E9\u4E24\u9879\u4E13\u7CBE"
  );
  need(
    Array.isArray(c.languages) && c.languages.length === extraLang(c) && new Set(c.languages).size === c.languages.length && c.languages.every(
      (l) => langs.includes(l) && !fixedLanguages(c).includes(l)
    ),
    "\u8BF7\u68C0\u67E5\u989D\u5916\u8BED\u8A00"
  );
  return {
    ...Object.fromEntries(
      Object.keys(sample()).map((key) => [key, c[key]])
    ),
    name: c.name.trim(),
    layered: c.layered === true,
    face: c.face < faceIds(c.race).length ? c.face : 0,
    dice: c.method === 2 ? c.dice : []
  };
}

// v:lib/hero.ts
var level = (u) => u.level ?? 1;
var role = (u) => u.card?.job ?? (u.k < 4 ? u.k : -1);
var relics = [
  {
    key: "\u6CDB\u9EC4\u7684\u6E21\u53E3\u660E\u4FE1\u7247",
    label: "\u65E7\u65E5\u822A\u7EBF",
    effect: "\u5148\u653B +2",
    source: "\u6E21\u53E3\u7684\u7BF7\u8F66",
    color: "#ffbb53"
  },
  {
    key: "\u892A\u8272\u7684\u6E21\u53E3\u81C2\u7AE0",
    label: "\u5B88\u591C\u4EBA\u7684\u811A\u6B65",
    effect: "\u901F\u5EA6 +5 \u5C3A",
    source: "\u5BDD\u5BA4\u7684\u79C1\u4EBA\u7269\u7BB1",
    color: "#8cebbb"
  },
  {
    key: "\u523B\u6709\u6708\u7EB9\u7684\u94DC\u94C3",
    label: "\u6708\u7EB9\u5B88\u62A4",
    effect: "\u62A4\u7532\u7B49\u7EA7 +1",
    source: "\u65E5\u8F6E\u5B9D\u5E93",
    color: "#96b6ff"
  },
  {
    key: "\u5F52\u822A\u66F2 \xB7",
    label: "\u5F52\u822A\u7684\u548C\u58F0",
    effect: "\u8C41\u514D +1",
    source: "\u96C6\u9F50\u4E09\u6BB5\u949F\u58F0",
    color: "#ecacff"
  }
];
var available = (g, i) => g.loot.some((s) => s.includes(relics[i].key));
function slots(u) {
  const l = level(u), j = role(u);
  if (j === 11) return l === 3 ? [0, 2] : [l, 0];
  if ([8, 9].includes(j)) return l > 1 ? [l === 3 ? 3 : 2, 0] : [0, 0];
  if ([0, 2].includes(j) && l === 3 && u.branch === 2) return [2, 0];
  return [1, 3, 5, 6, 10].includes(j) ? [l + 1, l === 3 ? 2 : 0] : [0, 0];
}
function feature(u) {
  const j = role(u), l = level(u);
  return j === 4 ? l === 3 ? 3 : 2 : j === 8 ? 5 * l : j === 5 ? Math.max(1, mod(u.card ? stats(u.card)[5] : 10)) : j === 7 && l > 1 ? l : 0;
}
function restore(u) {
  [u.slots, u.upper] = slots(u);
  u.wind = role(u) === 0;
  u.surge = role(u) === 0 && level(u) >= 2;
  u.pool = feature(u);
  u.relentless = u.card?.race === 12;
  delete u.rage;
}
var sub = (u) => {
  const j = jobs[role(u)];
  return j && level(u) >= j.branchAt ? j.branches[u.branch ?? u.card?.branch ?? 0] : "";
};
var style = (u) => {
  const j = role(u);
  return (j === 0 || level(u) >= 2) && u.card ? stylesFor(j)[u.card.style] : "";
};
function startHero(card2) {
  const c = validate(card2);
  const u = {
    name: c.name,
    id: "",
    x: 0,
    y: 0,
    owner: "DM",
    hp: 0,
    k: jobs[c.job].k,
    init: 0,
    slots: 0,
    dodge: false,
    wind: false,
    level: 1,
    card: c,
    style: c.layered ? "anime" : "classic"
  };
  u.hp = derive(u).hp;
  restore(u);
  return u;
}
var hasArmor = (u) => !!u.card && [0, 2, 3, 5, 6, 8, 9, 11].includes(role(u));
function derive(u) {
  const c = u.card, j = jobs[c.job], a = stats(c), r = races[c.race], l = level(u), st = style(u);
  const [str, dex, con, int, wis, cha] = a.map(mod);
  const draconic = c.job === 10 && c.branch === 0;
  const hp = Math.max(1, j.hd + con) + (l - 1) * Math.max(1, j.hd / 2 + 1 + con) + l * ((draconic ? 1 : 0) + (c.race === 1 ? 1 : 0));
  const archer = c.job === 0 && st === "\u7BAD\u672F";
  const armored = hasArmor(u);
  const great = st === "\u5DE8\u6B66\u5668\u6218\u6597", dual = st === "\u53CC\u6B66\u5668\u6218\u6597";
  const shieldless = great || dual;
  const sword = c.job === 9 && ["\u5BF9\u51B3", "\u53CC\u6B66\u5668\u6218\u6597"].includes(st);
  let ac2 = [
    archer ? 11 + dex : 18,
    10 + dex,
    11 + dex,
    16 + Math.min(2, dex),
    10 + dex + con,
    11 + dex,
    13 + dex,
    10 + dex + wis,
    18,
    11 + dex,
    (draconic ? 13 : 10) + dex,
    11 + dex
  ][c.job];
  if (shieldless && [0, 8].includes(c.job)) ac2 -= 2;
  if (armored && st === "\u9632\u5FA1") ac2++;
  if (u.armorOff && armored) ac2 = 10 + dex;
  let speed = r.speed;
  if ([0, 8].includes(c.job) && !archer && !u.armorOff && a[0] < 13 && r.group !== "\u77EE\u4EBA")
    speed -= 10;
  if (c.job === 7 && l >= 2) speed += 10;
  const attacks = [
    archer ? ["\u957F\u5F13", 150, 8, dex, dex] : ["\u957F\u5251", 5, 8, str, str],
    ["\u706B\u7130\u7BAD", 120, 10, int, 0],
    ["\u77ED\u5F13", 80, 6, dex, dex],
    ["\u786C\u5934\u9524", 5, 6, str, str],
    ["\u5DE8\u65A7", 5, 12, str, str],
    ["\u523A\u5251", 5, 8, Math.max(str, dex), Math.max(str, dex)],
    ["\u5F2F\u5200", 5, 6, Math.max(str, dex), Math.max(str, dex)],
    ["\u77ED\u5251", 5, 6, Math.max(str, dex), Math.max(str, dex)],
    ["\u957F\u5251", 5, 8, str, str],
    ["\u957F\u5F13", 150, 8, dex, dex],
    ["\u706B\u7130\u7BAD", 120, 10, cha, 0],
    ["\u9B54\u80FD\u7206", 120, 10, cha, 0]
  ];
  if (great) attacks[c.job] = ["\u5DE8\u65A7", 5, 12, str, str];
  if (dual || sword)
    attacks[c.job] = ["\u77ED\u5251", 5, 6, Math.max(str, dex), Math.max(str, dex)];
  const [attack, range, die, toHit, damage2] = attacks[c.job];
  const hit = 2 + toHit + (st === "\u7BAD\u672F" && range > 5 ? 2 : 0);
  const plus = damage2 + (st === "\u5BF9\u51B3" && range === 5 ? 2 : 0);
  return {
    name: u.name,
    title: j.name,
    race: r.name,
    hp,
    stats: a,
    ac: ac2,
    speed,
    attack,
    range,
    die,
    hit,
    plus
  };
}
function loadout(u) {
  const st = style(u), j = role(u);
  if (st === "\u7BAD\u672F" && j === 0) return "\u76AE\u7532\u3001\u957F\u5F13\u3001\u7BAD\u888B\u3001\u63A2\u7D22\u5957\u7EC4";
  if (st === "\u5DE8\u6B66\u5668\u6218\u6597")
    return "\u94FE\u7532\u3001\u5DE8\u65A7\u3001" + (j === 8 ? "\u5723\u5FBD\u3001\u796D\u53F8\u5957\u7EC4" : "\u63A2\u7D22\u5957\u7EC4");
  if (st === "\u53CC\u6B66\u5668\u6218\u6597" && j === 0) return "\u94FE\u7532\u3001\u4E24\u628A\u77ED\u5251\u3001\u63A2\u7D22\u5957\u7EC4";
  if (j === 5)
    return "\u76AE\u7532\u3001\u523A\u5251\u3001" + (u.card?.tools?.[0] || "\u9C81\u7279\u7434") + "\u3001\u827A\u4EBA\u5957\u7EC4";
  return jobs[j]?.gear;
}
function expertise(u) {
  const c = u.card;
  return c ? [
    ...c.expert,
    ...c.job === 3 && c.branch === 2 ? c.school : [],
    ...u.bardExpert || []
  ] : [];
}
function skillBonus(u, i, a) {
  const proficient = u.card ? known(u.card).includes(i) || !!u.lore?.includes(i) : false;
  return mod(a[governs[i]]) + (expertise(u).includes(i) ? 4 : proficient ? 2 : role(u) === 5 && level(u) >= 2 ? 1 : 0);
}
function saveBonus(u, i, a) {
  return mod(a[i]) + (jobs[role(u)]?.saves.includes(i) ? 2 : 0) + (u.relic === 3 ? 1 : 0);
}
function spellbook(u, a) {
  const j = role(u), l = level(u), kit = spellSets[j]?.[u.card?.kit ?? 0], caster = jobs[j]?.cast;
  const trained2 = slots(u).some(Boolean);
  if (!trained2) return null;
  const ability = caster === -1 ? 3 : caster;
  const bonus = mod(a[ability]);
  const ready = [1, 3, 6, 8].includes(j) ? Math.max(1, bonus + (j === 8 ? Math.floor(l / 2) : l)) : 0;
  const basics = kit?.[1].split(" ") ?? [];
  if (j === 3) {
    for (const s of [
      "\u521B\u4F24\u672F",
      "\u4FA6\u6D4B\u9B54\u6CD5",
      "\u9632\u62A4\u5584\u6076",
      "\u4FA6\u6D4B\u6BD2\u6027\u548C\u75BE\u75C5",
      "\u9020\u6C34\u6216\u67AF\u6C34\u672F",
      "\u5E87\u62A4\u672F"
    ])
      if (!basics.includes(s)) basics.push(s);
  }
  if (j === 6) {
    for (const s of [
      "\u795E\u8393\u672F",
      "\u4E91\u96FE\u672F",
      "\u96F7\u9E23\u6CE2",
      "\u5927\u6B65\u5954\u884C",
      "\u52A8\u7269\u4EA4\u8C08",
      "\u4FA6\u6D4B\u9B54\u6CD5"
    ])
      if (!basics.includes(s)) basics.push(s);
  }
  const domain = [
    "\u795D\u798F\u672F \u7597\u4F24\u672F",
    "\u71C3\u70E7\u4E4B\u624B \u5996\u706B",
    "\u547D\u4EE4\u672F \u9274\u5B9A\u672F",
    "\u5316\u517D\u4E3A\u53CB \u52A8\u7269\u4EA4\u8C08",
    "\u4E91\u96FE\u672F \u96F7\u9E23\u6CE2",
    "\u9B45\u60D1\u4EBA\u7C7B \u6613\u5BB9\u672F",
    "\u795E\u6069 \u8654\u8BDA\u62A4\u76FE"
  ];
  const granted2 = j === 3 ? domain[u.card?.branch ?? 0].split(" ") : [];
  const cantrip = kit?.[0] || "";
  const first = [
    .../* @__PURE__ */ new Set([
      ...granted2,
      ...ready ? basics.filter((t) => !granted2.includes(t)).slice(0, ready) : basics
    ])
  ].join(" ");
  return {
    ability,
    dc: 10 + bonus,
    hit: 2 + bonus,
    ready,
    first,
    cantrip,
    book: j === 1 ? basics.join(" ") : "",
    granted: granted2.join(" ")
  };
}

// v:lib/gear.ts
var weapon = (weight2, die, extra = {}) => ({ weight: weight2, die, slot: "\u4E3B\u624B", ...extra });
var catalog = {
  \u957F\u5251: weapon(3, 8, { versatile: 10 }),
  \u523A\u5251: weapon(2, 8, { fine: true }),
  \u77ED\u5251: weapon(2, 6, { fine: true }),
  \u5F2F\u5200: weapon(3, 6, { fine: true }),
  \u5315\u9996: weapon(1, 4, { fine: true }),
  \u624B\u65A7: weapon(2, 6),
  \u786C\u5934\u9524: weapon(4, 6),
  \u957F\u68CD: weapon(4, 6, { versatile: 8 }),
  \u5DE8\u9524: weapon(10, 6, { both: true }),
  \u7BAD\u77E2: { weight: 0.05 },
  \u5DE8\u65A7: weapon(7, 12, { both: true }),
  \u5DE8\u5251: weapon(6, 6, { both: true }),
  \u77ED\u5F13: weapon(2, 6, { range: 80, both: true }),
  \u957F\u5F13: weapon(2, 8, { range: 150, both: true }),
  \u98DE\u9556: weapon(0.25, 4, { range: 20, fine: true }),
  \u5965\u672F\u6CD5\u5668: { slot: "\u4E3B\u624B", weight: 1, focus: true },
  \u76FE\u724C: { weight: 6, slot: "\u526F\u624B", ac: 2 },
  \u6728\u76FE: { weight: 6, slot: "\u526F\u624B", ac: 2 },
  \u76AE\u7532: { weight: 10, slot: "\u9632\u5177", ac: 11 },
  \u9CDE\u7532: { weight: 45, slot: "\u9632\u5177", ac: 14, cap: 2, noisy: true },
  \u94FE\u7532: { weight: 55, slot: "\u9632\u5177", ac: 16, cap: 0, str: 13, noisy: true },
  \u677F\u7532: { weight: 65, slot: "\u9632\u5177", ac: 18, cap: 0, str: 15, noisy: true },
  \u9774\u5B50: { slot: "\u8DB3\u90E8", weight: 2 },
  \u5934\u76D4: { slot: "\u5934\u90E8", weight: 2 },
  \u62AB\u98CE: { slot: "\u62AB\u98CE", weight: 1 },
  \u62A4\u7B26: { slot: "\u9970\u54C1", weight: 0 },
  \u6212\u6307: { slot: "\u6212\u6307", weight: 0 },
  \u6CBB\u7597\u836F\u6C34: { weight: 0.5 },
  \u6CD5\u672F\u4E66: { weight: 3 },
  ...kitBases,
  \u7BAD\u888B: { weight: 1 },
  \u6742\u7269: { weight: 1 },
  "\u53E3\u7CAE\uFF081 \u65E5\uFF09": { weight: 2 },
  "\u6C34\u888B\uFF08\u76DB\u6EE1\uFF09": { weight: 5 },
  \u7A7A\u6C34\u888B: { weight: 1 },
  \u706B\u628A: { weight: 1 },
  \u706B\u7ED2\u76D2: { weight: 1 },
  \u94FA\u76D6\u5377: { weight: 7 },
  "\u9EBB\u7EF3\uFF0850 \u5C3A\uFF09": { weight: 10 },
  "\u706F\u6CB9\uFF081 \u74F6\uFF09": { weight: 1 },
  "\u6EDA\u73E0\u888B\uFF081,000 \u9897\uFF09": { weight: 2 },
  \u76D7\u8D3C\u5DE5\u5177: { weight: 1 }
};
var def = (v) => Object.hasOwn(catalog, v.base) ? catalog[v.base] : catalog.\u6742\u7269;
var titleOf = (v) => v.unknown ? "\u672A\u9274\u5B9A\u7684" + v.base : v.name;
var unitWeight = (v) => kitOf(v.base) ? kitWeight(v) : v.supply?.lbs ?? def(v).weight;
var weight = (b) => b.burden ?? Math.round(
  (b.gold / 50 + b.items.reduce((n, v) => n + unitWeight(v) * v.qty, 0)) * 100
) / 100;
var worn = (u, slot) => u.pack?.items.find((v) => v.worn === slot);
var activeBonus = (v) => v && !v.unknown && (!v.bind || v.bound) ? v.bonus || 0 : 0;
function noisy(u) {
  const armor = worn(u, "\u9632\u5177");
  return !!(!u.armorOff && armor && def(armor).noisy);
}
function penalty(b, str) {
  if (b.rule === 0) return 0;
  const w = weight(b);
  return w > str * 15 ? 100 : b.rule === 2 ? w > str * 10 ? 20 : w > str * 5 ? 10 : 0 : 0;
}
function starter(u) {
  const b = { items: [], gold: u.card ? backgrounds[u.card.bg].gold : 0 };
  const list = u.k === 5 ? [] : u.k === 4 ? ["\u5F2F\u5200", "\u77ED\u5F13"] : loadout(u).replace("\u4E24\u628A\u77ED\u5251", "\u77ED\u5251\u3001\u77ED\u5251").split("\u3001");
  const j = role(u), st = style(u);
  if (j === 3 && !u.card) list[0] = "\u94FE\u7532";
  if (j === 9 && ["\u5BF9\u51B3", "\u53CC\u6B66\u5668\u6218\u6597"].includes(st))
    list.unshift(...list.splice(list.indexOf("\u77ED\u5251"), 1));
  const preferred = j === 1 || j === 10 || j === 11 ? "\u5965\u672F\u6CD5\u5668" : j === 7 ? "\u77ED\u5251" : void 0;
  for (const name of list) {
    const base = Object.hasOwn(catalog, name) ? name : "\u6742\u7269", spec2 = catalog[base], slot = spec2.slot;
    const v = {
      base,
      name,
      id: u.id + "-" + b.items.length,
      qty: name === "\u98DE\u9556" ? 10 : 1
    };
    if (u.k < 4 && slot && !b.items.some((x) => x.worn === slot) && !(slot === "\u4E3B\u624B" && preferred && name !== preferred) && !(slot === "\u526F\u624B" && ["\u53CC\u6B66\u5668\u6218\u6597", "\u5DE8\u6B66\u5668\u6218\u6597"].includes(st)))
      v.worn = slot;
    b.items.push(v);
  }
  if (st === "\u53CC\u6B66\u5668\u6218\u6597" && u.k < 4) {
    const other = b.items.find((i) => !i.worn && light(i));
    if (other) other.worn = "\u526F\u624B";
  }
  if (j === 2 && u.k < 4 && !list.includes("\u76D7\u8D3C\u5DE5\u5177")) b.items.push(newGoods("\u76D7\u8D3C\u5DE5\u5177"));
  b.kitsReady = true;
  if (u.k === 4) b.gold = 3;
  return b;
}
var newGoods = (base, name = base, qty = 1) => ({
  base,
  name,
  qty,
  id: crypto.randomUUID()
});
function stock(g) {
  const s = g.store ??= {
    items: [],
    gold: 0,
    drops: [],
    deals: [],
    rule: 1,
    rewards: {},
    history: []
  };
  for (const u of g.units) {
    if (!u.pack) {
      u.pack = starter(u);
      if (g.practice && u.k < 4) {
        u.pack.gold = 25;
        u.pack.items.push({
          ...newGoods("\u6CBB\u7597\u836F\u6C34", "\u6CBB\u7597\u836F\u6C34", 2),
          id: u.id + "-pot"
        });
      }
    }
    if (!u.pack.kitsReady) {
      if ([2, 3, 6, 8].includes(role(u))) {
        const base = loadout(u).split("\u3001").find((n) => kitOf(n));
        if (base && !u.pack.items.some((v) => v.base === base))
          u.pack.items.push({ ...newGoods(base), id: u.id + "-kit" });
      }
      u.pack.kitsReady = true;
    }
    if (!u.pack.ammoReady) {
      u.pack.ammoReady = true;
      if (u.pack.items.some((v) => bow(v.base)) && !u.pack.items.some((v) => v.base === "\u7BAD\u77E2"))
        u.pack.items.push(newGoods("\u7BAD\u77E2", "\u7BAD\u77E2", 20));
    }
    u.pack.rule = s.rule;
  }
  const counts = /* @__PURE__ */ new Map();
  for (const label of g.loot) {
    if (relics.some((r) => label.includes(r.key))) continue;
    const key = "$" + label, n = (counts.get(label) || 0) + 1;
    counts.set(label, n);
    if ((s.rewards[key] || 0) >= n) continue;
    s.rewards[key] = n;
    const item = newGoods(
      Object.hasOwn(catalog, label) ? label : "\u6742\u7269",
      label
    );
    item.id = "loot-" + Object.keys(s.rewards).indexOf(key) + "-" + n;
    s.items.push(item);
  }
  return s;
}
function trained(u, base) {
  const j = role(u);
  if ([0, 4, 8, 9].includes(j)) return true;
  if (["\u5315\u9996", "\u98DE\u9556", "\u957F\u68CD"].includes(base)) return true;
  if (u.card && [3, 4].includes(u.card.race) && ["\u957F\u5251", "\u77ED\u5251", "\u77ED\u5F13", "\u957F\u5F13"].includes(base)) return true;
  if (u.card && [1, 2].includes(u.card.race) && base === "\u624B\u65A7") return true;
  if ([1, 10].includes(j)) return false;
  if (["\u624B\u65A7", "\u786C\u5934\u9524", "\u77ED\u5F13"].includes(base)) return true;
  if ([2, 5].includes(j) && ["\u77ED\u5251", "\u957F\u5251", "\u523A\u5251"].includes(base))
    return true;
  if (base === "\u77ED\u5251" && j === 7 || base === "\u5F2F\u5200" && j === 6) return true;
  return !!u.card && [3, 4].includes(u.card.race) && ["\u957F\u5251", "\u77ED\u5251", "\u957F\u5F13", "\u77ED\u5F13"].includes(base);
}
function equipped(u, k) {
  if (!u.pack || u.k >= 4) return k;
  const j = role(u), st = style(u), [str, dex, con, , wis] = k.stats.map(mod);
  const weapon2 = worn(u, "\u4E3B\u624B"), shell = !u.armorOff ? worn(u, "\u9632\u5177") : void 0, guard = worn(u, "\u526F\u624B") && (!u.armorOff || !def(worn(u, "\u526F\u624B")).ac) ? worn(u, "\u526F\u624B") : void 0;
  const a = shell && def(shell), shield = guard ? def(guard).ac || 0 : 0;
  const unarmored = j === 4 ? con : j === 7 && !guard ? wis : j === 10 && u.card?.branch === 0 ? 3 : 0;
  k.ac = (a ? (a.ac || 10) + (a.cap === 0 ? 0 : Math.min(dex, a.cap ?? 10)) + (st === "\u9632\u5FA1" ? 1 : 0) : 10 + dex + unarmored) + shield;
  for (const v of u.pack.items)
    if (v.worn && v.worn !== "\u4E3B\u624B" && !(v.worn === "\u526F\u624B" && def(v).die) && (!u.armorOff || !["\u9632\u5177", "\u526F\u624B"].includes(v.worn)))
      k.ac += activeBonus(v);
  k.speed = u.card ? races[u.card.race].speed : k.speed;
  if (j === 7 && level(u) >= 2 && !a && !guard) k.speed += 10;
  if (a?.str && u.pack.rule !== 2 && k.stats[0] < a.str && (!u.card || races[u.card.race].group !== "\u77EE\u4EBA"))
    k.speed -= 10;
  k.speed = Math.max(0, k.speed - penalty(u.pack, k.stats[0]));
  const m = weapon2 && def(weapon2);
  if (m?.focus && [1, 10, 11].includes(j)) {
    k.hit += activeBonus(weapon2);
    return k;
  }
  if (!weapon2 || !m?.die) {
    k.attack = "\u5F92\u624B\u6253\u51FB";
    k.range = 5;
    k.die = j === 7 ? 4 : 0;
    const v = j === 7 ? Math.max(str, dex) : str;
    k.hit = 2 + v;
    k.plus = v + (k.die ? 0 : 1);
    return k;
  }
  const modif = m.fine ? Math.max(str, dex) : m.range ? dex : str;
  k.attack = weapon2.base;
  k.range = m.range || 5;
  k.die = m.versatile && !guard ? m.versatile : m.die;
  k.hit = modif + (trained(u, weapon2.base) ? 2 : 0) + (st === "\u7BAD\u672F" && m.range ? 2 : 0) + activeBonus(weapon2);
  k.plus = modif + (st === "\u5BF9\u51B3" && !defenderBlade(u) && !m.range && !m.both && (!m.versatile || guard) ? 2 : 0) + activeBonus(weapon2);
  return k;
}
function switchGear(b, item) {
  const slot = def(item).slot;
  if (!slot) return;
  if (item.worn === slot) {
    delete item.worn;
    return;
  }
  if (slot === "\u4E3B\u624B") {
    const prev = b.items.find((i) => i.worn === "\u4E3B\u624B");
    if (prev) b[def(prev).range ? "ranged" : "melee"] = prev.id;
    if (def(item).both) b.partner = b.items.find((i) => i.worn === "\u526F\u624B" && def(i).die)?.id;
  }
  for (const v of b.items)
    if (v.worn === slot || slot === "\u4E3B\u624B" && def(item).both && v.worn === "\u526F\u624B" || slot === "\u526F\u624B" && v.worn === "\u4E3B\u624B" && def(v).both)
      delete v.worn;
  item.worn = slot;
}
var bow = (base) => ["\u957F\u5F13", "\u77ED\u5F13"].includes(base);
var light = (v) => !!v && ["\u77ED\u5251", "\u5F2F\u5200", "\u5315\u9996", "\u624B\u65A7"].includes(v.base);
var defenderBlade = (u) => !!worn(u, "\u526F\u624B") && !!def(worn(u, "\u526F\u624B")).die;
function ammo(u) {
  return u.pack?.items.reduce((s, i) => s + (i.base === "\u7BAD\u77E2" && !i.unknown && (!i.bind || i.bound) ? i.qty : 0), 0) || 0;
}
function swapTo(u) {
  if (!u.pack || u.k >= 4) return;
  const b = u.pack, main = worn(u, "\u4E3B\u624B"), far = !!(main && def(main).range);
  const candidates = b.items.filter((v) => !v.worn && def(v).die && !!def(v).range !== far);
  return candidates.find((v) => v.id === (far ? b.melee : b.ranged)) || candidates[0];
}
function armorIssue(u) {
  if (u.armorOff || u.k >= 4) return "";
  const j = role(u), a = worn(u, "\u9632\u5177"), off = worn(u, "\u526F\u624B");
  const heavy = j === 0 || j === 8 || j === 3 && (!u.card || u.card.branch === 0);
  const medium = heavy || [3, 4, 6, 9].includes(j);
  if (off && def(off).ac && !medium) return "\u4E0D\u719F\u7EC3\u76FE\u724C";
  if (!a) return "";
  const tier = def(a).cap === 0 ? 3 : def(a).cap === 2 ? 2 : 1;
  const trained2 = heavy ? 3 : medium || u.card?.race === 2 ? 2 : [2, 5, 11].includes(j) ? 1 : 0;
  return trained2 < tier ? "\u4E0D\u719F\u7EC3" + a.base : "";
}
var enchants = ["", "\u4F59\u70EC", "\u971C\u7EB9", "\u907F\u706B", "\u5B88\u96F7", "\u62A4\u4F53"];
function power(i) {
  return i?.worn && !i.unknown && (!i.bind || i.bound) ? i.enchant : "";
}

// v:lib/toss.ts
function tossRange(u, v, n) {
  const str = profile(u).stats[0], lbs = unitWeight(v) * n;
  if (lbs > str * 1.5) return 0;
  return 5 * Math.max(
    1,
    Math.min(12, Math.floor(0.75 * str / Math.sqrt(Math.max(1, lbs))))
  );
}
function landing(g, u, p, range, lit) {
  if (!Number.isInteger(p.x) || !Number.isInteger(p.y) || !pass(g.scene, p) || solid(g.scene, p))
    return "\u843D\u70B9\u4E0D\u53EF\u901A\u884C";
  if (dist(u, p) > range) return "\u8D85\u51FA\u6295\u63B7\u8DDD\u79BB";
  if (lit && !lit.has(idx(p))) return "\u843D\u70B9\u4E0D\u5728\u89C6\u91CE\u5185";
  if (!clearLine(g.scene, u, p)) return "\u8DEF\u7EBF\u88AB\u963B\u6321";
  return "";
}

// v:lib/arsenal.ts
function quiet(g, p) {
  return g.units.some((t) => {
    const f = t.focus;
    return f?.name === "\u6C89\u9ED8\u672F" && f.map === g.scene.map && Math.hypot(p.x - f.x, p.y - f.y) <= 4;
  });
}
var cannotCast = (g, u) => armorIssue(u) ? armorIssue(u) + "\uFF0C\u4E0D\u80FD\u65BD\u6CD5" : quiet(g, u) ? "\u8EAB\u5904\u6C89\u9ED8\u533A\u57DF\uFF0C\u65E0\u6CD5\u4F7F\u7528\u8A00\u8BED\u6210\u5206" : u.rage ? "\u72C2\u66B4\u4E2D\u65E0\u6CD5\u65BD\u6CD5" : "";
var typeOf = (name) => name === "\u706B\u7130\u7BAD" ? "\u706B\u7130" : name === "\u9B54\u80FD\u7206" ? "\u529B\u573A" : ["\u5DE8\u9524", "\u786C\u5934\u9524", "\u957F\u68CD", "\u5F92\u624B\u6253\u51FB"].includes(name) ? "\u949D\u51FB" : ["\u5DE8\u5251", "\u5DE8\u65A7", "\u624B\u65A7", "\u5F2F\u5200", "\u957F\u5251"].includes(name) ? "\u6325\u780D" : "\u7A7F\u523A";
function mitigate(g, u, n, type) {
  const race2 = u.card?.race ?? -1;
  const immune = type === "\u96F7\u9E23" && quiet(g, u);
  const half = u.rage && ["\u6325\u780D", "\u7A7F\u523A", "\u949D\u51FB"].includes(type) || race2 === 8 && dragons[u.card.dragon].endsWith(type) || race2 === 13 && type === "\u706B\u7130" || [1, 2, 7].includes(race2) && type === "\u6BD2\u7D20" || u.pack?.items.some((v) => !(u.armorOff && def(v).ac) && { \u907F\u706B: "\u706B\u7130", \u5B88\u96F7: "\u96F7\u9E23", \u62A4\u4F53: "\u949D\u51FB" }[power(v) || ""] === type);
  if (immune || half) note(g, "combat", u.name + " \xB7 " + type + (immune ? "\u514D\u75AB" : "\u6297\u6027\uFF0C\u4F24\u5BB3\u51CF\u534A"));
  return immune ? 0 : half ? Math.floor(n / 2) : n;
}
function damage(g, u, t, kind2, n, name, crit) {
  const type = typeOf(name), i = worn(u, kind2 === "off" ? "\u526F\u624B" : "\u4E3B\u624B");
  let total = mitigate(g, t, Math.max(0, n), type);
  let label = total + " " + type;
  const effect2 = i?.base === name ? power(i) : "";
  if (effect2 === "\u4F59\u70EC" || effect2 === "\u971C\u7EB9") {
    const elem = effect2 === "\u4F59\u70EC" ? "\u706B\u7130" : "\u5BD2\u51B7";
    const extra = mitigate(g, t, roll2(4) + (crit ? roll2(4) : 0), elem);
    total += extra;
    label += " + " + extra + " " + elem;
  }
  note(g, "combat", name + " \xB7 " + label, u.name);
  return total;
}
function attackInfo(u, kind2) {
  const k = profile(u);
  if (kind2 === "bolt") {
    const b = spellbook(u, k.stats);
    const name = b?.cantrip.split(" ").find((s) => ["\u706B\u7130\u7BAD", "\u9B54\u80FD\u7206"].includes(s));
    requireThat(name && b, "\u6CA1\u6709\u8FD9\u9879\u620F\u6CD5");
    return { ...k, attack: name, range: 120, die: 10, hit: b.hit, plus: 0 };
  }
  if (kind2 !== "off") return k;
  const i = worn(u, "\u526F\u624B");
  requireThat(i && light(i) && light(worn(u, "\u4E3B\u624B")), "\u53CC\u6301\u9700\u8981\u4E24\u628A\u8F7B\u578B\u8FD1\u6218\u6B66\u5668");
  const m = def(i), v = mod2(m.fine ? Math.max(k.stats[0], k.stats[1]) : k.stats[0]);
  return { ...k, attack: i.base, range: 5, die: m.die, hit: v + (trained(u, i.base) ? 2 : 0) + activeBonus(i), plus: (style(u) === "\u53CC\u6B66\u5668\u6218\u6597" ? v : Math.min(0, v)) + activeBonus(i) };
}
function canOff(g, u) {
  return !g.round || u.combo === g.turn && g.current === u.id && g.bonus;
}
function consume(g, u, name) {
  if (bow(name)) {
    const b = u.pack;
    requireThat(ammo(u), "\u7BAD\u77E2\u5DF2\u7528\u5C3D\uFF0C\u6362\u6B66\u5668\u6216\u5728\u63A2\u7D22\u65F6\u56DE\u6536");
    const v = b.items.find((i) => i.base === "\u7BAD\u77E2" && !i.unknown && (!i.bind || i.bound));
    if (--v.qty === 0) b.items = b.items.filter((i) => i !== v);
    b.spent = (b.spent || 0) + 1;
    note(g, "combat", "\u7BAD\u77E2\u4F59 " + ammo(u), u.name);
  } else if (name === "\u98DE\u9556") {
    const i = worn(u, "\u4E3B\u624B");
    if (!--i.qty) u.pack.items = u.pack.items.filter((t) => t !== i);
  }
}
function recover(g, u) {
  const b = u.pack, n = Math.floor((b.spent || 0) / 2);
  requireThat(!g.round && n, "\u63A2\u7D22\u65F6\u6BCF\u5C04\u51FA\u4E24\u652F\u53EF\u56DE\u6536\u4E00\u652F");
  b.spent = 0;
  const v = b.items.find((i) => i.base === "\u7BAD\u77E2" && !i.custom);
  if (v) v.qty += n;
  else b.items.push(newGoods("\u7BAD\u77E2", "\u7BAD\u77E2", n));
  note(g, "system", u.name + " \u82B1\u4E00\u5206\u949F\u56DE\u6536 " + n + " \u652F\u7BAD");
}

// v:lib/grid.ts
var W = 48;
var H = 32;
var cells = Array.from({ length: W * H }, (_, i) => i);
var idx = (p) => p.y * W + p.x;
var pos = (i) => ({ x: i % W, y: Math.floor(i / W) });
var valid = (p) => Number.isInteger(p.x) && Number.isInteger(p.y) && p.x >= 0 && p.x < W && p.y >= 0 && p.y < H;

// v:lib/combat.ts
var conditions = ["\u4E2D\u6BD2", "\u5012\u5730", "\u5931\u660E", "\u6050\u614C", "\u9EBB\u75F9"];
function flash(g, tiles, label, tone = "fire", from, center, effect2, count) {
  g.fx = {
    id: crypto.randomUUID(),
    at: Date.now(),
    cells: tiles,
    label,
    tone,
    origin: from && idx(from),
    center: center && idx(center),
    effect: effect2,
    count
  };
}
function effect(g, u, name) {
  return g.units.some(
    (t) => t.focus?.name === name && t.focus.targets.includes(u.id)
  );
}
function has(g, u, c) {
  return c === "\u4E2D\u6BD2" && (u.venom || 0) > (g.world?.tick || 0) || !!u.conditions?.includes(c) || c === "\u9EBB\u75F9" && effect(g, u, "\u4EBA\u7C7B\u5B9A\u8EAB\u672F");
}
function ac(g, u) {
  return profile(u).ac + (u.shield ? 5 : 0) + (effect(g, u, "\u8654\u8BDA\u62A4\u76FE") ? 2 : 0);
}
function stateText(g, u) {
  const d = u.death;
  return [
    u.tied ? "\u6346\u7ED1" : "",
    u.hungry || "",
    !u.hp ? d?.dead ? "\u6B7B\u4EA1" : d?.stable ? "\u7A33\u5B9A" : d ? "\u6FD2\u6B7B " + d.good + "\u2713 " + d.bad + "\xD7" : "\u5012\u4E0B" : "",
    ...conditions.filter((c) => has(g, u, c)).map((c) => c === "\u4E2D\u6BD2" && u.venom ? "\u4E2D\u6BD2 " + (u.venom - (g.world?.tick || 0)) + " \u8F6E" : c),
    u.shield ? "\u62A4\u76FE +5" : "",
    effect(g, u, "\u8654\u8BDA\u62A4\u76FE") ? "\u62A4\u7532 +2" : "",
    effect(g, u, "\u5996\u706B") ? "\u5996\u706B" : "",
    u.focus ? "\u4E13\u6CE8\xB7" + u.focus.name : "",
    g.current === u.id && g.disengaged ? "\u64A4\u79BB" : ""
  ].filter(Boolean).join(" \xB7 ");
}
function release(g, u) {
  if (u.focus) note(g, "combat", u.name + " \u7ED3\u675F\u4E13\u6CE8 \xB7 " + u.focus.name);
  delete u.focus;
}
function set(g, u, c, on, source) {
  u.conditions = (u.conditions || []).filter((x) => x !== c);
  if (on) u.conditions.push(c);
  if (c === "\u6050\u614C") u.fear = on ? source : void 0;
  if (on && c === "\u9EBB\u75F9") {
    u.dodge = false;
    release(g, u);
  }
}
function seesFear(g, u) {
  return g.units.find(
    (t) => t.id === u.fear && t.hp && has(g, u, "\u6050\u614C") && clearLine(g.scene, u, t)
  );
}
function checkMode(g, u, m, strong = false, penalty2 = false) {
  const minus = penalty2 || m < 0 || has(g, u, "\u4E2D\u6BD2") || !!seesFear(g, u);
  const plus = m > 0 || !!(strong && u.rage);
  return Number(plus) - Number(minus);
}
function saving(g, u, a, dc, why) {
  const auto = a < 2 && (!u.hp || has(g, u, "\u9EBB\u75F9"));
  const adv = a === 1 && u.dodge && !has(g, u, "\u5931\u660E") || a === 0 && u.rage;
  const r = checkDice(u, Number(adv) - Number(a < 2 && !!armorIssue(u))), b = saveBonus(u, a, profile(u).stats), ok = !auto && r.value + b >= dc;
  note(
    g,
    "combat",
    why + " \xB7 " + abilities[a] + "\u8C41\u514D " + (auto ? "\u81EA\u52A8\u5931\u8D25" : "[" + r.dice + "]" + signed(b) + " = " + (r.value + b) + " / DC " + dc + (ok ? " \u6210\u529F" : " \u5931\u8D25")),
    u.name
  );
  return ok;
}
function sameSide(a, b) {
  return a.k >= 4 === b.k >= 4;
}
function targetable(t) {
  return !t.death?.dead && (t.hp > 0 || t.k < 4);
}
function heal(u, n) {
  requireThat(!u.death?.dead, "\u8BE5\u89D2\u8272\u5DF2\u6B7B\u4EA1\uFF0C\u8BF7\u7531 DM \u88C1\u5B9A\u590D\u6D3B");
  const hp = Math.min(profile(u).hp - u.hp, Math.max(0, n));
  u.hp += hp;
  if (u.hp) delete u.death;
  return hp;
}
function dying(u) {
  return !u.hp && u.k < 4 && !u.death?.stable && !u.death?.dead;
}
function hurt(g, u, n, critical = false, adjust = false) {
  if (!adjust && n > 0 && u.hp) n = intercept(g, u, n);
  if (n <= 0 || u.death?.dead) return;
  const old = u.hp;
  const massive = n - old >= profile(u).hp;
  if (old && u.relentless && n >= old && !massive) {
    u.relentless = false;
    u.hp = 1;
    note(g, "combat", "\u575A\u97E7\u4E0D\u5C48 \xB7 \u5269\u4F59 1 HP", u.name);
  } else u.hp = Math.max(0, old - n);
  if (!u.hp) {
    release(g, u);
    delete u.rage;
    u.dodge = false;
    if (u.k < 4) {
      set(g, u, "\u5012\u5730", true);
      const d = u.death ??= { good: 0, bad: 0 };
      d.stable = false;
      if (!old) d.bad += critical ? 2 : 1;
      d.dead = massive || d.bad >= 3;
      note(
        g,
        "combat",
        u.name + (d.dead ? massive ? " \u53D7\u5230\u5DE8\u91CF\u4F24\u5BB3\uFF0C\u6B7B\u4EA1" : " \u6B7B\u4EA1" : " \u6FD2\u6B7B \xB7 \u6B7B\u4EA1\u8C41\u514D\u5931\u8D25 " + d.bad + "/3")
      );
    }
  } else if (u.focus && !saving(g, u, 2, Math.max(10, Math.floor(n / 2)), "\u7EF4\u6301\u4E13\u6CE8"))
    release(g, u);
  if (!adjust && u.hp) pulse(g, u, 3);
}
function stabilize(u) {
  u.death = { stable: true, good: 0, bad: 0 };
}
function deathSave(g, u) {
  const d = u.death ??= { good: 0, bad: 0 };
  const r = checkDice(u, 0).value;
  if (r === 20) heal(u, 1);
  else if (r >= 10) d.good++;
  else d.bad += r === 1 ? 2 : 1;
  if (d.bad >= 3) d.dead = true;
  if (d.good >= 3) stabilize(u);
  note(
    g,
    "combat",
    "\u6B7B\u4EA1\u8C41\u514D \xB7 d20 [" + r + "] \xB7 " + (r === 20 ? "\u82CF\u9192\uFF0C\u6062\u590D 1 HP" : stateText(g, u)),
    u.name
  );
}
function turnEnd(g, u) {
  for (const t of g.units)
    if (t.focus?.name === "\u4EBA\u7C7B\u5B9A\u8EAB\u672F" && t.focus.targets.includes(u.id) && u.hp && saving(g, u, 4, t.focus.dc, "\u5C1D\u8BD5\u6323\u8131"))
      release(g, t);
}
function turnStart(g, u) {
  g.disengaged = g.bonusSpell = g.leveled = false;
  u.shield = u.reacted = false;
  if (u.focus && --u.focus.left <= 0) release(g, u);
  if (dying(u)) deathSave(g, u);
}
function shieldRank(u) {
  return u.slots ? 1 : u.upper ? 2 : 0;
}
function prepared(u) {
  const book = spellbook(u, profile(u).stats);
  if (!book) return [];
  const grants = book.granted.split(" ").filter(Boolean);
  if (!book.ready)
    return [
      ...book.first.split(" ").filter(Boolean),
      ...level(u) >= 2 && role(u) === 10 ? ["\u71C3\u70E7\u4E4B\u624B"] : [],
      ...level(u) >= 3 && role(u) === 5 ? ["\u6C89\u9ED8\u672F"] : [],
      ...level(u) >= 3 && [5, 10, 11].includes(role(u)) ? ["\u7C89\u788E\u97F3\u6CE2"] : [],
      ...[0, 2].includes(role(u)) ? ["\u62A4\u76FE\u672F", "\u9B54\u6CD5\u98DE\u5F39"] : [],
      ...role(u) === 9 ? ["\u7597\u4F24\u672F"] : []
    ];
  const list = u.prepared ?? [
    ...role(u) === 1 ? ["\u9B54\u6CD5\u98DE\u5F39", "\u62A4\u76FE\u672F", "\u71C3\u70E7\u4E4B\u624B", ...slots(u)[1] ? ["\u7C89\u788E\u97F3\u6CE2"] : []] : role(u) === 8 ? ["\u7597\u4F24\u672F", "\u8654\u8BDA\u62A4\u76FE"] : [
      "\u6CBB\u6108\u771F\u8A00",
      ...role(u) === 3 ? ["\u8654\u8BDA\u62A4\u76FE"] : ["\u5996\u706B", "\u7597\u4F24\u672F"],
      ...slots(u)[1] ? ["\u4EBA\u7C7B\u5B9A\u8EAB\u672F"] : []
    ],
    ...book.first.split(" ")
  ];
  return [
    ...grants,
    ...Array.from(new Set(list)).filter((s) => s && !grants.includes(s)).slice(0, book.ready)
  ];
}
function impact(g, a, t, n, hit, critical, magic = false, resume, count, attackName) {
  if (magic && t.shield) {
    note(g, "combat", "\u62A4\u76FE\u672F\u62B5\u6D88\u9B54\u6CD5\u98DE\u5F39", t.name);
    flash(g, [idx(t)], "\u62B5\u6D88", "ice", a, t, "\u62A4\u76FE\u672F");
    return;
  }
  if (t.hp && !critical && (magic || hit < ac(g, t) + 5) && !t.reacted && !cannotCast(g, t) && !has(g, t, "\u9EBB\u75F9") && shieldRank(t) && prepared(t).includes("\u62A4\u76FE\u672F") && !(g.current === t.id && g.bonusSpell)) {
    g.pending = {
      key: crypto.randomUUID(),
      kind: "\u62A4\u76FE\u672F",
      by: t.id,
      other: a.id,
      damage: n,
      hit,
      magic,
      resume
    };
    note(g, "combat", "\u7B49\u5F85 " + t.name + " \u51B3\u5B9A\u662F\u5426\u65BD\u653E\u62A4\u76FE\u672F");
    return;
  }
  hurt(g, t, n, critical);
  if (!magic) pulse(g, a, 2);
  note(g, "combat", t.name + " \u53D7\u5230 " + n + " \u70B9\u4F24\u5BB3", a.name);
  flash(
    g,
    [idx(t)],
    critical ? "\u66B4\u51FB" : magic ? "\u98DE\u5F39" : "\u547D\u4E2D",
    magic ? "arcane" : "fire",
    a,
    t,
    magic ? "\u9B54\u6CD5\u98DE\u5F39" : resume ? "\u501F\u673A\u653B\u51FB" : attackName || profile(a).attack,
    count
  );
}
function damageDie(u, die) {
  const n = roll2(die);
  const v = worn(u, "\u4E3B\u624B");
  const twoHands = v && !def(v).range && (def(v).both || def(v).versatile && !worn(u, "\u526F\u624B"));
  return n <= 2 && style(u) === "\u5DE8\u6B66\u5668\u6218\u6597" && (!u.pack || twoHands) ? roll2(die) : n;
}
function attackRoll(g, u, t, info, d) {
  const helpless = !t.hp || has(g, t, "\u9EBB\u75F9");
  const helper = !sameSide(u, t) && g.units.some(
    (x) => x !== u && x !== t && x.hp && !has(g, x, "\u9EBB\u75F9") && dist(x, t) <= 5 && sameSide(x, u)
  );
  const adv = u.k === 5 && helper || helpless || has(g, t, "\u5931\u660E") || d <= 5 && has(g, t, "\u5012\u5730") || effect(g, t, "\u5996\u706B");
  const dis = t.dodge && !helpless && !has(g, t, "\u5931\u660E") || has(g, u, "\u5931\u660E") || has(g, u, "\u5012\u5730") || checkMode(g, u, 0) < 0 || !!t.veiled || !!armorIssue(u) || d > 5 && has(g, t, "\u5012\u5730") || !!u.card && [6, 7, 9, 10].includes(u.card.race) && ["\u5DE8\u65A7", "\u5DE8\u5251", "\u5DE8\u9524", "\u957F\u5F13"].includes(info.attack) || d > info.range || info.range > 5 && g.units.some(
    (x) => x.hp && x.k >= 4 !== u.k >= 4 && dist(x, u) <= 5 && !has(g, x, "\u9EBB\u75F9") && !has(g, x, "\u5931\u660E")
  );
  return { mode: Number(adv) - Number(dis), helper, helpless };
}
function attackChance(g, u, t, kind2 = "attack") {
  const info = attackInfo(u, kind2), { mode } = attackRoll(g, u, t, info, dist(u, t));
  const min = Math.max(
    2,
    Math.min(sub(u) === "\u52C7\u58EB" ? 19 : 20, ac(g, t) - info.hit)
  );
  const single = (21 - min) / 20;
  let chance = mode === 1 ? 1 - (1 - single) ** 2 : mode === -1 ? single ** 2 : single;
  if ([6, 7].includes(u.card?.race ?? -1)) {
    chance += single * (mode === 1 ? (2 * (min - 1) - 1) / 400 : mode === -1 ? 2 * single / 20 : 1 / 20);
  }
  return { mode, percent: Math.round(chance * 100) };
}
function strike(g, u, t, kind2, resume) {
  const info = attackInfo(u, kind2), j = role(u), d = dist(u, t), oa = kind2 === "\u501F\u673A\u653B\u51FB";
  if (kind2 === "martial" || oa && info.range > 5) {
    if (oa && j !== 7) {
      info.die = 0;
      info.plus = mod2(info.stats[0]) + 1;
      info.hit = info.plus + 1;
    } else info.die = 4;
    info.range = 5;
    info.attack = "\u5F92\u624B\u6253\u51FB";
  } else if (!oa && j === 7) g.monk = g.turn;
  const { mode, helpless, helper } = attackRoll(g, u, t, info, d);
  const { value: r, dice: dice2, lucky } = checkDice(u, mode);
  const natural = r === 20 || sub(u) === "\u52C7\u58EB" && r === 19, hit = natural || r !== 1 && r + info.hit >= ac(g, t), crit = natural || d <= 5 && helpless;
  const hand = worn(u, kind2 === "off" ? "\u526F\u624B" : "\u4E3B\u624B");
  const sneak = hit && (!u.pack || !!hand && (!!def(hand).fine || !!def(hand).range) && info.attack === hand.base) && j === 2 && info.die > 0 && (mode > 0 || helper && mode === 0) && g.sneak !== g.turn;
  note(
    g,
    "combat",
    (oa ? "\u501F\u673A\u653B\u51FB \xB7 " : sameSide(u, t) ? "\u653B\u51FB\u53CB\u65B9 \xB7 " : "") + info.attack + " \u2192 " + (t.veiled ? "\u6697\u5904" : t.name) + " \xB7 " + (mode > 0 ? "\u4F18\u52BF " : mode < 0 ? "\u52A3\u52BF " : "") + "[" + dice2 + "]" + (lucky ? "\u5E78\u8FD0\u91CD\u63B7" : "") + signed(info.hit) + " = " + (r + info.hit) + " / AC " + ac(g, t) + (hit ? crit ? " \u66B4\u51FB" : " \u547D\u4E2D" : " \u672A\u547D\u4E2D") + (sneak ? " \xB7 \u5077\u88AD" : ""),
    u.name
  );
  if (!hit) {
    flash(g, [idx(t)], "\u672A\u547D\u4E2D", "miss", u, t, info.attack);
    return;
  }
  if (t.veiled) {
    delete t.veiled;
    note(g, "combat", "\u6697\u5F71\u6563\u53BB \xB7 " + t.name + " \u73B0\u8EAB");
  }
  if (sneak) g.sneak = g.turn;
  let n = info.plus + (u.rage && info.range === 5 ? 2 : 0);
  if (info.die) {
    if (crit && u.card?.race === 12 && info.range === 5) n += roll2(info.die);
    for (let i = 0; i < (crit ? 2 : 1); i++)
      n += damageDie(u, info.die) + (u.k === 5 ? roll2(4) : ["\u5DE8\u5251", "\u5DE8\u9524"].includes(info.attack) ? damageDie(u, 6) : 0) + (sneak ? roll2(6) + (level(u) >= 3 ? roll2(6) : 0) : 0);
  }
  n = damage(g, u, t, kind2, n, info.attack, crit);
  impact(g, u, t, n, r + info.hit, crit, false, resume, void 0, info.attack);
}
function walk(g, u, route) {
  const trail = [idx(u)], cost2 = has(g, u, "\u5012\u5730") ? 10 : 5;
  const fear = seesFear(g, u);
  let p = u;
  while (route.path.length) {
    const next = pos(route.path[0]);
    if (fear && dist(next, fear) < dist(p, fear)) {
      if (trail.length === 1 && !route.ignored.length)
        throw Error("\u6050\u614C\u4E2D\uFF0C\u65E0\u6CD5\u63A5\u8FD1\u6050\u60E7\u6E90");
      note(g, "combat", "\u53D7\u6050\u614C\u5F71\u54CD\uFF0C\u505C\u6B62\u79FB\u52A8", u.name);
      break;
    }
    if (g.round && !g.disengaged) {
      const t = g.units.find(
        (x) => x.hp && x.k >= 4 !== u.k >= 4 && g.order.includes(x.id) && !x.reacted && !has(g, x, "\u9EBB\u75F9") && !has(g, x, "\u5931\u660E") && !route.ignored.includes(x.id) && dist(x, p) <= 5 && dist(x, next) > 5 && clearLine(g.scene, x, p)
      );
      if (t) {
        g.pending = {
          kind: "\u501F\u673A\u653B\u51FB",
          by: t.id,
          other: u.id,
          key: crypto.randomUUID(),
          resume: route
        };
        note(
          g,
          "combat",
          u.name + " \u5373\u5C06\u79BB\u5F00\u5A01\u80C1\u8303\u56F4 \xB7 \u7B49\u5F85 " + t.name + " \u7684\u53CD\u5E94"
        );
        break;
      }
    }
    trail.push(route.path.shift());
    p = next;
    route.ignored = [];
    if (g.round) g.move -= cost2;
    if (!g.units.some((t) => t !== u && !dist(t, p)) && (hazard(g, u, p) || step(g, u, p))) break;
  }
  if (trail.length > 1) {
    u.trail = trail;
    Object.assign(u, p);
  }
}
function react(g, who, c) {
  const p = g.pending;
  requireThat(p && p.key === c.target && [0, 1].includes(c.value), "\u8BE5\u53CD\u5E94\u5DF2\u7ECF\u5904\u7406");
  const u = g.units.find((t2) => t2.id === p.by), t = g.units.find((x) => x.id === p.other);
  requireThat(who === "DM" || who === u.owner, "\u8BF7\u7B49\u5F85\u53CD\u5E94\u89D2\u8272\u7684\u64CD\u4F5C\u8005\u51B3\u5B9A");
  delete g.pending;
  if (c.value) u.reacted = true;
  else note(g, "combat", "\u653E\u5F03" + p.kind, u.name);
  if (p.kind === "\u501F\u673A\u653B\u51FB") {
    p.resume.ignored.push(u.id);
    if (c.value) strike(g, u, t, "\u501F\u673A\u653B\u51FB", p.resume);
  } else if (c.value) {
    const slot = shieldRank(u);
    requireThat(slot, "\u6CD5\u672F\u4F4D\u4E0D\u8DB3");
    if (slot === 1) u.slots--;
    else u.upper = (u.upper ?? 0) - 1;
    u.shield = true;
    pulse(g, u, 4);
    if (g.current === u.id) g.leveled = true;
    note(
      g,
      "combat",
      "\u65BD\u653E\u62A4\u76FE\u672F \xB7 \u6D88\u8017 " + slot + " \u73AF\u4F4D\uFF0CAC +5 \u81F3\u81EA\u5DF1\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u62B5\u6D88\u672C\u6B21\u4F24\u5BB3",
      u.name
    );
    flash(g, [idx(u)], "\u683C\u6321", "ice", t, u, "\u62A4\u76FE\u672F");
  } else {
    hurt(g, u, p.damage);
    if (!p.magic) pulse(g, t, 2);
    note(g, "combat", u.name + " \u53D7\u5230 " + p.damage + " \u70B9\u4F24\u5BB3");
    flash(
      g,
      [idx(u)],
      "\u547D\u4E2D",
      p.magic ? "arcane" : "fire",
      t,
      u,
      p.magic ? "\u9B54\u6CD5\u98DE\u5F39" : p.resume ? "\u501F\u673A\u653B\u51FB" : profile(t).attack
    );
  }
  const mover = p.kind === "\u501F\u673A\u653B\u51FB" ? t : u;
  if (!g.pending && p.resume && mover.hp) walk(g, mover, p.resume);
}
function condition(g, u, c) {
  const name = conditions[c.value];
  requireThat(Number.isInteger(c.value) && name, "\u672A\u77E5\u72B6\u6001");
  const on = !(name === "\u4E2D\u6BD2" && u.venom) && !u.conditions?.includes(name);
  if (name === "\u4E2D\u6BD2") delete u.venom;
  if (on && name === "\u6050\u614C")
    requireThat(
      g.units.some((t) => t !== u && t.id === c.target && t.hp),
      "\u8BF7\u9009\u62E9\u6050\u60E7\u6E90"
    );
  set(g, u, name, on, c.target);
  note(g, "combat", u.name + (on ? " \u9677\u5165" : " \u89E3\u9664") + name);
}
function getUp(g, u) {
  const cost2 = Math.floor(profile(u).speed / 2);
  requireThat(has(g, u, "\u5012\u5730") && (!g.round || g.move >= cost2), "\u8D77\u8EAB\u9700\u8981\u4E00\u534A\u901F\u5EA6");
  if (g.round) g.move -= cost2;
  set(g, u, "\u5012\u5730", false);
  note(g, "combat", u.name + " \u7AD9\u4E86\u8D77\u6765");
}
function aid(g, u, t) {
  requireThat(
    u.k < 4 && t && dying(t) && dist(u, t) <= 5 && clearLine(g.scene, u, t),
    "\u8BF7\u9760\u8FD1 5 \u5C3A\u5185\u7684\u6FD2\u6B7B\u961F\u53CB"
  );
  const r = checkDice(u, checkMode(g, u, 0)).value, adj = skillBonus(u, 11, profile(u).stats), ok = r + adj >= 10;
  if (ok) stabilize(t);
  if (g.round) g.action = false;
  note(
    g,
    "combat",
    "\u6551\u52A9 " + t.name + " \xB7 \u533B\u836F " + r + signed(adj) + " / DC 10 \xB7 " + (ok ? "\u4F24\u52BF\u7A33\u5B9A" : "\u5931\u8D25"),
    u.name
  );
}

// v:lib/inventory.ts
var integer = (v, min = 0, max = 9999) => Number.isSafeInteger(v) && v >= min && v <= max;
function openChest(g, u, id) {
  const s = stock(g), key = g.scene.map + "/" + id;
  const chest = s.chests?.[key];
  if (!chest) return;
  for (const v of chest.items) put(u.pack, v);
  u.pack.gold += chest.gold;
  delete s.chests[key];
  note(
    g,
    "system",
    u.name + " \u6536\u4E0B\u4E86\u5B9D\u7BB1\u4E2D\u7684\u7269\u54C1 \xB7 " + [
      ...chest.items.map((v) => titleOf(v) + " \xD7 " + v.qty),
      ...chest.gold ? [chest.gold + " \u91D1\u5E01"] : []
    ].join("\u3001")
  );
}
var clean = (v, n) => typeof v === "string" ? v.trim().slice(0, n) : "";
var near = (g, a, b) => dist(a, b) <= 5 && clearLine(g.scene, a, b);
var own = (who, u) => who === "DM" || u.owner === who;
function find(b, key) {
  const v = b.items.find((i) => i.id === key);
  requireThat(v, "\u7269\u54C1\u5DF2\u79FB\u52A8\u6216\u4E0D\u5728\u884C\u56CA\u4E2D");
  return v;
}
function take(b, v, n) {
  requireThat(!v.worn && !v.bound, "\u8BF7\u5148\u5378\u4E0B\u7269\u54C1\u5E76\u89E3\u9664\u540C\u8C03");
  requireThat(integer(n, 1) && v.qty >= n, "\u7269\u54C1\u6570\u91CF\u4E0D\u8DB3");
  if (n === v.qty) {
    b.items.splice(b.items.indexOf(v), 1);
    return v;
  }
  v.qty -= n;
  return { ...v, id: crypto.randomUUID(), qty: n };
}
function put(b, v) {
  const existing = !v.custom && !v.worn && !def(v).slot && !kitOf(v.base) && b.items.find(
    (i) => !i.custom && i.base === v.base && i.name === v.name && i.supply?.name === v.supply?.name && i.qty + v.qty <= 9999
  );
  if (existing) existing.qty += v.qty;
  else {
    requireThat(b.items.length < 300, "\u7269\u54C1\u79CD\u7C7B\u8FC7\u591A\uFF0C\u8BF7\u5148\u6574\u7406");
    b.items.push(v);
  }
}
function give(source, dest, key, n) {
  if (key === "gp") {
    requireThat(integer(n, 1) && source.gold >= n, "\u91D1\u5E01\u4E0D\u8DB3");
    source.gold -= n;
    dest.gold += n;
  } else put(dest, take(source, find(source, key), n));
}
function describe(b, key, n) {
  requireThat(integer(n, 1), "\u8BF7\u9009\u62E9\u6709\u6548\u6570\u91CF");
  if (key === "gp") {
    requireThat(b.gold >= n, "\u91D1\u5E01\u4E0D\u8DB3");
    return n + " \u91D1\u5E01";
  }
  const v = find(b, key);
  requireThat(!v.worn && !v.bound && v.qty >= n, "\u8BF7\u68C0\u67E5\u6570\u91CF\uFF0C\u5378\u4E0B\u7269\u54C1\u5E76\u89E3\u9664\u540C\u8C03");
  return titleOf(v) + " \xD7 " + n;
}
function inventory(g, who, c, u, t) {
  const s = stock(g), dm = who === "DM", o = c.order;
  requireThat(o && typeof o.do === "string", "\u8BF7\u9009\u62E9\u7269\u54C1\u64CD\u4F5C");
  const op = o.do, key = o.key || "", n = o.qty ?? 1, price = o.price ?? 0;
  requireThat(integer(n, 1) && integer(price), "\u65E0\u6548\u7684\u6570\u91CF\u6216\u91D1\u989D");
  if (op === "rule") {
    requireThat(dm && integer(c.value, 0, 2), "\u4EC5 DM \u53EF\u8BBE\u7F6E\u8D1F\u91CD");
    s.rule = c.value;
    stock(g);
    return note(g, "system", "\u8D1F\u91CD\u89C4\u5219 \xB7 " + ["\u5173\u95ED", "\u6807\u51C6", "\u4E25\u683C"][s.rule]);
  }
  if (op === "create") {
    requireThat(dm, "\u4EC5 DM \u53EF\u521B\u5EFA\u7269\u54C1");
    let dest = o.where === "store" ? s : u?.pack;
    if (typeof o.where === "string" && o.where.startsWith("chest/")) {
      const chest = g.scene.items.find(
        (item) => item.kind === "chest" && !item.used && "chest/" + item.id === o.where
      );
      requireThat(chest, "\u5B9D\u7BB1\u4E0D\u5B58\u5728\u6216\u5DF2\u7ECF\u6253\u5F00");
      dest = (s.chests ??= {})[g.scene.map + "/" + chest.id] ??= {
        gold: 0,
        items: []
      };
    }
    requireThat(dest, "\u8BF7\u9009\u62E9\u53D1\u653E\u4F4D\u7F6E");
    if (o.base === "gp") {
      dest.gold += n;
      return;
    }
    const base = clean(o.base, 24), bonus = o.bonus ?? 0, charges = o.charges ?? 0;
    requireThat(
      Object.hasOwn(catalog, base) && integer(bonus, -3, 3) && integer(charges, 0, 50),
      "\u8BF7\u68C0\u67E5\u7269\u54C1\u6A21\u677F\u6216\u52A0\u503C"
    );
    requireThat(
      n === 1 || !catalog[base].slot && !charges && !o.bind && !kitOf(base),
      "\u5957\u7EC4\u3001\u88C5\u5907\u3001\u540C\u8C03\u53CA\u5145\u80FD\u7269\u54C1\u5FC5\u987B\u9010\u4EF6\u521B\u5EFA"
    );
    if (o.enchant) requireThat(catalog[base].slot && enchants.includes(o.enchant) && (!["\u4F59\u70EC", "\u971C\u7EB9"].includes(o.enchant) || catalog[base].die), "\u653B\u51FB\u9644\u9B54\u9700\u8981\u6B66\u5668\uFF0C\u6297\u6027\u9644\u9B54\u9700\u8981\u53EF\u7A7F\u6234\u88C5\u5907");
    const v = newGoods(base, clean(o.name, 36) || base, n);
    Object.assign(v, {
      custom: true,
      enchant: catalog[base].slot && enchants.includes(o.enchant) ? o.enchant : "",
      desc: clean(o.desc, 250),
      rarity: clean(o.rarity, 10),
      secret: clean(o.secret, 180),
      bind: !!o.bind,
      unknown: !!o.unknown,
      bonus,
      max: charges,
      charges
    });
    craft(g, v, o, u);
    put(dest, v);
    return;
  }
  if (op === "answer" || op === "cancel") {
    const d2 = s.deals.find((x) => x.id === key);
    requireThat(d2, "\u8FD9\u6B21\u4EA4\u4E92\u5DF2\u7ECF\u5904\u7406");
    const a = g.units.find((x) => x.id === d2.from), b2 = g.units.find((x) => x.id === d2.to);
    requireThat(
      dm || op === "cancel" && (a?.owner === who || d2.kind === "trade" && b2?.owner === who) || d2.kind === "trade" && b2?.owner === who,
      "\u65E0\u6743\u5904\u7406"
    );
    s.deals = s.deals.filter((x) => x !== d2);
    if (op === "cancel") return;
    requireThat(
      a && b2 && near(g, a, b2) && a.hp && !g.round,
      "\u4EA4\u4E92\u6761\u4EF6\u5DF2\u53D8\u5316\uFF0C\u8BF7\u53D6\u6D88\u540E\u91CD\u8BD5"
    );
    const from = d2.kind === "steal" ? b2 : a, to = from === a ? b2 : a;
    if (d2.kind === "steal" && c.text) {
      d2.key = c.text;
      d2.qty = 1;
    }
    const label = describe(from.pack, d2.key, d2.qty);
    requireThat(b2.pack.gold >= d2.price, "\u4E70\u65B9\u91D1\u5E01\u4E0D\u8DB3");
    give(from.pack, to.pack, d2.key, d2.qty);
    b2.pack.gold -= d2.price;
    a.pack.gold += d2.price;
    if (d2.kind === "trade")
      note(
        g,
        "system",
        a.name + " \u4E0E " + b2.name + " \u5B8C\u6210\u4EA4\u6613 \xB7 " + label + " / " + d2.price + " \u91D1\u5E01"
      );
    else
      s.history = [
        a.name + (d2.kind === "plant" ? " \u6697\u653E\u7ED9 " : " \u5077\u53D6\u81EA ") + b2.name + " \xB7 " + label,
        ...s.history
      ].slice(0, 25);
    return;
  }
  requireThat(u && u.pack && own(who, u), "\u8BF7\u5148\u9009\u4E2D\u81EA\u5DF1\u7684\u89D2\u8272");
  const b = u.pack;
  if (t && !dm && t.k >= 4 && g.scene.hidden.includes(idx(t)))
    throw Error("\u65E0\u6CD5\u63A5\u89E6\u8BE5\u76EE\u6807");
  const log = (text) => note(g, "system", u.name + " \xB7 " + text);
  if (op === "recharge") {
    requireThat(dm && !g.round, "\u4EC5 DM \u53EF\u5728\u63A2\u7D22\u65F6\u8865\u5145\u5145\u80FD");
    const v = find(o.where === "store" ? s : b, key);
    requireThat(v.magic && v.max, "\u8BF7\u9009\u62E9\u5DE5\u574A\u9057\u7269");
    v.charges = v.max;
    return log("\u5145\u80FD\u5DF2\u8865\u6EE1");
  }
  if (op === "identify") {
    requireThat(dm, "\u8BF7\u7531 DM \u88C1\u5B9A\u9274\u5B9A");
    const v = find(o.where === "store" ? s : b, key);
    v.unknown = false;
    return log("\u9274\u5B9A\u51FA\u300C" + v.name + "\u300D");
  }
  requireThat(u.hp && !has(g, u, "\u9EBB\u75F9") || dm && !g.round, "\u5F53\u524D\u65E0\u6CD5\u884C\u52A8");
  if (g.round)
    requireThat(
      g.current === u.id && g.turn === c.turn && [
        "equip",
        "offhand",
        "unequipOff",
        "drink",
        "charge",
        "throw",
        "use",
        "extract",
        "pick",
        "pickAll",
        "loot",
        "lootAll"
      ].includes(op),
      "\u6218\u6597\u4E2D\u53EA\u80FD\u5728\u81EA\u5DF1\u56DE\u5408\u5207\u6362\u4E3B\u624B\u3001\u4F7F\u7528\u7269\u54C1\u3001\u6295\u63B7\u6216\u641C\u8EAB"
    );
  const paid = !!g.round && ["throw", "use", "extract", "loot", "lootAll", "pick", "pickAll"].includes(op);
  if (paid) requireThat(g.action, "\u672C\u56DE\u5408\u52A8\u4F5C\u5DF2\u7528");
  if (op === "use" || op === "extract") {
    const v = find(b, key);
    requireThat(!v.unknown && (!v.bind || v.bound), "\u8BF7\u5148\u9274\u5B9A\u6216\u540C\u8C03");
    if (op === "use" && tag(v.supply?.name || contents(v)?.[o.index]?.name || v.base)) {
      requireThat(n === 1 && u.hp, "\u6BCF\u6B21\u53EA\u80FD\u4F7F\u7528\u4E00\u4EF6");
      const i = contents(v) ? o.index : void 0;
      if (i !== void 0) requireThat(integer(i) && contents(v)?.[i]?.left, "\u8BE5\u7269\u54C1\u5DF2\u7ECF\u7528\u5B8C");
      if (paid) g.action = false;
      return perform(g, u, { v, b, i }, { ...c, name: "use" });
    }
    if (v.supply) {
      requireThat(op === "use" && v.supply.use, "\u8FD9\u4EF6\u7269\u54C1\u53EF\u4EE5\u91CD\u590D\u4F7F\u7528");
      take(b, v, n);
      if (paid) g.action = false;
      return log("\u6D88\u8017 " + v.name + " \xD7 " + n);
    }
    const parts = contents(v);
    requireThat(parts && integer(o.index, 0, parts.length - 1), "\u8BF7\u9009\u62E9\u5957\u7EC4\u5185\u7684\u7269\u54C1");
    const part = parts[o.index];
    requireThat(part.left >= n, "\u5957\u7EC4\u4E2D\u5269\u4F59\u6570\u91CF\u4E0D\u8DB3");
    requireThat(op === "extract" || part.use, "\u8FD9\u4EF6\u7269\u54C1\u53EF\u4EE5\u53D6\u51FA\u91CD\u590D\u4F7F\u7528");
    if (v.qty > 1) {
      requireThat(b.items.length < 300, "\u8BF7\u5148\u6574\u7406\u884C\u56CA");
      b.items.push({ ...v, id: crypto.randomUUID(), qty: v.qty - 1 });
      v.qty = 1;
    }
    if (op === "extract") {
      const { name, lbs, use } = part;
      put(b, {
        ...newGoods("\u6742\u7269", name, n),
        supply: { name, lbs, use, count: 1 }
      });
    }
    const entry = (v.parts ??= {})[part.index] ??= { used: 0, out: 0 };
    if (op === "extract") entry.out += n;
    else entry.used += n;
    if (paid) g.action = false;
    return log(
      titleOf(v) + " \xB7 " + (op === "extract" ? "\u53D6\u51FA" : "\u6D88\u8017") + part.name + " \xD7 " + n
    );
  }
  if (op === "throw") {
    const v = find(b, key);
    requireThat(v.qty >= n, "\u7269\u54C1\u6570\u91CF\u4E0D\u8DB3");
    const p = { x: c.x, y: c.y }, range = tossRange(u, v, n);
    requireThat(range > 0, "\u7269\u54C1\u592A\u91CD\uFF0C\u65E0\u6CD5\u6295\u63B7");
    requireThat(
      dist(u, p) > 0 && s.drops.length < 200,
      "\u8BF7\u9009\u62E9\u5176\u4ED6\u683C\u5B50\u6216\u6E05\u7406\u5730\u9762\u7269\u54C1"
    );
    const why = landing(
      g,
      u,
      p,
      range,
      !dm && g.scene.fog ? new Set(vision(g)) : void 0
    );
    requireThat(!why, why);
    requireThat(u.hp && n === 1, "\u6BCF\u6B21\u6295\u63B7\u4E00\u4EF6\u7269\u54C1");
    if (paid) g.action = false;
    return thrown(g, u, take(b, v, 1), p, c);
  }
  if (op === "equip" || op === "offhand" || op === "unequipOff") {
    const v = find(b, key), slot = def(v).slot;
    requireThat(slot && u.k < 4, "\u6B64\u7269\u54C1\u65E0\u6CD5\u7A7F\u6234");
    if (op === "unequipOff") requireThat(v.worn === "\u526F\u624B" && light(v), "\u8BF7\u9009\u62E9\u526F\u624B\u6B66\u5668");
    if (op === "offhand") requireThat(light(v), "\u526F\u624B\u8BF7\u9009\u62E9\u8F7B\u578B\u8FD1\u6218\u6B66\u5668");
    if (g.round) {
      requireThat(
        slot === "\u4E3B\u624B" && !b.items.some((i) => i.worn === "\u526F\u624B" && def(i).ac && (op === "offhand" || def(v).both)) && !(op === "offhand" && b.items.some((i) => i.worn === "\u4E3B\u624B" && def(i).both)),
        "\u6218\u6597\u4E2D\u53EA\u80FD\u5207\u6362\u4E3B\u624B\uFF0C\u65E0\u6CD5\u540C\u65F6\u5378\u76FE"
      );
      requireThat(b.swap !== g.turn, "\u672C\u56DE\u5408\u5DF2\u7ECF\u66F4\u6362\u8FC7\u6B66\u5668");
      b.swap = g.turn;
    }
    if (slot === "\u9632\u5177" || slot === "\u526F\u624B") u.armorOff = false;
    if (op === "unequipOff") delete v.worn;
    else if (op === "offhand") {
      for (const i of b.items) if (i.worn === "\u526F\u624B" || i.worn === "\u4E3B\u624B" && def(i).both) delete i.worn;
      v.worn = "\u526F\u624B";
    } else {
      const wasFar = b.items.some((i) => i.worn === "\u4E3B\u624B" && def(i).range);
      switchGear(b, v);
      const partner = b.items.find((i) => i.id === b.partner && !i.worn);
      if (wasFar && v.worn === "\u4E3B\u624B" && light(v) && light(partner) && !b.items.some((i) => i.worn === "\u526F\u624B")) partner.worn = "\u526F\u624B";
    }
    delete u.combo;
    return log((v.worn ? "\u88C5\u5907" : "\u5378\u4E0B") + "\u300C" + titleOf(v) + "\u300D");
  }
  if (op === "bind") {
    const v = find(b, key);
    requireThat(v.bind && !v.unknown, "\u8BF7\u5148\u9274\u5B9A\u9700\u8981\u540C\u8C03\u7684\u7269\u54C1");
    requireThat(
      v.bound || b.items.filter((i) => i.bound).length < 3,
      "\u6700\u591A\u540C\u8C03\u4E09\u4EF6\u7269\u54C1"
    );
    v.bound = !v.bound;
    return log((v.bound ? "\u5B8C\u6210\u540C\u8C03" : "\u89E3\u9664\u540C\u8C03") + " \xB7 " + titleOf(v));
  }
  if (op === "charge" || op === "drink") {
    requireThat(!g.round || g.action, "\u672C\u56DE\u5408\u52A8\u4F5C\u5DF2\u7528");
    const v = find(b, key);
    requireThat(!v.unknown && (!v.bind || v.bound), "\u8BF7\u5148\u9274\u5B9A\u6216\u540C\u8C03");
    if (op === "charge") {
      requireThat(!v.magic, "\u8BF7\u901A\u8FC7\u9057\u7269\u80FD\u529B\u680F\u53D1\u52A8");
      requireThat(v.charges, "\u5145\u80FD\u4E0D\u8DB3");
      v.charges--;
      log(
        "\u4F7F\u7528\u300C" + titleOf(v) + "\u300D \xB7 \u5269\u4F59 " + v.charges + " \u6B21\uFF0C\u6548\u679C\u7531 DM \u88C1\u5B9A"
      );
    } else {
      requireThat(
        v.base === "\u6CBB\u7597\u836F\u6C34" && t && targetable(t) && near(g, u, t) && t.hp < profile(t).hp,
        "\u8BF7\u9009\u62E9 5 \u5C3A\u5185\u53D7\u4F24\u7684\u751F\u7269"
      );
      requireThat(sameSide(u, t) || c.confirm === t.id, "\u8BF7\u786E\u8BA4\u6CBB\u7597\u654C\u65B9");
      take(b, v, 1);
      const total = heal(t, roll2(4) + roll2(4) + 2);
      flash(g, [idx(t)], "\u6CBB\u7597\u836F\u6C34", "heal", u, t, "\u6CBB\u6108");
      log("\u4F7F\u7528\u300C" + titleOf(v) + "\u300D \xB7 " + t.name + " \u6062\u590D " + total + " HP");
    }
    if (g.round) g.action = false;
    return;
  }
  if (op === "pick" || op === "pickAll") {
    const drops = s.drops.filter((d2) => d2.map === g.scene.map && (op === "pick" ? d2.goods.id === key : d2.x === c.x && d2.y === c.y));
    requireThat(u.hp && drops.length && drops.every((d2) => dist(u, d2) <= 5 && clearLine(g.scene, u, d2) && !g.scene.hidden.includes(idx(d2)) && (dm || vision(g).includes(idx(d2)))), "\u8BF7\u9760\u8FD1\u5730\u4E0A\u7684\u7269\u54C1");
    for (const d2 of drops) put(o.where === "store" && !g.round ? s : b, d2.goods);
    s.drops = s.drops.filter((d2) => !drops.includes(d2));
    if (paid) g.action = false;
    return log("\u62FE\u53D6 " + drops.map((d2) => titleOf(d2.goods)).join("\u3001"));
  }
  if (op === "drop") {
    const p = { x: c.x ?? u.x, y: c.y ?? u.y };
    requireThat(
      Number.isInteger(p.x) && Number.isInteger(p.y) && pass(g.scene, p) && !solid(g.scene, p) && dist(u, p) <= 5 && clearLine(g.scene, u, p) && s.drops.length < 200,
      "\u8BF7\u9009\u62E9\u5468\u56F4 5 \u5C3A\u5185\u7684\u53EF\u901A\u884C\u683C\u5B50"
    );
    const goods = take(b, find(b, key), n);
    s.drops.push({ ...p, map: g.scene.map, goods });
    return log("\u653E\u4E0B " + titleOf(goods) + " \xD7 " + n);
  }
  if (op === "deposit" || op === "withdraw") {
    const src = op === "deposit" ? b : s, label = describe(src, key, n);
    give(src, src === s ? b : s, key, n);
    return log((src === s ? "\u53D6\u51FA " : "\u5B58\u5165 ") + label);
  }
  requireThat(
    t && t !== u && t.pack && near(g, u, t),
    "\u8BF7\u9760\u8FD1\u81F3 5 \u5C3A\u5185\u5E76\u4FDD\u6301\u89C6\u7EBF\u7545\u901A"
  );
  if (op === "loot" || op === "lootAll") {
    requireThat(!t.hp, "\u5BF9\u65B9\u4ECD\u7136\u6E05\u9192\uFF0C\u8BF7\u5C1D\u8BD5\u5DE7\u624B");
    requireThat(u.hp && !has(g, u, "\u9EBB\u75F9"), "\u5F53\u524D\u65E0\u6CD5\u641C\u8EAB");
    const all2 = op === "lootAll";
    const coins = all2 ? t.pack.gold : key === "gp" ? n : 0;
    const goods = all2 ? t.pack.items : key === "gp" ? [] : [find(t.pack, key)];
    requireThat(goods.length || coins, "\u6CA1\u6709\u53EF\u62FE\u53D6\u7684\u7269\u54C1");
    requireThat(coins <= t.pack.gold, "\u91D1\u5E01\u4E0D\u8DB3");
    const toStore = o.where === "store" && !g.round;
    const source = structuredClone(t.pack), dest = structuredClone(toStore ? { items: s.items, gold: s.gold } : b);
    const list = [];
    for (const item of goods) {
      const current = find(source, item.id);
      delete current.worn;
      delete current.bound;
      const qty = all2 ? current.qty : n;
      put(dest, take(source, current, qty));
      list.push(titleOf(current) + " \xD7 " + qty);
    }
    if (coins) {
      source.gold -= coins;
      dest.gold += coins;
      list.push(coins + " \u91D1\u5E01");
    }
    t.pack = source;
    if (toStore) {
      s.items = dest.items;
      s.gold = dest.gold;
    } else u.pack = dest;
    if (paid) g.action = false;
    return log(
      (toStore ? "\u641C\u8EAB\u5E76\u5B58\u5165\u4ED3\u5E93 \xB7 " : "\u641C\u8EAB \xB7 ") + t.name + " \xB7 " + list.join("\u3001").slice(0, 160)
    );
  }
  if (op === "give") {
    const label = describe(b, key, n);
    give(b, t.pack, key, n);
    return log("\u4EA4\u7ED9 " + t.name + " \xB7 " + label);
  }
  requireThat(op === "steal" || op === "plant" || op === "trade", "\u672A\u77E5\u7684\u884C\u56CA\u64CD\u4F5C");
  requireThat(
    !s.deals.some((d2) => d2.from === u.id && d2.kind === op) && s.deals.length < 50,
    "\u8BF7\u5148\u5904\u7406\u5DF2\u6709\u7684\u540C\u7C7B\u8BF7\u6C42"
  );
  const d = {
    id: crypto.randomUUID(),
    kind: op,
    from: u.id,
    to: t.id,
    key,
    qty: n,
    price: op === "trade" ? price : 0,
    label: op === "steal" ? "\u7531 DM \u9009\u62E9\u7269\u54C1" : describe(b, key, n)
  };
  if (op !== "trade") {
    d.roll = roll2(20) + skillBonus(u, 2, profile(u).stats);
    d.dc = t.hp ? 10 + skillBonus(t, 12, profile(t).stats) : 0;
  } else
    note(g, "system", u.name + " \u5411 " + t.name + " \u53D1\u8D77\u4EA4\u6613 \xB7 \u8BF7\u6253\u5F00\u884C\u56CA\u786E\u8BA4");
  s.deals.push(d);
}
function visible(v) {
  if (v.unknown)
    return {
      id: v.id,
      base: v.base,
      name: titleOf(v),
      qty: v.qty,
      worn: v.worn,
      unknown: true
    };
  const { secret, ...rest } = v;
  return rest;
}
function publicBags(g, who, lit) {
  const s = g.store;
  if (!s) return g;
  const ids = new Set(g.units.filter((t) => t.owner === who).map((t) => t.id));
  return {
    ...g,
    patterns: void 0,
    units: g.units.map((t) => {
      const b = t.pack;
      if (!b) return t;
      const open = ids.has(t.id) || !t.hp && g.units.some((a) => ids.has(a.id) && near(g, a, t));
      return {
        ...t,
        epitaph: void 0,
        pack: {
          ...b,
          gold: open ? b.gold : 0,
          burden: open ? void 0 : weight(b),
          items: b.items.filter((v) => open || v.worn).map(visible)
        }
      };
    }),
    store: {
      ...s,
      chests: void 0,
      history: [],
      items: s.items.map(visible),
      deals: s.deals.filter(
        (d) => ids.has(d.from) || d.kind === "trade" && ids.has(d.to)
      ),
      drops: s.drops.filter((d) => d.map === g.scene.map && lit.includes(idx(d))).map((d) => ({
        ...d,
        origin: d.origin && lit.includes(idx(d.origin)) ? d.origin : void 0,
        goods: visible(d.goods)
      }))
    }
  };
}

// v:lib/art.ts
var styles = {
  real: "\u5199\u5B9E\u7ED8\u672C",
  anime: "\u4E8C\u6B21\u5143",
  classic: "\u7B80\u7EA6\u5C0F\u4EBA"
};
function prop(label, verb, size, text, reward) {
  return { kind: "prop", label, verb, size, text, reward };
}
var art = {
  wagon: prop(
    "\u6401\u6D45\u7684\u7BF7\u8F66",
    "\u7FFB\u627E\u8F66\u53A2",
    2.6,
    "\u8349\u57AB\u4E0B\u585E\u7740\u4E00\u6C93\u6CA1\u5BC4\u51FA\u7684\u660E\u4FE1\u7247\u3002\u6700\u4E0A\u9762\u90A3\u5F20\u753B\u7740\u6E21\u53E3\uFF0C\u77F3\u6865\u8FD8\u6CA1\u5EFA\u8D77\u6765\u3002",
    "\u6CDB\u9EC4\u7684\u6E21\u53E3\u660E\u4FE1\u7247"
  ),
  horse: prop(
    "\u9A6E\u9A6C\u963F\u6817",
    "\u68B3\u7406\u9B03\u6BDB",
    1.95,
    "\u963F\u6817\u6253\u4E86\u4E2A\u54CD\u9F3B\uFF0C\u628A\u4E0B\u5DF4\u6401\u5728\u4F60\u80A9\u4E0A\u3002\u978D\u888B\u4E0A\u7EE3\u7740\u4E00\u9897\u6B6A\u6B6A\u626D\u626D\u7684\u6817\u5B50\u3002"
  ),
  bush: prop(
    "\u7EA2\u8393\u4E1B",
    "\u91C7\u6458\u7EA2\u8393",
    1.52,
    "\u679D\u5934\u8FD8\u6302\u7740\u6C34\u73E0\u3002\u6700\u7EA2\u7684\u90A3\u51E0\u9897\uFF0C\u5C1D\u8D77\u6765\u5374\u9178\u5F97\u8BA9\u4EBA\u772F\u8D77\u773C\u775B\u3002",
    "\u4E00\u5C0F\u628A\u7EA2\u8393"
  ),
  mushrooms: prop(
    "\u706F\u82AF\u83C7",
    "\u8F7B\u89E6\u83CC\u76D6",
    1.12,
    "\u4E00\u7C92\u7C92\u8367\u5149\u4ECE\u83CC\u8936\u91CC\u98D8\u8D77\u6765\uFF0C\u505C\u5728\u4F60\u7684\u6307\u5C16\uFF0C\u50CF\u51E0\u9897\u5C0F\u5C0F\u7684\u661F\u3002"
  ),
  cat: prop(
    "\u6A58\u732B\u9EA6\u82BD",
    "\u6478\u6478\u9EA6\u82BD",
    0.94,
    "\u9EA6\u82BD\u772F\u8D77\u773C\uFF0C\u547C\u565C\u58F0\u76D6\u8FC7\u4E86\u8FDC\u5904\u7684\u949F\u58F0\u3002\u5C31\u5728\u4F60\u4EE5\u4E3A\u5B83\u7761\u7740\u65F6\uFF0C\u4E00\u53EA\u722A\u5B50\u6309\u4F4F\u4E86\u4F60\u7684\u8896\u53E3\u3002"
  ),
  raven: prop(
    "\u6865\u8FB9\u7684\u9E26",
    "\u5B66\u4E00\u58F0\u9E26\u53EB",
    1.15,
    "\u5B83\u6B6A\u7740\u5934\u770B\u4E86\u4F60\u5F88\u4E45\uFF0C\u5FFD\u7136\u7528\u4E00\u4E2A\u8001\u4EBA\u7684\u55D3\u97F3\u8BF4\u4E86\u53E5\u300C\u65E9\u5B89\u300D\u3002",
    "\u4E00\u6839\u6CDB\u84DD\u7684\u9E26\u7FBD"
  ),
  bedding: prop(
    "\u65E7\u94FA\u76D6",
    "\u6380\u5F00\u6BEF\u5B50",
    1.72,
    "\u6795\u8FB9\u538B\u7740\u4E00\u5F20\u5C0F\u7EB8\u6761\u3002\u300C\u8BB0\u5F97\u7ED9\u9EA6\u82BD\u7559\u534A\u6761\u9C7C\u3002\u300D"
  ),
  barrels: prop(
    "\u6A61\u6728\u6876",
    "\u8F7B\u6572\u6876\u58C1",
    1.4,
    "\u4E24\u58F0\u95F7\u54CD\uFF0C\u4E00\u58F0\u7A7A\u54CD\u3002\u6700\u5C0F\u7684\u6728\u6876\u91CC\u4F20\u51FA\u82F9\u679C\u9152\u7684\u9999\u6C14\u3002"
  ),
  sign: prop(
    "\u892A\u8272\u7684\u8DEF\u724C",
    "\u8FA8\u8BA4\u5B57\u8FF9",
    1.44,
    "\u4E0A\u9762\u7684\u7BAD\u5934\u6307\u5411\u949F\u697C\uFF0C\u4E0B\u9762\u7684\u539F\u672C\u6307\u5411\u6E21\u8239\uFF0C\u6709\u4EBA\u628A\u5B83\u6539\u6210\u4E86\u300C\u56DE\u5BB6\u300D\u3002"
  ),
  table: prop(
    "\u644A\u7740\u5730\u56FE\u7684\u6728\u684C",
    "\u67E5\u770B\u684C\u9762",
    2.12,
    "\u684C\u4E0A\u7528\u676F\u5E95\u7684\u9152\u6E0D\u5708\u51FA\u4E86\u4E00\u7247\u7FA4\u5C9B\u3002\u89D2\u843D\u6709\u4E24\u884C\u5C0F\u5B57\uFF0C\u5199\u7740\u4E00\u4E2A\u4EBA\u60F3\u53BB\u7684\u5730\u65B9\u3002",
    "\u9152\u6E0D\u6591\u6591\u7684\u6D77\u56FE"
  ),
  chair: prop(
    "\u9AD8\u80CC\u6728\u6905",
    "\u5750\u4E00\u4F1A\u513F",
    1.14,
    "\u6905\u811A\u77ED\u4E86\u4E00\u622A\u3002\u6BCF\u6643\u4E00\u4E0B\uFF0C\u5C4B\u5B50\u53E6\u4E00\u7AEF\u5C31\u4F20\u6765\u4E00\u58F0\u9065\u8FDC\u7684\u56DE\u54CD\u3002"
  ),
  shelf: prop(
    "\u843D\u7070\u7684\u4E66\u67B6",
    "\u62BD\u51FA\u4E00\u672C\u4E66",
    2.05,
    "\u300A\u6E21\u53E3\u7684\u9E1F\u7C7B\u300B\u7B2C\u4E09\u7248\u3002\u6BCF\u4E00\u9875\u90FD\u5939\u7740\u7FBD\u6BDB\uFF0C\u552F\u72EC\u4E4C\u9E26\u90A3\u9875\u5939\u4E86\u4E00\u5757\u997C\u5E72\u3002",
    "\u538B\u7740\u7D2B\u82B1\u7684\u4E66\u7B7E"
  ),
  angel: prop(
    "\u5782\u7FFC\u77F3\u50CF",
    "\u62C2\u53BB\u5C18\u571F",
    2.12,
    "\u77F3\u50CF\u638C\u5FC3\u7684\u5C0F\u51F9\u69FD\u91CC\u79EF\u7740\u6E05\u6C34\u3002\u4F4E\u5934\u770B\u53BB\uFF0C\u5012\u5F71\u91CC\u7684\u4F60\u591A\u4E86\u4E00\u53CC\u7FC5\u8180\u3002"
  ),
  girl: { kind: "npc", label: "\u65C5\u4EBA", size: 1.58, verb: "\u4EA4\u8C08", text: "" },
  keeper: { kind: "npc", label: "\u5B88\u6865\u4EBA", size: 1.75, verb: "\u4EA4\u8C08", text: "" },
  fire: { kind: "light", label: "\u8425\u706B", size: 1.33, verb: "\u6DFB\u67F4", text: "" },
  brazier: { kind: "light", label: "\u706B\u76C6", size: 1.16, verb: "\u6DFB\u67F4", text: "" },
  fireplace: {
    kind: "light",
    label: "\u77F3\u780C\u58C1\u7089",
    size: 2.4,
    verb: "\u6DFB\u67F4",
    text: ""
  },
  chest: { kind: "chest", label: "\u5B9D\u7BB1", size: 1.25, verb: "\u6253\u5F00", text: "" },
  open: { kind: "chest", label: "\u7A7A\u7BB1", size: 1.25, verb: "\u67E5\u770B", text: "" }
};
function artOf(o) {
  if (o.kind === "chest") return o.used ? "open" : "chest";
  if (o.art && Object.hasOwn(art, o.art) && art[o.art].kind === o.kind)
    return o.art;
  if (o.kind === "light") return o.id === "forest-244" ? "fire" : "brazier";
  if (o.kind === "npc") return o.id === "crypt-149" ? "keeper" : "girl";
  return o.kind === "prop" ? "wagon" : "";
}

// v:lib/terrain.ts
function district(map2, p) {
  const { x, y } = p;
  if (map2 === "crypt")
    return [
      ["\u6284\u7ECF\u5BA4", "\u6708\u949F\u793C\u62DC\u5802", "\u65E5\u8F6E\u5B9D\u5E93"],
      ["\u8FCE\u5BBE\u957F\u5ECA", "\u661F\u76D8\u5723\u6240", "\u516D\u949F\u56DE\u5ECA"],
      ["\u5B88\u591C\u4EBA\u5BDD\u5BA4", "\u56DE\u58F0\u82B1\u5EAD", "\u5B89\u606F\u5893\u5BA4"]
    ][y < 9 ? 0 : y > 20 ? 2 : 1][x < 15 ? 0 : x > 32 ? 2 : 1];
  if (x >= 16 && x < 26) return y >= 13 && y <= 17 ? "\u66AE\u706B\u77F3\u6865" : "\u9752\u77F3\u6CB3";
  if (x < 16)
    return y < 12 ? "\u5546\u65C5\u6B47\u811A\u5904" : y > 18 ? x > 11 ? "\u6E21\u8239\u7801\u5934" : "\u5B88\u6865\u8425\u5730" : "\u897F\u5CB8\u6865\u5934";
  if (y < 13) return x > 42 ? "\u5730\u7A96\u5165\u53E3" : "\u65E5\u8F6E\u949F\u5EAD";
  return y > 18 ? x < 35 ? "\u65E7\u5893\u56ED" : "\u5E9F\u5F03\u56DE\u5ECA" : "\u4E1C\u5CB8\u53E4\u9053";
}
function fill(mask, value, ...boxes) {
  for (const [x, y, r, b] of boxes)
    for (let j = y; j <= b; j++) mask.fill(value, j * W + x, j * W + r + 1);
}
var abbey = new Uint8Array(W * H);
fill(
  abbey,
  1,
  [0, 0, 47, 0],
  [0, 0, 0, 31],
  [47, 0, 47, 31],
  [0, 31, 47, 31],
  [14, 0, 14, 30],
  [33, 0, 33, 30],
  [0, 9, 47, 9],
  [0, 20, 47, 20],
  [15, 0, 32, 4],
  [1, 1, 13, 3],
  [1, 4, 3, 5],
  [12, 4, 13, 5],
  [1, 6, 1, 8],
  [15, 21, 32, 24],
  [34, 21, 46, 22],
  [1, 21, 13, 22],
  [5, 10, 5, 13],
  [9, 10, 9, 13],
  [12, 10, 12, 13],
  [5, 16, 5, 19],
  [9, 16, 9, 19],
  [12, 16, 12, 19],
  [16, 10, 17, 12],
  [30, 10, 31, 12],
  [16, 17, 17, 19],
  [30, 17, 31, 19],
  [34, 10, 46, 13],
  [34, 16, 46, 19],
  [16, 1, 17, 6],
  [30, 1, 31, 6]
);
fill(
  abbey,
  0,
  [7, 9, 8, 9],
  [22, 9, 25, 9],
  [40, 9, 41, 13],
  [7, 20, 8, 22],
  [22, 20, 25, 24],
  [40, 20, 41, 22]
);
for (const x of [14, 33]) fill(abbey, 0, [x, 13, x, 15], [x, 25, x, 27]);
fill(
  abbey,
  3,
  [6, 5, 9, 7],
  [13, 6, 13, 6],
  [1, 23, 6, 25],
  [1, 26, 4, 27],
  [1, 29, 3, 30],
  [9, 23, 10, 24],
  [12, 23, 13, 24],
  [34, 23, 37, 24],
  [36, 26, 37, 30],
  [34, 28, 35, 30],
  [44, 23, 46, 30],
  [39, 1, 41, 3],
  [34, 1, 36, 4],
  [44, 1, 46, 5],
  [21, 26, 26, 27],
  [22, 25, 25, 28],
  [15, 28, 17, 30],
  [30, 28, 32, 30],
  [18, 10, 18, 11],
  [29, 10, 29, 11],
  [18, 17, 18, 18],
  [29, 17, 29, 18]
);
var woods = new Uint8Array(W * H).fill(1);
fill(
  woods,
  2,
  [18, 0, 23, 30],
  [17, 6, 24, 12],
  [16, 17, 23, 27],
  [15, 21, 22, 31]
);
fill(
  woods,
  0,
  [3, 4, 13, 10],
  [2, 5, 11, 9],
  [6, 3, 12, 7],
  [5, 10, 10, 12],
  [4, 12, 8, 14],
  [0, 14, 47, 15],
  [3, 13, 46, 16],
  [5, 17, 11, 18],
  [8, 19, 11, 22],
  [6, 20, 12, 26],
  [3, 23, 11, 28],
  [3, 27, 9, 29],
  [13, 23, 16, 24],
  [12, 23, 12, 25],
  [27, 12, 41, 18],
  [36, 11, 45, 13],
  [43, 9, 45, 11],
  [44, 8, 45, 9],
  [31, 6, 40, 11],
  [32, 4, 39, 8],
  [35, 3, 37, 4],
  [27, 6, 31, 8],
  [28, 9, 31, 12],
  [29, 4, 31, 6],
  [40, 5, 44, 6],
  [42, 4, 45, 5],
  [31, 18, 35, 20],
  [29, 20, 31, 21],
  [28, 21, 30, 24],
  [29, 24, 33, 25],
  [31, 25, 33, 27],
  [32, 27, 35, 28],
  [34, 28, 42, 29],
  [39, 27, 42, 28],
  [36, 22, 44, 25],
  [37, 26, 43, 26],
  [35, 23, 36, 24]
);
fill(
  woods,
  3,
  [4, 4, 7, 6],
  [3, 6, 4, 7],
  [8, 5, 9, 6],
  [3, 8, 4, 8],
  [13, 9, 13, 10],
  [9, 12, 9, 12],
  [3, 21, 6, 23],
  [4, 24, 5, 24],
  [8, 25, 8, 26],
  [6, 25, 6, 25],
  [9, 25, 9, 25],
  [32, 11, 32, 11],
  [39, 11, 39, 11],
  [33, 9, 33, 10],
  [38, 9, 38, 10],
  [31, 5, 31, 6],
  [39, 5, 39, 6],
  [40, 23, 41, 25],
  [39, 24, 42, 24]
);
var terrain = (map2, p) => valid(p) ? (map2 === "forest" ? woods : abbey)[idx(p)] : 1;
var isFloor = (map2, p) => terrain(map2, p) === 0;
var blocksView = (map2, i) => (map2 === "forest" ? woods : abbey)[i] === 1;
var sealed = (p) => p.x >= 34 && p.x < 47 && p.y <= 9 && p.y > 0;
var arrivals = {
  forest: [
    { x: 15, y: 15 },
    { x: 12, y: 14 },
    { x: 10, y: 16 },
    { x: 8, y: 14 }
  ],
  crypt: [
    { x: 8, y: 15 },
    { x: 6, y: 14 },
    { x: 4, y: 15 },
    { x: 7, y: 17 }
  ]
};

// v:lib/landmarks.ts
var entries = {};
var map = "forest";
function mark(id, x, y, name, verb, points, text = "", reward, kind2 = "prop", art2) {
  entries[id] = { id, map, x, y, name, verb, points, text, reward, kind: kind2, art: art2 };
}
function legacy(id, x, y, key, points, name = art[key].label) {
  const a = art[key];
  mark(
    id,
    x,
    y,
    name,
    a.verb,
    points,
    a.text,
    a.reward,
    a.kind,
    key
  );
}
legacy(
  "decor-forest-101",
  6,
  6,
  "wagon",
  "130,205 129,162 137,146 163,135 212,106 230,108 244,122 251,147 246,182 224,196 218,221 199,228 187,222 174,226 165,235 137,225"
);
mark(
  "wheel",
  7,
  7,
  "\u8131\u843D\u7684\u8F66\u8F6E",
  "\u68C0\u67E5\u8F6E\u6BC2",
  "196,226 202,213 218,208 231,211 241,223 240,236 230,246 213,248 202,243",
  "\u8F6E\u8F74\u65AD\u53E3\u91CC\u585E\u7740\u4E00\u7F15\u7EA2\u5E03\u3002\u548C\u8F66\u7BF7\u4E00\u6837\u7684\u989C\u8272\uFF0C\u8F66\u4E3B\u66FE\u8BD5\u7740\u7528\u5B83\u56FA\u5B9A\u8F66\u8F6E\u3002"
);
mark(
  "apples",
  9,
  5,
  "\u6563\u843D\u7684\u82F9\u679C",
  "\u62FE\u8D77\u82F9\u679C",
  "297,171 314,163 336,171 334,192 324,200 298,189",
  "\u82F9\u679C\u4E0A\u8FD8\u5E26\u7740\u9732\u6C34\u3002\u6728\u7BB1\u7684\u70D9\u5370\u662F\u4E00\u53EA\u8854\u94C3\u7684\u9E1F\u3002",
  "\u6E21\u53E3\u7684\u79CB\u82F9\u679C"
);
legacy(
  "decor-forest-134",
  13,
  10,
  "sign",
  "424,352 425,319 414,320 415,314 426,311 426,304 411,307 412,299 426,296 426,287 434,286 434,295 448,292 449,299 434,303 434,310 445,307 445,315 435,318 435,353"
);
mark(
  "forest-127",
  9,
  12,
  "\u65E7\u6728\u5323",
  "\u6253\u5F00\u6728\u5323",
  "281,398 284,391 313,387 322,394 323,418 287,424",
  "\u5B88\u6865\u4EBA\u7684\u6B8B\u9875\u300C\u6708\u4EAE\u5728\u811A\u4E0B\uFF0C\u6572\u949F\u4EBA\u4FBF\u5728\u8EAB\u540E\u3002\u300D",
  void 0,
  "chest",
  "chest"
);
mark(
  "camp",
  5,
  23,
  "\u5B88\u591C\u4EBA\u7684\u5E10\u7BF7",
  "\u63A2\u5934\u67E5\u770B",
  "92,754 114,704 166,672 207,688 242,755 215,744 166,783 139,774",
  "\u5E10\u5185\u7F1D\u4E86\u4E00\u5F20\u661F\u56FE\uFF0C\u5317\u65B9\u90A3\u9897\u6700\u4EAE\u7684\u661F\u88AB\u4E00\u679A\u5C0F\u5C0F\u7684\u94DC\u6263\u4EE3\u66FF\u3002"
);
legacy(
  "decor-forest-292",
  4,
  24,
  "bedding",
  "95,766 108,751 141,763 143,774 130,790 101,777"
);
legacy(
  "forest-244",
  8,
  25,
  "fire",
  "243,836 248,818 259,814 266,806 272,800 281,812 298,817 304,836 293,846 267,852 249,846"
);
mark(
  "boat",
  16,
  25,
  "\u7CFB\u7F06\u7684\u5C0F\u821F",
  "\u67E5\u770B\u8239\u8231",
  "477,849 490,833 524,814 550,807 581,805 574,827 552,846 515,857 484,857",
  "\u8239\u8231\u91CC\u6263\u7740\u4E00\u53EA\u6728\u7897\uFF0C\u7897\u5E95\u662F\u6B6A\u6B6A\u626D\u626D\u7684\u5B57\u3002\u300C\u7B49\u949F\u58F0\u505C\u4E86\uFF0C\u5E26\u7C73\u83C8\u53BB\u770B\u6D77\u3002\u300D",
  "\u753B\u7740\u5C0F\u821F\u7684\u6728\u7897"
);
mark(
  "rope",
  12,
  24,
  "\u6E21\u8239\u7F06\u7EF3",
  "\u6478\u6478\u7EF3\u7ED3",
  "383,771 395,763 416,767 417,790 407,801 394,799 385,789",
  "\u6E7F\u9EBB\u7EF3\u4E0A\u6709\u4E24\u79CD\u7ED3\u3002\u4E00\u4E2A\u7ED3\u5F97\u53C8\u5FEB\u53C8\u7262\uFF0C\u53E6\u4E00\u4E2A\u7B28\u62D9\u4E9B\uFF0C\u50CF\u662F\u5B69\u5B50\u8DDF\u7740\u5B66\u7684\u3002"
);
legacy(
  "forest-90",
  32,
  11,
  "brazier",
  "1022,363 1030,354 1042,331 1051,351 1059,362 1052,374 1054,401 1022,402 1026,375",
  "\u897F\u4FA7\u706B\u76C6"
);
legacy(
  "forest-233",
  39,
  11,
  "brazier",
  "1230,364 1239,347 1247,327 1254,347 1263,361 1257,374 1263,399 1236,404 1234,378",
  "\u4E1C\u4FA7\u706B\u76C6"
);
mark(
  "tower",
  36,
  3,
  "\u949F\u5EAD\u7684\u94DC\u949F",
  "\u7275\u52A8\u949F\u7EF3",
  "1167,79 1173,72 1174,55 1182,49 1191,55 1193,72 1199,79 1186,82 1182,88 1179,82",
  "\u949F\u820C\u88AB\u5E03\u5305\u4F4F\u4E86\u3002\u811A\u4E0B\u7684\u77F3\u677F\u5374\u8DDF\u7740\u9707\u52A8\uFF0C\u56DE\u58F0\u4E00\u76F4\u4F20\u5411\u4E1C\u8FB9\u7684\u77F3\u9636\u3002"
);
legacy(
  "decor-forest-116",
  44,
  4,
  "angel",
  "1417,120 1426,87 1419,51 1423,32 1433,36 1441,48 1447,41 1454,47 1464,38 1473,52 1467,92 1458,111 1469,123 1458,135 1431,132"
);
mark(
  "stairs",
  45,
  8,
  "\u6C89\u949F\u5730\u7A96\u5165\u53E3",
  "\u89C2\u5BDF\u77F3\u9636",
  "1415,293 1419,250 1430,232 1447,222 1466,238 1478,255 1476,292 1439,364 1398,351",
  "\u77F3\u9636\u4E0A\u7559\u7740\u4E00\u884C\u8FD8\u6CA1\u5E72\u900F\u7684\u811A\u5370\u3002\u8BF7 DM \u5E26\u9886\u5168\u961F\u8FDB\u5165\u6C89\u949F\u5730\u7A96\u3002"
);
mark(
  "spring",
  40,
  24,
  "\u843D\u53F6\u6CC9",
  "\u63AC\u4E00\u6367\u6C34",
  "1223,775 1232,753 1258,746 1273,743 1273,728 1286,707 1296,717 1303,745 1334,751 1356,768 1351,789 1330,797 1314,818 1292,828 1265,823 1252,801 1228,794",
  "\u67AB\u53F6\u5728\u6C34\u9762\u8F6C\u4E86\u4E00\u5708\u3002\u6C60\u5E95\u523B\u7740\u4E00\u53E5\u53E4\u8BED\uFF0C\u610F\u4E3A\u300C\u6BCF\u4E00\u6EF4\u6C34\u90FD\u8BB0\u5F97\u5F52\u9014\u300D\u3002"
);
mark(
  "memorial",
  30,
  25,
  "\u82D4\u75D5\u5893\u7891",
  "\u8FA8\u8BA4\u94ED\u6587",
  "955,859 960,846 959,816 951,811 965,798 980,805 979,817 973,821 977,844 984,855 978,864",
  "\u77F3\u7891\u4E0A\u7684\u540D\u5B57\u88AB\u96E8\u6C34\u6D17\u53BB\u4E86\u3002\u6709\u4EBA\u6BCF\u5E74\u90FD\u6765\u8FD9\u91CC\u523B\u4E0B\u4E00\u9053\u77ED\u7EBF\u3002"
);
map = "crypt";
mark(
  "return",
  1,
  14,
  "\u901A\u5411\u6E21\u53E3\u7684\u5E37\u5E55",
  "\u6380\u8D77\u5E37\u5E55",
  "15,433 33,408 47,427 50,521 31,541 13,536",
  "\u5E37\u5E55\u540E\u6709\u98CE\u3002\u6F6E\u6E7F\u7684\u82D4\u85D3\u5473\u91CC\u5939\u7740\u4E00\u70B9\u8425\u706B\u7684\u70DF\u6C14\uFF0C\u6CBF\u77F3\u9636\u5411\u4E0A\u4FBF\u80FD\u56DE\u5230\u6E21\u53E3\u3002"
);
legacy(
  "decor-crypt-74",
  3,
  5,
  "shelf",
  "54,64 132,24 151,46 149,146 112,183 98,182 60,215 55,192"
);
legacy(
  "decor-crypt-123",
  8,
  7,
  "table",
  "188,227 198,209 211,180 219,198 294,195 320,170 311,199 326,227 319,233 318,259 192,259"
);
legacy(
  "decor-crypt-124",
  8,
  5,
  "chair",
  "244,195 246,158 263,151 281,161 282,196"
);
mark(
  "globe",
  13,
  6,
  "\u9EC4\u94DC\u661F\u4EEA",
  "\u8F6C\u52A8\u661F\u73AF",
  "398,195 403,183 421,176 435,175 451,187 453,207 442,225 449,239 438,238 431,223 417,224 414,241 406,234 409,218",
  "\u661F\u73AF\u4E0E\u7A97\u5916\u7684\u6708\u4EAE\u91CD\u5408\u65F6\uFF0C\u5730\u677F\u6DF1\u5904\u4F20\u6765\u4E00\u58F0\u8F7B\u54CD\u3002\u5317\u65B9\u662F\u793C\u62DC\u5802\uFF0C\u4E1C\u5317\u662F\u65E5\u8F6E\u5B9D\u5E93\u3002"
);
mark(
  "chapel",
  24,
  5,
  "\u5B88\u8A93\u4E4B\u949F",
  "\u8F7B\u6572\u949F\u6CBF",
  "726,133 730,93 744,76 765,65 790,72 809,93 812,135 801,140 797,104 785,104 786,119 794,130 744,130 750,117 752,102 740,102 739,140",
  "\u6E05\u8D8A\u7684\u58F0\u97F3\u8D8A\u8FC7\u82B1\u5EAD\uFF0C\u9690\u7EA6\u6709\u4EBA\u5728\u5E94\u7B54\u3002\u300C\u4ECA\u591C\u8F6E\u5230\u6211\u5B88\u6865\u4E86\u3002\u300D"
);
legacy(
  "decor-crypt-86",
  17,
  6,
  "angel",
  "499,137 497,106 506,78 523,61 538,56 537,79 548,61 560,73 558,87 571,59 581,65 589,89 582,139 563,108 567,163 574,175 568,216 525,215 520,181 531,162 531,119 519,101"
);
mark(
  "crypt-92",
  40,
  4,
  "\u6C89\u949F\u7684\u9057\u7269",
  "\u6253\u5F00\u5B9D\u7BB1",
  "1251,87 1257,65 1347,66 1355,88 1351,134 1250,135",
  "\u523B\u6709\u6708\u7EB9\u7684\u94DC\u94C3\uFF0C\u5185\u4FA7\u523B\u7740\u7C73\u83C8\u7684\u540D\u5B57\u3002",
  void 0,
  "chest",
  "chest"
);
mark(
  "coins",
  36,
  4,
  "\u65E7\u738B\u56FD\u7684\u91D1\u5E01",
  "\u7FFB\u770B\u94F8\u7EB9",
  "1110,160 1120,145 1130,135 1149,132 1180,154 1164,171 1128,174",
  "\u94B1\u5E01\u6B63\u9762\u662F\u738B\u51A0\uFF0C\u80CC\u9762\u662F\u9020\u6865\u5DE5\u4EBA\u7684\u624B\u5370\u3002",
  "\u4E00\u679A\u6E21\u6865\u94B1"
);
legacy(
  "crypt-221",
  18,
  11,
  "brazier",
  "586,340 598,312 609,303 620,329 626,342 615,353 622,372 615,375 607,364 597,382 594,375 599,355",
  "\u897F\u5317\u5723\u706B"
);
legacy(
  "crypt-133",
  29,
  11,
  "brazier",
  "912,340 929,311 950,339 944,351 945,377 936,367 925,380 924,362 914,372 918,350",
  "\u4E1C\u5317\u5723\u706B"
);
legacy(
  "crypt-186",
  18,
  18,
  "brazier",
  "583,577 596,562 604,549 624,580 614,592 620,609 609,604 604,619 598,601 586,611 593,589",
  "\u897F\u5357\u5723\u706B"
);
legacy(
  "crypt-68",
  29,
  18,
  "brazier",
  "914,578 923,564 930,548 953,578 944,590 949,613 937,600 932,619 923,600 914,609 920,590",
  "\u4E1C\u5357\u5723\u706B"
);
mark(
  "bells",
  40,
  12,
  "\u516D\u949F\u56DE\u5ECA",
  "\u8046\u542C\u4F59\u97F3",
  "1277,391 1285,381 1289,358 1303,341 1319,355 1322,379 1330,389 1308,394 1303,403 1298,394",
  "\u9760\u8FD1\u65F6\uFF0C\u516D\u53E3\u949F\u91CC\u53EA\u6709\u4E00\u53E3\u53D1\u51FA\u4E86\u58F0\u97F3\u3002\u5B83\u4E0E\u5317\u8FB9\u7684\u793C\u62DC\u5802\u540C\u8C03\u3002"
);
legacy(
  "decor-crypt-82",
  10,
  24,
  "fireplace",
  "280,723 292,711 292,679 314,662 350,669 366,694 365,718 374,720 370,795 281,795"
);
mark(
  "bed",
  5,
  25,
  "\u5B88\u591C\u4EBA\u7684\u5E8A\u94FA",
  "\u6380\u5F00\u88AB\u89D2",
  "128,781 130,745 147,723 174,721 183,759 240,792 240,829 195,852 132,817",
  "\u6795\u5934\u4E0B\u6709\u4E00\u5C01\u5199\u4E86\u4E00\u534A\u7684\u5BB6\u4E66\uFF0C\u58A8\u8FF9\u8FD8\u672A\u5E72\u900F\u3002\u300C\u7C73\u83C8\uFF0C\u6211\u7B54\u5E94\u4F60\u4F1A\u56DE\u53BB\u3002\u300D",
  "\u6CA1\u5BC4\u51FA\u7684\u5BB6\u4E66"
);
mark(
  "trunk",
  3,
  29,
  "\u79C1\u4EBA\u7269\u7BB1",
  "\u6253\u5F00\u7BB1\u76D6",
  "25,938 35,919 49,913 111,932 121,949 118,977 96,999 26,977",
  "\u4E00\u4EF6\u8865\u8FC7\u4E09\u6B21\u7684\u65E7\u5236\u670D\u3002\u8863\u9886\u4E0B\u7EE3\u7740\u5B88\u6865\u4EBA\u7684\u8A93\u8BCD\u3002",
  "\u892A\u8272\u7684\u6E21\u53E3\u81C2\u7AE0"
);
mark(
  "garden",
  24,
  28,
  "\u6708\u6CC9",
  "\u8046\u542C\u6C34\u58F0",
  "671,839 709,812 735,806 731,777 749,762 749,732 769,710 789,727 788,760 806,778 806,806 853,824 867,858 857,899 832,901 799,919 742,923 697,905 679,903",
  "\u6C34\u91CC\u6620\u51FA\u7684\u949F\u697C\u4ECD\u5B8C\u597D\u65E0\u635F\u3002\u4F60\u542C\u89C1\u6D41\u6C34\u66FF\u6BCF\u4E2A\u5F52\u6765\u7684\u4EBA\u62A5\u51FA\u4E86\u540D\u5B57\u3002"
);
mark(
  "tomb",
  37,
  26,
  "\u6572\u949F\u4EBA\u7684\u77F3\u68FA",
  "\u9ED8\u8BFB\u5893\u5FD7",
  "1080,848 1091,819 1106,812 1198,819 1208,848 1205,890 1086,889",
  "\u300C\u5B88\u591C\u81F3\u9ECE\u660E\uFF0C\u5B88\u6865\u81F3\u5F52\u4EBA\u3002\u300D\u77F3\u68FA\u4E0A\u7684\u53CC\u624B\u4EA4\u53E0\uFF0C\u638C\u4E2D\u7559\u7740\u4E00\u679A\u6708\u7259\u5F62\u7684\u51F9\u75D5\u3002"
);
var landmark = (o) => o.fixed ? entries[o.id] : void 0;
var landmarks = Object.values(entries);
var polygons = Object.fromEntries(
  landmarks.map((l) => [
    l.id,
    l.points.split(" ").map((v) => v.split(",").map(Number))
  ])
);

// v:lib/scene.ts
var names = {
  prop: "\u9648\u8BBE",
  npc: "\u4EBA\u7269",
  chest: "\u5B9D\u7BB1",
  trap: "\u9677\u9631",
  story: "\u5267\u60C5",
  light: "\u706B\u5149"
};
function ensure(ok, msg) {
  if (!ok) throw Error(msg);
}
function createScene(map2) {
  const crypt = map2 === "crypt";
  const s = {
    map: map2,
    name: crypt ? "\u6C89\u949F\u5730\u7A96" : "\u4F59\u70EC\u6E21\u53E3",
    edition: 4,
    items: [],
    walls: [],
    hidden: crypt ? cells.filter((i) => sealed(pos(i))) : [],
    fog: crypt,
    sky: crypt ? "night" : "day",
    seen: []
  };
  function put2(id, kind2, x, y, name, text, secret = "", unlock = false) {
    const o = {
      id,
      kind: kind2,
      name,
      x,
      y,
      text,
      secret,
      dc: 12,
      damage: 3,
      unlock,
      used: false
    };
    s.items.push(o);
    return o;
  }
  if (!crypt) {
    const mila = put2(
      "forest-245",
      "npc",
      9,
      23,
      "\u5B88\u6865\u4EBA\u4E4B\u5973 \xB7 \u7C73\u83C8",
      "\u7236\u4EB2\u6700\u540E\u4E00\u6B21\u5DE1\u591C\uFF0C\u5E26\u8D70\u4E86\u90A3\u679A\u94DC\u94C3\u3002\u4F60\u4EEC\u80FD\u5E2E\u6211\u627E\u627E\u5417\uFF1F\u897F\u5CB8\u6865\u5934\u7684\u7BB1\u5B50\u91CC\u6709\u4ED6\u7684\u624B\u8BB0\u3002",
      "\u5411\u73A9\u5BB6\u6697\u793A\u5730\u7A96\u5165\u53E3\u85CF\u5728\u4E1C\u5CB8\u3002"
    );
    mila.need = "\u523B\u6709\u6708\u7EB9\u7684\u94DC\u94C3";
    mila.reply = "\u8FD9\u662F\u7236\u4EB2\u7684\u94C3\u2026\u2026\u4F60\u542C\uFF0C\u6865\u4E0B\u7684\u949F\u58F0\u505C\u4E86\u3002\u7C73\u83C8\u628A\u94DC\u94C3\u7CFB\u56DE\u6865\u680F\u3002\u6E21\u53E3\u7684\u7B2C\u4E00\u8258\u8239\u7EC8\u4E8E\u9760\u4E86\u5CB8\u3002";
    put2(
      "forest-181",
      "story",
      24,
      15,
      "\u6865\u5FC3\u7684\u56DE\u58F0",
      "\u811A\u4E0B\u54CD\u4E86\u4E09\u58F0\u949F\u3002\u65E5\u8F6E\u949F\u5EAD\u4E1C\u4FA7\uFF0C\u77F3\u95E8\u7F13\u7F13\u5F00\u542F\uFF0C\u9732\u51FA\u4E00\u6761\u901A\u5F80\u5730\u4E0B\u7684\u77F3\u9636\u3002",
      "\u6B64\u65F6\u53EF\u5E26\u9886\u5168\u961F\u8FDB\u5165\u6C89\u949F\u5730\u7A96\u3002"
    );
    put2(
      "forest-184",
      "trap",
      30,
      15,
      "\u9707\u54CD\u7B26\u6587",
      "\u5C18\u571F\u626C\u8D77\uFF0C\u811A\u4E0B\u7684\u7B26\u6587\u53D1\u51FA\u523A\u8033\u7684\u55E1\u9E23\u3002"
    );
  } else {
    put2(
      "crypt-149",
      "npc",
      9,
      14,
      "\u5931\u8E2A\u7684\u5B88\u6865\u4EBA",
      "\u5C0F\u5FC3\u7EA2\u6BEF\u5C3D\u5934\u7684\u94ED\u6587\u3002\u6CBF\u957F\u5ECA\u5411\u4E1C\u8D70\u5230\u7F57\u76D8\u4E2D\u592E\uFF0C\u4E1C\u5317\u65B9\u7684\u5B9D\u5E93\u5C31\u4F1A\u5F00\u542F\u3002",
      "\u4ED6\u6709\u610F\u907F\u8C08\u81EA\u5DF1\u4E3A\u4F55\u6765\u5230\u8FD9\u91CC\u3002"
    );
    put2(
      "crypt-179",
      "story",
      24,
      14,
      "\u6C89\u949F\u82CF\u9192",
      "\u7F57\u76D8\u5F00\u59CB\u65CB\u8F6C\uFF0C\u4E1C\u5317\u65B9\u7684\u5899\u58C1\u6C89\u5165\u5730\u4E0B\uFF0C\u7A7A\u6C14\u4E2D\u98D8\u51FA\u4E00\u7F15\u677E\u9999\u3002",
      "\u8E0F\u4E0A\u7F57\u76D8\u540E\u5F00\u542F\u5B9D\u5E93\u3002",
      true
    );
    put2(
      "crypt-176",
      "trap",
      13,
      15,
      "\u788E\u88C2\u7684\u94ED\u6587",
      "\u77F3\u7F1D\u91CC\u8FF8\u51FA\u4E00\u9635\u51B0\u51B7\u7684\u84DD\u5149\u3002"
    );
  }
  for (const l of landmarks.filter((t) => t.map === map2)) {
    const o = put2(l.id, l.kind, l.x, l.y, l.name, l.text);
    o.fixed = true;
    o.reward = l.reward;
    o.art = l.art;
  }
  return s;
}
function expand(old, pieces) {
  if (old.edition === 4 || old.lit) return;
  const s = createScene(old.map), crypt = s.map === "crypt";
  s.name = old.name;
  s.sky = old.sky;
  s.fog = old.fog;
  const oldWall = (x, y) => crypt && (x === 0 || x === 23 || y === 0 || y === 15 || (x === 6 || x === 17) && (y < 6 || y > 9) || (y === 4 || y === 11) && (x < 5 || x > 18) || (x === 8 || x === 15) && (y === 5 || y === 10));
  const oldSeal = (x, y) => crypt && x >= 18 && x <= 22 && y >= 1 && y <= 5;
  const larger = (arr, skip) => arr.flatMap((i) => {
    const x = i % 24, y = Math.floor(i / 24);
    if (skip?.(x, y)) return [];
    const n = idx({ x: x * 2, y: y * 2 });
    return [n, n + 1, n + W, n + W + 1];
  });
  const blocked = new Set(s.items.map(idx));
  s.walls = larger(old.walls, oldWall).filter(
    (i) => !blocked.has(i) && isFloor(s.map, pos(i))
  );
  if (!old.hidden.some((i) => oldSeal(i % 24, Math.floor(i / 24))))
    s.hidden = [];
  s.hidden = [.../* @__PURE__ */ new Set([...s.hidden, ...larger(old.hidden, oldSeal)])];
  s.seen = larger(old.seen);
  const reserved = new Set(s.items.map(idx));
  function place(p) {
    const goal = { x: p.x * 2 + 1, y: p.y * 2 + 1 };
    const n = cells.filter((i) => !reserved.has(i) && pass(s, pos(i))).sort((a, b) => dist(pos(a), goal) - dist(pos(b), goal))[0];
    if (n === void 0) throw Error("\u65E7\u5730\u56FE\u6CA1\u6709\u53EF\u7528\u4F4D\u7F6E");
    reserved.add(n);
    Object.assign(p, pos(n));
    delete p.trail;
  }
  for (const o of old.items) {
    const v = s.items.find((t) => t.id === o.id);
    if (v) {
      const custom = !o.id.startsWith("decor-") || o.secret || o.unlock || o.text !== art[o.art || ""]?.text || o.name !== art[o.art || ""]?.label || o.reward !== art[o.art || ""]?.reward;
      if (custom && o.kind === v.kind) {
        const { x, y, fixed } = v;
        Object.assign(v, o, { x, y, fixed });
        if (!o.secret && o.kind === "light" && [
          "\u58C1\u706F",
          "\u6CB9\u706F",
          "\u79D8\u5BA4\u706B\u76C6",
          "\u6708\u706B",
          "\u53E4\u8001\u7684\u706B\u76C6",
          "\u77F3\u9636\u706B\u76C6"
        ].includes(o.name))
          v.name = landmark(v)?.name || o.name;
      }
      v.used = o.used;
      v.bright = o.bright;
    } else if (!o.id.startsWith("decor-") || o.secret || o.unlock || o.name !== art[o.art || ""]?.label || o.text !== art[o.art || ""]?.text || o.reward !== art[o.art || ""]?.reward) {
      const copy = { ...o };
      place(copy);
      s.items.push(copy);
    }
  }
  for (const p of pieces) place(p);
  Object.assign(old, s, { undo: [] });
}
function upgrade(g) {
  if (!g.scene)
    g.scene = { ...createScene("forest"), edition: void 0, items: [] };
  if (g.scene.edition !== 4 && !g.scene.lit) {
    expand(g.scene, g.units);
    delete g.mark;
  }
  if (g.vault)
    expand(g.vault.scene, [
      ...g.vault.enemies,
      ...Object.values(g.vault.spots)
    ]);
  g.loot ??= [];
  return g;
}
function pass(s, p) {
  return valid(p) && isFloor(s.map, p) && !s.walls.includes(idx(p)) && !s.hidden.includes(idx(p));
}
var solid = (s, p) => s.items.some(
  (o) => idx(o) === idx(p) && ["npc", "chest", "light", "prop"].includes(o.kind)
);
function spawnSpot(s, occupied, preferred) {
  const choices = preferred ? [preferred] : [];
  choices.push(...arrivals[s.map]);
  const start = arrivals[s.map][0];
  const nearby = cells.map(pos).filter((p) => dist(p, start) <= 35).sort((a, b) => dist(a, start) - dist(b, start));
  choices.push(...nearby);
  return [...choices, ...cells.map(pos)].find(
    (p) => pass(s, p) && !s.items.some((o) => idx(o) === idx(p) && (!o.used || solid(s, p))) && !occupied.some((t) => !dist(p, t))
  );
}
function clearLine(s, a, b) {
  const n = dist(a, b) / 5;
  for (let i = 1; i < n; i++) {
    const j = idx({
      x: Math.round(a.x + (b.x - a.x) * i / n),
      y: Math.round(a.y + (b.y - a.y) * i / n)
    });
    if (s.items.some((o) => o.device === "wall" && idx(o) === j) || blocksView(s.map, j) || s.walls.includes(j) || s.hidden.includes(j))
      return false;
  }
  return true;
}
function vision(g) {
  const s = g.scene;
  const eyes = g.units.filter((t) => t.k < 4 && t.hp);
  const radius = s.sky === "day" ? 6 : s.sky === "rain" ? 5 : 4;
  const lights = s.items.filter(
    (o) => o.kind === "light" && !o.extinguished && !s.hidden.includes(idx(o))
  );
  const moving = [...eyes.filter((a) => (a.torch || 0) > (g.world?.tick || 0)), ...(s.zones || []).filter((z) => z.kind === "fire")];
  return cells.filter((i) => {
    if (s.hidden.includes(i)) return false;
    if (!s.fog) return true;
    const p = pos(i);
    return eyes.some((a) => {
      const d = dist(a, p) / 5;
      return (d <= radius || d <= 9 && moving.some((l) => dist(l, p) <= 40 && clearLine(s, l, p)) || d <= radius + 3 && lights.some(
        (l) => dist(l, p) <= (l.bright ? 20 : 10) && clearLine(s, l, p)
      )) && clearLine(s, a, p);
    });
  });
}
function remember(g) {
  if (g.scene.fog)
    g.scene.seen = Array.from(/* @__PURE__ */ new Set([...g.scene.seen, ...vision(g)]));
}
function playerView(g, who = "") {
  const s = g.scene, lit = vision(g);
  const seen = s.seen.filter((i) => !s.hidden.includes(i));
  const allowed = /* @__PURE__ */ new Set([...lit, ...seen]);
  const units = g.units.filter((t) => !t.veiled && (t.k < 4 || lit.includes(idx(t)) || g.order.includes(t.id))).map(
    (t) => t.k >= 4 && t.trail?.some((i) => !lit.includes(i)) ? { ...t, trail: void 0 } : t
  );
  const scene = {
    edition: 4,
    map: s.map,
    name: s.name,
    sky: s.sky,
    fog: s.fog,
    lit,
    zones: (s.zones || []).filter((z) => lit.includes(idx(z)) && (z.kind !== "rope" || lit.includes(idx({ x: z.ex, y: z.ey })))),
    seen,
    walls: s.walls.filter((i) => allowed.has(i)),
    hidden: cells.filter((i) => !allowed.has(i)),
    items: s.items.filter(
      (o) => lit.includes(idx(o)) && !o.concealed && (o.revealed || !(["trap", "story"].includes(o.kind) && !o.used))
    ).map((o) => ({
      ...o,
      reward: void 0,
      secret: "",
      need: "",
      reply: "",
      text: o.used ? o.text : "",
      damage: 0,
      dc: 0,
      unlock: false
    }))
  };
  const { vault, ...base } = g;
  return publicBags({ ...base, scene, units }, who, lit);
}
function travel(g) {
  const old = g.scene, crypt = old.map === "forest";
  const next = g.vault || {
    scene: createScene(crypt ? "crypt" : "forest"),
    enemies: crypt ? [
      unit(4, 27, 15, "keeper", "DM", "\u5B88\u949F\u7CBE\u602A"),
      unit(5, 31, 14, "hound", "DM", "\u5893\u56ED\u72AC")
    ] : [unit(4, 28, 14, "g"), unit(5, 32, 16, "w")],
    spots: {}
  };
  const party = g.units.filter((t) => t.k < 4);
  ensure(party.length + next.enemies.length <= 18, "\u76EE\u7684\u5730\u5355\u4F4D\u5DF2\u6EE1");
  const spots = Object.fromEntries(
    party.map((t) => [t.id, { x: t.x, y: t.y }])
  );
  g.vault = { scene: old, enemies: g.units.filter((t) => t.k >= 4), spots };
  g.scene = next.scene;
  const arrived = [...next.enemies];
  for (const hero of party) {
    const p = spawnSpot(g.scene, arrived, next.spots[hero.id]);
    ensure(p, "\u76EE\u7684\u5730\u6CA1\u6709\u8DB3\u591F\u7684\u843D\u811A\u70B9");
    arrived.push({ ...hero, ...p, trail: void 0 });
  }
  g.units = [...arrived.slice(next.enemies.length), ...next.enemies];
  g.turn++;
  delete g.mark;
  note(g, "system", "\u5168\u961F\u8FDB\u5165\u300C" + g.scene.name + "\u300D");
}
function rememberEdit(s) {
  const { undo, seen, lit, zones: zones2, ...data } = s;
  s.undo = [...(undo || []).slice(-6), JSON.stringify(data)];
}
var trim = (v, n) => typeof v === "string" ? v.trim().slice(0, n) : "";
function edit(g, c) {
  const s = g.scene;
  ensure(!g.round || c.op === "sky", "\u8BF7\u5728\u63A2\u7D22\u9636\u6BB5\u7F16\u8F91\u573A\u666F");
  if (c.op === "travel") return travel(g);
  if (c.op === "undo") {
    const last = s.undo?.pop();
    ensure(last, "\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u7F16\u8F91");
    const prev = JSON.parse(last);
    ensure(
      !g.units.some((t) => !pass(prev, t) || solid(prev, t)),
      "\u8BF7\u5148\u79FB\u5F00\u5360\u7528\u8BE5\u4F4D\u7F6E\u7684\u89D2\u8272"
    );
    Object.assign(s, prev);
    return;
  }
  if (!g.round) rememberEdit(s);
  if (c.op === "sky") {
    ensure(["day", "night", "rain"].includes(c.text || ""), "\u8BF7\u9009\u62E9\u5149\u7167");
    s.sky = c.text;
    return;
  }
  if (c.op === "fog") {
    s.fog = !!c.value;
    s.seen = [];
    return;
  }
  if (c.op === "rename") {
    const name2 = trim(c.name, 16);
    ensure(name2, "\u8BF7\u8F93\u5165\u5730\u56FE\u540D");
    s.name = name2;
    return;
  }
  if (c.op === "brush") {
    const from = { x: c.x, y: c.y }, to = { x: c.x2, y: c.y2 };
    ensure(
      valid(from) && valid(to) && ["wall", "hide", "reveal", "erase"].includes(c.text || ""),
      "\u8BF7\u9009\u62E9\u5730\u56FE\u533A\u57DF"
    );
    const brush = c.text;
    const rect = cells.filter((i) => {
      const { x, y } = pos(i);
      return (x - from.x) * (x - to.x) <= 0 && (y - from.y) * (y - to.y) <= 0;
    });
    if (brush === "wall" || brush === "hide")
      ensure(!g.units.some((t) => rect.includes(idx(t))), "\u8BF7\u907F\u5F00\u5DF2\u6709\u89D2\u8272");
    if (brush === "wall")
      ensure(!s.items.some((o2) => rect.includes(idx(o2))), "\u8BF7\u907F\u5F00\u5DF2\u6709\u573A\u666F\u7269\u4EF6");
    if (brush === "wall") s.walls = Array.from(/* @__PURE__ */ new Set([...s.walls, ...rect]));
    if (brush === "erase") s.walls = s.walls.filter((i) => !rect.includes(i));
    if (brush === "hide")
      s.hidden = Array.from(/* @__PURE__ */ new Set([...s.hidden, ...rect]));
    if (brush === "reveal")
      s.hidden = s.hidden.filter((i) => !rect.includes(i));
    return;
  }
  const existing = s.items.find((o2) => o2.id === c.target);
  if (c.op === "relocate") {
    ensure(existing, "\u627E\u4E0D\u5230\u7269\u4EF6");
    ensure(!existing.fixed, "\u5E95\u56FE\u4E92\u52A8\u70B9\u7684\u4F4D\u7F6E\u56FA\u5B9A\uFF0C\u53EF\u7F16\u8F91\u5185\u5BB9");
    const p = { x: c.x, y: c.y };
    ensure(
      valid(p) && isFloor(s.map, p) && !s.walls.includes(idx(p)) && !s.items.some((o2) => o2 !== existing && idx(o2) === idx(p)) && !g.units.some((t) => idx(t) === idx(p)),
      "\u8BF7\u9009\u62E9\u672A\u88AB\u5360\u7528\u7684\u5730\u9762"
    );
    Object.assign(existing, p);
    return;
  }
  if (c.op === "deleteItem" || c.op === "rearm") {
    ensure(existing, "\u627E\u4E0D\u5230\u7269\u4EF6");
    if (c.op === "deleteItem") s.items = s.items.filter((o2) => o2 !== existing);
    else {
      delete existing.integrity;
      existing.used = false;
      existing.bright = false;
    }
    return;
  }
  const o = c.item;
  ensure(
    o && Object.hasOwn(names, o.kind) && typeof o.kind === "string" && valid(o),
    "\u7269\u4EF6\u683C\u5F0F\u9519\u8BEF"
  );
  ensure(!c.target || existing, "\u7269\u4EF6\u5DF2\u7ECF\u79FB\u9664");
  ensure(existing || s.items.length < 64, "\u6BCF\u5F20\u5730\u56FE\u6700\u591A\u653E\u7F6E 64 \u4E2A\u7269\u4EF6");
  ensure(
    !s.walls.includes(idx(o)) && (existing?.fixed ? idx(o) === idx(existing) && o.kind === existing.kind : isFloor(s.map, o)) && !s.items.some((t) => t !== existing && idx(t) === idx(o)) && !g.units.some((t) => idx(t) === idx(o)),
    "\u8BF7\u9009\u62E9\u672A\u5360\u7528\u7684\u5730\u9762"
  );
  const name = trim(o.name, 18), text = trim(o.text, 360);
  ensure(name && (text || o.kind === "light"), "\u8BF7\u586B\u5199\u540D\u79F0\u548C\u5185\u5BB9");
  ensure(
    Number.isInteger(o.damage) && o.damage >= 0 && o.damage <= 30 && Number.isInteger(o.dc) && o.dc >= 1 && o.dc <= 30,
    "\u8BF7\u68C0\u67E5\u9677\u9631\u6570\u503C"
  );
  const need2 = trim(o.need, 48), reply = trim(o.reply, 260);
  ensure(!!need2 === !!reply, "\u7269\u54C1\u5173\u952E\u8BCD\u548C\u540E\u7EED\u5BF9\u767D\u9700\u8981\u4E00\u8D77\u586B\u5199");
  const data = {
    need: need2,
    reply,
    x: o.x,
    y: o.y,
    name,
    text,
    kind: o.kind,
    device: o.kind === "prop" && ["wall", "cord"].includes(o.device) ? o.device : o.kind === "trap" && o.device === "rune" ? "rune" : void 0,
    revealed: o.kind === "trap" && o.device === "rune" || existing?.revealed,
    locked: o.kind === "chest" && !!o.locked,
    art: existing?.fixed ? existing.art : artOf({ ...o, id: existing?.id || "" }),
    reward: o.kind === "prop" ? trim(o.reward, 64) : void 0,
    bright: existing?.bright || false,
    secret: trim(o.secret, 240),
    dc: o.dc,
    damage: o.damage,
    unlock: !!o.unlock,
    used: existing?.used || false,
    id: existing?.id || crypto.randomUUID()
  };
  if (existing) Object.assign(existing, data);
  else s.items.push(data);
}
var melody = [
  { id: "tower", name: "\u6E21\u53E3 \xB7 \u65E5\u8F6E\u949F\u5EAD", pitch: 392, word: "\u542F\u822A" },
  { id: "chapel", name: "\u5730\u7A96 \xB7 \u6708\u949F\u793C\u62DC\u5802", pitch: 494, word: "\u5B88\u671B" },
  { id: "bells", name: "\u5730\u7A96 \xB7 \u516D\u949F\u56DE\u5ECA", pitch: 587, word: "\u5F52\u6765" }
];
function hear(g, o) {
  const sound = melody.find((t) => t.id === o.id);
  if (!o.fixed || !sound || g.echoes?.includes(o.id)) return "";
  const heard = g.echoes ??= [];
  heard.push(o.id);
  if (heard.length < melody.length)
    return " \u4F60\u8BB0\u4E0B\u4E86\u300C" + sound.word + "\u300D\u7684\u97F3\u8C03\u3002\u5F52\u822A\u66F2 " + heard.length + " / 3\uFF0C\u53EF\u5728\u884C\u56CA\u4E2D\u67E5\u770B\u3002";
  g.loot.push("\u5F52\u822A\u66F2 \xB7 \u4E00\u5F20\u7528\u4E09\u79CD\u58A8\u8272\u8BB0\u4E0B\u7684\u4E50\u8C31");
  g.loot = g.loot.slice(-80);
  return " \u4E09\u58F0\u949F\u97F3\u8FDE\u6210\u4E86\u5F52\u822A\u66F2\u3002\u8FDC\u5904\u6709\u4EBA\u548C\u7740\u65CB\u5F8B\u6447\u8D77\u8239\u6868\u3002\u961F\u4F0D\u83B7\u5F97\u4E86\u300C\u5F52\u822A\u66F2\u300D\u4E50\u8C31\u3002";
}
function interact(g, u, id) {
  const s = g.scene, o = s.items.find((t) => t.id === id);
  ensure(u.k < 4 && !g.round, "\u8BF7\u9009\u62E9\u5192\u9669\u8005\uFF0C\u5728\u63A2\u7D22\u9636\u6BB5\u4E92\u52A8");
  ensure(
    o && !o.concealed && vision(g).includes(idx(o)) && ["npc", "chest", "light", "prop"].includes(o.kind),
    "\u65E0\u6CD5\u4E92\u52A8"
  );
  ensure(!o.device, "\u8BF7\u7784\u51C6\u673A\u5173\u4F7F\u7528\u653B\u51FB\u6216\u6CD5\u672F");
  ensure(dist(u, o) <= 5, "\u8BF7\u5148\u79FB\u52A8\u5230\u76F8\u90BB\u4E00\u683C");
  ensure(!o.used || o.kind !== "chest", "\u5B9D\u7BB1\u5DF2\u7ECF\u6253\u5F00");
  ensure(!o.locked, "\u5B9D\u7BB1\u4E0A\u9501\u4E86\uFF0C\u53EF\u7528\u76D7\u8D3C\u5DE5\u5177\u3001\u7834\u574F\u6216\u58F0\u660E\u5176\u4ED6\u884C\u52A8");
  if (o.kind === "light") {
    o.extinguished = false;
    o.bright = !o.bright;
    note(
      g,
      "story",
      u.name + (o.bright ? " \u6DFB\u4E86\u51E0\u6839\u67F4\uFF0C\u706B\u5149\u7167\u4EAE\u4E86\u66F4\u8FDC\u7684\u89D2\u843D\u3002" : " \u62E8\u6563\u4E86\u67F4\u706B\uFF0C\u706B\u5149\u6E10\u6E10\u67D4\u548C\u4E0B\u6765\u3002"),
      o.name
    );
  } else if (o.kind === "prop") {
    const reward = !o.used && o.reward;
    if (reward) {
      g.loot.push(reward);
      g.loot = g.loot.slice(-80);
    }
    note(
      g,
      "story",
      o.text + (reward ? " \u961F\u4F0D\u83B7\u5F97\u300C" + reward + "\u300D\u3002" : "") + hear(g, o),
      u.name + " \xB7 " + o.name
    );
  } else if (o.kind === "chest") {
    openChest(g, u, o.id);
    g.loot.push(o.text);
    g.loot = g.loot.slice(-80);
    note(g, "story", u.name + " \u6253\u5F00\u300C" + o.name + "\u300D\uFF0C\u5168\u961F\u83B7\u5F97 " + o.text);
  } else
    note(
      g,
      "story",
      o.need && o.reply && g.loot.some((l) => l.includes(o.need)) ? o.reply : o.text,
      o.name
    );
  o.used = true;
  s.undo = [];
  if (o.unlock) s.hidden = [];
}
function step(g, u, p) {
  if (u.k >= 4) return false;
  const s = g.scene;
  const o = s.items.find(
    (o2) => !o2.used && ["trap", "story"].includes(o2.kind) && (idx(o2) === idx(p) || o2.id === "forest-181" && o2.x === 24 && o2.y === 15 && p.x === 24 && p.y >= 13 && p.y <= 16 || o2.id === "crypt-179" && o2.x === 24 && o2.y === 14 && dist(o2, p) <= 5)
  );
  if (!o) return false;
  if (o.device === "rune" && quiet(g, o)) {
    note(g, "combat", o.name + " \xB7 \u5492\u6587\u88AB\u6C89\u9ED8\u538B\u5236\uFF0C\u673A\u5173\u672A\u89E6\u53D1");
    return false;
  }
  o.used = true;
  s.undo = [];
  if (o.unlock) s.hidden = [];
  if (o.kind === "story") note(g, "story", o.text, o.name);
  else {
    const r = checkDice(u, u.dodge ? 1 : 0).value, d = saveBonus(u, 1, profile(u).stats), pass3 = !has(g, u, "\u9EBB\u75F9") && r + d >= o.dc;
    if (!pass3) hurt(g, u, o.damage);
    note(
      g,
      "combat",
      o.text + " " + u.name + " \u654F\u6377\u8C41\u514D " + (r + d) + " / DC " + o.dc + (pass3 ? "\uFF0C\u6210\u529F\u907F\u5F00\u3002" : "\uFF0C\u53D7\u5230 " + o.damage + " \u70B9\u4F24\u5BB3\u3002"),
      o.name
    );
  }
  return true;
}

// v:lib/explore.ts
function breakable(o) {
  return ["prop", "chest", "light", "trap"].includes(o.kind) && !(o.kind === "trap" && o.used);
}
function scenery(g, p, type, amount) {
  if (type === "\u706B\u7130") lightOil(g, p);
  const o = g.scene.items.find((o2) => idx(o2) === idx(p) && breakable(o2));
  if (!o) return false;
  const cord = o.device === "cord", wall = o.device === "wall";
  if (o.concealed) {
    delete o.concealed;
    o.revealed = true;
  }
  g.scene.undo = [];
  const weak = wall && ["\u949D\u51FB", "\u529B\u573A", "\u96F7\u9E23"].includes(type) || cord && ["\u706B\u7130", "\u6325\u780D"].includes(type);
  const n = weak ? amount * 2 : wall && type === "\u7A7F\u523A" ? Math.floor(amount / 2) : amount;
  o.integrity = Math.max(0, (o.integrity ?? (wall ? 12 : cord ? 2 : 6)) - n);
  note(g, "combat", o.name + " \xB7 " + type + (weak ? "\u5F31\u70B9 \xD72" : "") + " \xB7 " + n + " \u4F24\u5BB3 \xB7 \u8010\u4E45 " + o.integrity);
  if (o.integrity) return true;
  if (o.kind === "chest") {
    o.locked = false;
    if (!o.name.startsWith("\u7834\u635F\u7684")) o.name = "\u7834\u635F\u7684" + o.name;
    return true;
  }
  if (o.kind === "trap") {
    o.used = o.revealed = true;
    return true;
  }
  g.scene.items = g.scene.items.filter((t) => t !== o);
  if (o.unlock) g.scene.hidden = [];
  if (cord) {
    const drop = { x: p.x, y: p.y + 1 };
    note(g, "combat", "\u60AC\u7D22\u65AD\u88C2 \xB7 \u5DE8\u77F3\u5760\u5411\u5357\u4FA7\u4E00\u683C");
    for (const t of g.units) if (targetable(t) && !dist(t, drop)) {
      const n2 = roll2(6) + roll2(6);
      const hit = mitigate(g, t, saving(g, t, 1, o.dc || 12, "\u8EB2\u907F\u843D\u77F3") ? Math.floor(n2 / 2) : n2, "\u949D\u51FB");
      hurt(g, t, hit);
      note(g, "combat", t.name + " \u53D7\u5230 " + hit + " \u70B9\u843D\u77F3\u4F24\u5BB3");
    }
    if (valid(drop)) flash(g, [idx(p), idx(drop)], "\u843D\u77F3", "fire", p, drop, "\u843D\u77F3");
  } else note(g, "combat", o.name + " \u88AB\u51FB\u788E" + (wall ? " \xB7 \u9053\u8DEF\u5DF2\u6253\u5F00" : ""));
  return true;
}
function falling(g, u, cells2) {
  return g.units.filter((t) => sameSide(u, t) && targetable(t) && g.scene.items.some((i) => i.device === "cord" && cells2.includes(idx(i)) && idx(t) === idx(i) + 48));
}
function shoot(g, u, c) {
  const kind2 = c.op, k = attackInfo(u, kind2);
  const target = c.target ? g.units.find((t2) => t2.id === c.target) : void 0;
  const p = c.x == null && target ? { x: target.x, y: target.y } : { x: c.x, y: c.y };
  requireThat(valid(p) && !g.scene.hidden.includes(idx(p)) && clearLine(g.scene, u, p), "\u5C04\u7EBF\u53D7\u963B\u6216\u4F4D\u7F6E\u65E0\u6548");
  const t = g.units.find((t2) => !dist(t2, p) && targetable(t2));
  if (c.target) requireThat(t === target && !!target, "\u76EE\u6807\u4F4D\u7F6E\u5DF2\u6539\u53D8");
  requireThat(t !== u, "\u8BF7\u7784\u51C6\u5176\u4ED6\u683C\u5B50");
  requireThat(!t || !g.round || g.order.includes(t.id), "\u76EE\u6807\u672A\u52A0\u5165\u5148\u653B");
  requireThat(dist(u, p) <= (k.range === 80 ? 320 : k.range === 150 ? 600 : k.range), "\u76EE\u6807\u8D85\u51FA\u653B\u51FB\u8303\u56F4");
  if (t && sameSide(u, t)) requireThat(c.confirm === t.id, "\u8BF7\u786E\u8BA4\u653B\u51FB\u53CB\u65B9");
  if (!t) for (const friend of falling(g, u, [idx(p)])) requireThat(c.confirm === friend.id, "\u843D\u77F3\u53EF\u80FD\u6CE2\u53CA\u53CB\u65B9\uFF0C\u8BF7\u786E\u8BA4");
  if (["\u706B\u7130\u7BAD", "\u9B54\u80FD\u7206"].includes(k.attack)) requireThat(!cannotCast(g, u), cannotCast(g, u));
  if (kind2 === "off") requireThat(canOff(g, u), "\u9700\u8981\u672C\u56DE\u5408\u7528\u8F7B\u578B\u4E3B\u624B\u653B\u51FB\u5E76\u4FDD\u7559\u9644\u8D60\u52A8\u4F5C");
  else requireThat(!g.round || g.action, "\u672C\u56DE\u5408\u52A8\u4F5C\u5DF2\u7528");
  if (!g.round) {
    advance(g, 1);
    delete g.sneak;
  } else if (kind2 === "off") {
    g.bonus = false;
    delete u.combo;
  } else {
    g.action = false;
    if (kind2 === "attack" && light(worn(u, "\u4E3B\u624B"))) u.combo = g.turn;
  }
  consume(g, u, k.attack);
  if (["\u706B\u7130\u7BAD", "\u9B54\u80FD\u7206"].includes(k.attack)) pulse(g, u, 4);
  delete u.veiled;
  if (t) {
    strike(g, u, t, kind2);
    if (k.attack === "\u706B\u7130\u7BAD" && g.fx?.label !== "\u672A\u547D\u4E2D" && !g.pending) lightOil(g, p);
    return;
  }
  const o = g.scene.items.find((i) => idx(i) === idx(p) && breakable(i));
  const type = typeOf(k.attack);
  const ac2 = o?.device === "cord" ? 11 : o?.device === "wall" ? 10 : 10;
  const r = checkDice(u, armorIssue(u) || has(g, u, "\u4E2D\u6BD2") || has(g, u, "\u5931\u660E") || has(g, u, "\u5012\u5730") || dist(u, p) > k.range ? -1 : 0).value;
  const hit = r === 20 || r !== 1 && r + k.hit >= ac2;
  const label = o ? hit ? "\u547D\u4E2D" : "\u672A\u547D\u4E2D" : "\u6253\u7A7A";
  flash(g, [idx(p)], label, o && hit ? "fire" : "miss", u, p, k.attack);
  note(g, "combat", k.attack + " \u2192 " + (o?.name || "\u7A7A\u5730") + " \xB7 " + (o ? r + k.hit + " / AC " + ac2 + " \xB7 " : "") + label, u.name);
  if (hit || !o) {
    let n = k.plus;
    if (k.die) for (let i = 0; i < (["\u5DE8\u9524", "\u5DE8\u5251"].includes(k.attack) ? 2 : 1) * (r === 20 ? 2 : 1); i++) n += roll2(k.die);
    scenery(g, p, type, Math.max(0, n));
  }
}

// v:lib/spells.ts
var spells = [
  { name: "\u6C89\u9ED8\u672F", base: 2, range: 120, shape: "\u5706\u5F62", focus: true, desc: "\u534A\u5F84 20 \u5C3A\uFF0C\u538B\u5236\u58F0\u63A7\u7B26\u6587\uFF0C\u963B\u6B62\u8A00\u8BED\u65BD\u6CD5\uFF0C\u514D\u75AB\u96F7\u9E23\u3002\u81F3\u591A 100 \u8F6E" },
  {
    name: "\u9B54\u6CD5\u98DE\u5F39",
    base: 1,
    range: 120,
    shape: "\u5355\u4F53",
    desc: "\u96C6\u4E2D 3 \u679A\u98DE\u5F39\uFF0C\u6BCF\u679A 1d4+1\uFF0C\u5347\u73AF\u591A 1 \u679A"
  },
  {
    name: "\u62A4\u76FE\u672F",
    base: 1,
    range: 0,
    shape: "\u53CD\u5E94",
    desc: "\u80FD\u6321\u4F4F\u547D\u4E2D\u65F6\u8BE2\u95EE\uFF0CAC +5\uFF0C\u514D\u75AB\u9B54\u6CD5\u98DE\u5F39"
  },
  {
    name: "\u71C3\u70E7\u4E4B\u624B",
    base: 1,
    range: 15,
    shape: "\u9525\u5F62",
    desc: "3d6 \u706B\u7130\uFF0C\u5347\u73AF +1d6\uFF0C\u654F\u6377\u6210\u529F\u51CF\u534A"
  },
  {
    name: "\u7C89\u788E\u97F3\u6CE2",
    base: 2,
    range: 60,
    shape: "\u5706\u5F62",
    desc: "\u534A\u5F84 10 \u5C3A\uFF0C3d8 \u96F7\u9E23\uFF0C\u4F53\u8D28\u6210\u529F\u51CF\u534A"
  },
  {
    name: "\u6CBB\u6108\u771F\u8A00",
    base: 1,
    range: 60,
    shape: "\u5355\u4F53",
    bonus: true,
    desc: "\u6062\u590D 1d4 + \u65BD\u6CD5\u8C03\u6574\u503C\uFF0C\u5347\u73AF +1d4"
  },
  {
    name: "\u7597\u4F24\u672F",
    base: 1,
    range: 5,
    shape: "\u5355\u4F53",
    desc: "\u6062\u590D 1d8 + \u65BD\u6CD5\u8C03\u6574\u503C\uFF0C\u5347\u73AF +1d8"
  },
  {
    name: "\u8654\u8BDA\u62A4\u76FE",
    base: 1,
    range: 60,
    shape: "\u5355\u4F53",
    bonus: true,
    focus: true,
    desc: "AC +2\uFF0C\u6301\u7EED\u81F3\u591A 100 \u8F6E"
  },
  {
    name: "\u4EBA\u7C7B\u5B9A\u8EAB\u672F",
    base: 2,
    range: 60,
    shape: "\u5355\u4F53",
    focus: true,
    desc: "\u7C7B\u4EBA\u751F\u7269\u611F\u77E5\u5931\u8D25\u540E\u9EBB\u75F9\uFF0C\u56DE\u5408\u672B\u91CD\u8BD5\uFF0C\u81F3\u591A 10 \u8F6E"
  },
  {
    name: "\u5996\u706B",
    base: 1,
    range: 60,
    shape: "\u65B9\u5F62",
    focus: true,
    desc: "20 \u5C3A\u7ACB\u65B9\uFF0C\u654F\u6377\u5931\u8D25\u65F6\u88AB\u653B\u51FB\u6709\u4F18\u52BF\uFF0C\u81F3\u591A 10 \u8F6E"
  }
];
function library(u) {
  const book = spellbook(u, profile(u).stats), j = role(u), max = slots(u)[1] ? 2 : 1;
  const names3 = prepared(u);
  const extra = j === 1 ? ["\u9B54\u6CD5\u98DE\u5F39", "\u62A4\u76FE\u672F", "\u71C3\u70E7\u4E4B\u624B", "\u7C89\u788E\u97F3\u6CE2", "\u4EBA\u7C7B\u5B9A\u8EAB\u672F"] : j === 3 ? ["\u8654\u8BDA\u62A4\u76FE", "\u7597\u4F24\u672F", "\u6CBB\u6108\u771F\u8A00", "\u4EBA\u7C7B\u5B9A\u8EAB\u672F"] : j === 6 ? ["\u5996\u706B", "\u7597\u4F24\u672F", "\u6CBB\u6108\u771F\u8A00", "\u4EBA\u7C7B\u5B9A\u8EAB\u672F"] : j === 8 ? ["\u7597\u4F24\u672F", "\u8654\u8BDA\u62A4\u76FE"] : [];
  const list = spells.filter(
    (s) => book && s.base <= max && (names3.includes(s.name) || extra.includes(s.name) || s.name === "\u6C89\u9ED8\u672F" && [3, 5].includes(j))
  );
  if (u.card?.race === 8) {
    const i = u.card.dragon, line = i < 5;
    list.push({
      name: "\u9F99\u606F",
      base: 0,
      range: line ? 30 : 15,
      shape: line ? "\u76F4\u7EBF" : "\u9525\u5F62",
      desc: dragons[i] + " 2d6\uFF0C" + ([6, 8, 9].includes(i) ? "\u4F53\u8D28" : "\u654F\u6377") + "\u6210\u529F\u51CF\u534A\uFF0C\u77ED\u4F11\u6062\u590D"
    });
  }
  return list;
}
function prepare(g, u, c) {
  const book = spellbook(u, profile(u).stats);
  const list = c.spells;
  requireThat(
    !g.round && book?.ready && Array.isArray(list) && list.length <= book.ready && new Set(list).size === list.length,
    "\u8BF7\u5728\u63A2\u7D22\u65F6\u6309\u51C6\u5907\u4E0A\u9650\u8C03\u6574"
  );
  const can = [
    ...library(u).map((s) => s.name),
    ...book.book.split(" "),
    ...book.first.split(" ")
  ];
  requireThat(
    list.every(
      (n) => n && can.includes(n) && !book.granted.split(" ").includes(n)
    ),
    "\u65E0\u6CD5\u51C6\u5907\u6B64\u6CD5\u672F"
  );
  u.prepared = list.slice();
  note(g, "system", u.name + " \u66F4\u65B0\u51C6\u5907\u6CD5\u672F \xB7 " + prepared(u).join("\u3001"));
}
function isSupport(name) {
  return ["\u7597\u4F24\u672F", "\u6CBB\u6108\u771F\u8A00", "\u8654\u8BDA\u62A4\u76FE"].includes(name);
}
function rangePreview(g, u, s, p) {
  const ray = s.shape === "\u9525\u5F62" || s.shape === "\u76F4\u7EBF", one = s.shape === "\u5355\u4F53";
  const center = ray ? u : p, r = ray ? s.range / 5 : one ? 0 : s.name === "\u6C89\u9ED8\u672F" ? 4 : 2;
  const dx = p.x - u.x, dy = p.y - u.y, len = Math.hypot(dx, dy) || 1;
  const cells2 = [];
  let error = !valid(p) ? "\u8D85\u51FA\u5730\u56FE" : ray && !dist(u, p) ? "\u8BF7\u6307\u5B9A\u671D\u5411" : !ray && dist(u, p) > s.range ? "\u8D85\u51FA\u5C04\u7A0B" : !ray && (!pass(g.scene, p) || !clearLine(g.scene, u, p)) ? "\u89C6\u7EBF\u53D7\u963B" : "";
  for (let x = center.x - r; x <= center.x + r; x++)
    for (let y = center.y - r; y <= center.y + r; y++) {
      const at = { x, y };
      if (!valid(at) || !pass(g.scene, at) || !clearLine(g.scene, center, at))
        continue;
      const a = x - center.x, b = y - center.y;
      if (ray) {
        const forward = (a * dx + b * dy) / len, side = Math.abs(a * dy - b * dx) / len;
        if (forward <= 0 || forward > r + 0.49 || side > (s.shape === "\u76F4\u7EBF" ? 0.5 : forward / 2))
          continue;
      } else if (s.shape === "\u5706\u5F62" && Math.hypot(a, b) > r) continue;
      else if (s.shape === "\u65B9\u5F62" && (a === 2 || b === 2)) continue;
      cells2.push(idx(at));
    }
  const support = isSupport(s.name) || s.name === "\u6C89\u9ED8\u672F";
  const targets = g.units.filter(
    (t) => cells2.includes(idx(t)) && (!g.round || g.order.includes(t.id)) && targetable(t) && (!one || !t.veiled)
  );
  if (one && u.k < 4 && g.scene.fog && g.scene.lit && !g.scene.lit.includes(idx(p)))
    error ||= "\u76EE\u6807\u4E0D\u5728\u961F\u4F0D\u89C6\u91CE\u5185";
  if (one && !targets.length && g.round) error ||= "\u8BF7\u9009\u62E9\u89D2\u8272";
  if (one && !support && targets.some((t) => t.id === u.id))
    error ||= "\u8BF7\u9009\u62E9\u81EA\u8EAB\u4EE5\u5916\u7684\u76EE\u6807";
  if (s.name === "\u4EBA\u7C7B\u5B9A\u8EAB\u672F" && targets.some((t) => t.k === 5 || !t.hp))
    error ||= "\u8BF7\u9009\u62E9\u6E05\u9192\u7684\u7C7B\u4EBA\u751F\u7269";
  if (one && has(g, u, "\u5931\u660E") && s.range > 5) error ||= "\u5931\u660E\u4E2D\u770B\u4E0D\u89C1\u76EE\u6807";
  const friends = support ? [] : targets.filter((t) => sameSide(u, t));
  if (["\u7C89\u788E\u97F3\u6CE2", "\u71C3\u70E7\u4E4B\u624B", "\u9F99\u606F"].includes(s.name)) {
    for (const t of falling(g, u, cells2)) if (!friends.includes(t)) friends.push(t);
  }
  const assist = isSupport(s.name) && targets.find((t) => !sameSide(u, t));
  const caution = assist ? s.name === "\u8654\u8BDA\u62A4\u76FE" ? "\u4FDD\u62A4\u654C\u65B9" : "\u6CBB\u7597\u654C\u65B9" : !friends.length ? "" : !one ? "\u6CE2\u53CA\u53CB\u519B" : s.name === "\u4EBA\u7C7B\u5B9A\u8EAB\u672F" ? "\u5B9A\u8EAB\u53CB\u65B9" : "\u653B\u51FB\u53CB\u65B9";
  const confirm = assist ? assist.id : friends.map((t) => t.id).sort().join(",");
  return { cells: cells2, targets, error, friends, caution, confirm };
}
function costError(g, u, s, rank) {
  if (s.base && !prepared(u).includes(s.name)) return "\u5C1A\u672A\u51C6\u5907";
  if (s.base && cannotCast(g, u)) return cannotCast(g, u);
  if (!s.base && u.breathUsed) return "\u9700\u8981\u4F11\u606F";
  if (s.base && (![1, 2].includes(rank) || rank < s.base || !(rank === 1 ? u.slots : u.upper)))
    return "\u6CD5\u672F\u4F4D\u4E0D\u8DB3";
  if (g.round) {
    if (g.current !== u.id) return "\u7B49\u5F85\u56DE\u5408";
    if (s.bonus ? !g.bonus : !g.action)
      return s.bonus ? "\u9644\u8D60\u52A8\u4F5C\u5DF2\u7528" : "\u52A8\u4F5C\u5DF2\u7528";
    if (s.base && (g.bonusSpell || s.bonus && g.leveled))
      return "\u9644\u8D60\u65BD\u6CD5\u9650\u5236";
  }
  return "";
}
function cast(g, u, c) {
  const s = library(u).find((x) => x.name === c.text), rank = c.value;
  requireThat(
    s && s.shape !== "\u53CD\u5E94" && (s.base || rank === 0),
    "\u8BF7\u9009\u62E9\u53EF\u4E3B\u52A8\u65BD\u653E\u7684\u6CD5\u672F"
  );
  const cost2 = costError(g, u, s, rank);
  requireThat(!cost2, cost2);
  const p = { x: c.x, y: c.y };
  requireThat(valid(p), "\u8BF7\u9009\u62E9\u6709\u6548\u7684\u683C\u5B50");
  const { targets, cells: cells2, error, caution, confirm } = rangePreview(g, u, s, p);
  requireThat(!error, error);
  if (s.shape === "\u5355\u4F53")
    requireThat((c.target || "") === (targets[0]?.id || ""), "\u76EE\u6807\u5DF2\u7ECF\u79FB\u52A8\uFF0C\u8BF7\u91CD\u65B0\u9009\u53D6");
  if (confirm)
    requireThat(
      c.confirm === confirm,
      s.shape === "\u5355\u4F53" ? "\u8BF7\u786E\u8BA4" + caution : "\u53CB\u519B\u4F4D\u7F6E\u6709\u53D8\u5316\uFF0C\u8BF7\u518D\u6B21\u786E\u8BA4\u8303\u56F4"
    );
  if (g.round) {
    if (s.bonus) g.bonus = false;
    else g.action = false;
    if (s.base) {
      g.leveled = true;
      if (s.bonus) g.bonusSpell = true;
    }
  }
  if (!g.round) advance(g, 1);
  delete u.veiled;
  if (!s.base) u.breathUsed = true;
  else if (rank === 1) u.slots--;
  else u.upper = (u.upper ?? 0) - 1;
  const stats2 = profile(u).stats, book = spellbook(u, stats2), dc = s.base ? book.dc : 10 + mod2(stats2[2]);
  const name = s.name, t = targets[0], d = u.card?.dragon ?? 0;
  const dice2 = (n, sides) => Array.from({ length: n }, () => roll2(sides));
  note(
    g,
    "combat",
    (rank ? rank + " \u73AF \xB7 " : "") + name + " \u2192 " + (targets.map((x) => x.name).join("\u3001") || "\u7A7A\u5730") + (caution ? " \xB7 " + caution : ""),
    u.name
  );
  if (name === "\u6C89\u9ED8\u672F") {
    release(g, u);
    u.focus = { name, dc, targets: [], left: 100, x: p.x, y: p.y, map: g.scene.map };
    flash(g, cells2, name, "ice", u, p, name);
    return;
  }
  if (s.shape === "\u5355\u4F53" && !t) {
    flash(g, cells2, "\u843D\u7A7A", "miss", u, p, name);
    return note(g, "combat", name + " \u843D\u7A7A \xB7 \u5DF2\u6D88\u8017 " + rank + " \u73AF\u6CD5\u672F\u4F4D", u.name);
  }
  if (name === "\u9B54\u6CD5\u98DE\u5F39") {
    const die = roll2(4) + 1;
    note(g, "combat", rank + 2 + " \u679A \xD7 " + die + " \u529B\u573A", u.name);
    return impact(
      g,
      u,
      t,
      (rank + 2) * die,
      0,
      false,
      true,
      void 0,
      rank + 2
    );
  }
  if (name === "\u7597\u4F24\u672F" || name === "\u6CBB\u6108\u771F\u8A00") {
    const n = dice2(rank, s.bonus ? 4 : 8).reduce((a, b) => a + b) + mod2(stats2[book.ability]) + (sub(u) === "\u751F\u547D\u9886\u57DF" ? 2 + rank : 0);
    note(g, "combat", t.name + " \u6062\u590D " + heal(t, n) + " HP", u.name);
    flash(g, cells2, "\u6CBB\u6108", "heal", u, p, name);
    return;
  }
  if (s.focus) {
    release(g, u);
    const affected = targets.filter(
      (x) => name === "\u8654\u8BDA\u62A4\u76FE" || !saving(g, x, name === "\u5996\u706B" ? 1 : 4, dc, name)
    );
    if (name === "\u4EBA\u7C7B\u5B9A\u8EAB\u672F") for (const x of affected) release(g, x);
    if (affected.length)
      u.focus = {
        name,
        targets: affected.map((x) => x.id),
        left: name === "\u8654\u8BDA\u62A4\u76FE" ? 100 : 10,
        dc
      };
    flash(g, cells2, name, "ice", u, p, name);
    return;
  }
  const shatter = name === "\u7C89\u788E\u97F3\u6CE2", con = shatter || !s.base && [6, 8, 9].includes(d);
  const result = dice2(!s.base ? 2 : shatter ? 3 : rank + 2, shatter ? 8 : 6), total = result.reduce((a, b) => a + b);
  const type = shatter ? "\u96F7\u9E23" : s.base ? "\u706B\u7130" : dragons[d].split("\xB7")[1];
  note(
    g,
    "combat",
    type + " [" + result + "] = " + total + " \xB7 DC " + dc,
    u.name
  );
  for (const x of targets) {
    let n = saving(g, x, con ? 2 : 1, dc, name) ? Math.floor(total / 2) : total;
    n = mitigate(g, x, n, type);
    if (n > 0) delete x.veiled;
    hurt(g, x, n);
    note(g, "combat", x.name + " \u53D7\u5230 " + n + " \u70B9" + type + "\u4F24\u5BB3", u.name);
  }
  for (const i of cells2) scenery(g, pos(i), type, total);
  flash(
    g,
    cells2,
    name,
    shatter ? "arcane" : type === "\u706B\u7130" ? "fire" : "ice",
    u,
    p,
    shatter ? name : type
  );
}

// v:lib/requests.ts
var clean2 = (s) => typeof s === "string" ? s.trim().slice(0, 180) : "";
function handle(g, who, c) {
  const dm = who === "DM", list = g.requests ??= [];
  if (c.op === "declare") {
    const u2 = g.units.find((t) => t.id === c.id);
    requireThat(
      u2 && u2.k < 4 && u2.hp && (dm || u2.owner === who) && clean2(c.text),
      "\u8BF7\u9009\u62E9\u81EA\u5DF1\u7684\u89D2\u8272\u5E76\u8F93\u5165\u884C\u52A8"
    );
    requireThat(!list.some((x) => x.id === u2.id), "\u8BF7\u5148\u5B8C\u6210\u4E0A\u4E00\u9879\u58F0\u660E");
    list.push({ key: crypto.randomUUID(), id: u2.id, text: clean2(c.text) });
    return note(g, "chat", "\u58F0\u660E\u884C\u52A8 \xB7 " + clean2(c.text), u2.name);
  }
  const r = list.find((x) => x.key === c.target);
  requireThat(r, "\u8BE5\u884C\u52A8\u5DF2\u7ED3\u675F");
  const u = g.units.find((t) => t.id === r.id);
  if (c.op === "close") {
    requireThat(dm, "\u4EC5 DM \u53EF\u88C1\u5B9A");
    g.requests = list.filter((x) => x !== r);
    return note(g, "story", u.name + " \xB7 " + (clean2(c.text) || "\u672C\u6B21\u884C\u52A8\u7ED3\u675F"));
  }
  if (c.op === "challenge") {
    const a = c.tests;
    requireThat(
      dm && !r.tests && Array.isArray(a) && a.length >= 1 && a.length <= 3,
      "\u4EC5 DM \u53EF\u8BBE\u7F6E 1 \u81F3 3 \u6B21\u68C0\u5B9A"
    );
    r.tests = Array.from(a, ({ skill, mode, dc }) => {
      requireThat(
        Number.isInteger(skill) && skills[skill] && [-1, 0, 1].includes(mode) && Number.isInteger(dc) && dc >= 1 && dc <= 40,
        "\u8BF7\u68C0\u67E5\u6280\u80FD\u3001\u6295\u9AB0\u65B9\u5F0F\u548C\u96BE\u5EA6"
      );
      return { skill, mode, dc };
    });
    r.win = clean2(c.win);
    r.loss = clean2(c.loss);
    return note(
      g,
      "system",
      "\u8BF7 " + u.name + " \u68C0\u5B9A \xB7 " + r.tests.map((x) => skills[x.skill] + " DC " + x.dc).join(" \u2192 ")
    );
  }
  requireThat(r.tests && !r.results && (dm || u.owner === who), "\u8BF7\u7B49\u5F85\u58F0\u660E\u8005\u63B7\u9AB0");
  let won = true;
  r.results = r.tests.map(({ skill, mode, dc }) => {
    const adj = skillBonus(u, skill, profile(u).stats), m = checkMode(g, u, mode, governs[skill] === 0, skill === 3 && noisy(u)), { dice: dice2, value, lucky } = checkDice(u, m);
    const ok = value + adj >= dc;
    if (!ok) won = false;
    const msg = skills[skill] + (m === 1 ? " \u4F18\u52BF" : m === -1 ? " \u52A3\u52BF" : "") + " [" + dice2 + "]" + signed(adj) + (lucky ? " \u5E78\u8FD0\u91CD\u63B7" : "") + " = " + (value + adj) + " / DC " + dc + (ok ? " \u6210\u529F" : " \u5931\u8D25");
    note(g, "roll", msg, u.name, value + adj);
    return msg;
  });
  r.won = won;
  note(
    g,
    "system",
    (won ? "\u5168\u90E8\u901A\u8FC7" : "\u672A\u5168\u90E8\u901A\u8FC7") + " \xB7 " + ((won ? r.win : r.loss) || "\u7B49\u5F85 DM \u53D9\u8FF0\u7ED3\u679C"),
    u.name
  );
}

// v:lib/appearance.ts
var origin = (u) => u.card?.race ?? [0, 3, 4, 0][u.k];
var armorNames = "\u82CD\u84DD\u94FE\u7532 \u661F\u7EB9\u957F\u888D \u7EEF\u5DFE\u76AE\u7532 \u65E5\u8F6E\u9CDE\u7532 \u517D\u88D8\u6218\u8863 \u7D2B\u7ED2\u6F14\u51FA\u670D \u6797\u53F6\u62AB\u80A9 \u7985\u4FEE\u7EC3\u529F\u670D \u6731\u62AB\u5723\u94E0 \u5DE1\u6797\u76AE\u7532 \u7130\u7EB9\u6CD5\u8863 \u66AE\u7D2B\u5951\u8863 \u84DD\u8863\u5F13\u624B \u5DE8\u65A7\u94FE\u7532 \u53CC\u5251\u94FE\u7532 \u5DE8\u65A7\u5723\u94E0 \u84DD\u7EB9\u5E38\u886B \u8F7B\u65C5\u4FBF\u88C5 \u7948\u7977\u888D \u65C5\u6B4C\u886C\u8863 \u82D4\u53F6\u957F\u888D \u767D\u91D1\u77ED\u888D \u6797\u95F4\u4FBF\u88C5 \u591C\u8272\u957F\u8863".split(
  " "
);

// v:lib/game.ts
var kinds = [
  {
    title: "\u6218\u58EB",
    race: "\u4EBA\u7C7B",
    name: "\u51EF\u6069",
    hp: 12,
    ac: 18,
    stats: [16, 14, 14, 10, 12, 8],
    speed: 30,
    attack: "\u957F\u5251",
    range: 5,
    hit: 5,
    die: 8,
    plus: 3
  },
  {
    title: "\u6CD5\u5E08",
    race: "\u9AD8\u7B49\u7CBE\u7075",
    name: "\u5E0C\u5C14\u8587",
    hp: 8,
    ac: 12,
    stats: [8, 14, 14, 16, 12, 10],
    speed: 30,
    attack: "\u706B\u7130\u7BAD",
    range: 120,
    hit: 5,
    die: 10,
    plus: 0
  },
  {
    title: "\u6E38\u8361\u8005",
    race: "\u6728\u7CBE\u7075",
    name: "\u857E\u5A1C",
    hp: 10,
    ac: 14,
    stats: [10, 16, 14, 12, 14, 8],
    speed: 35,
    attack: "\u77ED\u5F13",
    range: 80,
    hit: 5,
    die: 6,
    plus: 3
  },
  {
    title: "\u7267\u5E08",
    race: "\u4EBA\u7C7B",
    name: "\u963F\u739B\u62C9",
    hp: 10,
    ac: 18,
    stats: [14, 10, 14, 10, 16, 12],
    speed: 30,
    attack: "\u786C\u5934\u9524",
    range: 5,
    hit: 4,
    die: 6,
    plus: 2
  },
  {
    title: "\u54E5\u5E03\u6797",
    race: "\u7C7B\u4EBA\u751F\u7269",
    name: "\u54E5\u5E03\u6797",
    hp: 7,
    ac: 15,
    stats: [8, 14, 10, 10, 8, 8],
    speed: 30,
    attack: "\u5F2F\u5200",
    range: 5,
    hit: 4,
    die: 6,
    plus: 2
  },
  {
    title: "\u72FC",
    race: "\u91CE\u517D",
    name: "\u7070\u72FC",
    hp: 11,
    ac: 13,
    stats: [12, 15, 12, 3, 12, 6],
    speed: 40,
    attack: "\u6495\u54AC",
    range: 5,
    hit: 4,
    die: 4,
    plus: 2
  }
];
var abilities = ["\u529B\u91CF", "\u654F\u6377", "\u4F53\u8D28", "\u667A\u529B", "\u611F\u77E5", "\u9B45\u529B"];
var mod2 = (s) => Math.floor((s - 10) / 2);
var signed = (s) => s >= 0 ? "+" + s : String(s);
function profile(u) {
  const base = u.card ? derive(u) : { ...kinds[u.k] };
  if (!u.card && u.k < 4)
    base.hp += (level(u) - 1) * Math.max(1, jobs[u.k].hd / 2 + 1 + mod2(base.stats[2]));
  equipped(u, base);
  if (u.relic === 1) base.speed += 5;
  if (u.relic === 2) base.ac++;
  return base;
}
var dist = (a, b) => 5 * Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
var roll2 = (sides) => 1 + Math.floor(
  crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296 * sides
);
function checkDice(u, mode) {
  const dice2 = [roll2(20)];
  if (mode) dice2.push(roll2(20));
  const one = dice2.indexOf(1), lucky = one >= 0 && [6, 7].includes(u.card?.race ?? -1);
  if (lucky) dice2[one] = roll2(20);
  const value = mode === -1 ? Math.min(...dice2) : Math.max(...dice2);
  return { value, dice: dice2, lucky };
}
function requireThat(ok, msg) {
  if (!ok) throw Error(msg);
}
var clean3 = (s, max) => typeof s === "string" ? s.trim().slice(0, max) : "";
function note(g, type, text, by2 = "\u4E3B\u6301\u4EBA", total) {
  g.log.push({ type, text, by: by2, total, at: Date.now() });
  g.log = g.log.slice(-90);
}
function unit(k, x, y, id, owner = "DM", name = kinds[k].name) {
  return {
    id,
    k,
    x,
    y,
    owner,
    name,
    hp: kinds[k].hp,
    slots: k === 1 || k === 3 ? 2 : 0,
    wind: k === 0,
    dodge: false,
    init: 0
  };
}
function fresh(demo, title = "") {
  const units = [unit(4, 28, 14, "g"), unit(5, 32, 16, "w")];
  if (demo)
    units.unshift(
      unit(0, 15, 15, "a"),
      unit(1, 12, 14, "b"),
      unit(2, 10, 16, "c"),
      unit(3, 8, 14, "d")
    );
  const g = {
    scene: createScene("forest"),
    loot: [],
    title: clean3(title, 20) || "\u4F59\u70EC\u6E21\u53E3",
    units,
    log: [],
    round: 0,
    turn: 0,
    order: [],
    current: "",
    move: 0,
    action: true,
    bonus: true
  };
  note(
    g,
    "story",
    "\u66AE\u8272\u6E10\u6C89\uFF0C\u77F3\u6865\u5BF9\u5CB8\u4F20\u6765\u4E00\u58F0\u4F4E\u543C\u3002\u7BDD\u706B\u65C1\u7684\u884C\u56CA\u8FD8\u5728\uFF0C\u5B88\u6865\u4EBA\u5374\u4E0D\u89C1\u4E86\u3002"
  );
  if (demo) {
    note(g, "chat", "\u6865\u90A3\u5934\u6709\u52A8\u9759\u3002\u8981\u6211\u5148\u53BB\u770B\u770B\u5417\uFF1F", "\u857E\u5A1C");
    note(g, "roll", "\u611F\u77E5\u68C0\u5B9A \xB7 1d20 + 2", "\u857E\u5A1C", 17);
    note(g, "story", "\u4F60\u53D1\u73B0\u65AD\u67F1\u540E\u85CF\u7740\u4E00\u53EA\u54E5\u5E03\u6797\u3002\u5B83\u8EAB\u65C1\u7684\u7070\u72FC\u6B63\u76EF\u7740\u6865\u9762\u3002");
  }
  return g;
}
function paths(g, u, prev) {
  const seen = /* @__PURE__ */ new Map(), queue = [u];
  const key = idx;
  const threatened = g.round && has(g, u, "\u6050\u614C") ? g.units.find((t) => t.id === u.fear && t.hp && clearLine(g.scene, u, t)) : void 0;
  const taken = new Set(
    g.units.filter((t) => t !== u && t.hp > 0 && t.k >= 4 !== u.k >= 4).map(key)
  );
  seen.set(key(u), 0);
  if (!profile(u).speed || u.tied) return seen;
  for (let i = 0; i < queue.length; i++) {
    const p = queue[i];
    for (const [dx, dy] of [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1]
    ]) {
      const x = p.x + dx, y = p.y + dy, n = y * W + x;
      if (threatened && dist({ x, y }, threatened) < dist(p, threatened) || seen.has(n) || taken.has(n) || !pass(g.scene, { x, y }) || solid(g.scene, { x, y }))
        continue;
      if (dx && dy && !pass(g.scene, { x: p.x + dx, y: p.y }) && !pass(g.scene, { x: p.x, y: p.y + dy }))
        continue;
      prev?.set(n, key(p));
      seen.set(n, seen.get(key(p)) + (g.round && has(g, u, "\u5012\u5730") ? 10 : 5));
      queue.push({ x, y });
    }
  }
  return seen;
}
function add(g, k, name, owner, pos5) {
  requireThat(!g.round, "\u8BF7\u5728\u63A2\u7D22\u9636\u6BB5\u589E\u51CF\u89D2\u8272");
  requireThat(
    Number.isInteger(k) && k >= 0 && k < 6 && g.units.length < 18,
    "\u89D2\u8272\u7C7B\u578B\u6709\u8BEF\u6216\u4EBA\u6570\u5DF2\u6EE1"
  );
  const p = pos5 || spawnSpot(g.scene, g.units);
  requireThat(
    p && pass(g.scene, p) && !g.scene.items.some((t2) => !dist(t2, p)) && !g.units.some((t2) => !dist(t2, p)),
    "\u8BF7\u9009\u62E9\u672A\u5360\u7528\u7684\u5730\u9762"
  );
  let label = clean3(name, 12) || kinds[k].name;
  if (g.units.some((t2) => t2.name === label)) {
    let i = 2;
    while (g.units.some((t2) => t2.name === label + i)) i++;
    label += i;
  }
  const t = unit(k, p.x, p.y, crypto.randomUUID(), owner, label);
  g.units.push(t);
  if (k < 4 || vision(g).includes(idx(t)))
    note(g, "system", label + " \u52A0\u5165\u4E86\u573A\u666F");
  return t;
}
function recruit(g, c, owner) {
  const hero = startHero(c);
  const t = add(g, hero.k, hero.name, owner);
  Object.assign(t, hero, { name: t.name, x: t.x, y: t.y, owner, id: t.id });
  return t;
}
function finish(g) {
  delete g.pending;
  g.disengaged = g.leveled = g.bonusSpell = false;
  g.round = 0;
  g.current = "";
  g.order = [];
  g.turn++;
  g.units.forEach((t) => {
    t.dodge = false;
    t.shield = t.reacted = false;
    delete t.combo;
    delete t.rage;
  });
  note(g, "system", "\u6218\u6597\u7ED3\u675F\uFF0C\u6062\u590D\u81EA\u7531\u63A2\u7D22");
}
function startTurn(g, u) {
  g.current = u.id;
  g.turn++;
  u.dodge = false;
  if (u.rage && g.round >= u.rage) delete u.rage;
  g.move = profile(u).speed;
  g.action = true;
  g.bonus = true;
  note(g, "system", "\u7B2C " + g.round + " \u8F6E \xB7 \u8F6E\u5230 " + u.name + " \u884C\u52A8");
  turnStart(g, u);
  pulse(g, u, 5);
  if (u.hp && hazard(g, u, u, false) && !dying(u)) check(g);
}
function nextTurn(g) {
  const prev = g.units.find((t) => t.id === g.current);
  if (prev) turnEnd(g, prev);
  const i = g.order.indexOf(g.current);
  for (let n = 1; n <= g.order.length; n++) {
    const at = (i + n) % g.order.length;
    if (at === 0) {
      g.round++;
      advance(g, 1);
    }
    const next = g.units.find(
      (t) => t.id === g.order[at] && (t.hp > 0 || dying(t))
    );
    if (next) {
      startTurn(g, next);
      return;
    }
  }
  finish(g);
}
function check(g) {
  if (!g.round || g.pending) return;
  const alive = g.units.filter((t) => t.hp > 0 && g.order.includes(t.id));
  if (!alive.some((t) => t.k >= 4) || !alive.some((t) => t.k < 4)) finish(g);
  else if (!alive.some((t) => t.id === g.current) && !g.units.some((t) => t.id === g.current && dying(t)))
    nextTurn(g);
}
function apply(g, who, c) {
  upgrade(g);
  stock(g);
  requireThat(!c.map || c.map === g.scene.map, "\u573A\u666F\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u8BD5");
  const dm = who === "DM", actor = g.units.find((t) => t.owner === who), by2 = dm ? "\u4E3B\u6301\u4EBA" : actor?.name || "\u73A9\u5BB6";
  const u = g.units.find((t) => t.id === c.id), target = g.units.find((t) => t.id === c.target);
  const p = { x: c.x, y: c.y };
  const v = c.value;
  if (c.op === "react") {
    react(g, who, c);
    return check(g);
  }
  requireThat(
    !g.pending || ["stop", "chat", "ping"].includes(c.op),
    "\u6B63\u5728\u7B49\u5F85\u53CD\u5E94\uFF0C\u8BF7\u5148\u5904\u7406"
  );
  if (c.op === "epitaph") {
    requireThat(dm && u && !g.round, "\u8BF7\u7531\u4E3B\u6301\u4EBA\u5728\u63A2\u7D22\u65F6\u64B0\u5199\u9057\u8A00");
    u.epitaph = clean3(c.text, 100);
    return;
  }
  if (c.op === "veil") {
    requireThat(dm && !g.round && u && u.k >= 4, "\u4EC5\u4E3B\u6301\u4EBA\u53EF\u5728\u63A2\u7D22\u4E2D\u8BBE\u7F6E\u654C\u65B9\u9690\u5F62");
    u.veiled = !u.veiled;
    return;
  }
  if (c.op === "field") {
    field(g, who, c, u);
    return check(g);
  }
  if (c.op === "bag") {
    const active = g.round && g.units.find((t) => t.id === g.current);
    const speed = active ? profile(active).speed : 0;
    inventory(g, who, c, u, target);
    if (active && profile(active).speed < speed)
      g.move = Math.max(0, g.move + profile(active).speed - speed);
    return check(g);
  }
  if (["declare", "challenge", "resolve", "close"].includes(c.op))
    return handle(g, who, c);
  if (c.op === "condition") {
    requireThat(dm && u, "\u4EC5 DM \u53EF\u4EE5\u8BBE\u7F6E\u72B6\u6001");
    return condition(g, u, c);
  }
  if (c.op === "end") {
    requireThat(
      g.round && u && g.current === u.id && g.turn === c.turn && (dm || u.owner === who),
      "\u5F53\u524D\u5E76\u975E\u8BE5\u89D2\u8272\u7684\u56DE\u5408"
    );
    return nextTurn(g);
  }
  if (c.op === "death") {
    requireThat(
      !g.round && u && dying(u) && (dm || u.owner === who),
      "\u6218\u6597\u4E2D\u5C06\u5728\u56DE\u5408\u5F00\u59CB\u65F6\u81EA\u52A8\u8C41\u514D"
    );
    return deathSave(g, u);
  }
  if (c.op === "release") {
    requireThat(
      u && u.focus && (dm || u.owner === who),
      "\u4E0D\u53EF\u64CD\u63A7\u8BE5\u89D2\u8272\u6216\u672A\u4E13\u6CE8"
    );
    return release(g, u);
  }
  if (u && ["slot", "cantrip", "spend", "interact"].includes(c.op))
    requireThat(!has(g, u, "\u9EBB\u75F9"), "\u9EBB\u75F9\u4E2D\uFF0C\u65E0\u6CD5\u884C\u52A8");
  if ([
    "travel",
    "sky",
    "fog",
    "undo",
    "rename",
    "brush",
    "relocate",
    "deleteItem",
    "rearm",
    "item"
  ].includes(c.op)) {
    requireThat(dm, "\u4EC5\u4E3B\u6301\u4EBA\u53EF\u4EE5\u7F16\u8F91\u573A\u666F");
    return edit(g, c);
  }
  if (c.op === "recruit") {
    requireThat(dm && c.card, "\u4EC5 DM \u53EF\u4EE5\u5411\u573A\u666F\u6DFB\u52A0\u89D2\u8272");
    recruit(g, c.card, "DM");
    return;
  }
  if (c.op === "level") {
    requireThat(
      dm && !g.round && u && u.k < 4 && level(u) < 3 && c.value === level(u) + 1,
      "\u4EC5 DM \u53EF\u5728\u63A2\u7D22\u65F6\u63D0\u5347\u4E00\u7EA7\uFF0C\u5F53\u524D\u4E0A\u9650\u4E3A 3 \u7EA7"
    );
    const job2 = jobs[role(u)], was = profile(u), [s1, s2] = slots(u), max = feature(u);
    if (job2.branchAt === c.value) {
      requireThat(
        Number.isInteger(c.mode) && job2.branches[c.mode],
        "\u8BF7\u9009\u62E9\u672C\u7EA7\u804C\u4E1A\u5206\u652F"
      );
      if (role(u) === 5 && u.card) {
        const proficient = known(u.card), more = c.mode === 0 ? c.choices : [], expert = c.expert;
        requireThat(
          Array.isArray(more) && more.length === (c.mode === 0 ? 3 : 0) && new Set(more).size === more.length && more.every(
            (i) => Number.isInteger(i) && i >= 0 && i < 18 && !proficient.includes(i)
          ),
          "\u8BF7\u4E3A\u9038\u95FB\u5B66\u9662\u9009\u62E9\u4E09\u9879\u65B0\u6280\u80FD"
        );
        requireThat(
          Array.isArray(expert) && expert.length === 2 && expert[0] !== expert[1] && expert.every((i) => [...proficient, ...more].includes(i)),
          "\u8BF7\u9009\u62E9\u4E24\u9879\u4E13\u7CBE"
        );
        u.lore = more;
        u.bardExpert = expert;
      }
      u.branch = c.mode;
    }
    u.level = c.value;
    const next = profile(u), [t1, t2] = slots(u);
    if (u.hp) u.hp += next.hp - was.hp;
    if (role(u) === 11 && t2) {
      u.upper = u.slots;
      u.slots = 0;
    } else {
      u.slots += t1 - s1;
      u.upper = (u.upper || 0) + t2 - s2;
    }
    u.pool = (u.pool || 0) + feature(u) - max;
    if (role(u) === 0 && u.level === 2) u.surge = true;
    return note(
      g,
      "system",
      u.name + " \u5347\u81F3 " + u.level + " \u7EA7 \xB7 " + job2.name + " " + sub(u) + " \xB7 \u6700\u5927\u751F\u547D +" + (next.hp - was.hp)
    );
  }
  if (c.op === "armor") {
    requireThat(
      u && hasArmor(u) && (dm || u.owner === who) && !g.round && (v === 0 || v === 1),
      "\u8BF7\u5728\u63A2\u7D22\u9636\u6BB5\u66F4\u6362\u81EA\u5DF1\u89D2\u8272\u7684\u9632\u5177"
    );
    u.armorOff = v === 0;
    return note(
      g,
      "system",
      u.name + (u.armorOff ? " \u5378\u4E0B" : " \u7A7F\u4E0A") + "\u9632\u5177 \xB7 AC " + profile(u).ac + " \xB7 \u901F\u5EA6 " + profile(u).speed + " \u5C3A"
    );
  }
  if (c.op === "equip") {
    requireThat(
      u && u.k < 4 && (dm || u.owner === who) && !g.round,
      "\u8BF7\u5728\u63A2\u7D22\u65F6\u9009\u62E9\u81EA\u5DF1\u7684\u5192\u9669\u8005"
    );
    requireThat(
      Number.isInteger(v) && (v === -1 || v >= 0 && v < relics.length && available(g, v)),
      "\u884C\u56CA\u4E2D\u6CA1\u6709\u8FD9\u4EF6\u9057\u7269"
    );
    requireThat(
      v === -1 || !g.units.some((t) => t.relic === v && t !== u),
      "\u8FD9\u4EF6\u9057\u7269\u5DF2\u88AB\u961F\u53CB\u4F69\u6234"
    );
    u.relic = v === -1 ? void 0 : v;
    return note(
      g,
      "system",
      u.name + (v === -1 ? " \u5378\u4E0B\u4E86\u9057\u7269" : " \u4F69\u6234\u300C" + relics[v].label + "\u300D \xB7 " + relics[v].effect)
    );
  }
  if (c.op === "skill" || c.op === "save") {
    const save2 = c.op === "save";
    let mode = c.mode ?? 0;
    requireThat(
      u && u.k < 4 && (dm || who === u.owner) && Number.isInteger(v) && v >= 0 && v < (save2 ? 6 : 18) && [-1, 0, 1].includes(mode),
      "\u8BF7\u68C0\u67E5\u68C0\u5B9A\u9009\u9879"
    );
    const a = profile(u).stats, adj = save2 ? saveBonus(u, v, a) : skillBonus(u, v, a);
    if (!save2) mode = checkMode(g, u, mode, v === 0, v === 3 && noisy(u));
    else if (v < 2 && (has(g, u, "\u9EBB\u75F9") || !u.hp))
      return note(g, "roll", abilities[v] + "\u8C41\u514D\u81EA\u52A8\u5931\u8D25", u.name);
    else if ((u.rage && v === 0 || u.dodge && v === 1) && mode !== 1)
      mode++;
    if (armorIssue(u) && v < (save2 ? 2 : 4)) mode = mode > 0 ? 0 : -1;
    const { dice: rolls, lucky, value } = checkDice(u, mode);
    const result = value + adj;
    return note(
      g,
      "roll",
      (save2 ? attrs[v] + "\u8C41\u514D" : skills[v] + "\u68C0\u5B9A") + " \xB7 " + (mode === 1 ? "\u4F18\u52BF " : mode === -1 ? "\u52A3\u52BF " : "") + "d20" + signed(adj) + " [" + rolls.join(", ") + "]" + (lucky ? " \xB7 \u5E78\u8FD0\u91CD\u63B7" : ""),
      u.name,
      result
    );
  }
  if (c.op === "spend") {
    requireThat(
      u && (dm || u.owner === who) && u.hp && u.pool && [5, 7].includes(role(u)),
      "\u8BE5\u89D2\u8272\u6CA1\u6709\u53EF\u7528\u7684\u804C\u4E1A\u8D44\u6E90"
    );
    if (g.round) {
      requireThat(
        g.current === u.id && g.turn === c.turn && g.bonus,
        "\u9700\u8981\u5728\u81EA\u5DF1\u7684\u56DE\u5408\u4F7F\u7528\u9644\u8D60\u52A8\u4F5C"
      );
      g.bonus = false;
    }
    u.pool--;
    return note(
      g,
      "combat",
      u.name + " \u4F7F\u7528" + (role(u) === 5 ? "\u8BD7\u4EBA\u6FC0\u52B1 \xB7 d6" : "\u6C14") + " \xB7 \u5269\u4F59 " + u.pool + " \u6B21\uFF0C\u6548\u679C\u7531 DM \u88C1\u5B9A"
    );
  }
  let place = "";
  if (u && ["slot", "cantrip"].includes(c.op)) {
    requireThat(!cannotCast(g, u), cannotCast(g, u));
    if (c.x != null || c.y != null) {
      requireThat(valid(p), "\u6307\u5B9A\u65BD\u6CD5\u4F4D\u7F6E");
      place = " \u2192 (" + p.x + ", " + p.y + ")";
      flash(g, [idx(p)], "\u5F85\u88C1\u5B9A", "arcane", u, p, "\u65BD\u6CD5");
    }
  }
  if (c.op === "cantrip") {
    requireThat(
      u && u.hp && (dm || who === u.owner) && !u.rage && typeof c.text === "string" && c.text && spellbook(u, profile(u).stats)?.cantrip.split(" ").includes(c.text),
      "\u8BF7\u68C0\u67E5\u89D2\u8272\u4E0E\u620F\u6CD5"
    );
    requireThat(
      !g.round || g.current === u.id && c.turn === g.turn && g.action,
      "\u9700\u8981\u672C\u56DE\u5408\u7684\u52A8\u4F5C"
    );
    if (g.round) g.action = false;
    else advance(g, 1);
    pulse(g, u, 4);
    return note(
      g,
      "combat",
      "\u65BD\u653E\u620F\u6CD5 \xB7 " + c.text + place + "\uFF0C\u6548\u679C\u7531 DM \u88C1\u5B9A",
      u.name
    );
  }
  if (c.op === "slot") {
    requireThat(
      u && (dm || u.owner === who) && u.hp && [1, 2].includes(v),
      "\u8BF7\u68C0\u67E5\u6CD5\u672F\u4F4D"
    );
    if (g.round)
      requireThat(
        g.current === u.id && g.turn === c.turn && g.action,
        "\u9700\u8981\u5728\u81EA\u5DF1\u7684\u56DE\u5408\u4F7F\u7528\u52A8\u4F5C"
      );
    requireThat(
      !u.rage && (!g.round || !g.bonusSpell),
      "\u65E0\u6CD5\u5728\u72C2\u66B4\u6216\u9644\u8D60\u65BD\u6CD5\u540E\u4F7F\u7528"
    );
    if (!g.round) advance(g, 1);
    const pool = v === 1 ? "slots" : "upper";
    requireThat(u[pool], "\u6CD5\u672F\u4F4D\u5DF2\u8017\u5C3D");
    u[pool] = (u[pool] ?? 0) - 1;
    pulse(g, u, 4);
    if (g.round) {
      g.action = false;
      g.leveled = true;
    }
    return note(
      g,
      "combat",
      u.name + " \u6D88\u8017\u4E00\u4E2A" + (v === 1 ? "\u4E00" : "\u4E8C") + "\u73AF\u6CD5\u672F\u4F4D \xB7 " + (clean3(c.text, 24) || "\u6548\u679C\u7531 DM \u88C1\u5B9A") + place + " \xB7 \u4E3B\u6301\u88C1\u5B9A"
    );
  }
  if (c.op === "wear") {
    requireThat(u && (dm || u.owner === who), "\u4EC5\u53EF\u66F4\u6362\u81EA\u5DF1\u89D2\u8272\u7684\u5916\u89C2");
    if (u.k < 4) {
      requireThat(
        Number.isInteger(c.visage) && faceIds(origin(u))[c.visage] !== void 0,
        "\u8BF7\u9009\u62E9\u8BE5\u79CD\u65CF\u7684\u5BB9\u8C8C"
      );
      requireThat(
        c.style === void 0 || c.style === "classic" || c.style === "anime",
        "\u8BF7\u9009\u62E9\u53EF\u7528\u7684\u68CB\u5B50\u98CE\u683C"
      );
      u.visage = c.visage;
      u.layered = c.style !== "classic";
      u.style = u.layered ? "anime" : "classic";
      u.outfit = 0;
      return;
    }
    const { style: style3, outfit } = c;
    requireThat(
      typeof style3 === "string" && Object.hasOwn(styles, style3) && outfit === 0,
      "\u8BF7\u9009\u62E9\u53EF\u7528\u7684\u5916\u89C2"
    );
    u.style = style3;
    u.outfit = outfit;
    return;
  }
  if (c.op === "interact") {
    requireThat(u && u.hp && (dm || u.owner === who), "\u8BF7\u9009\u4E2D\u81EA\u5DF1\u7684\u89D2\u8272");
    return interact(g, u, c.target);
  }
  if (c.op === "chat") {
    const msg2 = clean3(c.text, 280);
    requireThat(msg2, "\u8BF7\u8F93\u5165\u5185\u5BB9");
    return note(g, dm ? "story" : "chat", msg2, by2);
  }
  if (c.op === "ping") {
    requireThat(
      Number.isInteger(p.x) && Number.isInteger(p.y) && p.x >= 0 && p.x < W && p.y >= 0 && p.y < H,
      "\u5730\u56FE\u8303\u56F4\u5916"
    );
    g.mark = { ...p, by: by2, at: Date.now() };
    return;
  }
  if (c.op === "roll") {
    const die = c.die, count = c.count, mode = c.mode || 0;
    requireThat(
      [4, 6, 8, 10, 12, 20, 100].includes(die) && Number.isInteger(count) && count >= 1 && count <= 10 && Number.isInteger(v) && Math.abs(v) <= 99 && [-1, 0, 1].includes(mode),
      "\u9AB0\u5B50\u53C2\u6570\u6709\u8BEF"
    );
    requireThat(
      !mode || die === 20 && count === 1,
      "\u4F18\u52BF\u4E0E\u52A3\u52BF\u4EC5\u652F\u6301\u5355\u6B21 d20"
    );
    const a = c.ability;
    if (a !== void 0)
      requireThat(
        u && (dm || u.owner === who) && Number.isInteger(a) && a >= 0 && a < 6 && count === 1 && die === 20 && v === mod2(profile(u).stats[a]),
        "\u68C0\u5B9A\u53C2\u6570\u6709\u8BEF"
      );
    const rolls = a !== void 0 && u ? checkDice(u, mode).dice : Array.from({ length: mode ? 2 : count }, () => roll2(die));
    const sum = (mode === 1 ? Math.max(...rolls) : mode === -1 ? Math.min(...rolls) : rolls.reduce((a2, b) => a2 + b, 0)) + v;
    return note(
      g,
      "roll",
      (a === void 0 ? "" : abilities[a] + "\u68C0\u5B9A \xB7 ") + (mode === 1 ? "\u4F18\u52BF " : mode === -1 ? "\u52A3\u52BF " : "") + (mode ? 1 : count) + "d" + die + (v ? signed(v) : "") + " [" + rolls.join(", ") + "]",
      a !== void 0 ? u.name : by2,
      sum
    );
  }
  if (["start", "stop", "add", "remove", "hp", "rest", "shortRest"].includes(c.op)) {
    requireThat(dm, "\u4EC5\u4E3B\u6301\u4EBA\u53EF\u4EE5\u64CD\u4F5C");
    if (c.op === "start") {
      const lit = vision(g);
      const actors = g.units.filter((t) => t.k < 4 || lit.includes(idx(t)));
      for (const t of actors) delete t.veiled;
      requireThat(
        !g.round && [true, false].every(
          (side) => actors.some((t) => t.k >= 4 === side && t.hp > 0)
        ),
        "\u9700\u8981\u53CC\u65B9\u90FD\u6709\u53EF\u89C1\u4E14\u53EF\u884C\u52A8\u7684\u89D2\u8272"
      );
      for (const t of actors)
        t.init = checkDice(t, 0).value + mod2(profile(t).stats[1]) + (t.relic === 0 ? 2 : 0) + (role(t) === 5 && level(t) >= 2 ? 1 : 0);
      const order = actors.sort(
        (a, b) => b.init - a.init || profile(b).stats[1] - profile(a).stats[1]
      );
      g.order = order.map((t) => t.id);
      g.round = 1;
      note(
        g,
        "system",
        "\u6218\u6597\u5F00\u59CB \xB7 \u5148\u653B " + order.filter((t) => t.hp).map((t) => t.name + " " + t.init).join(" \xB7 ")
      );
      return startTurn(g, order.find((t) => t.hp > 0 || dying(t)));
    }
    if (c.op === "stop") {
      requireThat(g.round, "\u5C1A\u672A\u5F00\u59CB\u6218\u6597");
      return finish(g);
    }
    if (c.op === "add") {
      add(g, c.k, c.name || "", "DM", p);
      return;
    }
    if (c.op === "shortRest") {
      requireThat(!g.round, "\u6218\u6597\u65F6\u65E0\u6CD5\u77ED\u4F11");
      advance(g, 600);
      for (const t of g.units.filter((t2) => t2.k < 4)) {
        shortBed(g, t);
        replenish(t, 1);
        t.breathUsed = false;
        if (role(t) === 0) {
          t.wind = true;
          t.surge = level(t) >= 2;
        }
        if (role(t) === 7) t.pool = feature(t);
        if (role(t) === 11) [t.slots, t.upper] = slots(t);
      }
      return note(
        g,
        "system",
        "\u5168\u961F\u5B8C\u6210\u77ED\u4F11 \xB7 \u6062\u590D\u56DE\u6C14\u3001\u52A8\u4F5C\u5982\u6F6E\u3001\u6C14\u548C\u5951\u7EA6\u6CD5\u672F\u4F4D\u3002\u751F\u547D\u9AB0\u7531 DM \u7ED3\u7B97\u3002"
      );
    }
    if (c.op === "rest") {
      requireThat(!g.round, "\u6218\u6597\u65F6\u65E0\u6CD5\u957F\u4F11");
      camp(g, true);
      return;
    }
    requireThat(u, "\u8BF7\u9009\u62E9\u89D2\u8272");
    if (c.op === "remove") {
      requireThat(
        !g.round && u.owner === "DM",
        "\u53EA\u80FD\u5728\u63A2\u7D22\u65F6\u79FB\u9664\u4E3B\u6301\u4EBA\u63A7\u5236\u7684\u5355\u4F4D"
      );
      g.requests = g.requests?.filter((r) => r.id !== u.id);
      g.store.deals = g.store.deals.filter(
        (d) => d.from !== u.id && d.to !== u.id
      );
      g.units = g.units.filter((t) => t !== u);
      return note(g, "system", u.name + " \u79BB\u5F00\u4E86\u573A\u666F");
    }
    requireThat(Number.isInteger(v), "\u8BF7\u8F93\u5165\u751F\u547D\u503C");
    if (v < u.hp) {
      const pre = u.relentless;
      u.relentless = false;
      hurt(g, u, u.hp - Math.max(0, v), false, true);
      u.relentless = pre;
    } else {
      u.hp = Math.min(profile(u).hp, v);
      if (u.hp) delete u.death;
    }
    note(g, "system", u.name + " \u7684\u751F\u547D\u503C\u8C03\u6574\u4E3A " + u.hp);
    return check(g);
  }
  requireThat(u && u.hp && (dm || u.owner === who), "\u65E0\u6CD5\u64CD\u63A7\u8BE5\u89D2\u8272");
  requireThat(!has(g, u, "\u9EBB\u75F9"), "\u9EBB\u75F9\u4E2D\uFF0C\u65E0\u6CD5\u884C\u52A8");
  const info = profile(u), j = role(u);
  if (g.round)
    requireThat(
      g.current === u.id && c.turn === g.turn,
      "\u5F53\u524D\u5E76\u975E\u8BE5\u89D2\u8272\u7684\u56DE\u5408"
    );
  if (c.op === "invoke") {
    invoke(g, u, c);
    return check(g);
  }
  if (["attack", "off", "bolt"].includes(c.op)) {
    shoot(g, u, c);
    return check(g);
  }
  if (c.op === "recoverArrows") {
    recover(g, u);
    advance(g, 10);
    return;
  }
  if (c.op === "prepare") return prepare(g, u, c);
  if (c.op === "stand") return getUp(g, u);
  if (c.op === "aid") {
    requireThat(!g.round || g.action, "\u6CA1\u6709\u53EF\u7528\u52A8\u4F5C");
    return aid(g, u, target);
  }
  if (c.op === "cast" || c.op === "magic" || c.op === "word") {
    if (c.op !== "cast") {
      requireThat(target, "\u8BF7\u9009\u62E9\u76EE\u6807");
      c = {
        ...c,
        x: target.x,
        y: target.y,
        text: c.op === "word" ? "\u6CBB\u6108\u771F\u8A00" : "\u9B54\u6CD5\u98DE\u5F39",
        value: 1
      };
    }
    if (!dm && g.scene.fog && ["\u4EBA\u7C7B\u5B9A\u8EAB\u672F", "\u9B54\u6CD5\u98DE\u5F39", "\u6CBB\u6108\u771F\u8A00", "\u7597\u4F24\u672F", "\u8654\u8BDA\u62A4\u76FE"].includes(
      c.text
    ))
      requireThat(
        vision(g).includes(idx({ x: c.x, y: c.y })),
        "\u76EE\u6807\u4E0D\u5728\u961F\u4F0D\u89C6\u91CE\u5185"
      );
    cast(g, u, c);
    if (c.text !== "\u9F99\u606F") pulse(g, u, 4);
    return check(g);
  }
  if (c.op === "move") {
    requireThat(info.speed > 0, "\u5DF2\u8D85\u51FA\u8D1F\u91CD\uFF0C\u8BF7\u5148\u51CF\u8F7B\u884C\u56CA");
    requireThat(
      pass(g.scene, p) && !solid(g.scene, p) && !g.units.some((t) => t !== u && !dist(t, p)),
      "\u76EE\u6807\u683C\u65E0\u6CD5\u901A\u884C"
    );
    if (!dm && g.scene.fog)
      requireThat(
        vision(g).includes(idx(p)) || g.scene.seen.includes(idx(p)),
        "\u8BF7\u5148\u9760\u8FD1\u8FD9\u7247\u672A\u63A2\u7D22\u533A\u57DF"
      );
    const prev = /* @__PURE__ */ new Map();
    const cost2 = paths(g, u, prev).get(idx(p));
    requireThat(cost2 !== void 0, "\u6CA1\u6709\u53EF\u8D70\u7684\u8DEF\u5F84");
    if (g.round) requireThat(g.move >= cost2, "\u5269\u4F59\u79FB\u52A8\u8DDD\u79BB\u4E0D\u8DB3");
    const route = [];
    for (let i = idx(p); i !== idx(u); i = prev.get(i)) route.unshift(i);
    if (!g.round && route.length) advance(g, 1);
    walk(g, u, { path: route, ignored: [] });
    return check(g);
  }
  requireThat(g.round, "\u8BF7\u5148\u8FDB\u5165\u6218\u6597");
  if (c.op === "disengage") {
    const quick = j === 2 && level(u) >= 2 && v === 1;
    requireThat(!g.disengaged && (quick ? g.bonus : g.action), "\u65E0\u6CD5\u64A4\u79BB");
    if (quick) g.bonus = false;
    else g.action = false;
    g.disengaged = true;
    return note(g, "combat", "\u64A4\u79BB \xB7 \u672C\u56DE\u5408\u79FB\u52A8\u4E0D\u4F1A\u5F15\u53D1\u501F\u673A\u653B\u51FB", u.name);
  }
  if (c.op === "surge") {
    requireThat(
      j === 0 && u.surge && !g.action,
      "\u8BF7\u5148\u6D88\u8017\u52A8\u4F5C\uFF0C\u5E76\u786E\u8BA4\u52A8\u4F5C\u5982\u6F6E\u53EF\u7528"
    );
    u.surge = false;
    g.action = true;
    return note(g, "combat", "\u52A8\u4F5C\u5982\u6F6E \xB7 \u83B7\u5F97\u989D\u5916\u52A8\u4F5C", u.name);
  }
  const bonus = ["wind", "word", "cunning", "rage", "martial"].includes(c.op);
  requireThat(
    bonus ? g.bonus : g.action,
    bonus ? "\u9644\u8D60\u52A8\u4F5C\u5DF2\u7528\u5B8C" : "\u672C\u56DE\u5408\u52A8\u4F5C\u5DF2\u7528\u5B8C"
  );
  let msg = "";
  if (c.op === "dash" || c.op === "cunning") {
    requireThat(!bonus || j === 2 && level(u) >= 2, "\u65E0\u6CD5\u4F7F\u7528\u8BE5\u80FD\u529B");
    g.move += info.speed;
    msg = "\u75BE\u8D70\uFF0C\u79FB\u52A8\u8DDD\u79BB\u589E\u52A0 " + info.speed + " \u5C3A";
  } else if (c.op === "dodge") {
    u.dodge = true;
    msg = "\u91C7\u53D6\u95EA\u907F\u59FF\u6001\uFF0C\u76F4\u81F3\u4E0B\u4E2A\u56DE\u5408";
  } else if (c.op === "rage") {
    requireThat(j === 4 && u.pool && !u.rage, "\u72C2\u66B4\u4E0D\u53EF\u7528");
    u.pool--;
    release(g, u);
    u.rage = g.round + 10;
    msg = "\u8FDB\u5165\u72C2\u66B4 \xB7 \u529B\u91CF\u8FD1\u6218\u4F24\u5BB3 +2\uFF0C\u53D7\u5230\u7684\u7269\u7406\u653B\u51FB\u4F24\u5BB3\u51CF\u534A";
  } else if (c.op === "wind") {
    requireThat(j === 0 && u.wind, "\u56DE\u6C14\u5DF2\u8017\u5C3D");
    u.wind = false;
    const hp = Math.min(info.hp - u.hp, roll2(10) + level(u));
    u.hp += hp;
    flash(g, [idx(u)], "\u56DE\u6C14", "heal", u, u, "\u56DE\u6C14");
    msg = "\u56DE\u6C14\uFF0C\u6062\u590D " + hp + " \u70B9\u751F\u547D";
  } else {
    requireThat(target, "\u8BF7\u9009\u62E9\u76EE\u6807");
    requireThat(
      g.order.includes(target.id) && clearLine(g.scene, u, target),
      "\u76EE\u6807\u4E0D\u5728\u6218\u6597\u4E2D\u6216\u89C6\u7EBF\u53D7\u963B"
    );
    const d = dist(u, target);
    requireThat(targetable(target), "\u76EE\u6807\u5DF2\u6B7B\u4EA1\u6216\u88AB\u51FB\u8D25");
    if (c.op === "lay") {
      requireThat(
        j === 8 && d <= 5 && u.pool && target.hp < profile(target).hp,
        "\u8BF7\u9760\u8FD1\u53D7\u4F24\u7684\u76EE\u6807\u5E76\u68C0\u67E5\u5723\u7597\u6C60"
      );
      if (!sameSide(u, target))
        requireThat(c.confirm === target.id, "\u8BF7\u786E\u8BA4\u6CBB\u7597\u654C\u65B9");
      const hp = Math.min(5, u.pool, profile(target).hp - target.hp);
      heal(target, hp);
      flash(g, [idx(target)], "\u5723\u7597", "heal", u, target, "\u5723\u7597");
      u.pool -= hp;
      msg = (sameSide(u, target) ? "\u5723\u7597 \xB7 " : "\u5723\u7597 \xB7 \u6CBB\u7597\u654C\u65B9 \xB7 ") + target.name + " \u6062\u590D " + hp + " \u70B9\u751F\u547D";
    } else {
      requireThat(target.id !== u.id, "\u8BF7\u9009\u62E9\u81EA\u8EAB\u4EE5\u5916\u7684\u76EE\u6807");
      if (sameSide(u, target))
        requireThat(c.confirm === target.id, "\u8BF7\u786E\u8BA4\u653B\u51FB\u53CB\u65B9");
      requireThat(
        c.op === "martial" && j === 7 && g.monk === g.turn && d <= (info.range === 80 ? 320 : info.range === 150 ? 600 : info.range),
        "\u76EE\u6807\u8D85\u51FA\u653B\u51FB\u8303\u56F4"
      );
      strike(g, u, target, c.op);
    }
  }
  if (bonus) g.bonus = false;
  else g.action = false;
  if (msg) note(g, "combat", msg, u.name);
  check(g);
}

// v:lib/forge.ts
var effects = [
  { key: "viper", name: "\u7075\u86C7\u51FA\u5323", icon: "viper", tone: "venom", range: 30, desc: "\u5411 30 \u5C3A\u5185\u7684\u751F\u7269\u653E\u51FA\u7075\u86C7\uFF0C\u54AC\u51FB\u9020\u6210 1d# \u6BD2\u7D20\u4F24\u5BB3\u3002\u4F53\u8D28\u8C41\u514D DC 13\uFF0C\u6210\u529F\u51CF\u534A\uFF0C\u5931\u8D25\u4E2D\u6BD2 3 \u8F6E\uFF0C\u653B\u51FB\u4E0E\u5C5E\u6027\u68C0\u5B9A\u52A3\u52BF\u3002" },
  { key: "anchor", name: "\u65F6\u5149\u951A", icon: "hour", tone: "gold", range: 0, desc: "\u521D\u6B21\u8BB0\u4F4F\u6240\u5728\u683C\u4E0E\u751F\u547D\u300210 \u8F6E\u5185\u518D\u7528\u4E00\u6B21\u514D\u8D39\u56DE\u5230\u539F\u683C\uFF0C\u751F\u547D\u81F3\u5C11\u6062\u590D\u81F3\u8BB0\u5F55\u503C\u3002\u7269\u54C1\u4E0E\u6CD5\u672F\u4F4D\u4E0D\u56DE\u6EAF\u3002" },
  { key: "echo", name: "\u4EA1\u8005\u8033\u8BED", icon: "echo", tone: "lilac", range: 30, desc: "\u9009\u62E9\u5012\u4E0B\u7684\u654C\u4EBA\u6216\u6B7B\u8005\uFF0C\u542C\u53D6\u9057\u8A00\uFF0C\u63ED\u5F00\u9057\u4F53\u5468\u56F4 20 \u5C3A\u5185\u7684\u6697\u85CF\u7269\u3001\u9677\u9631\u4E0E\u9690\u5F62\u8005\u3002" },
  { key: "swap", name: "\u79FB\u5F62\u6362\u5F71", icon: "mirror", tone: "sky", range: 30, desc: "\u4E0E\u76EE\u6807\u4EA4\u6362\u4F4D\u7F6E\u3002\u654C\u4EBA\u53EF\u505A\u9B45\u529B\u8C41\u514D DC 13\u3002\u53CC\u65B9\u90FD\u4F1A\u89E6\u53D1\u843D\u70B9\u7684\u5730\u9762\u6548\u679C\u3002" },
  { key: "rain", name: "\u9006\u6D41\u96E8", icon: "rain", tone: "ice", range: 30, radius: 2, desc: "\u5728\u534A\u5F84 10 \u5C3A\u5185\u6D47\u706D\u706B\u7130\u3001\u51B2\u8D70\u706F\u6CB9\uFF0C\u5E76\u4E3A\u6240\u6709\u751F\u7269\u6062\u590D 1d# \u751F\u547D\uFF0C\u654C\u4EBA\u4E5F\u80FD\u53D7\u76CA\u3002" },
  { key: "blink", name: "\u6298\u53E0\u5C0F\u5F84", icon: "portal", tone: "violet", range: 30, desc: "\u77AC\u79FB\u81F3\u53EF\u89C1\u7A7A\u5730\uFF0C\u4E0D\u5F15\u53D1\u501F\u673A\u653B\u51FB\u3002\u843D\u70B9\u7684\u673A\u5173\u4E0E\u706B\u7130\u4ECD\u4F1A\u751F\u6548\u3002" },
  { key: "flare", name: "\u843D\u65E5\u788E\u7247", icon: "nova", tone: "fire", range: 40, radius: 1, desc: "\u534A\u5F84 5 \u5C3A\u5185\u9020\u6210 2d# \u706B\u7130\u4F24\u5BB3\uFF0C\u654F\u6377\u8C41\u514D DC 13 \u6210\u529F\u51CF\u534A\u3002\u70B9\u71C3\u547D\u4E2D\u533A\u57DF\u7684\u706F\u6CB9\u3002" },
  { key: "heal", name: "\u996E\u9732", icon: "bloom", tone: "life", range: 0, auto: true, desc: "\u81EA\u8EAB\u6062\u590D 1d# \u751F\u547D\u3002\u6EE1\u8840\u65F6\u4FDD\u7559\u5145\u80FD\u3002" },
  { key: "ward", name: "\u6708\u58F3", icon: "shell", tone: "ice", range: 0, auto: true, desc: "\u83B7\u5F97 1d# + 2 \u70B9\u4E34\u65F6\u62A4\u76FE\uFF0C\u6301\u7EED 10 \u8F6E\uFF0C\u53D6\u8F83\u9AD8\u503C\u3002\u53D7\u4F24\u540E\u89E6\u53D1\u65F6\u9632\u62A4\u4E0B\u4E00\u51FB\u3002" },
  { key: "seek", name: "\u7167\u89C1", icon: "eye", tone: "sun", range: 0, auto: true, desc: "\u63ED\u5F00\u81EA\u8EAB\u5468\u56F4 15 \u5C3A\u5185\u7684\u6697\u85CF\u7269\u3001\u672A\u89E6\u53D1\u9677\u9631\u4E0E\u9690\u5F62\u8005\uFF0C\u4E0D\u80FD\u7A7F\u5899\u3002" },
  { key: "slot", name: "\u5077\u6765\u7684\u6E05\u6668", icon: "moon", tone: "lilac", range: 0, auto: true, desc: "\u6062\u590D\u4E00\u4E2A\u5DF2\u7528\u7684\u4E00\u73AF\u6CD5\u672F\u4F4D\u3002\u82E5\u6CA1\u6709\u7A7A\u7F3A\u5219\u4FDD\u7559\u5145\u80FD\u3002" },
  { key: "oath", name: "\u4E0D\u5760\u4E4B\u7EA6", icon: "oath", tone: "rose", range: 0, desc: "\u5373\u5C06\u88AB\u4F24\u5BB3\u51FB\u5012\u65F6\uFF0C\u6539\u4E3A\u4FDD\u7559 1 \u70B9\u751F\u547D\u3002\u81EA\u52A8\u89E6\u53D1\uFF0C\u4E0D\u5360\u52A8\u4F5C\u3002" },
  { key: "tale", name: "\u81EA\u7531\u53D9\u4E8B", icon: "quill", tone: "gold", range: 60, auto: true, desc: "\u5728\u6218\u62A5\u4E2D\u5199\u5165\u81EA\u5B9A\u4E49\u6548\u679C\uFF0C\u5177\u4F53\u7ED3\u679C\u7531 DM \u88C1\u5B9A\u3002\u4E3B\u52A8\u65F6\u53EF\u70B9\u9009\u4F4D\u7F6E\uFF0C\u88AB\u52A8\u65F6\u8BB0\u5F55\u81EA\u8EAB\u4F4D\u7F6E\u3002" }
];
var triggers = ["\u4E3B\u52A8 \xB7 \u52A8\u4F5C", "\u4E3B\u52A8 \xB7 \u9644\u8D60", "\u547D\u4E2D\u540E", "\u53D7\u4F24\u540E", "\u65BD\u6CD5\u540E", "\u56DE\u5408\u5F00\u59CB", "\u81F4\u547D\u4F24"];
var prices2 = ["\u65E0\u4EE3\u4EF7", "\u5931\u53BB 2 HP", "\u652F\u4ED8 1 \u91D1\u5E01", "\u5348\u591C\u8BC5\u5492"];
var cycles = ["\u5B8C\u6574\u957F\u4F11", "\u77ED\u4F11\u6216\u5B8C\u6574\u957F\u4F11", "\u9ECE\u660E", "\u4EC5 DM \u8865\u5145"];
var dice = [4, 6, 8, 10, 12];
var recipe = (name, base, desc, effect2, charges, when = 0, price = 0, reset = 0, die = 6, bind = true) => ({
  name,
  base,
  desc,
  magic: { effect: effect2, when, price, reset, die },
  charges,
  bind,
  bonus: 0,
  secret: "",
  rarity: "\u73CD\u7A00",
  unknown: false
});
var designs = [
  recipe("\u56DE\u6F6E\u6000\u8868", "\u62A4\u7B26", "\u8868\u9488\u53EA\u5F80\u56DE\u8D70\u3002\u5B83\u8BB0\u5F97\u4F60\u7AD9\u5728\u54EA\u91CC\uFF0C\u5374\u8BB0\u4E0D\u4F4F\u4F60\u82B1\u8FC7\u7684\u94B1\u3002", "anchor", 2, 1, 0, 1),
  recipe("\u6E21\u9E26\u9057\u5631", "\u6212\u6307", "\u5B83\u501F\u4F60\u7684\u8033\u6735\u542C\u6B7B\u8005\u8BF4\u8BDD\u3002\u5348\u591C\uFF0C\u6B7B\u8005\u501F\u8D70\u4F60\u7684\u4E00\u6B21\u5FC3\u8DF3\u3002", "echo", 3, 0, 3, 2),
  recipe("\u5077\u5F71\u620F\u8863", "\u62AB\u98CE", "\u8C22\u5E55\u65F6\uFF0C\u53F0\u4E0A\u7684\u4EBA\u53D1\u73B0\u81EA\u5DF1\u5750\u5728\u89C2\u4F17\u5E2D\u91CC\u3002", "swap", 3, 1, 2, 1, 6, false),
  recipe("\u4E95\u5E95\u7684\u5929\u7A7A", "\u5934\u76D4", "\u7FFB\u8F6C\u8FD9\u53E3\u4E95\uFF0C\u4E00\u5C0F\u5757\u5929\u7A7A\u4FBF\u843D\u5728\u4F60\u6307\u7684\u5730\u65B9\u3002", "rain", 2, 0, 0, 2, 6, false),
  recipe("\u6298\u9875\u65C5\u9774", "\u9774\u5B50", "\u4E24\u9875\u8DEF\u4E66\u4E4B\u95F4\uFF0C\u5939\u7740\u4E00\u6761\u6CA1\u6709\u4EBA\u8D70\u8FC7\u7684\u6377\u5F84\u3002", "blink", 3, 1, 0, 1, 6, false),
  recipe("\u74F6\u4E2D\u9EC4\u660F", "\u5965\u672F\u6CD5\u5668", "\u62E7\u5F00\u74F6\u585E\uFF0C\u653E\u51FA\u88AB\u5077\u8D70\u7684\u6700\u540E\u4E00\u7F15\u65E5\u5149\u3002", "flare", 3, 0, 1, 2, 8),
  recipe("\u996E\u9732\u8537\u8587", "\u77ED\u5251", "\u6BCF\u6B21\u547D\u4E2D\uFF0C\u5251\u67C4\u4E0A\u5C31\u4F1A\u5F00\u4E00\u6735\u5C0F\u82B1\u3002", "heal", 4, 2, 0, 0, 4),
  recipe("\u7B2C\u4E8C\u5C42\u6708\u4EAE", "\u62AB\u98CE", "\u7B2C\u4E00\u51FB\u60CA\u9192\u5B83\uFF0C\u7B2C\u4E8C\u51FB\u624D\u4F1A\u9047\u5230\u5B83\u3002", "ward", 3, 3, 0, 1),
  recipe("\u5B88\u591C\u4EBA\u7684\u7B2C\u4E09\u773C", "\u5934\u76D4", "\u6BCF\u5F53\u5148\u653B\u8F6E\u5230\u4F60\uFF0C\u955C\u7247\u5C31\u4F1A\u7728\u773C\u3002", "seek", 5, 5, 0, 1, 6, false),
  recipe("\u660E\u65E5\u501F\u636E", "\u6212\u6307", "\u6BCF\u5F53\u4F60\u65BD\u6CD5\uFF0C\u8D26\u7C3F\u4F1A\u5411\u660E\u5929\u8D4A\u6765\u4E00\u4E2A\u4E00\u73AF\u6CD5\u672F\u4F4D\u3002", "slot", 2, 4, 2, 2),
  recipe("\u6700\u540E\u4E00\u6839\u706B\u67F4", "\u62A4\u7B26", "\u706B\u67F4\u71C3\u5C3D\u7684\u90A3\u4E00\u523B\uFF0C\u6B7B\u4EA1\u8BA4\u9519\u4E86\u4EBA\u3002", "oath", 1, 6, 0, 3),
  recipe("\u672A\u5BC4\u51FA\u7684\u4FE1", "\u6212\u6307", "\u628A\u4E00\u53E5\u8BDD\u4EA4\u7ED9\u5341\u5E74\u524D\u7684\u81EA\u5DF1\u3002\u7531\u4E3B\u6301\u4EBA\u63CF\u8FF0\u73B0\u5B9E\u4E2D\u6539\u53D8\u7684\u4E00\u5904\u5C0F\u7EC6\u8282\u3002", "tale", 1, 0, 0, 3, 6, false),
  recipe("\u78A7\u9CDE\u4E4B\u543B", "\u6212\u6307", "\u5B83\u76D8\u5728\u65E0\u540D\u6307\u4E0A\uFF0C\u95ED\u773C\u65F6\u770B\u8D77\u6765\u53EA\u662F\u4E00\u9897\u7EFF\u5B9D\u77F3\u3002", "viper", 4, 1, 0, 1, 4)
];
var forgeTable = { effects, triggers, prices: prices2, cycles, dice, designs: [designs[12], ...designs.slice(0, 12)] };
var spec = (m) => effects.find((e) => e.key === m.effect);
var clock = (g) => g.world?.tick || 0;
function validateMagic(base, charges, m) {
  const e = m && spec(m);
  requireThat(catalog[base]?.slot && base !== "\u98DE\u9556" && charges >= 1 && charges <= 12, "\u8BF7\u9009\u62E9\u53EF\u7A7F\u6234\u539F\u578B\u548C 1\u201312 \u6B21\u5145\u80FD");
  requireThat(e && [m.when, m.price, m.reset].every(Number.isInteger) && triggers[m.when] && prices2[m.price] && cycles[m.reset] && dice.includes(m.die), "\u65E0\u6548\u7684\u9B54\u6CD5\u914D\u65B9");
  requireThat(e.key === "oath" ? m.when === 6 && m.price !== 1 : m.when < 2 || m.when < 6 && e.auto, "\u6548\u679C\u4E0E\u89E6\u53D1\u65B9\u5F0F\u6216\u4EE3\u4EF7\u4E0D\u76F8\u5BB9");
  return { effect: e.key, when: m.when, price: m.price, reset: m.reset, die: m.die };
}
function craft(g, v, o, u) {
  if (!o.magic) return;
  v.magic = validateMagic(v.base, v.max, o.magic);
  requireThat(v.magic.effect !== "tale" || !!v.desc, "\u81EA\u7531\u53D9\u4E8B\u9700\u8981\u586B\u5199\u6548\u679C");
  if (o.archive) {
    const shelf = g.patterns ??= [];
    const item = { base: v.base, name: v.name, desc: v.desc || "", secret: v.secret || "", bonus: v.bonus || 0, rarity: v.rarity || "\u73CD\u7A00", bind: !!v.bind, unknown: !!v.unknown, charges: v.max, magic: v.magic };
    if (!shelf.some((p) => JSON.stringify(p) === JSON.stringify(item))) {
      requireThat(shelf.length < 40, "\u6B64\u623F\u95F4\u5DF2\u6709 40 \u5F20\u56FE\u7EB8\uFF0C\u53D6\u6D88\u7559\u5B58\u5373\u53EF\u7EE7\u7EED\u53D1\u653E");
      shelf.unshift(item);
    }
  }
  if (o.ready) {
    requireThat(!g.round && u?.pack && u.k < 4 && o.where === "hero" && !v.unknown, "\u63A2\u7D22\u65F6\u53EF\u5C06\u5DF2\u9274\u5B9A\u7684\u9057\u7269\u76F4\u63A5\u88C5\u7ED9\u5192\u9669\u8005");
    requireThat(!v.bind || u.pack.items.filter((i) => i.bound).length < 3, "\u540C\u8C03\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u89E3\u9664\u4E00\u4EF6\u6216\u53EA\u653E\u5165\u884C\u56CA");
    if (v.bind) v.bound = true;
    switchGear(u.pack, v);
    if (def(v).ac) u.armorOff = false;
    delete u.combo;
  }
  note(g, "system", "\u5DE5\u574A \xB7 " + (v.unknown ? "\u4E00\u4EF6\u672A\u9274\u5B9A\u7684" + v.base : "\u300C" + v.name + "\u300D") + (o.ready ? " \u5DF2\u7531 " + u.name + " \u4F69\u6234" : " \u5DF2\u94F8\u6210"));
}
function preset(n) {
  const d = structuredClone(designs[n]);
  return { ...newGoods(d.base), ...d, custom: true, max: d.charges };
}
function describeMagic(v) {
  const m = v.magic, e = spec(m);
  return triggers[m.when] + " \xB7 " + e.name + " \xB7 " + cycles[m.reset] + "\u8865\u6EE1\n" + e.desc.replaceAll("#", String(m.die)) + (m.price ? "\n\u4EE3\u4EF7 \xB7 " + (m.price === 3 ? "\u5348\u591C\u4ECD\u4F69\u6234\u65F6\u5931\u53BB 1d4 HP\uFF0C\u81F3\u5C11\u4FDD\u7559 1 HP" : prices2[m.price]) : "");
}
var equipped2 = (u, v) => v.magic && v.worn && !v.unknown && (!v.bind || v.bound) && !(u.armorOff && def(v).ac);
function anchor(g, u, v) {
  const a = v.anchor;
  return a && a.owner === u.id && a.map === g.scene.map && a.until > clock(g) ? a : null;
}
function unavailable(g, u, v) {
  const m = v.magic, a = anchor(g, u, v);
  if (!equipped2(u, v)) return "\u9700\u8981\u4F69\u6234\u3001\u9274\u5B9A\u5E76\u6EE1\u8DB3\u540C\u8C03\u8981\u6C42";
  if (a) return "";
  if (!v.charges) return "\u5145\u80FD\u8017\u5C3D \xB7 " + cycles[m.reset];
  if (m.price === 1 && u.hp <= 2) return "\u751F\u547D\u4E0D\u8DB3\u4EE5\u652F\u4ED8\u4EE3\u4EF7";
  if (m.price === 2 && !u.pack.gold) return "\u9700\u8981 1 \u91D1\u5E01";
  if (m.effect === "heal" && u.hp >= profile(u).hp) return "\u751F\u547D\u5DF2\u6EE1";
  if (m.effect === "slot" && u.slots >= slots(u)[0]) return "\u6CA1\u6709\u53EF\u6062\u590D\u7684\u4E00\u73AF\u6CD5\u672F\u4F4D";
  return "";
}
function magicBar(g, u) {
  return (u.pack?.items || []).filter((v) => equipped2(u, v) && v.magic.when < 2).map((v) => {
    const m = v.magic, e = spec(m), a = anchor(g, u, v);
    const why = g.pending ? "\u7B49\u5F85\u53CD\u5E94" : !u.hp || has(g, u, "\u9EBB\u75F9") ? "\u5F53\u524D\u65E0\u6CD5\u884C\u52A8" : g.round && u.id !== g.current ? "\u7B49\u5F85\u56DE\u5408" : g.round && !(m.when ? g.bonus : g.action) ? "\u672C\u56DE\u5408\u5DF2\u7528" + (m.when ? "\u9644\u8D60" : "\u52A8\u4F5C") : unavailable(g, u, v);
    return {
      key: "forge-" + v.id,
      item: v.id,
      name: a ? "\u56DE\u5230\u951A\u70B9" : v.name,
      mode: "invoke",
      icon: e.icon,
      tone: e.tone,
      cost: m.when ? "\u9644\u8D60" : "\u52A8\u4F5C",
      ability: e.name,
      desc: (a ? "\u4F59 " + (a.until - clock(g)) + " \u8F6E \xB7 \u8BB0\u5F55\u751F\u547D " + a.hp + " \xB7 \u8FD4\u7A0B\u4E0D\u518D\u6263\u8D39\n" : "") + describeMagic(v) + "\n" + v.desc,
      why,
      uses: v.charges,
      reach: e.range,
      effect: e.key,
      mark: a
    };
  });
}
function pay(g, u, v) {
  const m = v.magic;
  v.charges = v.charges - 1;
  if (m.price === 1) u.hp -= 2;
  if (m.price === 2) u.pack.gold--;
  note(g, "combat", u.name + " \xB7 " + v.name + " \xB7 " + triggers[m.when] + " \xB7 \u5269\u4F59 " + v.charges + "/" + v.max + ([1, 2].includes(m.price) ? " \xB7 " + prices2[m.price] : ""));
}
function reveal(g, p, range) {
  const near2 = (q) => dist(q, p) <= range && clearLine(g.scene, p, q) && !g.scene.hidden.includes(idx(q));
  const found = [];
  for (const o of g.scene.items) if (near2(o) && (o.concealed || o.kind === "trap" && !o.used && !o.revealed)) {
    delete o.concealed;
    o.revealed = true;
    found.push(o.name);
  }
  for (const t of g.units) if (t.veiled && near2(t)) {
    delete t.veiled;
    found.push(t.name);
  }
  if (found.length) g.scene.undo = [];
  return found.join("\u3001") || "\u6CA1\u6709\u65B0\u7684\u53D1\u73B0";
}
function self(g, u, v, p = u) {
  const m = v.magic;
  if (m.effect === "heal") return "\u6062\u590D " + heal(u, roll2(m.die)) + " HP";
  if (m.effect === "ward") {
    u.ward = { hp: Math.max(u.ward?.hp || 0, 2 + roll2(m.die)), until: clock(g) + 10 };
    return "\u6708\u58F3 \xB7 \u62A4\u76FE " + u.ward.hp;
  }
  if (m.effect === "slot") {
    u.slots++;
    return "\u6062\u590D\u4E00\u73AF\u6CD5\u672F\u4F4D";
  }
  if (m.effect === "seek") return "\u7167\u89C1 \xB7 " + reveal(g, u, 15);
  return "(" + p.x + ", " + p.y + ") \xB7 " + v.desc + " \xB7 \u8BF7\u4E3B\u6301\u4EBA\u88C1\u5B9A";
}
function pulse(g, u, when) {
  if (!u.hp) return;
  for (const v of u.pack?.items || []) {
    if (v.magic?.when !== when || unavailable(g, u, v)) continue;
    pay(g, u, v);
    note(g, "combat", v.name + " \xB7 " + self(g, u, v), u.name);
  }
}
function intercept(g, u, n) {
  if (u.ward && u.ward.until > clock(g)) {
    const absorbed = Math.min(u.ward.hp, n);
    n -= absorbed;
    u.ward.hp -= absorbed;
    if (!u.ward.hp) delete u.ward;
    note(g, "combat", u.name + " \xB7 \u6708\u58F3\u5438\u6536 " + absorbed + " \u70B9\u4F24\u5BB3");
  }
  if (u.hp && n >= u.hp) {
    const v = u.pack?.items.find((i) => i.magic?.when === 6 && !unavailable(g, u, i));
    if (v) {
      pay(g, u, v);
      note(g, "combat", v.name + " \u71C3\u5C3D\uFF0C" + u.name + " \u4FDD\u7559 1 \u70B9\u751F\u547D");
      return u.hp - 1;
    }
  }
  return n;
}
function replenish(u, cycle) {
  for (const v of u.pack?.items || []) if (v.magic && v.magic.reset === cycle) v.charges = v.max;
}
function passing(g, before, after) {
  const crossed = (hour) => Math.floor((before + (8 - hour) * 600) / 14400) < Math.floor((after + (8 - hour) * 600) / 14400);
  for (const u of g.units) {
    if (u.venom && u.venom <= after) {
      delete u.venom;
      note(g, "combat", u.name + " \xB7 \u86C7\u6BD2\u6D88\u9000");
    }
    if (u.ward && u.ward.until <= after) delete u.ward;
    if (crossed(0)) {
      for (const v of u.pack?.items || []) if (u.hp && equipped2(u, v) && v.magic.price === 3) {
        const drain = Math.min(u.hp - 1, roll2(4));
        u.hp -= drain;
        note(g, "story", "\u5348\u591C \xB7 " + v.name + " \u6536\u8D70 " + u.name + " \u7684 " + drain + " HP");
      }
    }
    if (crossed(6)) replenish(u, 2);
    for (const v of u.pack?.items || []) if (v.anchor && v.anchor.until <= after) delete v.anchor;
  }
}
function magicPreview(g, u, v, p) {
  const e = spec(v.magic);
  requireThat(valid(p) && dist(u, p) <= e.range && pass(g.scene, p) && clearLine(g.scene, u, p), "\u8BF7\u9009\u62E9\u5C04\u7A0B\u5185\u89C6\u7EBF\u7545\u901A\u7684\u5730\u683C");
  if (u.k < 4 && g.scene.fog) requireThat(vision(g).includes(idx(p)), "\u76EE\u7684\u5730\u4E0D\u5728\u961F\u4F0D\u89C6\u91CE\u5185");
  const cells2 = [], r = e.radius || 0;
  for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
    const q = { x: p.x + dx, y: p.y + dy };
    if (pass(g.scene, q) && Math.hypot(dx, dy) <= r + 0.49 && clearLine(g.scene, p, q)) cells2.push(idx(q));
  }
  const at = g.units.find((t) => !dist(t, p));
  if (e.key === "viper") requireThat(at && at.hp && !at.veiled && (!g.round || g.order.includes(at.id)), "\u8BF7\u9009\u62E9 30 \u5C3A\u5185\u53EF\u89C1\u7684\u6E05\u9192\u751F\u7269");
  if (e.key === "echo") requireThat(at && !at.hp && (at.k >= 4 || at.death?.dead), "\u8BF7\u9009\u62E9\u4E00\u5177\u654C\u65B9\u9057\u4F53\u6216\u6B7B\u4EA1\u89D2\u8272");
  if (e.key === "blink") requireThat(!at && !solid(g.scene, p) && !u.tied, "\u843D\u70B9\u987B\u4E3A\u7A7A\u5730\uFF0C\u4E14\u81EA\u8EAB\u672A\u53D7\u675F\u7F1A");
  if (e.key === "swap") requireThat(at && at !== u && at.hp && !at.veiled && !at.tied && !u.tied && !solid(g.scene, p) && (!g.round || g.order.includes(at.id)), "\u8BF7\u9009\u62E9\u53EF\u89C1\u4E14\u672A\u88AB\u6346\u7ED1\u7684\u5176\u4ED6\u884C\u52A8\u8005");
  const targets = g.units.filter((t) => cells2.includes(idx(t)) && (e.key === "echo" ? t === at : targetable(t) && (!g.round || g.order.includes(t.id))));
  const friends = targets.filter((t) => ["flare", "viper"].includes(e.key) ? sameSide(u, t) : e.key === "rain" ? !sameSide(u, t) : e.key === "swap" && sameSide(u, t));
  const caution = !friends.length ? "" : e.key === "rain" ? "\u96E8\u6C34\u4E5F\u4F1A\u6CBB\u7597\u654C\u65B9" : e.key === "swap" ? "\u4EA4\u6362\u540C\u4F34\u7684\u4F4D\u7F6E" : "\u53EF\u80FD\u4F24\u53CA\u53CB\u65B9";
  return { cells: cells2, targets: targets.filter((t) => !t.veiled).map((t) => t.id), friends: friends.map((t) => t.id), caution, confirm: friends.map((t) => t.id).sort().join(",") };
}
function relocate(g, u, p) {
  u.x = p.x;
  u.y = p.y;
  u.trail = [idx(p)];
  if (!hazard(g, u, u)) step(g, u, u);
}
function invoke(g, u, c) {
  const v = u.pack?.items.find((i) => i.id === c.order?.key);
  requireThat(v && v.magic && v.magic.when < 2, "\u627E\u4E0D\u5230\u4E3B\u52A8\u9057\u7269");
  const m = v.magic, e = spec(m), a = anchor(g, u, v);
  const reason = unavailable(g, u, v);
  requireThat(!reason, reason);
  requireThat(!g.round || (m.when ? g.bonus : g.action), "\u52A8\u4F5C\u5DF2\u7ECF\u6D88\u8017");
  const from = { x: u.x, y: u.y }, p = e.range ? { x: c.x, y: c.y } : from;
  const preview = magicPreview(g, u, v, p);
  if (preview.confirm) requireThat(c.confirm === preview.confirm, "\u8BF7\u786E\u8BA4 \xB7 " + preview.caution);
  if (a) requireThat(pass(g.scene, a) && !solid(g.scene, a) && !u.tied && !g.units.some((t2) => t2 !== u && !dist(t2, a)), "\u951A\u70B9\u5DF2\u88AB\u5360\u636E\u6216\u65E0\u6CD5\u8FD4\u56DE");
  if (g.round) {
    if (m.when) g.bonus = false;
    else g.action = false;
  } else advance(g, 1);
  if (!a) {
    const late = unavailable(g, u, v);
    requireThat(!late, late);
    pay(g, u, v);
  }
  const t = g.units.find((t2) => !dist(t2, p));
  const targets = g.units.filter((t2) => preview.cells.includes(idx(t2)) && targetable(t2) && (!g.round || g.order.includes(t2.id)));
  let result = "";
  switch (e.key) {
    case "viper": {
      const saved = saving(g, t, 2, 13, "\u7075\u86C7\u54AC\u51FB");
      const raw = roll2(m.die);
      const n = mitigate(g, t, saved ? Math.floor(raw / 2) : raw, "\u6BD2\u7D20");
      hurt(g, t, n);
      if (!saved && t.hp) t.venom = clock(g) + 3;
      result = "\u7075\u86C7\u54AC\u51FB \xB7 " + t.name + " \u53D7\u5230 " + n + " \u70B9\u6BD2\u7D20\u4F24\u5BB3" + (saved ? " \xB7 \u8C41\u514D\u6210\u529F" : t.hp ? " \xB7 \u4E2D\u6BD2 3 \u8F6E" : " \xB7 \u5012\u4E0B");
      break;
    }
    case "anchor":
      if (a) {
        delete v.anchor;
        const n = heal(u, Math.max(0, a.hp - u.hp));
        relocate(g, u, a);
        result = "\u65F6\u5149\u56DE\u6D41 \xB7 \u8FD4\u56DE\u539F\u683C\uFF0C\u6062\u590D " + n + " HP";
      } else {
        v.anchor = { ...from, map: g.scene.map, hp: u.hp, owner: u.id, until: clock(g) + 10 };
        result = "\u5DF2\u8BB0\u5F55 " + u.hp + " HP \xB7 10 \u8F6E\u5185\u518D\u6B21\u4F7F\u7528\u53EF\u8FD4\u56DE";
      }
      break;
    case "echo": {
      const words = t.epitaph || "\u6211\u53EA\u8BB0\u5F97\uFF0C\u6700\u540E\u4E00\u9635\u98CE\u7A7F\u8FC7\u4E86\u6211\u7684\u8EAB\u4F53\u3002";
      result = t.name + "\u300C" + words + "\u300D \xB7 " + reveal(g, p, 20);
      break;
    }
    case "blink":
      relocate(g, u, p);
      result = "\u6298\u53E0\u5C0F\u5F84 \xB7 \u62B5\u8FBE\u843D\u70B9";
      break;
    case "swap":
      if (!sameSide(u, t) && saving(g, t, 5, 13, "\u62B5\u6297\u6362\u5F71")) result = t.name + " \u6323\u8131\u4E86\u5F71\u5B50";
      else {
        relocate(g, t, from);
        relocate(g, u, p);
        result = "\u4E0E " + t.name + " \u4EA4\u6362\u4F4D\u7F6E";
      }
      break;
    case "rain": {
      let n = 0;
      g.scene.zones = (g.scene.zones || []).filter((z) => {
        if (preview.cells.includes(idx(z)) && ["fire", "oil"].includes(z.kind)) {
          n++;
          return false;
        }
        return true;
      });
      const hp = roll2(m.die);
      let total = 0;
      for (const t2 of targets) total += heal(t2, hp);
      result = "\u6D17\u53BB " + n + " \u5904\u706B\u6CB9 \xB7 \u5171\u6062\u590D " + total + " HP";
      break;
    }
    case "flare": {
      const total = roll2(m.die) + roll2(m.die);
      for (const t2 of targets) {
        const n = mitigate(g, t2, saving(g, t2, 1, 13, "\u843D\u65E5\u788E\u7247") ? Math.floor(total / 2) : total, "\u706B\u7130");
        if (n) delete t2.veiled;
        hurt(g, t2, n);
        note(g, "combat", t2.name + " \xB7 \u706B\u7130 " + n);
      }
      for (const i of preview.cells) lightOil(g, pos(i));
      result = "\u843D\u65E5\u788E\u7247 \xB7 \u6CE2\u53CA " + targets.length + " \u4EBA";
      break;
    }
    default:
      result = self(g, u, v, p);
  }
  flash(g, a ? [idx(a)] : preview.cells, e.name, e.tone === "fire" ? "fire" : e.tone === "life" ? "heal" : ["sky", "ice"].includes(e.tone) ? "ice" : "arcane", from, a || p, e.icon);
  note(g, "combat", result, u.name);
}

// v:lib/world.ts
var state = (g) => g.world ??= { tick: 0, food: true, water: false, cycle: true };
var now = (g) => state(g).tick;
var day = (g) => Math.floor(now(g) / 14400) + 1;
var zones = (g) => g.scene.zones ??= [];
var zone = (g, p, k) => zones(g).find((z) => !dist(z, p) && z.kind === k);
var erase = (g, z) => {
  g.scene.zones = zones(g).filter((t) => t !== z);
};
var create = (g, p, kind2, duration = 0) => {
  requireThat(zones(g).length < 250, "\u8BF7\u5148\u6E05\u7406\u5730\u9762");
  const z = { x: p.x, y: p.y, kind: kind2, id: crypto.randomUUID() };
  if (duration) z.until = now(g) + duration;
  zones(g).push(z);
  return z;
};
function timeLight(g) {
  const h = (8 + now(g) / 600) % 24;
  if (state(g).cycle && g.scene.sky !== "rain") g.scene.sky = h >= 6 && h < 18 ? "day" : "night";
}
function advance(g, beats, rest = false) {
  if (!rest && now(g) % 14400 + beats >= 14400) {
    for (const t of g.units.filter((t2) => t2.k < 4 && t2.hp)) {
      const food2 = provision(g, t, "food"), water2 = provision(g, t, "water");
      t.hungry = [food2 === "\u7F3A\u5C11" ? "\u7F3A\u7CAE" : "", water2 === "\u7F3A\u5C11" ? "\u7F3A\u6C34" : ""].filter(Boolean).join("\u3001");
      note(g, "system", t.name + " \u65E5\u7ED3 \xB7 \u53E3\u7CAE " + food2 + " / \u996E\u6C34 " + water2);
    }
  }
  if (!g.round) for (const u of g.units) {
    u.reacted = u.shield = false;
    if (u.focus && (u.focus.left -= beats) <= 0) release(g, u);
    if (beats === 1) turnEnd(g, u);
  }
  const old = Math.floor(now(g) / 600);
  state(g).tick += beats;
  passing(g, now(g) - beats, now(g));
  if (old !== Math.floor(now(g) / 600)) timeLight(g);
  for (const s of [g.scene, g.vault?.scene]) if (s?.zones) s.zones = s.zones.filter((z) => !z.until || z.until > now(g));
  for (const u of g.units) if (u.torch && u.torch <= now(g)) {
    delete u.torch;
    note(g, "system", u.name + " \u7684\u706B\u628A\u71C3\u5C3D\u4E86");
  }
}
var names2 = { food: "\u53E3\u7CAE\uFF081 \u65E5\uFF09", water: "\u6C34\u888B\uFF08\u76DB\u6EE1\uFF09", empty: "\u7A7A\u6C34\u888B", bed: "\u94FA\u76D6\u5377", rope: "\u9EBB\u7EF3\uFF0850 \u5C3A\uFF09", oil: "\u706F\u6CB9\uFF081 \u74F6\uFF09", ball: "\u6EDA\u73E0\u888B\uFF081,000 \u9897\uFF09", torch: "\u706B\u628A", tools: "\u76D7\u8D3C\u5DE5\u5177", tinder: "\u706B\u7ED2\u76D2" };
function tag(name) {
  return Object.keys(names2).find((k) => names2[k] === name) || "";
}
function kind(r) {
  if (r.i !== void 0) return tag(contents(r.v)?.[r.i]?.name || "");
  return tag(r.v.supply?.name || r.v.base);
}
function supply2(b, k) {
  for (const v of b.items) {
    if (v.worn || v.bound || v.unknown || v.bind) continue;
    if (kind({ b, v }) === k) return { b, v };
    const part = contents(v)?.find((p) => p.left && tag(p.name) === k);
    if (part) return { b, v, i: part.index };
  }
}
function spend(r) {
  const { b, v, i } = r;
  const water2 = kind(r) === "water";
  if (i === void 0) take(b, v, 1);
  else {
    const p = contents(v)?.[i];
    requireThat(p && p.left > 0, "\u5957\u7EC4\u4E2D\u8BE5\u7269\u54C1\u5DF2\u7528\u5C3D");
    if (v.qty > 1) {
      requireThat(b.items.length < 300, "\u884C\u56CA\u5DF2\u6EE1");
      b.items.push({ ...structuredClone(v), id: crypto.randomUUID(), qty: v.qty - 1 });
      v.qty = 1;
    }
    const count = (v.parts ??= {})[i] ??= { used: 0, out: 0 };
    count.used++;
  }
  if (water2) put(b, newGoods(names2.empty));
}
function provision(g, u, k) {
  if (!state(g)[k]) return "\u514D\u6263";
  if (u[k] === day(g)) return "\u4ECA\u65E5\u5DF2\u7528";
  const r = supply2(u.pack, k) || supply2(g.store, k);
  if (!r) return "\u7F3A\u5C11";
  const src = (r.b === g.store ? "\u4ED3\u5E93" : "\u968F\u8EAB") + (r.i === void 0 ? "" : "\xB7" + r.v.base.replace("\u5957\u7EC4", ""));
  spend(r);
  u[k] = day(g);
  return src;
}
function camp(g, commit = false) {
  if (!commit) g = structuredClone(g);
  const rows = [];
  for (const u of g.units.filter((t) => t.k < 4)) {
    const ok = !!u.hp && !u.death?.dead;
    const food2 = ok ? provision(g, u, "food") : "\u2014";
    const water2 = ok ? provision(g, u, "water") : "\u2014";
    const bed = !!supply2(u.pack, "bed");
    const full = ok && food2 !== "\u7F3A\u5C11" && water2 !== "\u7F3A\u5C11";
    rows.push({ id: u.id, name: u.name, food: food2, water: water2, bed, full, ok });
    if (commit && ok) {
      if (full) {
        u.hp = profile(u).hp;
        u.breathUsed = false;
        restore(u);
        for (const v of u.pack.items) if (v.max && !v.magic) v.charges = v.max;
        replenish(u, 0);
        replenish(u, 1);
        delete u.hungry;
      } else {
        u.hungry = [food2 === "\u7F3A\u5C11" ? "\u7F3A\u7CAE" : "", water2 === "\u7F3A\u5C11" ? "\u7F3A\u6C34" : ""].filter(Boolean).join("\u3001");
        if (bed && u.hp < profile(u).hp - 1) heal(u, 1);
      }
      note(g, "system", u.name + " \xB7 \u53E3\u7CAE " + food2 + " / \u996E\u6C34 " + water2 + " \xB7 " + (full ? "\u5B8C\u5168\u6062\u590D" : u.hungry + "\uFF0C\u672A\u5B8C\u5168\u6062\u590D"));
    }
  }
  if (commit) {
    requireThat(rows.some((r) => r.ok), "\u6CA1\u6709\u53EF\u4F11\u606F\u7684\u5192\u9669\u8005");
    const before = day(g);
    advance(g, Math.max(4800, 14400 - now(g) % 14400), true);
    note(g, "story", "\u7B2C " + before + " \u65E5\u624E\u8425\u7ED3\u675F \xB7 " + rows.filter((r) => r.full).length + " \u4EBA\u5B8C\u5168\u6062\u590D\uFF0C" + rows.filter((r) => r.ok && !r.full).length + " \u4EBA\u7F3A\u8865\u7ED9");
  }
  return rows;
}
function shortBed(g, u) {
  if (u.hp && u.bedDay !== day(g) && supply2(u.pack, "bed") && u.hp < profile(u).hp) {
    u.bedDay = day(g);
    note(g, "system", u.name + " \u4F7F\u7528\u94FA\u76D6\u5377\u77ED\u4F11 \xB7 \u6062\u590D " + heal(u, 2) + " HP");
  }
}
function lightOil(g, p) {
  const oil2 = zone(g, p, "oil");
  if (!oil2) return false;
  erase(g, oil2);
  const spill = zone(g, p, "potion");
  if (spill) erase(g, spill);
  const fire = zone(g, p, "fire") || create(g, p, "fire", 3);
  fire.until = now(g) + 3;
  note(g, "combat", "\u706F\u6CB9\u71C3\u8D77 \xB7 \u6301\u7EED 3 \u8F6E");
  for (const t of g.units) if (!dist(t, p)) burn(g, t);
  return true;
}
function burn(g, u) {
  if (u.burnAt === now(g)) return;
  const n = mitigate(g, u, roll2(4), "\u706B\u7130");
  u.burnAt = now(g);
  hurt(g, u, n);
  note(g, "combat", u.name + " \u5728\u706B\u4E2D\u53D7\u5230 " + n + " \u70B9\u4F24\u5BB3");
}
function hazard(g, u, p, enter = true) {
  if (zone(g, p, "fire")) burn(g, u);
  if (!u.hp) return true;
  if (enter && zone(g, p, "ball") && !has(g, u, "\u5012\u5730") && !saving(g, u, 1, 10, "\u5730\u9762\u6EDA\u73E0")) {
    ;
    (u.conditions ??= []).push("\u5012\u5730");
    note(g, "combat", u.name + " \u6ED1\u5012\u5E76\u505C\u6B62\u79FB\u52A8");
    return true;
  }
  return false;
}
function scatter(g, p, k) {
  if (k === "oil") {
    if (!zone(g, p, "oil")) create(g, p, "oil", 100);
    if (zone(g, p, "fire") || g.scene.items.some((o) => o.kind === "light" && o.bright && !dist(o, p))) lightOil(g, p);
  } else if (k === "ball") {
    for (const x of [p.x, p.x + 1]) for (const y of [p.y, p.y + 1]) {
      const t = { x, y };
      if (pass(g.scene, t) && !solid(g.scene, t) && clearLine(g.scene, p, t) && !zone(g, t, "ball")) create(g, t, "ball");
    }
  } else if (k === "potion" && !zone(g, p, "fire")) create(g, p, k, 10);
}
function thrown(g, u, v, p, c) {
  const t = g.units.find((a) => a !== u && !dist(a, p) && a.hp);
  const k = tag(v.supply?.name || v.base), glass = v.base === "\u6CBB\u7597\u836F\u6C34" || k === "oil";
  let result = "";
  if (t) {
    requireThat(!sameSide(u, t) || c.confirm === t.id, "\u8BF7\u786E\u8BA4\u6295\u5411\u540C\u4F34");
    const stats2 = profile(u).stats;
    const die = checkDice(u, has(g, u, "\u4E2D\u6BD2") || has(g, u, "\u5931\u660E") ? -1 : 0).value;
    const bonus = mod2(stats2[0]), hit = die === 20 || die !== 1 && die + bonus >= ac(g, t);
    const mass = unitWeight(v) * v.qty;
    const soft = ["food", "rope", "bed", "empty"].includes(k) || ["\u62AB\u98CE", "\u7EB8\u5F20", "\u6BDB\u6BEF", "\u7F8A\u76AE\u7EB8"].includes(v.supply?.name || v.base);
    const n = hit && !soft && mass >= 0.25 ? mitigate(g, t, glass ? 1 : Math.max(1, roll2(mass >= 5 ? 6 : 4) + (mass >= 2 ? bonus : 0)), "\u949D\u51FB") : 0;
    if (n) hurt(g, t, n);
    result = " \xB7 " + t.name + " " + (die + bonus) + " \u5BF9 AC " + ac(g, t) + (hit ? " \u547D\u4E2D\uFF0C" + n + " \u70B9\u51B2\u51FB\u4F24\u5BB3" : " \u672A\u547D\u4E2D");
  }
  const landed = { x: p.x, y: p.y };
  if (glass) {
    const potion = v.base === "\u6CBB\u7597\u836F\u6C34";
    scatter(g, p, potion ? "potion" : "oil");
    result += potion ? zone(g, p, "potion") ? " \xB7 \u788E\u88C2\uFF0C\u836F\u6DB2\u9700\u4FEF\u8EAB\u996E\u7528" : " \xB7 \u836F\u6DB2\u84B8\u53D1" : " \xB7 \u74F6\u788E\uFF0C\u706F\u6CB9\u6D12\u843D";
  } else g.store.drops.push({ ...landed, map: g.scene.map, goods: v, origin: { x: u.x, y: u.y }, flight: crypto.randomUUID() });
  flash(g, [idx(p)], titleOf(v), "sun", u, p, "\u6295\u63B7");
  note(g, "combat", u.name + " \u6295\u51FA " + titleOf(v) + result);
}
function action(g, u, c) {
  requireThat(u.hp && !has(g, u, "\u9EBB\u75F9"), "\u89D2\u8272\u65E0\u6CD5\u884C\u52A8");
  if (g.round) {
    requireThat(g.current === u.id && g.turn === c.turn, "\u8BF7\u5728\u81EA\u5DF1\u7684\u56DE\u5408\u4F7F\u7528");
    requireThat(g.action, "\u52A8\u4F5C\u5DF2\u7528");
    g.action = false;
  }
}
function by(g, u, p, range = 5) {
  requireThat(valid(p) && dist(u, p) <= range && clearLine(g.scene, u, p) && !g.scene.hidden.includes(idx(p)), "\u8BF7\u5148\u9760\u8FD1\u76EE\u6807\u5E76\u4FDD\u6301\u89C6\u7EBF");
}
function tie(g, u, p, r, c) {
  if (c.name === "bind") {
    by(g, u, p);
    const other = g.units.find((t) => !dist(t, p));
    requireThat(other && !other.tied, "\u8BF7\u9009\u62E9\u672A\u88AB\u6346\u7ED1\u7684\u89D2\u8272");
    requireThat(!sameSide(u, other) || c.confirm === other.id, "\u8BF7\u786E\u8BA4\u6346\u7ED1\u53CB\u519B");
    if (other !== u && other.hp && !has(g, other, "\u9EBB\u75F9") && saving(g, other, 1, 12, "\u8EB2\u907F\u6346\u7ED1")) return;
    spend(r);
    other.tied = true;
    return note(g, "combat", u.name + " \u7528\u9EBB\u7EF3\u6346\u4F4F\u4E86 " + other.name);
  }
  by(g, u, p, 50);
  requireThat(pass(g.scene, p) && !solid(g.scene, p) && dist(u, p) > 0, "\u9700\u8981\u4E24\u4E2A\u53EF\u7AD9\u7ACB\u7684\u7EF3\u7AEF");
  const z = create(g, u, "rope");
  z.ex = p.x;
  z.ey = p.y;
  spend(r);
  note(g, "system", u.name + " \u67B6\u8BBE\u7EF3\u7D22 \xB7 \u70B9\u51FB\u4EFB\u4E00\u7EF3\u7AEF\u6500\u8D8A\u6216\u56DE\u6536");
}
function locks(g, u, p) {
  by(g, u, p);
  const o = g.scene.items.find((t) => !dist(t, p) && !t.used && ["chest", "trap"].includes(t.kind));
  const proficient = u.card?.tools.includes("\u76D7\u8D3C\u5DE5\u5177") || role(u) === 2;
  const score = checkDice(u, 0).value + mod2(profile(u).stats[1]) + (proficient ? 2 : 0);
  if (!o) return note(g, "system", "\u6CA1\u6709\u53D1\u73B0\u53EF\u64CD\u4F5C\u7684\u9501\u6216\u673A\u5173");
  const dc = o.dc || 12;
  o.revealed = true;
  if (score >= dc) {
    if (o.kind === "trap") o.used = true;
    else o.locked = false;
    g.scene.undo = [];
  }
  note(g, "roll", u.name + (proficient ? " \xB7 \u5DE5\u5177\u719F\u7EC3 +2" : "") + " \xB7 " + (o.kind === "trap" ? "\u89E3\u9664\u9677\u9631" : "\u5F00\u9501") + " " + score + " / DC " + dc + (score >= dc ? " \u6210\u529F" : " \u5931\u8D25"), u.name, score);
}
function perform(g, u, r, c) {
  const k = kind(r);
  const p = { x: c.x ?? u.x, y: c.y ?? u.y };
  const log = (s) => note(g, "system", u.name + " \xB7 " + s);
  if (k === "tools") return locks(g, u, p);
  if (k === "rope") return tie(g, u, p, r, c);
  if (k === "bed") return log("\u94FA\u76D6\u5377\u968F\u8EAB\u643A\u5E26\uFF0C\u624E\u8425\u65F6\u81EA\u52A8\u4F7F\u7528");
  if (k === "empty") {
    by(g, u, p);
    const tap = g.scene.items.find((o) => !dist(o, p) && /水井|泉水|水桶|水源|水池/.test(o.name));
    requireThat(tap, "\u8BF7\u5728\u6C34\u4E95\u3001\u6C34\u6E90\u6216\u6C34\u6876\u65C1\u8865\u5145");
    spend(r);
    put(r.b, newGoods(names2.water));
    return log("\u6C34\u888B\u5DF2\u88C5\u6EE1");
  }
  if (k === "tinder" || c.name === "ignite") {
    requireThat(k === "tinder" || (u.torch ?? 0) > now(g), "\u9700\u8981\u71C3\u7740\u7684\u706B\u628A\u6216\u706B\u7ED2\u76D2");
    by(g, u, p);
    requireThat(lightOil(g, p), "\u6B64\u5904\u6CA1\u6709\u53EF\u70B9\u71C3\u7684\u706F\u6CB9");
    return;
  }
  if (k === "water" && c.name === "pour") {
    by(g, u, p);
    const fire = zone(g, p, "fire");
    if (fire) erase(g, fire);
    const light2 = g.scene.items.find((o) => o.kind === "light" && !dist(o, p));
    if (light2) {
      light2.bright = false;
      light2.extinguished = true;
      g.scene.undo = [];
    }
    spend(r);
    return log(fire || light2 ? "\u6D47\u706D\u706B\u7130\uFF0C\u7559\u4E0B\u7A7A\u6C34\u888B" : "\u6D12\u51FA\u6E05\u6C34\uFF0C\u7559\u4E0B\u7A7A\u6C34\u888B");
  }
  if (k === "torch") {
    requireThat((u.torch ?? 0) <= now(g), "\u5DF2\u7ECF\u4E3E\u7740\u70B9\u71C3\u7684\u706B\u628A");
    u.torch = now(g) + 600;
    spend(r);
    return log("\u70B9\u4EAE\u706B\u628A \xB7 \u53EF\u71C3\u70E7 60 \u5206\u949F");
  }
  if (k === "oil" || k === "ball") {
    by(g, u, p);
    requireThat(pass(g.scene, p) && !solid(g.scene, p), "\u8BF7\u9009\u62E9\u5730\u9762");
    scatter(g, p, k);
    spend(r);
    return log(k === "oil" ? "\u6CFC\u6D12\u706F\u6CB9" : "\u94FA\u5F00\u6EDA\u73E0 \xB7 10 \u5C3A\u65B9\u5F62\u533A\u57DF");
  }
  if (k === "food" || k === "water") {
    u[k] = day(g);
    spend(r);
    return log(k === "food" ? "\u5403\u4E0B\u4E00\u65E5\u53E3\u7CAE" : "\u559D\u6C34\uFF0C\u7559\u4E0B\u7A7A\u6C34\u888B");
  }
  throw Error("\u8BF7\u9009\u62E9\u5176\u4ED6\u7528\u9014\u5E76\u63D0\u4EA4\u4E3B\u6301\u4EBA");
}
function field(g, who, c, u) {
  const w = state(g), name = c.name, dm = who === "DM";
  if (name === "clock" || name === "rule") {
    requireThat(dm && !g.round, "\u4EC5\u4E3B\u6301\u4EBA\u5728\u63A2\u7D22\u65F6\u53EF\u8C03\u6574");
    if (name === "clock") {
      requireThat([10, 60, 360].includes(c.value), "\u8BF7\u9009\u62E9\u7ECF\u8FC7\u65F6\u95F4");
      advance(g, c.value * 10);
      return note(g, "system", "\u65F6\u95F4\u8FC7\u53BB " + c.value + " \u5206\u949F");
    }
    requireThat(c.text === "water" || c.text === "food" || c.text === "cycle", "\u8BF7\u9009\u62E9\u751F\u5B58\u89C4\u5219");
    w[c.text] = !w[c.text];
    if (c.text === "cycle" && w.cycle) timeLight(g);
    return note(g, "system", "\u4E3B\u6301\u4EBA\u5DF2\u8C03\u6574\u624E\u8425\u89C4\u5219");
  }
  requireThat(u && u.pack && (dm || u.owner === who), "\u8BF7\u9009\u62E9\u81EA\u5DF1\u7684\u89D2\u8272");
  const p = { x: c.x, y: c.y };
  if (name === "other") {
    const v = u.pack.items.find((t) => t.id === c.order?.key);
    const o2 = g.scene.items.find((t) => t.id === c.target);
    const label = v ? titleOf(v) : o2?.name;
    requireThat(label && c.text?.trim() && (dm || !o2 || !o2.concealed && vision(g).includes(idx(o2))), "\u8BF7\u63CF\u8FF0\u5177\u4F53\u7528\u9014");
    return handle(g, who, { op: "declare", id: u.id, text: "\u300C" + label + "\u300D" + c.text.trim() });
  }
  if (name === "stand" || name === "prone") {
    requireThat(u.hp && !has(g, u, "\u9EBB\u75F9") && (!g.round || g.turn === c.turn && g.current === u.id), "\u5F53\u524D\u65E0\u6CD5\u6539\u53D8\u59FF\u6001");
    if (name === "stand") return getUp(g, u);
    if (!has(g, u, "\u5012\u5730")) (u.conditions ??= []).push("\u5012\u5730");
    return note(g, "system", u.name + " \u4E3B\u52A8\u4FEF\u5367");
  }
  action(g, u, c);
  if (name === "untie") {
    const t = g.units.find((t2) => t2.id === c.target);
    requireThat(t?.tied, "\u76EE\u6807\u672A\u88AB\u675F\u7F1A");
    by(g, u, t);
    if (t === u && !saving(g, u, profile(u).stats[0] >= profile(u).stats[1] ? 0 : 1, 12, "\u6323\u8131\u7EF3\u7D22")) return;
    delete t.tied;
    put(u.pack, newGoods(names2.rope));
    return note(g, "system", u.name + " \u89E3\u5F00\u4E86\u7EF3\u7D22");
  }
  if (name === "ignite" && !c.order?.key) {
    by(g, u, p);
    requireThat((u.torch ?? 0) > now(g), "\u5148\u70B9\u4EAE\u706B\u628A\u6216\u4F7F\u7528\u706B\u7ED2\u76D2");
    requireThat(lightOil(g, p), "\u6B64\u5904\u6CA1\u6709\u706F\u6CB9");
    return;
  }
  if (name === "use" || name === "pour" || name === "bind" || name === "ignite") {
    const v = u.pack.items.find((t) => t.id === c.order?.key), i = c.order?.index;
    requireThat(v && !v.unknown && (!v.bind || v.bound), "\u627E\u4E0D\u5230\u53EF\u7528\u7269\u54C1");
    if (i !== void 0) requireThat(Number.isInteger(i) && i >= 0 && contents(v)?.[i]?.left, "\u5957\u7EC4\u4E2D\u6CA1\u6709\u6B64\u7269\u54C1");
    return perform(g, u, { v, b: u.pack, i }, c);
  }
  if (["sip", "cross", "recover", "sweep"].includes(name)) {
    const z = zones(g).find((t) => t.id === c.target);
    requireThat(z, "\u5730\u9762\u72B6\u6001\u5DF2\u53D8\u5316");
    if (name === "sip") {
      requireThat(z.kind === "potion", "\u4E0D\u662F\u836F\u6DB2");
      by(g, u, z);
      if (!has(g, u, "\u5012\u5730")) (u.conditions ??= []).push("\u5012\u5730");
      const restored = heal(u, roll2(4) + roll2(4) + 2);
      erase(g, z);
      flash(g, [idx(u)], "\u996E\u4E0B\u836F\u6DB2", "heal", u, u, "\u6CBB\u6108");
      return note(g, "combat", u.name + " \u4FEF\u5367\u996E\u7528\u836F\u6DB2 \xB7 \u6062\u590D " + restored + " HP\uFF0C\u4ECD\u5904\u4E8E\u5012\u5730\u59FF\u6001");
    }
    if (name === "sweep") {
      by(g, u, z);
      requireThat(z.kind === "ball", "\u5730\u4E0A\u6CA1\u6709\u6EDA\u73E0");
      erase(g, z);
      return note(g, "system", u.name + " \u626B\u5F00\u4E00\u683C\u6EDA\u73E0");
    }
    requireThat(z.kind === "rope", "\u672A\u627E\u5230\u7EF3\u7D22");
    const end = { x: z.ex, y: z.ey };
    const nearSide = dist(u, z) <= dist(u, end) ? z : end;
    by(g, u, nearSide);
    if (name === "recover") {
      put(u.pack, newGoods(names2.rope));
      erase(g, z);
      return note(g, "system", u.name + " \u6536\u56DE\u4E86\u9EBB\u7EF3");
    }
    const dest = nearSide === z ? end : z;
    requireThat(!u.tied && profile(u).speed > 0 && !dist(u, nearSide), "\u8BF7\u79FB\u52A8\u81F3\u7EF3\u7AEF\u5E76\u89E3\u9664\u675F\u7F1A");
    requireThat(pass(g.scene, dest) && !solid(g.scene, dest) && clearLine(g.scene, u, dest) && !g.units.some((t) => !dist(t, dest)), "\u7EF3\u7AEF\u88AB\u5360\u7528\u6216\u8DEF\u7EBF\u88AB\u963B\u65AD");
    requireThat(!g.round || g.move >= (has(g, u, "\u5012\u5730") ? 10 : 5), "\u81F3\u5C11\u9700\u8981 5 \u5C3A\u79FB\u52A8");
    walk(g, u, { path: [idx(dest)], ignored: [] });
    return note(g, "system", u.name + " \u5C1D\u8BD5\u501F\u7EF3\u6500\u8D8A");
  }
  if (name === "search") {
    g.scene.undo = [];
    let n = 0;
    const score2 = checkDice(u, 0).value + mod2(profile(u).stats[4]);
    for (const o2 of g.scene.items) if ((o2.kind === "trap" && !o2.used && !o2.revealed || o2.concealed) && dist(o2, u) <= 10 && clearLine(g.scene, u, o2) && score2 >= (o2.dc || 12)) {
      o2.revealed = true;
      delete o2.concealed;
      n++;
    }
    return note(g, "roll", u.name + " \u8FD1\u5904\u641C\u7D22 " + score2 + " \xB7 \u53D1\u73B0 " + n + " \u5904", u.name, score2);
  }
  const o = g.scene.items.find((t) => t.id === c.target);
  requireThat(o && ["chest", "prop"].includes(o.kind) && (dm || !o.concealed && vision(g).includes(idx(o))), "\u8BF7\u9009\u53EF\u64CD\u4F5C\u7684\u5BB9\u5668\u6216\u9648\u8BBE");
  by(g, u, o);
  requireThat(!o.device || name === "hide", "\u8FD9\u662F\u56FA\u5B9A\u673A\u5173\uFF0C\u4F7F\u7528\u653B\u51FB\u6216\u6CD5\u672F\u7834\u574F\uFF0C\u6216\u4EA4\u7ED9\u4E3B\u6301\u4EBA\u88C1\u5B9A");
  g.scene.undo = [];
  if (name === "push") {
    requireThat(valid(p) && pass(g.scene, p) && dist(o, p) === 5 && !solid(g.scene, p) && clearLine(g.scene, o, p) && !g.units.some((t) => !dist(t, p)), "\u8BF7\u9009\u7269\u4EF6\u76F8\u90BB\u7684\u7A7A\u5730");
    if (o.fixed && profile(u).stats[0] < 12) requireThat(dm, "\u91CD\u7269\u9700\u8981\u540C\u4F34\u5E2E\u52A9\uFF0C\u53EF\u901A\u8FC7\u5176\u4ED6\u7528\u9014\u58F0\u660E");
    o.fixed = false;
    Object.assign(o, p);
    return note(g, "system", u.name + " \u642C\u52A8\u4E86 " + o.name);
  }
  if (name === "hide") {
    o.concealed = !o.concealed;
    return note(g, "system", u.name + " \u6539\u53D8\u4E86\u9648\u8BBE\u7684\u85CF\u533F\u72B6\u6001");
  }
  if (name === "take") {
    requireThat(o.kind === "prop", "\u5B9D\u7BB1\u8BF7\u4F7F\u7528\u642C\u52A8\uFF0C\u6216\u4EA4\u7ED9 DM \u88C1\u5B9A");
    const v = newGoods("\u6742\u7269", o.name);
    v.desc = o.text;
    v.custom = true;
    v.secret = o.secret;
    put(u.pack, v);
    g.scene.items = g.scene.items.filter((x) => x !== o);
    return note(g, "system", u.name + " \u6536\u8D77\u4E86 " + o.name);
  }
  requireThat(name === "break", "\u672A\u77E5\u4E92\u52A8");
  const score = checkDice(u, 0).value + mod2(profile(u).stats[0]);
  if (score < (o.dc || 12)) return note(g, "roll", u.name + " \u7834\u574F\u68C0\u5B9A " + score + " \u672A\u901A\u8FC7");
  if (o.kind === "chest") {
    o.locked = false;
    o.name = o.name.replace(/^破损的/, "");
    o.name = "\u7834\u635F\u7684" + o.name;
  } else g.scene.items = g.scene.items.filter((x) => x !== o);
  note(g, "system", u.name + " \u7834\u574F\u4E86 " + o.name);
}

// v:host.ts
var import_node_http = __toESM(require("node:http"));
var import_node_fs = require("node:fs");
var import_node_path = __toESM(require("node:path"));
var import_node_os = __toESM(require("node:os"));
var import_node_crypto = require("node:crypto");

// v:lib/practice.ts
function packPractice() {
  const g = fresh(true);
  g.practice = true;
  g.scene.fog = false;
  g.log = [];
  const [a, b, c, d] = g.units;
  Object.assign(b, { x: 13, y: 15 });
  Object.assign(c, { x: 12, y: 16 });
  Object.assign(d, { x: 14, y: 17 });
  b.hp = 3;
  const fallen = unit(4, 16, 14, "practice-loot", "DM", "\u843D\u8D25\u7684\u65A5\u5019");
  fallen.hp = 0;
  g.units.push(fallen);
  const s = stock(g);
  fallen.pack.items.push(newGoods("\u6CBB\u7597\u836F\u6C34", "\u6CBB\u7597\u836F\u6C34", 2));
  a.pack.items.push(newGoods("\u5DE8\u5251"), newGoods("\u957F\u5F13"), newGoods("\u7BAD\u77E2", "\u7BAD\u77E2", 20), newGoods("\u677F\u7532"));
  s.items.push({
    ...newGoods("\u6212\u6307", "\u96FE\u6E2F\u7684\u8A93\u7EA6"),
    custom: true,
    bonus: 1,
    unknown: true,
    bind: true,
    rarity: "\u7A00\u6709",
    desc: "\u62A4\u7532\u7B49\u7EA7 +1\u3002\u4F7F\u7528\u4E00\u6B21\u5145\u80FD\uFF0C\u53EF\u8BF7 DM \u63ED\u793A\u4E00\u6761\u9644\u8FD1\u7684\u7EBF\u7D22\u3002",
    secret: "\u5185\u5708\u523B\u7740\u5931\u8E2A\u8239\u957F\u7684\u540D\u5B57\u3002",
    max: 2,
    charges: 2
  });
  s.gold = 40;
  a.pack.items.unshift(newGoods("\u706F\u6CB9\uFF081 \u74F6\uFF09", "\u706F\u6CB9\uFF081 \u74F6\uFF09", 2), newGoods("\u706B\u628A"), newGoods("\u6C34\u888B\uFF08\u76DB\u6EE1\uFF09"), newGoods("\u76D7\u8D3C\u5DE5\u5177"), newGoods("\u6EDA\u73E0\u888B\uFF081,000 \u9897\uFF09"), newGoods("\u9EBB\u7EF3\uFF0850 \u5C3A\uFF09"));
  const potion = a.pack.items.find((v) => v.base === "\u6CBB\u7597\u836F\u6C34");
  if (potion) {
    potion.qty = 4;
    a.pack.items.splice(a.pack.items.indexOf(potion), 1);
    a.pack.items.unshift(potion);
  }
  a.hp = 5;
  s.items.push(newGoods("\u53E3\u7CAE\uFF081 \u65E5\uFF09", "\u53E3\u7CAE\uFF081 \u65E5\uFF09", 4), newGoods("\u6C34\u888B\uFF08\u76DB\u6EE1\uFF09", "\u6C34\u888B\uFF08\u76DB\u6EE1\uFF09", 4));
  const nearby = [["chest", "\u9508\u9501\u6728\u7BB1", 16, 15], ["prop", "\u4E95\u6C34\u6876", 14, 14], ["trap", "\u677E\u52A8\u7684\u6865\u677F", 17, 17]];
  for (const [kind2, name, x, y] of nearby) if (!g.scene.items.some((t) => t.x === x && t.y === y)) {
    g.scene.items.push({ kind: kind2, name, x, y, id: "try-" + kind2, locked: kind2 === "chest", revealed: true, dc: 10, damage: 2, used: false, unlock: false, secret: "", text: kind2 === "chest" ? "\u6CBB\u7597\u836F\u6C34" : name });
  }
  s.drops.push({ x: 16, y: 16, map: g.scene.map, goods: newGoods("\u6CBB\u7597\u836F\u6C34") });
  note(
    g,
    "story",
    "\u884C\u56CA\u6F14\u7EC3 \xB7 \u5C06\u836F\u6C34\u6295\u5411\u53F3\u4FA7\u7A7A\u5730\uFF0C\u518D\u70B9\u51FB\u836F\u6DB2\u9009\u62E9\u4FEF\u5367\u996E\u7528\u3002"
  );
  note(
    g,
    "system",
    "\u5173\u6389\u80CC\u5305\uFF0C\u70B9\u51FB\u51EF\u6069\u53F3\u4E0A\u65B9\u843D\u8D25\u7684\u65A5\u5019\u3002\u53F3\u952E\u64CD\u4F5C\u6218\u5229\u54C1\uFF0C\u6309 L \u5168\u90E8\u62FE\u53D6\u3002"
  );
  return g;
}
function practice() {
  const g = fresh(true);
  g.practice = true;
  g.log = [];
  const [a, b, c, d, h, w] = g.units;
  const dragon = Object.assign(
    startHero({ ...sample(8), name: "\u827E\u767B", dragon: 1 }),
    { id: "e", x: 13, y: 15 }
  );
  const archer = unit(4, 18, 15, "h", "DM", "\u65A5\u5019");
  archer.hp = Math.max(1, archer.hp - 4);
  g.units = [b, dragon, d, a, c, h, w, archer];
  for (const t of [b, d, dragon, a, c]) {
    t.level = 3;
    t.hp = profile(t).hp;
    restore(t);
  }
  Object.assign(b, {
    x: 14,
    y: 14,
    prepared: ["\u9B54\u6CD5\u98DE\u5F39", "\u71C3\u70E7\u4E4B\u624B", "\u62A4\u76FE\u672F", "\u7C89\u788E\u97F3\u6CE2", "\u4EBA\u7C7B\u5B9A\u8EAB\u672F"]
  });
  Object.assign(a, { x: 17, y: 13 });
  Object.assign(c, {
    x: 11,
    y: 15,
    hp: 0,
    death: { good: 0, bad: 1 },
    conditions: ["\u5012\u5730"]
  });
  Object.assign(d, { x: 12, y: 15 });
  Object.assign(h, { x: 15, y: 14 });
  Object.assign(w, { x: 17, y: 15 });
  g.scene.fog = false;
  g.round = 1;
  g.turn = 1;
  g.current = b.id;
  g.move = profile(b).speed;
  g.order = g.units.map((u, i) => {
    u.init = 20 - i;
    return u.id;
  });
  note(
    g,
    "story",
    "\u6E21\u53E3\u6F14\u7EC3 \xB7 \u4F60\u53EF\u4EE5\u64CD\u63A7\u53CC\u65B9\u3002\u5237\u65B0\u5373\u53EF\u91CD\u6765\uFF0C\u539F\u6765\u7684\u5192\u9669\u8FDB\u5EA6\u4F1A\u4FDD\u7559\u3002"
  );
  note(
    g,
    "system",
    "\u5E0C\u5C14\u8587\u5148\u624B\u3002\u76F4\u63A5\u70B9\u4E0B\u65B9\u300C\u7C89\u788E\u97F3\u6CE2\u300D\uFF0C\u7784\u51C6\u53F3\u4FA7\u7070\u72FC\uFF0C\u7559\u610F\u7EA2\u8272\u8BEF\u4F24\u683C\u3002\u5411\u5DE6\u79FB\u52A8\u4F1A\u89E6\u53D1\u54E5\u5E03\u6797\u7684\u501F\u673A\u653B\u51FB\u3002"
  );
  note(
    g,
    "system",
    "\u53EF\u4EE5\u70B9\u9009\u51EF\u6069\u8BD5\u8BD5\u653B\u51FB\u53CB\u65B9\u3002\u8F6E\u5230\u963F\u739B\u62C9\u65F6\uFF0C\u7528\u6CBB\u6108\u771F\u8A00\u6551\u8D77\u857E\u5A1C\uFF0C\u6216\u6CBB\u7597\u53D7\u4F24\u7684\u654C\u65B9\u65A5\u5019\u3002"
  );
  return g;
}
function trial() {
  const g = fresh(true, "\u65E0\u58F0\u6E21\u53E3");
  g.scene.fog = false;
  g.practice = true;
  g.log = [];
  const [a, b, c, d, h, w] = g.units;
  g.units = [b, c, a, d, h, w];
  for (const t of [a, b, c, d]) {
    t.level = 3;
    t.hp = profile(t).hp;
    restore(t);
  }
  Object.assign(b, { x: 15, y: 15, prepared: ["\u9B54\u6CD5\u98DE\u5F39", "\u71C3\u70E7\u4E4B\u624B", "\u62A4\u76FE\u672F", "\u7C89\u788E\u97F3\u6CE2"] });
  Object.assign(d, { x: 11, y: 16, prepared: ["\u6C89\u9ED8\u672F", "\u7597\u4F24\u672F", "\u6CBB\u6108\u771F\u8A00"] });
  Object.assign(a, { x: 14, y: 13 });
  Object.assign(c, { x: 13, y: 16 });
  Object.assign(h, { x: 17, y: 15 });
  Object.assign(w, { x: 18, y: 16 });
  stock(g);
  for (const i of a.pack.items) delete i.worn;
  a.pack.items.push({ ...newGoods("\u5DE8\u9524", "\u88C2\u5CA9\u9524"), worn: "\u4E3B\u624B", enchant: "\u971C\u7EB9", desc: "\u971C\u7EB9 \xB7 \u547D\u4E2D\u751F\u7269\u9644\u52A0 1d4 \u5BD2\u51B7\u3002" }, newGoods("\u77ED\u5251"), newGoods("\u5315\u9996"));
  c.pack.items.push({ ...newGoods("\u77ED\u5251", "\u4F59\u70EC\u77ED\u5251"), enchant: "\u4F59\u70EC" }, newGoods("\u5315\u9996"));
  b.pack.items.unshift(newGoods("\u706F\u6CB9\uFF081 \u74F6\uFF09", "\u706F\u6CB9\uFF081 \u74F6\uFF09", 3));
  g.scene.zones = [{ id: "oil1", x: 17, y: 15, kind: "oil", until: 100 }, { id: "oil2", x: 18, y: 16, kind: "oil", until: 100 }];
  for (const [device, name, x, y, text] of [
    ["cord", "\u60AC\u77F3\u540A\u7D22", 17, 14, "\u5C04\u65AD\u7EF3\u7D22\uFF0C\u5DE8\u77F3\u7838\u5411\u6B63\u4E0B\u65B9\u4E00\u683C\u3002"],
    ["wall", "\u4E2D\u7A7A\u77F3\u5899", 13, 13, "\u949D\u51FB\u3001\u529B\u573A\u3001\u96F7\u9E23\u9020\u6210\u53CC\u500D\u4F24\u5BB3\u3002"],
    ["rune", "\u548F\u5531\u7B26\u6587", 11, 14, "\u8E0F\u5165\u65F6\u89E6\u53D1\u3002\u6C89\u9ED8\u533A\u57DF\u5185\u6682\u65F6\u5931\u6548\u3002"]
  ]) {
    g.scene.items = g.scene.items.filter((o) => o.x !== x || o.y !== y);
    g.scene.items.push({ id: device, device, kind: device === "rune" ? "trap" : "prop", name, x, y, text, revealed: true, dc: 13, damage: 6, used: false, unlock: false, secret: "" });
  }
  note(g, "story", "\u65E0\u58F0\u6E21\u53E3 \xB7 \u6865\u9762\u6709\u6CB9\u5149\u3002\u857E\u5A1C\u53EF\u4EE5\u5C04\u65AD\u540A\u7D22\uFF0C\u51EF\u6069\u80FD\u7838\u788E\u77F3\u5899\uFF0C\u963F\u739B\u62C9\u51C6\u5907\u4E86\u6C89\u9ED8\u672F\u3002");
  return g;
}
function midnight() {
  const g = fresh(true, "\u5348\u591C\u5F53\u94FA");
  g.scene.fog = false;
  g.scene.sky = "night";
  g.world = { tick: 9590, food: true, water: false, cycle: true };
  g.log = [];
  const [a, b, c, d, h, w] = g.units;
  Object.assign(a, { x: 15, y: 15, hp: 10 });
  Object.assign(b, { x: 13, y: 14 });
  Object.assign(c, { x: 13, y: 16 });
  Object.assign(d, { x: 15, y: 13 });
  Object.assign(h, { x: 19, y: 14 });
  Object.assign(w, { x: 19, y: 16 });
  const ghost = unit(4, 17, 15, "ferryman", "DM", "\u65E0\u540D\u6446\u6E21\u4EBA");
  ghost.hp = 0;
  ghost.epitaph = "\u6865\u5357\u7684\u7BB1\u5B50\u91CC\uFF0C\u662F\u6211\u6700\u540E\u7684\u8239\u7968\u3002\u8BB0\u5F97\u5728\u949F\u54CD\u524D\u56DE\u6765\u3002";
  g.units.push(ghost);
  stock(g);
  function fit(u, ids) {
    for (const n of ids) {
      const v = preset(n);
      if (v.bind) v.bound = true;
      switchGear(u.pack, v);
      u.pack.items.push(v);
    }
    u.pack.gold = 9;
  }
  fit(a, [12, 0, 2, 3]);
  fit(b, [5, 9]);
  fit(c, [1, 4, 6, 7]);
  fit(d, [8, 10, 11]);
  g.scene.items = g.scene.items.filter((i) => i.x !== 17 || i.y !== 16);
  g.scene.items.push({ id: "last-boat", kind: "chest", x: 17, y: 16, concealed: true, name: "\u6446\u6E21\u4EBA\u7684\u8239\u7968\u5323", text: "\u7BB1\u5E95\u6709\u4E00\u5C01\u672A\u5BC4\u51FA\u7684\u4FE1\u3002", used: false, dc: 10, damage: 0, unlock: false, secret: "\u542C\u8FC7\u9057\u8A00\u624D\u80FD\u770B\u5230\u8FD9\u53EA\u7BB1\u5B50\u3002" });
  (g.store.chests ??= {})["forest/last-boat"] = { gold: 7, items: [preset(11)] };
  g.scene.zones = [{ id: "lantern-oil", kind: "oil", x: 18, y: 15, until: 9690 }];
  note(g, "story", "\u5348\u591C\u5F53\u94FA \xB7 \u6E21\u53E3\u6CA1\u6709\u8239\uFF0C\u53EA\u6709\u6446\u6E21\u4EBA\u7684\u9057\u4F53\u3002\u9009\u857E\u5A1C\uFF0C\u7528\u6E21\u9E26\u9057\u5631\u542C\u4E00\u542C\u3002");
  return g;
}

// v:lib/hotbar.ts
var spellsTone = {
  \u9B54\u6CD5\u98DE\u5F39: "violet",
  \u62A4\u76FE\u672F: "ice",
  \u71C3\u70E7\u4E4B\u624B: "fire",
  \u7C89\u788E\u97F3\u6CE2: "sky",
  \u7597\u4F24\u672F: "life",
  \u6CBB\u6108\u771F\u8A00: "life",
  \u8654\u8BDA\u62A4\u76FE: "sun",
  \u5996\u706B: "violet",
  \u4EBA\u7C7B\u5B9A\u8EAB\u672F: "rose",
  \u9F99\u606F: "ice"
};
function barChoices(g, u, who) {
  const k = profile(u), j = role(u), l = level(u), own2 = who === "DM" || u.owner === who;
  const list = [];
  const idle = g.pending ? "\u7B49\u5F85\u53CD\u5E94\u7ED3\u7B97" : !own2 ? "\u7531\u8BE5\u89D2\u8272\u7684\u64CD\u4F5C\u8005\u51B3\u5B9A" : !u.hp ? "\u5012\u4E0B\u65F6\u65E0\u6CD5\u884C\u52A8" : has(g, u, "\u9EBB\u75F9") ? "\u9EBB\u75F9\u4E2D\uFF0C\u65E0\u6CD5\u884C\u52A8" : "";
  function add2(key, name, icon, tone, cost2, desc, why = "", mode, more = {}) {
    const missing = !g.round ? "" : cost2 === "\u53CD\u5E94" ? u.reacted ? "\u672C\u8F6E\u53CD\u5E94\u5DF2\u7528" : "" : cost2 === "\u81EA\u7531" ? "" : u.id !== g.current ? "\u8FD8\u672A\u8F6E\u5230\u8BE5\u89D2\u8272" : cost2 === "\u52A8\u4F5C" && !g.action ? "\u672C\u56DE\u5408\u52A8\u4F5C\u5DF2\u7528" : cost2 === "\u9644\u8D60" && !g.bonus ? "\u9644\u8D60\u52A8\u4F5C\u5DF2\u7528" : "";
    list.push({
      key,
      name,
      icon,
      tone,
      cost: cost2,
      desc,
      why: idle || missing || why,
      mode,
      ...more
    });
  }
  const sc = ["\u706B\u7130\u7BAD", "\u9B54\u80FD\u7206"].includes(k.attack);
  add2(
    "attack",
    k.attack,
    sc ? "bolt" : k.range > 5 ? "bow" : "sword",
    sc ? "fire" : "sun",
    "\u52A8\u4F5C",
    (sc ? "\u620F\u6CD5" : "\u653B\u51FB") + " \xB7 " + k.range + " \u5C3A \xB7 \u547D\u4E2D " + signed(k.hit) + " \xB7 " + (u.k === 5 || ["\u5DE8\u5251", "\u5DE8\u9524"].includes(k.attack) ? "2" : "1") + "d" + k.die + (k.plus ? signed(k.plus) : "") + " " + typeOf(k.attack) + (bow(k.attack) ? " \xB7 \u4F59 " + ammo(u) + " \u652F\u7BAD" : "") + (armorIssue(u) ? " \xB7 " + armorIssue(u) + "\uFF0C\u653B\u51FB\u52A3\u52BF" : !sc && u.k < 4 && worn(u, "\u4E3B\u624B") && !trained(u, k.attack) ? " \xB7 \u4E0D\u719F\u7EC3\uFF0C\u65E0\u719F\u7EC3\u52A0\u503C" : "") + "\u3002\u53EF\u7784\u51C6\u89D2\u8272\u3001\u7269\u4EF6\u6216\u7A7A\u5730\u3002",
    sc ? cannotCast(g, u) : bow(k.attack) && !ammo(u) ? "\u6CA1\u6709\u53EF\u7528\u7BAD\u77E2" : "",
    "attack"
  );
  add2("bag", "\u884C\u56CA", "bag", "gold", "\u81EA\u7531", "\u67E5\u770B\u80CC\u5305\u3001\u5207\u6362\u4E3B\u624B\u4E0E\u4F7F\u7528\u7269\u54C1\u3002");
  const potions = u.pack?.items.filter((v) => v.base === "\u6CBB\u7597\u836F\u6C34" && !v.unknown && (!v.bind || v.bound)).reduce((n, v) => n + v.qty, 0);
  if (potions)
    add2(
      "potion",
      "\u836F\u6C34 \xD7" + potions,
      "potion",
      "life",
      "\u52A8\u4F5C",
      "\u9009\u62E9\u81EA\u5DF1\u6216 5 \u5C3A\u5185\u7684\u4F24\u8005\uFF0C\u6062\u590D 2d4+2 HP\u3002"
    );
  add2(
    "dash",
    "\u75BE\u8D70",
    "dash",
    "gold",
    "\u52A8\u4F5C",
    "\u672C\u56DE\u5408\u989D\u5916\u83B7\u5F97 " + k.speed + " \u5C3A\u79FB\u52A8\u8DDD\u79BB\u3002"
  );
  add2(
    "dodge",
    "\u95EA\u907F",
    "dodge",
    "gold",
    "\u52A8\u4F5C",
    "\u653B\u51FB\u8005\u5BF9\u4F60\u7684\u653B\u51FB\u5177\u6709\u52A3\u52BF\uFF0C\u654F\u6377\u8C41\u514D\u5177\u6709\u4F18\u52BF\uFF0C\u6301\u7EED\u5230\u81EA\u5DF1\u4E0B\u56DE\u5408\u5F00\u59CB\u3002"
  );
  add2(
    "disengage",
    "\u64A4\u79BB",
    "disengage",
    "gold",
    "\u52A8\u4F5C",
    "\u672C\u56DE\u5408\u79FB\u52A8\u4E0D\u4F1A\u5F15\u53D1\u501F\u673A\u653B\u51FB\u3002",
    g.disengaged ? "\u5DF2\u7ECF\u64A4\u79BB" : ""
  );
  if (u.k < 4) {
    const down = g.units.filter((t) => t !== u && dying(t));
    add2(
      "aid",
      "\u6551\u52A9",
      "aid",
      "life",
      "\u52A8\u4F5C",
      "\u9009\u62E9 5 \u5C3A\u5185\u7684\u6FD2\u6B7B\u961F\u53CB\u3002\u533B\u836F\u68C0\u5B9A DC 10\uFF0C\u6210\u529F\u5219\u4F24\u52BF\u7A33\u5B9A\u3002",
      !down.length ? "\u76EE\u524D\u6CA1\u6709\u6FD2\u6B7B\u961F\u53CB" : !down.some((t) => dist(u, t) <= 5 && clearLine(g.scene, u, t)) ? "\u5148\u9760\u8FD1\u6FD2\u6B7B\u961F\u53CB\u81F3 5 \u5C3A\u5185" : "",
      "aid"
    );
  }
  if (has(g, u, "\u5012\u5730"))
    add2(
      "stand",
      "\u8D77\u8EAB",
      "stand",
      "gold",
      "\u79FB\u52A8",
      "\u82B1\u8D39\u4E00\u534A\u901F\u5EA6\u8D77\u8EAB\uFF0C\u89E3\u9664\u5012\u5730\u3002",
      g.move < Math.floor(k.speed / 2) ? "\u5269\u4F59\u79FB\u52A8\u8DDD\u79BB\u4E0D\u8DB3" : ""
    );
  if (j === 0) {
    add2(
      "wind",
      "\u56DE\u6C14",
      "wind",
      "life",
      "\u9644\u8D60",
      "\u6062\u590D 1d10+" + l + " HP\uFF0C\u77ED\u4F11\u6062\u590D\u3002",
      !u.wind ? "\u5DF2\u7528\u5B8C\uFF0C\u8BF7\u77ED\u4F11" : u.hp >= k.hp ? "\u751F\u547D\u503C\u5DF2\u6EE1" : ""
    );
    if (l >= 2)
      add2(
        "surge",
        "\u52A8\u4F5C\u5982\u6F6E",
        "surge",
        "sun",
        "\u81EA\u7531",
        "\u7ACB\u523B\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u52A8\u4F5C\uFF0C\u77ED\u4F11\u6062\u590D\u3002",
        u.id !== g.current ? "\u8FD8\u672A\u8F6E\u5230\u8BE5\u89D2\u8272" : !u.surge ? "\u5DF2\u7528\u5B8C\uFF0C\u8BF7\u77ED\u4F11" : g.action ? "\u5148\u6D88\u8017\u52A8\u4F5C" : ""
      );
  }
  if (j === 2 && l >= 2) {
    add2(
      "cunning",
      "\u7075\u5DE7\u75BE\u8D70",
      "dash",
      "violet",
      "\u9644\u8D60",
      "\u989D\u5916\u83B7\u5F97 " + k.speed + " \u5C3A\u79FB\u52A8\u8DDD\u79BB\u3002"
    );
    add2(
      "quick",
      "\u7075\u5DE7\u64A4\u79BB",
      "disengage",
      "violet",
      "\u9644\u8D60",
      "\u672C\u56DE\u5408\u79FB\u52A8\u4E0D\u89E6\u53D1\u501F\u673A\u653B\u51FB\u3002",
      g.disengaged ? "\u5DF2\u7ECF\u64A4\u79BB" : "",
      void 0,
      { value: 1 }
    );
  }
  if (j === 4)
    add2(
      "rage",
      "\u72C2\u66B4",
      "rage",
      "fire",
      "\u9644\u8D60",
      "\u529B\u91CF\u8FD1\u6218\u4F24\u5BB3 +2\uFF0C\u7269\u7406\u653B\u51FB\u4F24\u5BB3\u51CF\u534A\u3002\u5269\u4F59 " + u.pool + " \u6B21\u3002",
      u.rage ? "\u5DF2\u5728\u72C2\u66B4" : !u.pool ? "\u72C2\u66B4\u5DF2\u7528\u5B8C" : ""
    );
  if (j === 7)
    add2(
      "martial",
      "\u6B66\u827A",
      "\u6B66\u827A",
      "sun",
      "\u9644\u8D60",
      "\u4E00\u6B21\u5F92\u624B\u653B\u51FB\uFF0C5 \u5C3A\uFF0C1d4" + signed(k.plus) + "\u3002",
      g.monk === g.turn ? "" : "\u5148\u8FDB\u884C\u4E00\u6B21\u653B\u51FB",
      "martial"
    );
  if (j === 5 || j === 7)
    add2(
      "spend",
      j === 5 ? "\u8BD7\u4EBA\u6FC0\u52B1" : "\u6C14",
      j === 5 ? "\u6FC0\u52B1" : "\u6C14",
      "sun",
      "\u9644\u8D60",
      "\u5269\u4F59 " + (u.pool || 0) + " \u6B21\uFF0C\u6D88\u8017\u4E00\u6B21\uFF0C\u6548\u679C\u7531 DM \u88C1\u5B9A\u3002",
      !u.pool ? "\u804C\u4E1A\u8D44\u6E90\u4E0D\u8DB3" : "",
      void 0,
      { dm: true }
    );
  if (j === 8)
    add2(
      "lay",
      "\u5723\u7597",
      "lay",
      "life",
      "\u52A8\u4F5C",
      "\u89E6\u78B0 5 \u5C3A\u5185\u7684\u53D7\u4F24\u751F\u7269\uFF0C\u6062\u590D\u81F3\u591A 5 HP\u3002\u5723\u7597\u6C60\u5269\u4F59 " + u.pool + "\u3002",
      !u.pool ? "\u5723\u7597\u6C60\u5DF2\u7528\u5B8C" : "",
      "lay"
    );
  for (const s of library(u)) {
    if (s.base) continue;
    add2(
      s.name,
      s.name,
      s.name,
      "ice",
      "\u52A8\u4F5C",
      s.shape + " " + s.range + " \u5C3A \xB7 " + s.desc,
      costError(g, u, s, 0),
      "cast|" + s.name + "|0"
    );
  }
  const book = spellbook(u, k.stats), known2 = prepared(u), spells2 = library(u);
  for (const s of spells2) {
    if (!s.base || !known2.includes(s.name)) continue;
    const reaction = s.shape === "\u53CD\u5E94", n = s.base === 1 && !u.slots && u.upper ? 2 : s.base;
    add2(
      s.name,
      s.name,
      s.name,
      spellsTone[s.name] || "sky",
      reaction ? "\u53CD\u5E94" : s.bonus ? "\u9644\u8D60" : "\u52A8\u4F5C",
      (reaction ? "\u81EA\u52A8\u8BE2\u95EE" : s.shape + " " + s.range + " \u5C3A") + " \xB7 " + s.desc + (s.focus ? "\u3002\u9700\u8981\u4E13\u6CE8\u3002" : ""),
      reaction ? !shieldRank(u) ? "\u6CD5\u672F\u4F4D\u4E0D\u8DB3" : u.rage ? "\u72C2\u66B4\u4E2D\u65E0\u6CD5\u65BD\u6CD5" : g.current === u.id && g.bonusSpell ? "\u9644\u8D60\u65BD\u6CD5\u9650\u5236" : "" : costError(g, u, s, n),
      reaction ? void 0 : "cast|" + s.name + "|" + n,
      { rank: n, focus: s.focus }
    );
  }
  if (book) {
    const manual = (name, rank) => {
      const why = u.rage ? "\u72C2\u66B4\u4E2D\u65E0\u6CD5\u65BD\u6CD5" : rank && g.bonusSpell ? "\u9644\u8D60\u65BD\u6CD5\u9650\u5236" : rank && !(u.slots || u.upper) ? "\u6CD5\u672F\u4F4D\u4E0D\u8DB3" : "";
      add2(
        name,
        name,
        name,
        rank ? "lilac" : "sky",
        "\u52A8\u4F5C",
        (rank ? "\u767B\u8BB0\u6CD5\u672F\u4F4D" : "\u620F\u6CD5 \xB7 \u65E0\u9700\u6CD5\u672F\u4F4D") + "\uFF0C\u6548\u679C\u7531 DM \u88C1\u5B9A\u3002",
        why,
        "manual|" + name + "|" + rank,
        { rank, dm: true }
      );
    };
    for (const n of known2)
      if (n && !spells2.some((s) => s.name === n))
        manual(n, !u.slots && slots(u)[1] ? 2 : 1);
    for (const n of book.cantrip.split(" "))
      if (n && n !== k.attack) manual(n, 0);
  }
  if (u.focus)
    add2(
      "release",
      "\u7ED3\u675F\u4E13\u6CE8",
      "release",
      "rose",
      "\u81EA\u7531",
      "\u7ED3\u675F " + u.focus.name + "\uFF0C\u79FB\u9664\u6301\u7EED\u6548\u679C\u3002",
      "",
      "release"
    );
  if (light(worn(u, "\u4E3B\u624B")) && light(worn(u, "\u526F\u624B"))) {
    const k2 = attackInfo(u, "off");
    add2("off", "\u526F\u624B \xB7 " + k2.attack, "sword", "rose", "\u9644\u8D60", "\u547D\u4E2D " + signed(k2.hit) + " \xB7 1d" + k2.die + signed(k2.plus) + " " + typeOf(k2.attack) + "\u3002\u6218\u6597\u65F6\u5148\u7528\u8F7B\u578B\u4E3B\u624B\u653B\u51FB\u3002", canOff(g, u) ? "" : "\u5148\u7528\u8F7B\u578B\u4E3B\u624B\u653B\u51FB", "off");
  }
  const swap = swapTo(u);
  if (swap) {
    const shield = worn(u, "\u526F\u624B");
    const blocked = g.round && (u.pack.swap === g.turn || shield && ["\u76FE\u724C", "\u6728\u76FE"].includes(shield.base));
    add2("swap", "\u6362\u7528 " + titleOf(swap), bow(swap.base) ? "bow" : "sword", "gold", "\u81EA\u7531", "\u5207\u6362\u5230\u53E6\u4E00\u7EC4\u6B66\u5668\u3002\u6218\u6597\u6BCF\u56DE\u5408\u4E00\u6B21\uFF0C\u76FE\u724C\u8BF7\u63D0\u524D\u5378\u4E0B\u3002", blocked ? "\u672C\u8F6E\u5DF2\u5207\u6362\u6216\u6301\u76FE" : g.round && g.current !== u.id ? "\u7B49\u5F85\u56DE\u5408" : "");
  }
  if (!g.round && (u.pack?.spent || 0) >= 2) add2("recoverArrows", "\u56DE\u6536\u7BAD\u77E2", "bow", "life", "\u81EA\u7531", "\u641C\u7D22 1 \u5206\u949F\uFF0C\u56DE\u6536 " + Math.floor(u.pack.spent / 2) + " \u652F\u7BAD\u3002");
  for (const c of list) if (c.mode?.startsWith("manual|") || c.cost === "\u53CD\u5E94") {
    c.why = c.why || cannotCast(g, u);
    if (c.dm) c.desc += " \u70B9\u9009\u843D\u70B9\u8BB0\u5F55\u4F4D\u7F6E\u3002";
    if (["\u706B\u7130\u7BAD", "\u9B54\u80FD\u7206"].includes(c.name)) {
      c.mode = "bolt";
      c.dm = false;
      c.icon = "bolt";
      c.desc = "120 \u5C3A \xB7 1d10 " + typeOf(c.name) + " \xB7 \u53EF\u6307\u5B9A\u5730\u683C";
    }
  }
  if (!g.round) return list.filter((c) => c.mode && c.mode !== "martial" && c.mode !== "aid" && c.mode !== "lay" || ["bag", "swap", "recoverArrows", "potion"].includes(c.key));
  return list;
}
function legalTarget(g, u, t, mode) {
  if (!targetable(t) || g.round && !g.order.includes(t.id) || !clearLine(g.scene, u, t))
    return "";
  const d = dist(u, t);
  if (mode === "aid") return d <= 5 && dying(t) ? "\u6551\u52A9" : "";
  if (mode === "lay") return d <= 5 && t.hp < profile(t).hp ? "\u5723\u7597" : "";
  if (mode.startsWith("cast|")) {
    const s = library(u).find((x) => x.name === mode.split("|")[1]);
    return s?.shape === "\u5355\u4F53" && !rangePreview(g, u, s, t).error ? "\u9009\u53D6" : "";
  }
  if (!["attack", "bolt", "off", "martial"].includes(mode) || t.id === u.id) return "";
  const r = attackInfo(u, mode).range;
  if (d > (r === 80 ? 320 : r === 150 ? 600 : r)) return "";
  const { mode: m, percent } = attackChance(g, u, t, mode);
  return (m > 0 ? "\u4F18\u52BF " : m < 0 ? "\u52A3\u52BF " : "") + percent + "%";
}

// v:host.ts
var port = Number(process.argv[2] || 8776);
var dir = import_node_path.default.resolve(process.argv[3] || import_node_path.default.join(import_node_os.default.homedir(), "EmberFord-rooms"));
var www = import_node_path.default.resolve(process.argv[4] || import_node_path.default.join(__dirname, ".."));
var host = "127.0.0.1";
var esc = (v, msg) => {
  if (!v) throw Error(msg);
};
var memo = /* @__PURE__ */ new Map();
function load(code) {
  esc(typeof code === "string" && /^[A-Z2-9]{8}$/.test(code), "\u8BF7\u8F93\u5165 8 \u4F4D\u623F\u95F4\u7801");
  if (memo.has(code)) return memo.get(code);
  let f = import_node_path.default.join(dir, code + ".json");
  esc((0, import_node_fs.existsSync)(f), "\u8FD9\u4E2A\u670D\u52A1\u4E2D\u6CA1\u6709\u8BE5\u623F\u95F4");
  let row = JSON.parse((0, import_node_fs.readFileSync)(f, "utf8"));
  memo.set(code, row);
  return row;
}
function save(r) {
  const p = import_node_path.default.join(dir, r.code + ".json");
  (0, import_node_fs.mkdirSync)(dir, { recursive: true });
  (0, import_node_fs.writeFileSync)(p + ".tmp", JSON.stringify(r), { mode: 384 });
  (0, import_node_fs.renameSync)(p + ".tmp", p);
  memo.set(r.code, r);
}
function unitData(g, u, who) {
  let p = profile(u), allowed = who === "DM" || who === u.owner;
  let toolbar = allowed ? [...magicBar(g, u), ...barChoices(g, u, who)] : [];
  let spells2 = library(u);
  let book = spellbook(u, p.stats);
  for (const ch of toolbar) {
    const spell = spells2.find((s) => s.name === ch.key);
    if (spell) {
      ch.shape = spell.shape;
      ch.range = spell.range;
      ch.base = spell.base;
    }
    if (ch.mode && ch.mode !== "invoke") ch.legal = Object.fromEntries(g.units.map((t) => [t.id, legalTarget(g, u, t, ch.mode)]));
  }
  return {
    p,
    swap: allowed ? swapTo(u)?.id : void 0,
    armor: armorIssue(u),
    ammo: allowed ? ammo(u) : void 0,
    ac: ac(g, u),
    lv: level(u),
    job: role(u),
    zone: district(g.scene.map, u),
    allowed,
    toolbar,
    book,
    spellList: spells2,
    known: prepared(u),
    maximum: slots(u),
    state: stateText(g, u),
    skills: skills.map((_, i) => skillBonus(u, i, p.stats)),
    saves: abilities.map((_, i) => saveBonus(u, i, p.stats))
  };
}
function card(d) {
  let c = sample(d.job);
  c = { ...c, ...d };
  return suggest(c);
}
var tables = { schema: 7, forge: forgeTable, catalog, langs, dragons, arcana, natureMagic, terrains, favored, peoples, styles: jobs.map((_, i) => stylesFor(i)), spellSets, faces: races.map((_, i) => faceIds(i).map((k) => faceNames[k])), jobs, races, backgrounds, skills, abilities, conditions, alignments, templates: jobs.map((_, j) => sample(j)) };
function enrich(game, who, selected) {
  let g = structuredClone(game);
  state(g);
  if (who === "DM" && !g.round) g.camp = camp(g);
  const stats2 = {};
  for (const u of g.units) stats2[u.id] = unitData(g, u, who);
  const current = g.units.find((u) => u.id === g.current);
  const mine = g.units.find((u) => u.owner === who && u.k < 4);
  const active = g.units.find((u) => u.id === selected) || (who === "DM" ? current : null) || mine || g.units[0];
  let dist2 = {}, prev = {};
  if (active) {
    const tree = /* @__PURE__ */ new Map();
    if (stats2[active.id].allowed) {
      dist2 = Object.fromEntries(paths(g, active, tree));
      prev = Object.fromEntries(tree);
    }
    for (const b of [g.store, ...g.units.map((u) => u.pack)]) {
      if (!b?.items) continue;
      b.load = weight(b);
      for (const v of b.items) Object.assign(v, { ability: v.magic ? describeMagic(v) : "", label: titleOf(v), light: light(v), proficient: !def(v).die || trained(active, v.base), tag: tag(v.supply?.name || v.base), partsList: (contents(v) || []).map((p) => ({ ...p, tag: tag(p.name) })), lbs: unitWeight(v), reach: tossRange(active, v, 1), slot: def(v).slot || "" });
    }
  }
  if (g.scene.undo) g.scene.undo = [];
  delete g.vault;
  return { game: g, stats: stats2, active: active?.id || "", dist: dist2, prev };
}
function run(d) {
  let { op, token, cmd } = d;
  if (op === "tables") return tables;
  if (op === "build") {
    const c = card(d.build);
    return { card: c, fixed: fixedLanguages(c), locked: granted(c), pools: toolPools(c), total: stats(c) };
  }
  if (op === "validate") return { card: validate(d.card) };
  const creating = ["midnight", "trial", "create", "practice", "pack", "demo"].includes(op);
  let row, who;
  if (creating) {
    let code = Array.from((0, import_node_crypto.randomBytes)(8), (b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
    token = (0, import_node_crypto.randomUUID)();
    who = "DM";
    const game2 = op === "midnight" ? midnight() : op === "trial" ? trial() : op === "practice" ? practice() : op === "pack" ? packPractice() : fresh(op === "demo", d.title);
    stock(game2);
    delete game2.practice;
    row = { game: game2, code, version: 0, keys: { [token]: who } };
  } else {
    const original = load(d.code);
    who = Object.hasOwn(original.keys, token) ? original.keys[token] : "";
    if (op === "join") {
      who = (0, import_node_crypto.randomUUID)();
      token = (0, import_node_crypto.randomUUID)();
    }
    esc(who, "\u623F\u95F4\u8EAB\u4EFD\u5DF2\u5931\u6548");
    if (op === "sync" && d.version === original.version) return { version: original.version };
    if (op === "preview") {
      const g = who === "DM" ? original.game : playerView(original.game, who);
      const u = g.units.find((u2) => u2.id === d.id);
      esc(u && (who === "DM" || u.owner === who), "\u672A\u9009\u62E9\u81EA\u5DF1\u7684\u89D2\u8272");
      if (d.item) {
        const v = u.pack.items.find((i) => i.id === d.item);
        esc(v?.magic && magicBar(g, u).some((c) => c.item === d.item && !c.why), "\u9057\u7269\u76EE\u524D\u4E0D\u53EF\u7528");
        return magicPreview(g, u, v, d);
      }
      const s = library(u).find((s2) => s2.name === d.name);
      esc(s, "\u672A\u627E\u5230\u8BE5\u6CD5\u672F");
      let { cells: cells2, targets, error, friends, caution, confirm } = rangePreview(g, u, s, d);
      return { cells: cells2, targets: targets.map((t) => t.id), friends: friends.map((t) => t.id), error, caution, confirm };
    }
    row = structuredClone(original);
    upgrade(row.game);
    stock(row.game);
    if (op === "join") {
      if (d.build || d.card) recruit(row.game, d.build ? card(d.build) : d.card, who);
      else add(row.game, d.k, d.name, who);
      row.keys[token] = who;
    } else if (op === "act") {
      if (d.native && d.version !== row.version) throw Error("\u623F\u95F4\u5DF2\u6709\u65B0\u52A8\u4F5C\uFF0C\u8BF7\u540C\u6B65\u540E\u91CD\u8BD5");
      if (cmd.op === "recruit" && cmd.build) cmd.card = card(cmd.build);
      apply(row.game, who, cmd);
    } else esc(op === "sync", "\u672A\u77E5\u623F\u95F4\u8BF7\u6C42");
  }
  if (op !== "sync") {
    stock(row.game);
    remember(row.game);
    row.version++;
    save(row);
  }
  const game = who === "DM" ? row.game : playerView(row.game, who);
  return { code: row.code, version: row.version, who, token, ...d.native ? enrich(game, who, d.selected) : { game } };
}
var mime = { wasm: "application/wasm", html: "text/html; charset=utf-8", js: "text/javascript", webp: "image/webp", png: "image/png", svg: "image/svg+xml", css: "text/css" };
function serve(req, res) {
  const reply = (obj, status = 200) => {
    res.writeHead(status, { "content-type": "application/json", "cache-control": "no-store" });
    res.end(JSON.stringify(obj));
  };
  try {
    const url = new URL(req.url, "http://127.0.0.1");
    const key = url.pathname;
    const h = req.headers.host;
    esc(h === host + ":" + port || h === "localhost:" + port, "\u4EC5\u5141\u8BB8\u672C\u673A\u8BBF\u95EE");
    if (req.headers.origin) esc(req.headers.origin === "http://" + h, "\u4EC5\u5141\u8BB8\u540C\u6E90\u8BF7\u6C42");
    if (req.method === "POST" && key === "/api/room") {
      esc(req.headers["content-type"]?.startsWith("application/json"), "\u8BF7\u4F7F\u7528 JSON");
      let data = "";
      req.setEncoding("utf8");
      req.on("data", (s) => {
        data += s;
        if (data.length > 24576) req.destroy();
      });
      req.on("end", () => {
        try {
          const d = JSON.parse(data);
          reply(run(d));
        } catch (e) {
          reply({ error: e.message }, 400);
        }
      });
      return;
    }
    if (key === "/ready") return reply({ ember: 7 });
    let f;
    if (key === "/" || /^\/index[.][a-z.\-]+$/.test(key)) f = import_node_path.default.join(www, key === "/" ? "index.html" : key.slice(1));
    if (!f || !(0, import_node_fs.existsSync)(f)) return reply({ error: "\u672A\u627E\u5230\u8D44\u6E90" }, 404);
    res.writeHead(200, { "Content-Type": mime[f.split(".").pop()] || "application/octet-stream", "Content-Length": (0, import_node_fs.statSync)(f).size, "Cache-Control": "no-cache" });
    (0, import_node_fs.createReadStream)(f).pipe(res);
  } catch (e) {
    reply({ error: e.message }, 400);
  }
}
if (require.main === module) {
  const server = import_node_http.default.createServer(serve);
  server.on("error", (e) => {
    if (e.code !== "EADDRINUSE") console.error(e.message);
    process.exit(1);
  });
  server.listen(port, host, () => console.log("Ember Ford v0.7 on http://" + host + ":" + port + "/"));
  if (process.argv[5]) setInterval(() => {
    try {
      process.kill(Number(process.argv[5]), 0);
    } catch {
      process.exit(0);
    }
  }, 4e3).unref();
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  run
});
