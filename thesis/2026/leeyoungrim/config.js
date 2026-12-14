// 설문 웹 설정 — 서버 주소는 이 한 곳에서 바꾼다.
//   api = ""  → 시험 모드. 서버 없이 이 기기 브라우저(localStorage)에만 저장한다. 화면만 볼 때 쓴다.
//   api = 주소 → bf-back 에 저장한다. 계약은 busanfriend `docs/work/2026-12-14-thesis-survey-web.md` 4.1.
// 지금은 운영 서버를 가리킨다(2026-12-14 연구자 지시). 데모(시험용): "https://busanfriend.duckdns.org:7070/api/thesis/survey"
window.THESIS_CONFIG = {
  api: "https://busanfriend.com/api/thesis/survey"
};
