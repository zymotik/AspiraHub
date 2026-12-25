// Contact email, shown on Let's Collaborate and in every footer. Change it here only.
// info@aspirahub.xx is temporary until the domain is registered.
const EMAIL = 'info@aspirahub.xx';
document.querySelectorAll('[data-email]').forEach(a => {
  a.href = `mailto:${EMAIL}`;
  a.textContent = EMAIL;
  a.closest('.mail').hidden = false;
});

// Menu button (small screens)
const burger = document.querySelector('.burger'), nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? 'Close' : 'Menu';
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { burger.click(); burger.focus(); }
});

// Coach directory. Each .coach lists its values in data attributes, separated by "|".
const form = document.querySelector('.filters');
if (form) {
  const coaches = [...document.querySelectorAll('.coach')];
  const total = document.getElementById('total'), reset = document.getElementById('reset'), none = document.querySelector('.none');
  const facets = ['language', 'specialisation', 'format', 'availability'];
  // Links such as ?language=Portuguese arrive with that filter already chosen
  const asked = new URLSearchParams(location.search);
  facets.forEach(f => {
    const wanted = asked.get(f);
    if ([...form.elements[f].options].some(o => o.value === wanted)) form.elements[f].value = wanted;
  });
  const apply = () => {
    const words = form.elements.q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    coaches.forEach(c => {
      const text = c.textContent.toLowerCase();
      const match = facets.every(f => !form.elements[f].value || c.dataset[f].split('|').includes(form.elements[f].value))
        && words.every(w => text.includes(w));
      c.hidden = !match;
      shown += match;
    });
    total.textContent = `${shown} of ${coaches.length} sample profiles`;
    none.hidden = shown > 0;
    reset.hidden = !words.length && facets.every(f => !form.elements[f].value);
  };
  form.addEventListener('input', apply);
  form.addEventListener('submit', e => e.preventDefault());
  reset.addEventListener('click', () => {
    form.reset();
    apply();
    form.elements.q.focus();
  });
  apply();
}
