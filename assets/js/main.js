// PDF 저장: 브라우저 인쇄 대화상자에서 "PDF로 저장"을 고르면 print.css가 적용된 A4 문서가 나온다.
document.querySelectorAll('[data-action="pdf"]').forEach((el) => {
  el.addEventListener('click', () => window.print());
});

// 상세 페이지에서 PDF를 누르면 이력서로 이동해 바로 인쇄한다 (?print=1)
if (new URLSearchParams(location.search).get('print') === '1') {
  window.addEventListener('load', () => setTimeout(() => window.print(), 300));
}

// 저작권 연도
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// 프로젝트 페이지: 보고 있는 프로젝트를 목차에 표시
const tocLinks = document.querySelectorAll('.pj-toc a[href^="#"]');
if (tocLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map([...tocLinks].map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      tocLinks.forEach((a) => a.classList.remove('active'));
      byId.get(e.target.id)?.classList.add('active');
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}
