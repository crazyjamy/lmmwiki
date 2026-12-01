// Content is rendered by the caller. Star colors come from the species catalog.
export function starRecordCard(variant, content, star, isNew = false) {
  const postcard = variant !== 'cover';
  const surface = {adventure: 'postcard-paper', monthly: 'month-postcard', cover: 'story-cover field-cover'}[variant];
  const color = star?.color ? ` style="--record-color:${star.color}"` : '';
  const tag = postcard ? 'article' : 'div';
  return `<${tag} class="${surface} star-record-card${postcard ? ' has-foil' : ''}${isNew ? ' is-new' : ''}"${color}>${content}</${tag}>`;
}

export function bindPostcardFoil(card, motionEnabled) {
 if (!card) return;
 const finePointer = window.matchMedia('(any-pointer: fine)');
 card.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || !finePointer.matches || !motionEnabled()) return;
  const bounds = card.getBoundingClientRect();
  const fraction = (offset, size) => Math.min(1, Math.max(0, offset / size));
  const x = fraction(event.clientX - bounds.left, bounds.width);
  const y = fraction(event.clientY - bounds.top, bounds.height);
  card.style.setProperty('--foil-x', x * 100 + '%');
  card.style.setProperty('--foil-y', y * 100 + '%');
  card.style.setProperty('--foil-tilt-x', (0.5 - y) * 3 + 'deg');
  card.style.setProperty('--foil-tilt-y', (x - 0.5) * 4 + 'deg');
  card.classList.add('foil-active');
 });
 const reset = () => card.classList.remove('foil-active');
 card.addEventListener('pointerleave', reset);
 card.addEventListener('pointercancel', reset);
}
