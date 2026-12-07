(() => {
  const D = {
    en: {},
    he: {
      skip: "דלגו לתוכן", "nav.how": "איך זה עובד", "nav.private": "פרטיות", "nav.join": "הצטרפו לבדיקה",
      h1: "העבירו את הטלפון.", lede: "Well Taken עוזרת למי שמחזיק את הטלפון שלכם לצלם את התמונה שבאמת תשמרו.",
      cta: "הצטרפו לבדיקה", cta2: "איך זה עובד", "ui.brighten": "הקישו על הפנים שלה כדי להבהיר", "ui.stepback": "צעדו אחורה", "ui.free": "חופשי",
      "s2.h": "היא מדברת רק כשמשהו לא בסדר.", "s2.p": "שורה קצרה אחת אומרת מה. מתקנים, והשורה נעלמת. שקט אומר שהצילום תקין.",
      "v.dark": "הפנים כהות", "v.back": "צעדו אחורה", "v.still": "החזיקו יציב",
      "s2.a": "היא רואה את התאורה.", "s2.b": "היא רואה את המרחק.", "s2.c": "היא רואה רעד והטיה.",
      "s3.h": "לחיצה אחת. שמונה תמונות. אתם בוחרים.", "s3.p": "שומרים את זו שאהבתם. רק היא נשמרת.",
      "s4.h": "נשאר בטלפון שלכם.", "s4.p": "כל מה שהמצלמה רואה נבדק באייפון שלכם, בזיכרון. שום דבר לא מועלה.",
      "f1.h": "בלי חשבון", "f1.p": "פותחים ומצלמים.", "f2.h": "בלי פרסומות ובלי מעקב", "f2.p": "בלי אנליטיקס, בלי קוד של צד שלישי.",
      "f3.h": "שלכם למחוק", "f3.p": "הקשה אחת מוחקת את רישומי האפליקציה. התמונות נשארות בספרייה שלכם.",
      "s5.h": "בנויה לדרך שבה אתם באמת מצלמים.", "b1.h": "מצלמה כפולה", "b1.p": "שתי המצלמות יחד. תמונה או וידאו. הקישו על החלון הקטן כדי להחליף.",
      "b2.h": "שחזרו תמונה שאהבתם", "b2.p": "בחרו תמונת ייחוס. המצלמה מחזירה אתכם לאותו מסגור.",
      "b3.h": "אנגלית ועברית.", "b3.p": "היא עוברת לשפה של האייפון שלכם, והפריסה מתהפכת מימין לשמאל.",
      "s6.h": "העבירו את הטלפון.", "s6.p": "היו בתמונה הבאה, לא מאחוריה.",
      "f.privacy": "פרטיות", "f.terms": "תנאי שימוש", "f.support": "תמיכה"
    }
  };
  const root = document.documentElement, btn = document.getElementById('lang');
  const els = [...document.querySelectorAll('[data-i18n]')];
  els.forEach(e => { D.en[e.dataset.i18n] = e.textContent; });
  function setLang(l) {
    root.lang = l; root.dir = l === 'he' ? 'rtl' : 'ltr';
    els.forEach(e => { e.textContent = D[l][e.dataset.i18n] ?? D.en[e.dataset.i18n]; });
    btn.textContent = l === 'he' ? 'English' : 'עברית';
    try { localStorage.setItem('wt-lang', l); } catch (_) {}
  }
  btn.addEventListener('click', () => setLang(root.lang === 'he' ? 'en' : 'he'));
  let saved = null; try { saved = localStorage.getItem('wt-lang'); } catch (_) {}
  const pref = saved || ((navigator.language || '').toLowerCase().startsWith('he') ? 'he' : 'en');
  if (pref === 'he') setLang('he');

  // scroll reveals: transform and opacity only, visible without scripting
  const rv = [...document.querySelectorAll('.rv')];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(e => io.observe(e));
  } else rv.forEach(e => e.classList.add('in'));

  // hero phone: follows the pointer a little, and rises with the scroll
  const phone = document.getElementById('heroPhone');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (phone && !calm) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => { cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08; phone.style.transform = `rotateY(${cx * 9}deg) rotateX(${-cy * 7}deg) translateY(${Math.min(scrollY, 600) * -0.06}px)`; raf = (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 || scrollY < 700) ? requestAnimationFrame(loop) : 0; };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; kick(); }, { passive: true });
    addEventListener('scroll', kick, { passive: true });
    kick();
  }
})();
