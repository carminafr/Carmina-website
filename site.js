const gallery = document.querySelector('dialog');

if (gallery) {
  const landscape = document.querySelector('.landscape');
  const photos = [
    ['dusk', landscape.alt],
    ['mirror', 'Self-portrait with a camera in a car’s side mirror'],
    ['road', 'A country road winding through hills under a cloud-filled sky'],
    ['trail', 'Yellow wildflowers and a trail sign beside a lake'],
    ['mountains', 'A turquoise lake below snow-capped mountains'],
    ['blossoms', 'Pink blossoms against a blue sky'],
    ['birds', 'A flock of birds flying above a sailboat']
  ];
  const openGallery = document.querySelector('.expand');
  const full = gallery.querySelector('img');
  const counters = document.querySelectorAll('.controls [aria-live]');
  openGallery.disabled = false;
  let current = 0;

  function showPhoto(step) {
    current = (current + step + photos.length) % photos.length;
    const [name, description] = photos[current];
    const src = 'images/' + name + '.webp';
    landscape.dataset.photo = name;
    landscape.src = src;
    landscape.alt = description;
    if (gallery.open) {
      full.src = src;
      full.alt = description;
    }
    const format = n => String(n).padStart(2, '0');
    counters.forEach(counter => {
      counter.textContent = format(current + 1) + ' / ' + format(photos.length);
    });
  }

  openGallery.addEventListener('click', () => {
    gallery.showModal();
    showPhoto(0);
  });
  gallery.querySelector('.close').addEventListener('click', () => gallery.close());
  document.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showPhoto(Number(button.dataset.step)));
  });
  document.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (!gallery.open && !document.activeElement.closest('.frame .controls')) return;
    if (event.key === 'ArrowLeft') showPhoto(-1);
    if (event.key === 'ArrowRight') showPhoto(1);
  });
}

const filters = document.querySelector('.work nav');
if (filters) {
  const categories = document.querySelectorAll('.work section');
  const buttons = filters.querySelectorAll('button');
  filters.hidden = false;
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      // A sticky filter can be clicked far below the start of the list.
      const list = filters.parentElement;
      if (list.getBoundingClientRect().top < 0) {
        list.scrollIntoView({ behavior: 'instant' });
      }
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
      categories.forEach((section, i) => {
        section.hidden = index !== 0 && i !== index - 1;
      });
    });
  });
}
