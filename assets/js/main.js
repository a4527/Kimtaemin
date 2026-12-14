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

// 목차(프로젝트 페이지 · 메인 왼쪽)에 지금 보고 있는 위치를 표시
const tocLinks = document.querySelectorAll('.pj-toc a[href^="#"], .side-nav a[href^="#"]');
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

// 메인: 프로젝트 "자세히 보기" → 카드 안 .detail 내용을 모달에 복사해 연다
const modal = document.getElementById('modal');
if (modal && typeof modal.showModal === 'function') {
  const body = modal.querySelector('.modal-body');
  const close = () => modal.close();
  document.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = document.getElementById(btn.dataset.open);
      if (!src) return;
      body.innerHTML = src.innerHTML;
      modal.scrollTop = 0;
      modal.showModal();
      document.body.classList.add('modal-open');
    });
  });
  modal.querySelector('[data-close]').addEventListener('click', close);
  // 바깥(배경) 클릭으로 닫기
  modal.addEventListener('click', (e) => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) close();
  });
  modal.addEventListener('close', () => document.body.classList.remove('modal-open'));
} else {
  // dialog를 지원하지 않는 브라우저: 버튼 대신 상세 기록 페이지로 이동
  document.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => { location.href = 'projects/#' + btn.dataset.open.replace('d-', ''); });
  });
}
