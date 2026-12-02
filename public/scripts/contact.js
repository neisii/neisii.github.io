// 연락하기 버튼: 누를 때만 메일 주소를 조립해 복사하고 알림을 띄운다.
// HTML에는 주소도 메일 링크도 두지 않는다(수집봇 대비). 조각은 data-u·data-d(base64).
(() => {
  let toast;
  let timer;
  const show = (text) => {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'contact-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 4000);
  };
  const decode = (s) => {
    try { return atob(s || ''); } catch { return ''; }
  };
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-contact]');
    if (!button) return;
    event.preventDefault();
    const address = `${decode(button.dataset.u)}@${decode(button.dataset.d)}`;
    try {
      await navigator.clipboard.writeText(address);
      show(`메일 주소를 복사했어요: ${address}`);
    } catch {
      show(`메일 주소: ${address}`);
    }
  });
})();
