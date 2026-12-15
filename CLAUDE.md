# Kimtaemin — 이력서·포트폴리오 사이트

항상 한국어로 답한다.

## 목적
클라우드 엔지니어·DevOps 지원용 이력서와 포트폴리오 사이트. 이력서, 프로젝트 상세, PDF 만들기를 한 사이트에서 한다.

- 저장소: https://github.com/a4527/Kimtaemin → GitHub Pages `https://a4527.github.io/Kimtaemin/` (main, `/` root)
- 지금 디자인: chanhoan.github.io/resume 느낌의 1단 레이아웃(머리말 "이름 | 직무." + 한 줄 소개 + Contact·Channel, 섹션 제목은 작은 파란 영어 라벨(INFO·HOW I WORK·PROJECTS·SKILLS·EXPERIENCE, `#2c4d9b`) + 한국어 제목. 기본 정보는 칸 카드, 일하는 방식은 카드 3장) + 썸네일 카드·모달, 강조색 남색 `#1b2f55`
- 참고한 스타일: heoyeon12.github.io/resume, jeongchanmin.vercel.app, chanhoan.github.io/resume, parksehyn.github.io — 깔끔한 그리드, 미니멀
- 빌드 없는 정적 HTML/CSS/JS. 경로는 모두 상대 경로(하위 경로 `/Kimtaemin/`에서 동작해야 함)

## 구조
| 파일 | 역할 |
| --- | --- |
| `index.html` | 이력서. 위쪽 고정 헤더(이력서·프로젝트·PDF 저장, 프로젝트 페이지와 같음) + 1단: 머리말(이름·한 줄 소개·Contact·Channel·사진) → Info(희망 직무·학력·교육·어학·자격) → 저는 이렇게 일합니다(3개) → 프로젝트 카드 3개(Govlens·증강 알까기·AWS 마이그레이션) → 기술(5개 분야 칩) → 이런 일도 해 보았습니다(경험) → Labs(실습 기록 링크, PDF에서 뺌). 카드의 "자세히 보기"는 카드 안 `.detail`을 모달로 띄움(PDF에서는 `.detail`의 요점 목록을 바로 인쇄) |
| `projects/index.html` | 전체 프로젝트 5개 상세(왼쪽 고정 목차): Govlens, 증강 알까기, AWS 마이그레이션, harness, PLOG. 메인의 "상세 보기"는 `projects/#id`로 연결. 프로젝트마다 `header.pj-head` 상자(PROJECT 0N 번호는 CSS counter)로 시작하고, 목차의 소제목 목록은 `h3.sub`에서 main.js가 자동으로 만들어 보는 프로젝트 것만 펼침 |
| `assets/css/style.css` | 화면: 섹션 = 라벨 열 + 내용 열 2열 그리드 |
| `assets/css/print.css` | PDF(A4 인쇄). 프로젝트 페이지는 프로젝트마다 새 페이지 |
| `assets/js/main.js` | PDF 저장 버튼(window.print), 목차 현재 위치 표시, 프로젝트 상세 모달 |

이미지 원본: `assets/img/govlens/architecture.svg` ← `~/Govlens/service/docs/design/architecture/`

원문 정리 페이지(Govlens 19장, AWS 이전 기록 등)는 사이트에 두지 않는다(2026-12-14). 비공개 저장소 `a4527/portfolio-archive`에 모아 두고 사이트에서는 링크하지 않는다. 원본: `~/Govlens/service/docs/assets/govlens.html`, `~/AWS-MIGRATION/docs/assets/`, `~/netns-namespace/`.

## 지금까지 정한 것
- 핵심 성과 수치 섹션은 뺐다(전부 개인 프로젝트라 애매). 대신 "일하는 방식" 카드 3개. 수치는 각 프로젝트 안에만.
- 기술은 핵심만: Cloud(AWS) · IaC(Terraform, CloudFormation) · CI/CD(GitHub Actions) · Observability(CloudWatch) · Container(Docker). 2026-12-14부터 칩 대신 줄 목록: 분야(회색) | 기술 이름(굵게) + 어디에 썼는지 한 줄(프로젝트 근거).
- 근거 자료는 GitHub 저장소·문서 링크만. 원문 정리 페이지는 공개하지 않는다(예전 `docs/` 사본은 커밋 기록에만 남아 있음).
- 프로젝트 내용은 3단계: 메인 카드(10초) → "자세히 보기" 모달(1분 요약) → 프로젝트 페이지(자세한 글). 모달과 프로젝트 페이지 내용이 겹치지 않게 한다.
- 프로젝트 페이지는 프로젝트마다 같은 틀(2026-12-14): 머리말 → 바뀐 것(전후 카드 3장 `.ba`) → 내가 한 일(`.did`, 행동 + "→ 결과") → 대표 사례 2개(`.case`) → 구조와 판단(그림 + 표 1개) → 자세한 기록 펼치기(`details.more`, 안의 제목은 `h4.more-h`라 목차에 안 나옴, PDF에서는 뺌) → 한계와 근거. 처음 보이는 분량을 줄이고, 나머지 글은 지우지 않고 접는 영역에 둔다.
- 프로젝트는 5개: PLOG(개인 2026.10–운영 중, 프로젝트 페이지에만), Govlens(팀 2026.08–11, 개인 고도화 2026.11–12), 증강 알까기(팀 2026.10.27–11.05, 개인 2026.11.25–진행 중), harness(개인 2026.12), AWS 마이그레이션(개인 2026.07 첫 구성, 2026.11.17–11.24 이전·운영 검증). 메인에는 Govlens·증강 알까기·AWS 마이그레이션 3개만(harness는 2026-12-14 프로젝트 페이지로 내림).
- Talkie, AI 뉴스 필터, netns 실습은 프로젝트에서 뺐다. 메인의 실습(Labs) 섹션도 뺐다(2026-12-14).
- 실습은 공부 흔적용으로 메인 맨 아래 Labs 섹션에 줄 목록(기간 | 제목 | "실습 기록 보기 →")만 둔다(2026-12-15). 설명은 새로 쓰지 않고, 실습 페이지 원본을 `labs/<이름>/index.html`로 복사해 연결한다. 원문 정리 페이지 비공개 원칙의 예외. 지금: `labs/ai-chat-on-aws/` ← `~/ai-chat-on-aws/ai-chat-platform/docs/lab/index.html`(스크린샷 속 계정 이름·리소스 ID는 공개 전 확인).
- 동아리: 정보보안 동아리는 뺐고, 밴드는 한 줄만. 교육에서 Physical AI Vision-LLM 과정은 뺐다.
- 한 줄 소개(2026-12-14): "AI와 머리를 맞대며, 검증하고 지켜보고 되돌아갈 길이 있는 구조를 고민합니다." 결과를 장담하는 말(검증한 것만 올린다, 고가용성 등)은 근거보다 앞서므로 쓰지 않고 "고민합니다" 같은 태도로 말한다. "흐름을 이해한다"는 일하는 방식 카드에 있으므로 소개글에서 뺐다. + 일하는 방식 3개(흐름으로 이해한다 / 일부러 깨뜨려 본다 / 결정을 기록한다). 긴 소개 문단은 없앴다.
- 희망 직무: SA, Cloud Engineer, DevOps Engineer. 머리말에는 Cloud Engineer만, 세 직무는 Info에.
- 생년은 뺐다. 거주는 머리말 Contact에, 학력·교육·어학·자격은 Info 한곳에 모았다(맨 아래 학력 섹션 없음).
- 담당 역할은 직무에 맞게 인프라·운영 쪽을 부각한다. Govlens = 팀 기간 Platform/Backend(A) + 개인 고도화, 근거는 각 저장소의 PROGRESS·worklog.
- 증강 알까기는 운영을 다 하지 않았으므로 "문서 기반 AI 협업 개발"이 중심이다(2026-12-14). 팀 기간 = 문서·협업 체계 설계 + 게임 줄 구현(개발자 A). 운영은 프로젝트 페이지 "회고 → 개인 전환 후" 한 절에만 두고 남은 일(자동 배포·모니터링·부하)을 그대로 적는다. 원본 글: `~/augmented-alkkagi/augmented-alkkagi-portfolio-1.html`(17절, 사이트에서는 골라 씀).
  - 링크는 `a4527/augmented-alkkagi`만(팀 저장소는 링크하지 않음). 팀원 B의 리뷰 원문 인용은 허락받음. 수치(커밋·PR·DEC·테스트)는 "팀 기간 기준(2026-11-05)"이라고 적는다.

## 남은 일
- 운전면허 취득 연도(지금은 날짜 없이 표시)
- 증명사진: `assets/img/profile.jpg`에 넣으면 머리말 오른쪽에 표시(없으면 자동으로 숨김)
- 화면 확인: `~/Talkie/app/node_modules/playwright-core` + `~/.cache/ms-playwright` Chromium으로 스크린샷·PDF 확인 가능
- 검토: 다크 모드·영문 버전, Actions로 resume.pdf 자동 생성

## 미리보기
```bash
python3 -m http.server 8000   # http://localhost:8000
```
