// 설문 웹 설정 — 서버 주소는 이 한 곳에서 바꾼다.
//   api = ""  → 시험 모드. 서버 없이 이 기기 브라우저(localStorage)에만 저장한다. 화면만 볼 때 쓴다.
//   api = 주소 → bf-back 에 저장한다. 계약은 busanfriend `docs/work/2026-12-14-thesis-survey-web.md` 4.1.
// ⚠ 지금은 데모 서버(시험용)를 가리킨다. 시험을 마치면 운영 주소로 바꾼다(사용자가 말할 때).
window.THESIS_CONFIG = {
  api: "https://busanfriend.duckdns.org:7070/api/thesis/survey"
  // 운영: "https://busanfriend.com/api/thesis/survey"
};
