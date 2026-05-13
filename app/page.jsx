"use client";

import React, { useMemo, useState, useEffect } from "react";
import { Search, Swords, TimerReset, RotateCcw, Users, ShieldBan, Sparkles } from "lucide-react";

const champions = [
  "가렌", "갱플랭크", "그라가스", "그웬", "나르", "나서스", "다리우스", "레넥톤", "리븐", "말파이트",
  "모데카이저", "볼리베어", "사이온", "세트", "쉔", "아트록스", "오른", "올라프", "요네", "요릭",
  "워윅", "우르곳", "일라오이", "잭스", "제이스", "카밀", "케넨", "퀸", "티모", "트린다미어", "판테온", "피오라"
];

const topCounterData = {
  "가렌": [
    {
      pick: "퀸",
      score: 96,
      tags: ["원거리 견제", "Q 대응", "후픽 강함"],
      guide: [
        "가렌이 Q를 쓰고 달려오면 퀸 E로 바로 밀어낸다. 늦게 쓰면 침묵 때문에 E를 못 쓰고 손해를 본다.",
        "1레벨에는 가렌 Q 침묵 + 평타 딜이 생각보다 세므로 미니언 뒤에서 평타 견제만 한다.",
        "가렌 W가 빠진 뒤에는 평타-Q-평타로 강하게 압박한다. W 켜진 상태에 스킬을 몰아넣지 않는다.",
        "6레벨 이후 체력 40% 이하에서는 점멸-Q-궁 킬각을 조심한다.",
        "가렌이 덤불에 숨으면 Q 진입각이 생기므로 와드나 거리 유지가 중요하다."
      ]
    },
    {
      pick: "케넨",
      score: 93,
      tags: ["견제", "스턴", "한타 우위"],
      guide: [
        "가렌이 Q로 달려오면 케넨 E로 거리를 벌리거나 패시브 스턴을 맞춰 진입을 끊는다.",
        "초반에는 평타-Q 견제로 가렌 패시브 회복을 계속 끊어야 한다.",
        "가렌 W가 빠졌을 때 Q-W-평타로 짧게 딜교한다.",
        "6레벨 이후에는 가렌 궁 킬각만 조심하면 케넨 궁으로 역으로 싸움을 열 수 있다.",
        "라인을 너무 밀면 갱에 약해지므로 강가 시야 없을 때는 중앙선 이상 밀지 않는다."
      ]
    },
    {
      pick: "베인",
      score: 91,
      tags: ["카이팅", "체력비례딜", "후반 강함"],
      guide: [
        "가렌 Q 진입은 베인 Q 구르기나 E 선고로 끊는다.",
        "3타만 터뜨리고 바로 빠지는 짧은 딜교가 핵심이다. 길게 붙으면 가렌 E에 손해를 본다.",
        "벽 근처에서 선고각을 잡으면 가렌이 접근하기 어렵다.",
        "6레벨 이후 가렌 점멸-Q-궁 콤보를 조심하고 체력 40% 이하에서는 욕심내지 않는다.",
        "가렌이 판금장화가 나오기 전까지 최대한 CS 차이를 벌린다."
      ]
    },
    {
      pick: "티모",
      score: 88,
      tags: ["실명", "라인 견제", "버섯 운영"],
      guide: [
        "가렌이 Q로 달려오는 순간 티모 Q 실명을 사용하면 침묵 이후 딜교 손해를 줄일 수 있다.",
        "가렌 패시브 회복이 켜지지 않게 주기적으로 평타나 Q를 맞춘다.",
        "1~2레벨에는 미니언 어그로를 너무 많이 받지 않게 짧게 견제한다.",
        "6레벨 이후에는 버섯을 라인 옆, 강가, 덤불 진입로에 깔아 가렌 진입을 막는다.",
        "가렌이 유체화 또는 점멸이 있을 때는 체력 관리가 가장 중요하다."
      ]
    }
  ],
  "다리우스": [
    {
      pick: "퀸",
      score: 95,
      tags: ["E 끌기 회피", "원거리", "유체화 대응"],
      guide: [
        "다리우스 E 끌기 사거리 안에 오래 있지 않는다.",
        "다리우스 Q는 바깥날을 맞으면 회복까지 허용하므로 안쪽으로 들어가거나 완전히 빠진다.",
        "다리우스가 E를 빼면 15초 정도 강하게 견제할 수 있다.",
        "유체화를 켜면 맞딜하지 말고 퀸 E와 W 시야를 활용해 최대한 거리 벌린다.",
        "패시브 4스택 이상이면 절대 교전을 이어가지 않는다."
      ]
    },
    {
      pick: "베인",
      score: 92,
      tags: ["카이팅", "3타", "선고"],
      guide: [
        "다리우스 E 끌기 각을 피하면서 3타만 터뜨리고 빠진다.",
        "벽 근처에서 다리우스가 접근하면 E 선고로 밀어낸다.",
        "다리우스 Q 바깥날을 맞으면 딜교가 망가지므로 구르기로 안쪽 또는 바깥쪽 회피한다.",
        "다리우스 유체화가 있을 때는 라인을 길게 밀지 않는다.",
        "처형 궁각 때문에 출혈 4~5스택에서는 무조건 빠진다."
      ]
    },
    {
      pick: "케넨",
      score: 89,
      tags: ["견제", "스턴", "한타"],
      guide: [
        "다리우스 E가 빠진 뒤 평타-Q-W로 압박한다.",
        "다리우스가 유체화를 쓰면 케넨 E로 바로 후퇴한다.",
        "1레벨 부쉬 장악 다리우스에게 맞딜하지 않는다.",
        "6레벨 이후에는 궁으로 역킬각을 만들 수 있지만 출혈 스택이 쌓이면 바로 빠진다.",
        "라인을 천천히 밀어 다리우스가 긴 라인 추격을 못 하게 만든다."
      ]
    }
  ],
  "피오라": [
    {
      pick: "말파이트",
      score: 90,
      tags: ["방어력", "응수 유도", "한타"],
      guide: [
        "말파이트 궁을 먼저 쓰면 피오라 W 응수에 막힐 수 있으므로 응수를 먼저 빼고 궁을 쓴다.",
        "초반에는 Q 짤짤이로 체력을 깎고 방어력 아이템을 빠르게 올린다.",
        "피오라 궁이 켜지면 벽 쪽으로 붙어 약점 한 방향을 막는다.",
        "피오라 Q가 빠진 직후 짧게 Q-E 딜교를 한다.",
        "1코어 이후 사이드는 피오라가 강하므로 한타 유도로 풀어간다."
      ]
    },
    {
      pick: "판테온",
      score: 88,
      tags: ["확정스턴", "초반강함", "응수주의"],
      guide: [
        "판테온 W를 아무 때나 쓰면 피오라 응수에 역으로 기절당한다.",
        "피오라 응수가 빠진 뒤 W-Q-평타로 짧게 강하게 딜교한다.",
        "1~3레벨은 판테온이 강하므로 초반 주도권을 잡는다.",
        "피오라 6레벨 이후 궁 약점을 다 터뜨리게 두면 역전당한다.",
        "긴 사이드 운영은 피오라가 강해지므로 초반 이득을 굴려야 한다."
      ]
    }
  ]
};

const roleLabels = ["탑", "정글", "미드", "원딜", "서폿"];

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString();
  const s = Math.max(0, seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function ChampionButton({ name, selected, banned, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        "rounded-2xl border px-3 py-2 text-sm transition active:scale-95",
        selected ? "border-indigo-400 bg-indigo-500/20 text-white" : "border-slate-700 bg-slate-900 text-slate-200",
        banned && "border-red-400 bg-red-500/20 text-red-100 line-through"
      )}
    >
      <div className="mx-auto mb-1 flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-base font-bold">
        {name.slice(0, 1)}
      </div>
      {name}
    </button>
  );
}

function SelectModal({ title, selected, excluded = [], onSelect, onClose }) {
  const [query, setQuery] = useState("");
  const filtered = champions.filter((c) => c.includes(query));

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 sm:items-center">
      <div className="max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 shadow-2xl">
        <div className="sticky top-0 border-b border-slate-800 bg-slate-950 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">{title}</h2>
            <button onClick={onClose} className="rounded-xl bg-slate-800 px-3 py-1 text-slate-200">닫기</button>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-slate-900 px-3 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="챔피언 이름 검색"
              className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
            />
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 overflow-y-auto p-4 sm:grid-cols-6 md:grid-cols-8">
          {filtered.map((c) => (
            <ChampionButton
              key={c}
              name={c}
              selected={selected === c}
              banned={excluded.includes(c)}
              onClick={() => onSelect(c)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PickSlot({ label, value, onClick, tone = "blue" }) {
  const toneClass = tone === "red" ? "border-red-500/40 bg-red-950/30" : tone === "ban" ? "border-amber-500/40 bg-amber-950/30" : "border-blue-500/40 bg-blue-950/30";
  return (
    <button onClick={onClick} className={cx("min-h-20 rounded-2xl border p-3 text-left transition hover:bg-slate-800", toneClass)}>
      <div className="text-xs text-slate-400">{label}</div>
      <div className="mt-2 text-base font-bold text-white">{value || "선택"}</div>
    </button>
  );
}

function recommendPicks({ enemyPicks, allyPicks, bans }) {
  const enemyTopCandidates = enemyPicks.filter(Boolean);
  const blocked = new Set([...allyPicks, ...enemyPicks, ...bans].filter(Boolean));
  const results = [];

  for (const enemy of enemyTopCandidates) {
    const counters = topCounterData[enemy] || [];
    for (const counter of counters) {
      if (blocked.has(counter.pick)) continue;
      results.push({
        ...counter,
        target: enemy,
        reason: `${enemy} 상대로 카운터 데이터 있음`
      });
    }
  }

  const merged = new Map();
  for (const item of results) {
    const prev = merged.get(item.pick);
    if (!prev || item.score > prev.score) merged.set(item.pick, item);
  }

  return [...merged.values()].sort((a, b) => b.score - a.score).slice(0, 6);
}

function DraftScreen({ onStartGame }) {
  const [modal, setModal] = useState(null);
  const [allyPicks, setAllyPicks] = useState(Array(5).fill(""));
  const [enemyPicks, setEnemyPicks] = useState(Array(5).fill(""));
  const [bans, setBans] = useState(Array(10).fill(""));
  const [recommendations, setRecommendations] = useState([]);
  const [selectedGuide, setSelectedGuide] = useState(null);

  const excluded = useMemo(() => [...allyPicks, ...enemyPicks, ...bans].filter(Boolean), [allyPicks, enemyPicks, bans]);

  const openSlot = (type, index) => setModal({ type, index });
  const setValue = (champion) => {
    if (!modal) return;
    if (modal.type === "ally") setAllyPicks((prev) => prev.map((v, i) => i === modal.index ? champion : v));
    if (modal.type === "enemy") setEnemyPicks((prev) => prev.map((v, i) => i === modal.index ? champion : v));
    if (modal.type === "ban") setBans((prev) => prev.map((v, i) => i === modal.index ? champion : v));
    setModal(null);
  };

  const runRecommend = () => {
    const next = recommendPicks({ enemyPicks, allyPicks, bans });
    setRecommendations(next);
    setSelectedGuide(next[0] || null);
  };

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-slate-800 bg-slate-950 p-4 shadow-xl">
        <div className="mb-3 flex items-center gap-2 text-white">
          <ShieldBan className="h-5 w-5 text-amber-300" />
          <h2 className="text-lg font-bold">밴 선택</h2>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {bans.map((v, i) => <PickSlot key={i} label={`밴 ${i + 1}`} value={v} tone="ban" onClick={() => openSlot("ban", i)} />)}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-blue-900/60 bg-slate-950 p-4 shadow-xl">
          <div className="mb-3 flex items-center gap-2 text-white">
            <Users className="h-5 w-5 text-blue-300" />
            <h2 className="text-lg font-bold">우리편 선택 챔피언</h2>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-5 md:grid-cols-1 lg:grid-cols-5">
            {allyPicks.map((v, i) => <PickSlot key={i} label={roleLabels[i]} value={v} onClick={() => openSlot("ally", i)} />)}
          </div>
        </div>

        <div className="rounded-3xl border border-red-900/60 bg-slate-950 p-4 shadow-xl">
          <div className="mb-3 flex items-center gap-2 text-white">
            <Swords className="h-5 w-5 text-red-300" />
            <h2 className="text-lg font-bold">상대편 선택 챔피언</h2>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-5 md:grid-cols-1 lg:grid-cols-5">
            {enemyPicks.map((v, i) => <PickSlot key={i} label={roleLabels[i]} value={v} tone="red" onClick={() => openSlot("enemy", i)} />)}
          </div>
          <p className="mt-3 text-xs text-slate-400">상대가 탑인지 확실하지 않아도 일단 입력하면 현재 나온 정보 기준으로 추천함.</p>
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        <button onClick={runRecommend} className="rounded-2xl bg-indigo-500 px-5 py-3 font-bold text-white shadow-lg shadow-indigo-950/40 active:scale-95">
          챔피언 추천
        </button>
        <button onClick={() => onStartGame({ allyPicks, enemyPicks })} className="rounded-2xl bg-emerald-500 px-5 py-3 font-bold text-white shadow-lg shadow-emerald-950/40 active:scale-95">
          인게임 화면으로
        </button>
      </div>

      {recommendations.length > 0 && (
        <section className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
            <div className="mb-3 flex items-center gap-2 text-white">
              <Sparkles className="h-5 w-5 text-indigo-300" />
              <h2 className="text-lg font-bold">추천 챔피언</h2>
            </div>
            <div className="space-y-2">
              {recommendations.map((r) => (
                <button key={r.pick} onClick={() => setSelectedGuide(r)} className={cx("w-full rounded-2xl border p-4 text-left", selectedGuide?.pick === r.pick ? "border-indigo-400 bg-indigo-500/15" : "border-slate-800 bg-slate-900")}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xl font-bold text-white">{r.pick}</div>
                    <div className="rounded-full bg-slate-800 px-3 py-1 text-sm font-bold text-indigo-200">{r.score}점</div>
                  </div>
                  <div className="mt-1 text-sm text-slate-300">{r.reason}</div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {r.tags.map((t) => <span key={t} className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-300">{t}</span>)}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
            <h2 className="mb-3 text-lg font-bold text-white">상대법 표시</h2>
            {selectedGuide ? (
              <div>
                <div className="mb-3 rounded-2xl bg-slate-900 p-3 text-white">
                  <span className="font-bold">{selectedGuide.pick}</span> 픽 기준 / 상대 후보: <span className="font-bold text-red-300">{selectedGuide.target}</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-200">
                  {selectedGuide.guide.map((g, i) => <li key={i} className="rounded-2xl bg-slate-900 p-3">{i + 1}. {g}</li>)}
                </ul>
              </div>
            ) : <p className="text-slate-400">추천 챔피언을 누르면 상대법이 표시됨.</p>}
          </div>
        </section>
      )}

      {modal && (
        <SelectModal
          title={modal.type === "ally" ? "우리편 챔피언 선택" : modal.type === "enemy" ? "상대편 챔피언 선택" : "밴 챔피언 선택"}
          excluded={excluded}
          selected={modal.type === "ally" ? allyPicks[modal.index] : modal.type === "enemy" ? enemyPicks[modal.index] : bans[modal.index]}
          onSelect={setValue}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

function InGameScreen({ draft, onBack }) {
  const [timers, setTimers] = useState({});

  useEffect(() => {
    const id = setInterval(() => {
      setTimers((prev) => {
        const next = {};
        for (const [key, value] of Object.entries(prev)) next[key] = Math.max(0, value - 1);
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const startFlash = (index, seconds = 300) => setTimers((prev) => ({ ...prev, [index]: seconds }));
  const resetFlash = (index) => setTimers((prev) => ({ ...prev, [index]: 0 }));
  const enemies = draft.enemyPicks.map((v, i) => v || `상대 ${roleLabels[i]}`);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">인게임 점멸 타이머</h2>
        <button onClick={onBack} className="rounded-2xl bg-slate-800 px-4 py-2 text-slate-200">픽창으로</button>
      </div>
      <div className="grid gap-3 md:grid-cols-5">
        {enemies.map((name, i) => {
          const left = timers[i] || 0;
          return (
            <div key={i} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
              <div className="text-xs text-slate-400">상대 {roleLabels[i]}</div>
              <div className="mt-1 text-xl font-bold text-white">{name}</div>
              <div className={cx("mt-4 rounded-2xl p-4 text-center text-3xl font-black", left > 0 ? "bg-red-500/20 text-red-200" : "bg-emerald-500/15 text-emerald-200")}>{left > 0 ? formatTime(left) : "READY"}</div>
              <button onClick={() => startFlash(i, 300)} className="mt-3 w-full rounded-2xl bg-red-500 px-3 py-3 font-bold text-white active:scale-95">점멸 사용</button>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button onClick={() => startFlash(i, 255)} className="rounded-xl bg-slate-800 px-2 py-2 text-xs text-slate-200">우통 4:15</button>
                <button onClick={() => resetFlash(i)} className="rounded-xl bg-slate-800 px-2 py-2 text-xs text-slate-200"><RotateCcw className="mx-auto h-4 w-4" /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("draft");
  const [draft, setDraft] = useState({ allyPicks: Array(5).fill(""), enemyPicks: Array(5).fill("") });

  return (
    <main className="min-h-screen bg-slate-950 p-3 text-slate-100 sm:p-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-5 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-5 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500 text-white"><TimerReset /></div>
            <div>
              <h1 className="text-2xl font-black text-white">탑 카운터 픽 추천 & 점멸 타이머</h1>
              <p className="text-sm text-slate-400">밴픽 입력 → 현재 정보 기준 추천 → 후픽이면 상대법 표시 → 인게임 타이머</p>
            </div>
          </div>
        </header>

        {screen === "draft" ? (
          <DraftScreen onStartGame={(d) => { setDraft(d); setScreen("ingame"); }} />
        ) : (
          <InGameScreen draft={draft} onBack={() => setScreen("draft")} />
        )}
      </div>
    </main>
  );
}
