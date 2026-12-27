/* Edu:Bridge — 모든 페이지 공용 스크립트
   자주 고치는 데이터는 이 파일 위쪽에 모여 있습니다.
   - ARCH : 활동 기록 (archive.html)
   - TEAM : 팀원 (team.html)
   - BUDGET : 예산 (result.html)
   활동 날짜·진행 순서는 activity.html, index.html 에 직접 적혀 있습니다. */
const $ = id => document.getElementById(id);

/* =========================================================
   1. 활동 기록  (archive.html)
   카드를 누르면 자세히 보기 창이 열립니다.
   id    : 주소에 붙는 이름 (archive.html#r-id 로 바로 열 수 있음). 영문·숫자로, 겹치지 않게
   group : "prep" 준비 과정 / "act" 만들기 / "share" 나눔
   st    : "ok" 완료 / "next" 진행 예정 / "todo" 예정
           활동(act·share)은 st 를 적지 않으면 date 를 보고 저절로 정해집니다.
           지난 날짜 → 완료, 당일 → 오늘, 가장 가까운 다음 활동 → 진행 예정, 나머지 → 예정
           날짜가 미뤄지면 date 만 고치면 됩니다.
   d     : 카드와 자세히 보기에 나오는 설명
   more  : 자세히 보기에만 나오는 문단들 (선택) 예) more: ["첫 문단", "둘째 문단"]
   place : 장소 (선택)   facts : 그 밖의 정보 (선택) 예) facts: [["시간", "90분"]]
   imgs  : 사진 목록 (선택) 예) imgs: ["img/a.jpg", "img/b.jpg"]. 첫 장이 카드 표지가 됩니다.
   caps  : 사진 설명 (선택). imgs와 같은 순서로 예) caps: ["샘플", "준비물"]
   link  : 관련 페이지 (선택) 예) link: ["activity.html#act1", "활동 계획 보기"]
   사진 공개 여부는 기관과 확인하세요.
   ========================================================= */
const ARCH = [
  { id: "research", group: "prep", tag: "준비", t: "협력 기관 조사와 연락", st: "ok", date: "2026.09.21",
    d: "서울 지역 학교 밖 청소년 지원센터, 교육복지센터, 청소년센터, 복지관 등 20여 곳을 조사하고 연락을 시도했습니다." },
  { id: "chingurang", group: "prep", tag: "준비", t: "마포구 학교 밖 청소년 도움센터 친구랑 사전 미팅", st: "ok", date: "2026.10.08",
    place: "마포구 학교 밖 청소년 도움센터 친구랑",
    d: "친구랑과 사전 미팅을 했습니다. 활동으로는 이어지지 않았습니다.",
    imgs: ["img/chingurang-1.jpg", "img/chingurang-2.jpg", "img/chingurang-3.jpg", "img/chingurang-4.jpg"] },
  { id: "team-1008", group: "prep", tag: "준비", t: "팀 회의", st: "ok", date: "2026.10.08",
    d: "친구랑과의 사전 미팅을 마친 뒤 팀원끼리 따로 모여 회의를 했습니다.",
    imgs: ["img/team-meeting-1008.jpg", "img/team-meeting-1008-2.jpg"] },
  { id: "seodaemun", group: "prep", tag: "준비", t: "서대문교육복지센터 사전 미팅", st: "ok", date: "2026.11.05",
    place: "서대문교육복지센터",
    d: "서대문교육복지센터와 사전 미팅을 했고, 센터의 소개로 은평구 서울특별시립 아동푸른센터와 연결됐습니다.",
    imgs: ["img/meeting-seodaemun.jpg", "img/meeting-seodaemun-2.jpg", "img/meeting-seodaemun-3.jpg"] },
  { id: "plan", group: "prep", tag: "준비", t: "활동 기획안 작성", st: "ok", date: "2026.11",
    d: "계산기 클리커 만들기와 크런치 말랑이 만들기의 진행 순서, 준비물, 멘토 역할을 정리했습니다.",
    link: ["activity.html", "활동 계획 보기"] },
  { id: "act1", group: "act", tag: "활동 1", t: "나만의 계산기 클리커 만들기", st: "ok", date: "2026.11.27",
    place: "서울특별시립 아동푸른센터", facts: [["시간", "90분"], ["참여", "10명"]],
    d: "서울특별시립 아동푸른센터에서 계산기 클리커 만들기를 진행했습니다. 만들기를 마친 뒤에는 몸으로 말하기 게임도 함께 했습니다.",
    more: ["활동을 마친 뒤 참여한 아이들 모두에게 연세대학교 기념품 텀블러를 나눠 주었습니다.",
      "끝나고 설문도 받았습니다. 활동이 재미있었는지, 만드는 방법 설명이 쉬웠는지, 대학생 선생님들이 친절했는지, 만든 클리커가 마음에 드는지, 활동 시간은 어땠는지, 다음에도 참여하고 싶은지를 물었습니다."],
    imgs: ["img/act1-1.jpg", "img/act1-2.jpg", "img/act1-3.jpg", "img/act1-work-1.jpg", "img/act1-work-2.jpg", "img/act1-work-3.jpg", "img/act1-work-4.jpg", "img/act1-4.jpg", "img/act1-5.jpg", "img/act1-6.jpg", "img/act1-7.jpg", "img/act1-board.jpg", "img/act1-tumbler.jpg", "img/act1-survey.jpg", "img/act1-team.jpg"],
    caps: ["미리 만들어 본 샘플", "준비물: 스티커와 계산기", "활동 모습", "아이들이 완성한 계산기", "아이들이 완성한 계산기", "아이들이 완성한 계산기", "아이들이 완성한 계산기", "클리커 만들기 마무리", "몸으로 말하기, 앞에 나와 설명하는 아이", "다 같이 손 들기", "마지막까지 손을 번쩍 든 아이들", "칠판에 적은 인사와 멘토 이름", "아이들 모두에게 나눠 준 연세대학교 기념품 텀블러", "활동을 마친 뒤 받은 설문지", "활동을 마치고 아동푸른센터 앞에서 멘토 7명"],
    link: ["activity.html#act1", "활동 1 계획 보기"] },
  { id: "act2", group: "act", tag: "활동 2", t: "크런치 말랑이 만들기", date: "2026.12.07",
    place: "서울특별시립 아동푸른센터", facts: [["시간", "90분"], ["참여", "10명"]],
    d: "계산기 클리커를 만들었던 아동푸른센터를 다시 찾았습니다. 이번에는 아이들 10명과 멘토 4명이 손으로 꾹꾹 눌러 보는 크런치 말랑이를 함께 만들었습니다.",
    more: [
      "지난 11월 27일에는 계산기 화면과 버튼을 가리지 않도록 스티커와 장식을 붙였습니다. 이번에 꾸밀 곳은 투명한 고무공 안쪽이었습니다. 공을 손으로 쥐었다 놓을 때마다 안에 든 재료가 움직여서, 같은 말랑이도 어느 쪽에서 보느냐에 따라 다른 모양이 보입니다.",
      "말랑이의 속을 채울 재료로는 슬라임과 천사점토를 준비했습니다. 여기에 작은 디폼 블록을 더하면 말랑한 재료 사이로 단단한 알갱이가 손끝에 느껴집니다. 블록은 말랑이에 색을 더하면서 손으로 눌렀을 때의 촉감도 바꿔 주는 재료입니다.",
      "먼저 완성된 말랑이를 보며 어떤 순서로 만들지 살펴봤습니다. 멘토가 먼저 시범을 보인 뒤, 아이들도 각자 말랑이의 기본 모양을 잡았습니다.",
      "전체 90분 중 절반은 아이들이 직접 손으로 만드는 시간으로 잡았습니다. 말랑이의 기본 모양을 잡는 데 25분, 크런치 재료를 넣고 꾸미는 데 20분을 배정했습니다.",
      "말랑이를 꾸미는 데는 작은 디폼 블록과 과일, 별 모양 장식을 준비했습니다. 아이들은 마음에 드는 장식을 골라 크런치 재료와 함께 넣었습니다. 고무공이 투명해서 안에 넣은 장식의 색과 모양이 그대로 보였습니다.",
      "디폼 블록은 한 조각의 크기가 8mm로 작지만 색은 서른 가지였습니다. 비슷한 색끼리 모으면 과일이나 별 모양이 또렷하게 드러나고, 여러 색을 섞으면 블록 자체가 알록달록한 무늬가 됩니다. 어떤 색을 얼마나 섞을지는 아이들이 직접 정할 수 있도록 했습니다.",
      "마지막으로 고무공 입구가 잘 닫혔는지 확인하고, 완성한 말랑이에 이름을 적어 하나씩 포장했습니다. 각자 만든 말랑이를 챙긴 뒤 함께 소감을 나누고 자리를 정리했습니다.",
      "이날은 사진을 찍지 못해 글로만 기록을 남깁니다."
    ],
    link: ["activity.html#act2", "활동 2 진행 순서 보기"] },
  { id: "act3", group: "share", tag: "활동 3", t: "우공비 문제집 나눔", date: "2026.12.07",
    place: "망원무지개지역아동센터", facts: [["나누는 것", "우공비 문제집"], ["고른 기준", "센터가 요청한 물품"]],
    d: "망원무지개지역아동센터의 요청에 맞춰 우공비 초등 수학 문제집을 2학년부터 6학년까지 학년별로 두 권씩, 총 열 권 전달했습니다.",
    imgs: ["img/act3-workbooks.jpg"], caps: ["망원무지개지역아동센터에 전달한 우공비 초등 수학 문제집"],
    link: ["activity.html#act3", "활동 3 진행 순서 보기"] }
];
const ARCH_GROUPS = [
  { key: "prep", title: "준비 과정", desc: "함께할 기관을 찾고 활동을 기획하기까지" },
  { key: "act", title: "만들기", desc: "아동푸른센터 아이들과 계산기 클리커와 크런치 말랑이를 만들었습니다" },
  { key: "share", title: "나눔", desc: "망원무지개지역아동센터에 수학 문제집을 전달했습니다" }
];

/* =========================================================
   2. 팀원  (team.html)
   animal : 프로필 동물 (선택). img/av-동물.png 그림을 씁니다. 예) animal: "bear" → img/av-bear.png
            적지 않으면 이름 두 글자가 들어간 동그라미가 나옵니다.
   role   : 맡은 역할 한 줄 (선택). 예) "대외 소통 · 예산 기획"
   tags   : 핵심 키워드 (선택). # 없이 적습니다. 예) tags: ["중간발표", "현장지원"]
   ========================================================= */
const TEAM = [
  { name: "김태연", animal: "dog", major: "정치외교학과", role: "대외협력 · 예산 설계",
    tags: ["기관연계·대외소통", "발표"] },
  { name: "송서영", animal: "dog", major: "응용통계학과", role: "팀장 · 프로젝트 총괄",
    tags: ["PPT제작", "운영관리"] },
  { name: "송주헌", animal: "dog", major: "영어영문학", role: "프로젝트 기획 · 미디어",
    tags: ["촬영·영상제작", "기관미팅·현장준비"] },
  { name: "유동원", animal: "dog", major: "경제학과", role: "방향 설계 · 프로그램 기획",
    tags: ["현황파악", "기관소통·자료조사"] },
  { name: "정승우", animal: "dog", major: "컴퓨터과학과", role: "웹 개발 · 자료 조사",
    tags: ["내용구성", "물품구매"] },
  { name: "정현석", animal: "dog", major: "전기전자공학", role: "물품 기부 · 현장 지원",
    tags: ["기부·아두이노기획", "자료정리"] },
  { name: "조현정", animal: "dog", major: "언론홍보영상학", role: "프로그램 기획 · 운영 총괄",
    tags: ["현장메인진행", "발표"] }
];

/* =========================================================
   3. 예산  (result.html)
   act  : 활동 이름 (같은 활동끼리 붙여 적으면 한 묶음이 되고, 묶음별 소계가 붙습니다)
   item : 품목
   note : 품목 옆 괄호 설명 (선택) 예) "11개 × 5,000원"
   cost : 금액, 숫자만 (예: 12000). 아직 모르면 null → "정리 중"
   est  : 아직 확정되지 않은 예상 금액이면 true → 묶음에 "예상" 표시
          (확정되면 est 를 지우세요. 묶음 전체가 확정되면 "확정"으로 바뀝니다)
   nobadge : true 면 그 묶음에 "확정"·"예상" 표시를 달지 않습니다 (선택)
   ========================================================= */
const BUDGET = [
  { act: "활동 1 · 계산기 클리커", item: "계산기", note: "11개 × 5,000원", cost: 55000, nobadge: true },
  { act: "활동 1 · 계산기 클리커", item: "스티커", note: "캐릭터·알파벳·입체·보석 스티커", cost: 22930 },
  { act: "활동 1 · 계산기 클리커", item: "양면테이프", note: "장식 고정용", cost: 1000 },
  { act: "활동 2 · 크런치 말랑이", item: "투명 말랑이 고무공", note: "케이블타이 포함 1세트", cost: 5976, nobadge: true },
  { act: "활동 2 · 크런치 말랑이", item: "디폼 블록", note: "8mm, 30색 800개", cost: 4470 },
  { act: "활동 2 · 크런치 말랑이", item: "슬라임 주재료", cost: 62000 },
  { act: "활동 2 · 크런치 말랑이", item: "천사점토", note: "50g × 12개", cost: 24000 },
  { act: "활동 2 · 크런치 말랑이", item: "과일 모양 파츠", note: "10개입 × 12개", cost: 12000 },
  { act: "활동 2 · 크런치 말랑이", item: "별 모양 파츠", note: "10개입 × 12개", cost: 12000 },
  { act: "활동 2 · 크런치 말랑이", item: "핀셋", note: "4개", cost: 4000 },
  { act: "활동 2 · 크런치 말랑이", item: "종이접시", note: "20개입", cost: 1000 },
  { act: "활동 2 · 기념품", item: "학사모 곰돌이 키링", note: "12개 × 6,000원", cost: 72000, nobadge: true },
  { act: "활동 2 · 기념품", item: "종이봉투", note: "1장", cost: 100 },
  { act: "나눔 · 활동 3", item: "우공비 초등 수학", note: "2~6학년 각 2권", cost: 148500, nobadge: true },
  { act: "나눔 · 활동 3", item: "벽걸이 달력", cost: 3500 },
  { act: "활동 1 · 기념품", item: "연세대학교 기념품 텀블러", note: "10개 × 15,000원", cost: 150000, nobadge: true },
  { act: "사이트 운영", item: "사이트 도메인", note: "edubridgenet.com, 2년", cost: 45540, nobadge: true },
  { act: "공통", item: "간식", cost: 50000, nobadge: true }
];

/* ---------- 모바일 메뉴 ---------- */
const menuBtn = $("menu-btn"), mnav = $("mnav");
if (menuBtn && mnav) {
  menuBtn.addEventListener("click", () => {
    const open = mnav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

const ST = { next: ["next", "진행 예정"], today: ["next", "오늘"], todo: ["todo", "예정"], ok: ["ok", "완료"] };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- 날짜에 따라 활동 상태 바꾸기 ----------
   오늘(한국 시간)과 활동 날짜를 비교해 배지를 저절로 바꿉니다.
   HTML에서 쓰는 법
   - <span class="badge" data-date="2026-11-27">진행 예정</span>
       → 글자와 색이 "완료 / 오늘 / 진행 예정 / 예정"으로 바뀜
   - <span class="badge" data-date="2026-11-27" data-keep>만들기 · 활동 1</span>
       → 글자는 그대로 두고 색만 바뀜 (지나면 뒤에 " · 완료"가 붙음)
   - <span data-until="2026-11-27"> 예정</span>
       → 그 날짜가 지나면 숨김
   미리 보기: 주소 끝에 ?today=2026-11-28 처럼 붙이면 그날 기준으로 보입니다. */
const TODAY = (() => {
  const q = new URLSearchParams(location.search).get("today");
  return /^\d{4}-\d{2}-\d{2}$/.test(q || "") ? q : new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
})();
const isoDate = s => /^\d{4}\.\d{2}\.\d{2}$/.test(s) ? s.replace(/\./g, "-") : null;
const ACT_DATES = ARCH.filter(a => a.group !== "prep").map(a => isoDate(a.date)).filter(Boolean);
const NEXT_DATE = ACT_DATES.filter(d => d >= TODAY).sort()[0];
const stOf = d => d < TODAY ? "ok" : d === TODAY ? "today" : d === NEXT_DATE ? "next" : "todo";
ARCH.forEach(a => { if (!a.st) a.st = isoDate(a.date) ? stOf(isoDate(a.date)) : "todo"; });
document.querySelectorAll(".badge[data-date]").forEach(el => {
  const st = stOf(el.dataset.date), [c, l] = ST[st];
  el.classList.remove("next", "todo", "ok"); el.classList.add(c);
  if (!el.hasAttribute("data-keep")) el.textContent = l;
  else if (st === "ok") el.textContent += " · 완료";
});
document.querySelectorAll("[data-until]").forEach(el => { if (el.dataset.until < TODAY) el.hidden = true; });

/* ---------- 팀 인원 ---------- */
document.querySelectorAll("[data-team-count]").forEach(el => { el.textContent = TEAM.length; });

/* ---------- 활동 기록 (archive.html) ---------- */
const arch = $("arch");
if (arch) {
  const pics = a => a.imgs || (a.img ? [a.img] : []);
  const X = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>`;
  const ARR = d => `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="${d}"/></svg>`;

  /* 카드 목록. 묶음마다 id="g-prep|g-act|g-share"가 붙어 archive.html 위쪽 바로가기와 이어집니다 */
  arch.innerHTML = ARCH_GROUPS.map(g => {
    const rows = ARCH.filter(a => a.group === g.key);
    if (!rows.length) return "";
    return `<div class="rec-group" id="g-${esc(g.key)}"><div class="rec-head"><h2>${esc(g.title)}</h2><p>${esc(g.desc)}</p></div><div class="rec-grid">${rows.map(a => {
      const [c, l] = ST[a.st], p = pics(a);
      const cover = p.length ? `<span class="rec-cover"><img src="${esc(p[0])}" alt="" loading="lazy">${p.length > 1 ? `<span class="rec-count">사진 ${p.length}</span>` : ""}</span>` : "";
      return `<a class="rec-card ${c}${p.length ? " has-cover" : ""}" href="#r-${esc(a.id)}" data-id="${esc(a.id)}">${cover}<span class="rec-body"><span class="meta"><span class="rec-tag">${esc(a.tag)}</span><span class="badge ${c}">${l}</span><time>${esc(a.date)}</time></span><strong>${esc(a.t)}</strong><span class="rec-desc">${esc(a.d)}</span><span class="rec-more">자세히 보기 ${ARR("M4 10h12M11 5l5 5-5 5")}</span></span></a>`;
    }).join("")}</div></div>`;
  }).join("");

  /* 자세히 보기 창 */
  const dlg = document.createElement("dialog");
  dlg.className = "rec-dlg"; dlg.setAttribute("aria-labelledby", "rec-title");
  document.body.appendChild(dlg);
  /* 사진 크게 보기 창 */
  const lb = document.createElement("dialog");
  lb.className = "lb"; lb.setAttribute("aria-label", "사진 크게 보기");
  lb.innerHTML = `<button class="lb-x" type="button" aria-label="닫기">${X}</button><button class="lb-nav prev" type="button" aria-label="이전 사진">${ARR("M12 4l-6 6 6 6")}</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-nav next" type="button" aria-label="다음 사진">${ARR("M8 4l6 6-6 6")}</button>`;
  document.body.appendChild(lb);

  const lock = () => { document.documentElement.style.overflow = (dlg.open || lb.open) ? "hidden" : ""; };
  let cur = null, lbList = [], lbIdx = 0, pushed = false;

  const showLb = i => {
    lbIdx = (i + lbList.length) % lbList.length;
    const img = lb.querySelector("img");
    const cap = (cur.caps || [])[lbIdx] || "";
    img.src = lbList[lbIdx]; img.alt = cap || `${cur.t} 사진 ${lbIdx + 1}`;
    lb.querySelector("figcaption").textContent = [lbList.length > 1 ? `${lbIdx + 1} / ${lbList.length}` : "", cap].filter(Boolean).join("  ·  ");
    lb.classList.toggle("single", lbList.length < 2);
  };
  const openLb = i => { lbList = pics(cur); showLb(i); if (!lb.open) lb.showModal(); lock(); };

  const fill = a => {
    const [c, l] = ST[a.st], p = pics(a);
    const facts = [["날짜", a.date]].concat(a.place ? [["장소", a.place]] : [], a.facts || []);
    dlg.innerHTML = `<div class="rec-d"><div class="rec-d-top"><span class="meta"><span class="rec-tag">${esc(a.tag)}</span><span class="badge ${c}">${l}</span></span><button class="rec-x" type="button" aria-label="닫기">${X}</button></div>
      <h2 id="rec-title">${esc(a.t)}</h2>
      <dl class="rec-facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      <div class="rec-text"><p>${esc(a.d)}</p>${(a.more || []).map(m => `<p>${esc(m)}</p>`).join("")}</div>
      ${p.length ? `<div class="rec-gal n${Math.min(p.length, 3)}${p.length % 2 && p.length > 1 ? " odd" : ""}">${p.map((src, i) => { const cap = (a.caps || [])[i]; return `<figure><button type="button" data-i="${i}" aria-label="사진 ${i + 1} 크게 보기"><img src="${esc(src)}" alt="${esc(cap || a.t + " 사진 " + (i + 1))}" loading="lazy"></button>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>`; }).join("")}</div>${a.group === "act" ? `<p class="rec-photo-note">아이들의 얼굴은 나오지 않게 찍거나 가렸습니다.</p>` : ""}` : ""}
      ${a.link ? `<a class="rec-link" href="${esc(a.link[0])}">${esc(a.link[1])} ${ARR("M4 10h12M11 5l5 5-5 5")}</a>` : ""}</div>`;
  };
  const open = id => {
    const a = ARCH.find(x => x.id === id); if (!a) return false;
    cur = a; fill(a); dlg.scrollTop = 0;
    if (!dlg.open) dlg.showModal();
    lock(); return true;
  };
  const idFromHash = () => (location.hash.match(/^#r-(.+)$/) || [])[1];

  arch.addEventListener("click", e => {
    const card = e.target.closest(".rec-card"); if (!card || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (open(card.dataset.id)) { history.pushState({ rec: 1 }, "", "#r-" + card.dataset.id); pushed = true; }
  });
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.closest(".rec-x")) return dlg.close();
    const b = e.target.closest(".rec-gal button"); if (b) openLb(+b.dataset.i);
  });
  dlg.addEventListener("close", () => {
    if (lb.open) lb.close();
    lock();
    if (idFromHash()) {
      if (pushed) { pushed = false; history.back(); }
      else history.replaceState(null, "", location.pathname + location.search);
    }
  });
  lb.addEventListener("click", e => {
    if (e.target === lb || e.target.closest(".lb-x")) return lb.close();
    if (e.target.closest(".prev")) showLb(lbIdx - 1);
    if (e.target.closest(".next")) showLb(lbIdx + 1);
  });
  lb.addEventListener("close", lock);
  lb.addEventListener("keydown", e => {
    if (lbList.length < 2) return;
    if (e.key === "ArrowLeft") showLb(lbIdx - 1);
    if (e.key === "ArrowRight") showLb(lbIdx + 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (sx === null || lbList.length < 2) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) showLb(lbIdx + (dx < 0 ? 1 : -1));
  });
  addEventListener("popstate", () => {
    const id = idFromHash();
    if (id) open(id);
    else if (dlg.open) { pushed = false; dlg.close(); }
  });
  if (idFromHash()) open(idFromHash());
}

/* ---------- 팀 (team.html) ---------- */
const teamGrid = $("team-grid");
if (teamGrid) {
  const COL = ["#003876", "#1d4fbf", "#16805a", "#2f6bff", "#0b5d8f", "#3a3f9e", "#0f766e"];
  teamGrid.innerHTML = TEAM.map((m, i) => {
    const c = COL[i % COL.length];
    /* 카드에 마우스를 올리면(휴대폰은 스크롤해서 카드가 화면 가운데에 오면) 사진 위에 뜨는 인사 말풍선 */
    const say = `<span class="say" aria-hidden="true">안녕하세요 저는 ${esc(m.name)}입니다</span>`;
    const av = m.animal
      ? `<span class="av pic" style="--c:${c}"><img src="img/av-${esc(m.animal)}.png" alt="" width="64" height="64">${say}</span>`
      : `<span class="av" style="background:${c}">${esc(m.name.slice(1))}${say}</span>`;
    return `<div class="mem rv">${av}<span class="mem-id"><b>${esc(m.name)}</b><span class="major">${esc(m.major)}</span></span>${m.role ? `<span class="mem-role">${esc(m.role)}</span>` : ""}${m.tags ? `<span class="mem-tags">${m.tags.map(t => `<span>#${esc(t)}</span>`).join("")}</span>` : ""}</div>`;
  }).join("");
  if (TEAM.some(m => m.role || m.tags)) teamGrid.classList.add("wide");
  /* 휴대폰처럼 마우스가 없는 기기: 스크롤해서 카드가 화면 가운데에 오면 그 카드가 저절로 인사합니다.
     한 번에 한 명만 말풍선을 띄우고, 카드 사이 빈틈에 가운데가 걸리면 직전 카드의 말풍선을 그대로 둡니다. */
  if (matchMedia("(hover: none)").matches) {
    const mems = [...teamGrid.querySelectorAll(".mem")];
    let cur = null, ticking = false;
    const pick = () => {
      ticking = false;
      const mid = innerHeight / 2;
      const hit = mems.find(m => { const r = m.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; });
      const gridBox = teamGrid.getBoundingClientRect();
      const next = hit || (gridBox.top > mid || gridBox.bottom < mid ? null : cur);
      if (next === cur) return;
      if (cur) cur.classList.remove("on");
      cur = next;
      if (cur) cur.classList.add("on");
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(pick); } };
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    pick();
  }
}

/* ---------- 예산 (result.html) ---------- */
const budget = $("budget-table");
if (budget) {
  const won = n => n.toLocaleString("ko-KR") + "원";
  const isNum = b => typeof b.cost === "number";
  const pending = `<span class="pend">정리 중</span>`;
  const sum = rows => rows.reduce((t, b) => t + b.cost, 0);
  budget.tBodies[0].innerHTML = BUDGET.map((b, i) => {
    let head = "";
    if (i === 0 || BUDGET[i - 1].act !== b.act) {
      const rows = BUDGET.filter(x => x.act === b.act);
      const badge = !rows.some(isNum) || rows.some(x => x.nobadge) ? "" : rows.some(x => x.est) ? `<span class="badge todo">예상</span>` : `<span class="badge ok">확정</span>`;
      head = `<tr class="grp"><th scope="colgroup">${esc(b.act)}${badge}</th><td class="num">${rows.length > 1 && rows.every(isNum) ? won(sum(rows)) : ""}</td></tr>`;
    }
    return `${head}<tr><td>${esc(b.item)}${b.note ? ` <span class="note">(${esc(b.note)})</span>` : ""}</td><td class="num">${isNum(b) ? won(b.cost) : pending}</td></tr>`;
  }).join("");
  const known = BUDGET.filter(isNum), missing = BUDGET.filter(b => !isNum(b));
  const notes = (known.some(b => b.est) ? ["예상 금액 포함"] : []).concat(missing.length ? [missing.map(b => b.item).join(", ") + " 제외"] : []);
  const total = !known.length ? pending : won(sum(known)) + (notes.length ? `<small>(${esc(notes.join(", "))})</small>` : "");
  budget.tFoot.innerHTML = `<tr><th scope="row">합계</th><td class="num">${total}</td></tr>`;
}

/* ---------- 스크롤 등장 효과 ---------- */
if (matchMedia("(prefers-reduced-motion:no-preference)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove("pre"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  /* 주소에 #act3 처럼 바로 갈 곳이 있으면, 그 요소는 효과 없이 둡니다 (올라오는 18px 때문에 제목이 맨 위 바에 가려지지 않게) */
  let target = null;
  try { target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
  document.querySelectorAll(".rv").forEach(el => {
    if (target && (el === target || el.contains(target))) return;
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre"); io.observe(el); }
  });
}

/* ---------- 읽는 위치 진행 바 + 맨 위로 가기 버튼 ----------
   두 요소 모두 여기서 만들어 붙이므로 HTML은 고칠 필요가 없습니다.
   - 진행 바: 화면 오른쪽 가장자리의 얇은 세로선. 스크롤할 수 있는 모든 페이지에서 보입니다.
   - 맨 위로 버튼: 화면 한 장 넘게 내려가면 오른쪽 아래에 나타납니다. */
(() => {
  const bar = document.createElement("div");
  bar.className = "read-bar";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = "<i></i>";
  document.body.appendChild(bar);

  const top = document.createElement("button");
  top.type = "button";
  top.className = "to-top";
  top.setAttribute("aria-label", "맨 위로 가기");
  top.innerHTML = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 15.5V4.5M5 9.5l5-5 5 5"/></svg>`;
  document.body.appendChild(top);

  const reduce = matchMedia("(prefers-reduced-motion:reduce)");
  top.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
    const brand = document.querySelector(".brand");
    if (brand) brand.focus({ preventScroll: true });
  });

  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const y = scrollY;
    bar.classList.toggle("on", max > 0);
    bar.firstChild.style.transform = `scaleY(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`;
    top.classList.toggle("on", y > innerHeight);
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  addEventListener("load", req);
  update();
})();

/* ---------- 활동 1: 눌러 보는 계산기 클리커 (activity.html, "만들기" 제목 옆) ----------
   누른 횟수와 소리 켬/끔은 이 기기(브라우저)에만 저장됩니다. */
(() => {
  const box = $("clicker"); if (!box) return;
  const btn = box.querySelector(".clk"), keys = [...box.querySelectorAll(".clk-keys i")];
  const lcd = $("clk-n"), said = $("clk-said"), mute = box.querySelector(".clk-mute");
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let n = Math.max(0, parseInt(get("eb-clicks"), 10) || 0);
  let muted = get("eb-clicks-muted") === "1";
  const show = () => { lcd.textContent = String(Math.min(n, 99999999)); said.textContent = n ? `${n.toLocaleString("ko-KR")}번 딸깍` : "눌러 보세요"; };
  const showMute = () => { mute.setAttribute("aria-pressed", muted); mute.title = muted ? "소리 켜기" : "소리 끄기"; };
  show(); showMute();

  /* 딸깍 소리: 짧은 잡음 + 높은 톡 소리. 처음 누를 때 오디오를 켭니다. */
  let ac = null, noise = null;
  const tick = () => {
    if (muted) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!ac) {
      ac = new AC();
      noise = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.03), ac.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    }
    if (ac.state === "suspended") ac.resume();
    const t = ac.currentTime, out = ac.createGain();
    out.gain.value = 0.5; out.connect(ac.destination);
    const src = ac.createBufferSource(), hp = ac.createBiquadFilter();
    src.buffer = noise; src.playbackRate.value = 0.9 + Math.random() * 0.25;
    hp.type = "highpass"; hp.frequency.value = 1800;
    src.connect(hp).connect(out); src.start(t);
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(2300 + Math.random() * 300, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.025);
    g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
    o.connect(g).connect(out); o.start(t); o.stop(t + 0.04);
  };

  const press = key => {
    key.classList.add("down");
    setTimeout(() => key.classList.remove("down"), 90);
    n++; set("eb-clicks", n); show(); tick();
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const pop = document.createElement("span");
    pop.className = "clk-pop"; pop.textContent = "+1"; pop.setAttribute("aria-hidden", "true");
    pop.style.left = key.offsetLeft + key.offsetWidth / 2 + "px";
    pop.style.top = key.offsetTop - 6 + "px";
    btn.appendChild(pop);
    pop.addEventListener("animationend", () => pop.remove());
  };
  /* 마우스·손가락은 누른 버튼이, 키보드(스페이스·엔터)는 아무 버튼이 눌립니다. */
  btn.addEventListener("click", e => {
    const k = e.target.closest(".clk-keys i");
    press(k || keys[Math.floor(Math.random() * keys.length)]);
  });
  mute.addEventListener("click", () => { muted = !muted; set("eb-clicks-muted", muted ? "1" : "0"); showMute(); });
})();

/* ---------- 섹션 바로가기: 지금 읽는 섹션 표시 (result.html, activity.html, archive.html) ----------
   .toc-bar 안의 링크와 같은 id의 섹션을 찾아, 화면 위쪽에 걸린 섹션의 버튼을 파랗게 표시합니다.
   휴대폰처럼 버튼이 옆으로 넘치면 표시된 버튼이 보이도록 바를 옆으로 밀어 줍니다. */
(() => {
  const bar = document.querySelector(".toc-bar"); if (!bar) return;
  const toc = bar.querySelector(".toc");
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const items = links.map(a => [a, document.getElementById(a.getAttribute("href").slice(1))]).filter(([, s]) => s);
  let cur = null, ticking = false;
  const update = () => {
    ticking = false;
    const line = bar.getBoundingClientRect().bottom + 24;
    let on = null;
    for (const [a, s] of items) if (s.getBoundingClientRect().top <= line) on = a;
    /* 맨 아래까지 내리면 마지막 섹션 */
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2 && items.length) on = items[items.length - 1][0];
    if (on === cur) return;
    if (cur) cur.removeAttribute("aria-current");
    cur = on;
    if (!on) return;
    on.setAttribute("aria-current", "true");
    if (toc.scrollWidth > toc.clientWidth) {
      const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
      toc.scrollTo({ left: on.offsetLeft - (toc.clientWidth - on.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    }
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  addEventListener("load", req);
  update();
})();

/* ---------- 다크 모드 버튼 (모든 페이지, 메뉴 맨 오른쪽) ----------
   처음에는 기기 설정을 따르고, 버튼을 누르면 그 선택을 이 기기에 기억합니다 (eb-theme: dark | light).
   깜빡임을 막으려고 각 HTML <head>의 짧은 스크립트가 저장된 값을 미리 적용합니다.
   로고 글자 그림(<picture>의 다크용 <source>)도 버튼 선택을 따르게 바꿉니다. */
(() => {
  const btn = $("theme-btn"); if (!btn) return;
  const root = document.documentElement, sys = matchMedia("(prefers-color-scheme: dark)");
  const darkSrcs = [...document.querySelectorAll('picture source[media*="prefers-color-scheme"]')];
  darkSrcs.forEach(s => { s.dataset.media = s.media; });
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : sys.matches;
  const sync = () => {
    const d = isDark(), set = root.dataset.theme;
    btn.setAttribute("aria-pressed", d);
    btn.title = d ? "다크 모드 끄기" : "다크 모드 켜기";
    darkSrcs.forEach(s => { s.media = set ? (set === "dark" ? "all" : "not all") : s.dataset.media; });
  };
  btn.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.classList.add("theme-anim");
    root.dataset.theme = next;
    try { localStorage.setItem("eb-theme", next); } catch (e) {}
    sync();
    setTimeout(() => root.classList.remove("theme-anim"), 300);
  });
  sys.addEventListener ? sys.addEventListener("change", sync) : sys.addListener(sync);
  sync();
})();
