// =========================================
// ことのは税理士事務所（架空） JavaScript
// ・スマホ用ハンバーガーメニューの開閉
// ・お問い合わせフォームの入力チェック
// =========================================
{
  // ---------- ハンバーガーメニュー ----------
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');

  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  };

  menuBtn.addEventListener('click', () => {
    setMenu(!nav.classList.contains('is-open'));
  });

  // メニュー内のリンクを押したら閉じる
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  // ---------- お問い合わせフォーム ----------
  const form = document.getElementById('contactForm');
  const errorBox = document.getElementById('formError');
  const doneBox = document.getElementById('formDone');

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // ページの再読み込みを止める

    const name = form.elements.name;
    const email = form.elements.email;
    const errors = [];

    name.setAttribute('aria-invalid', 'false');
    email.setAttribute('aria-invalid', 'false');

    if (name.value.trim() === '') {
      errors.push('お名前を入力してください。');
      name.setAttribute('aria-invalid', 'true');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      errors.push('メールアドレスを正しく入力してください。');
      email.setAttribute('aria-invalid', 'true');
    }

    if (errors.length > 0) {
      errorBox.textContent = errors.join(' ');
      doneBox.hidden = true;
      return;
    }

    // 本番ではここで Formspree などのフォームサービスに送信します。
    // このサイトはデモなので、完了メッセージを表示するだけです。
    errorBox.textContent = '';
    doneBox.hidden = false;
    form.reset();
  });
}
