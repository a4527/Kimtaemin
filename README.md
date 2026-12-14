# Portfolio / Resume

클라우드 엔지니어·DevOps 지원용 이력서·포트폴리오 사이트. 빌드 없는 정적 HTML이라 GitHub Pages에 그대로 올린다.

## 구조

```text
index.html                 이력서 (한 페이지, PDF 저장 버튼)
projects/index.html       전체 프로젝트 상세 (프로젝트 PDF)
docs/                      프로젝트 정리 페이지 사본 (이미지 내장 HTML)
assets/css/style.css       화면 스타일 (라벨 | 내용 2열 그리드)
assets/css/print.css       PDF(A4 인쇄) 스타일
assets/js/main.js          PDF 저장 버튼
assets/img/                프로젝트 이미지
```

## 로컬 미리보기

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## PDF 만들기

`PDF 저장` 버튼 → 인쇄 대화상자에서 대상 "PDF로 저장", 배경 그래픽 끄기, 여백 기본.

## 배포 (GitHub Pages)

- 저장소: https://github.com/a4527/Kimtaemin → https://a4527.github.io/Kimtaemin/
- Settings → Pages → Source: Deploy from a branch, `main` / `/ (root)`.
- 모든 경로가 상대 경로라 두 방식 모두 동작한다.
