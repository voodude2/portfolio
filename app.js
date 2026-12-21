const projects = [
  [9, 'HyperRender 3D', 'A spatial design studio concept. Explore a prompt-driven interface for configuring 3D assets, reviewing a preview and browsing a model library.', true],
  [2, 'Aetheria Voyages', 'A multi-page travel website connecting destination discovery, tour listings and a booking form. Try the trip search, then explore a destination.'],
  [8, 'AetherFlow AI', 'A workflow automation product demo with an interactive studio and a calculator that estimates time savings.', true],
  [7, 'Snakes of Georgia', 'A field guide to native species with a searchable catalogue, illustrated species profiles and a dedicated safety section.'],
  [4, 'Pawfect Haven', 'A pet care storefront that combines a product catalogue, shopping cart and grooming appointment form.'],
  [3, 'SaaS Dashboard', 'A software product landing page with interactive dashboard previews, a live playground and pricing options.', true],
  [6, 'CyberPulse Arena', 'An esports lounge website connecting a station selector, tournament listings and a booking interface.'],
  ['one', 'Nexus', 'A responsive software marketing site with separate feature, pricing, company and contact pages.'],
  [5, 'Apex Hunter', 'An outdoor equipment storefront concept with a separate catalogue, product previews and category navigation.']
];
const gallery = document.querySelector('#projects');
const dialog = document.querySelector('dialog');
const filters = document.querySelectorAll('.filters button');
function render(filter) {
  gallery.replaceChildren();
  for (const [id,title,description,react] of projects) {
    if (filter && filter !== (react ? 1 : 2)) continue;
    const folder = 'page%20' + id;
    const url = './' + folder + '/index.html';
    const card = document.createElement('article');
    card.innerHTML = `
      <a class="preview" href="${url}" target="_blank" rel="noopener" aria-label="Open ${title} demo">
        <img src="media/${id}.webp" width="1200" height="750" alt="${title} homepage" loading="lazy">
      </a>
      <div class="cardline"><h3><a href="${url}" target="_blank" rel="noopener">${title} <svg><use href="#arr"/></svg></a></h3>
      <button aria-label="More about ${title}" title="Project details">+</button></div>
      <small>${react ? 'React · Tailwind CSS' : 'HTML · CSS · JavaScript'}</small>`;
    card.querySelector('button').onclick = () => {
      dialog.querySelector('img').src = 'media/' + id + '.webp';
      dialog.querySelector('h2').textContent = title;
      dialog.querySelector('p').textContent = description;
      const [live, source] = dialog.querySelectorAll('a');
      live.href = url;
      source.href = 'https://github.com/voodude2/portfolio/tree/main/' + folder;
      dialog.showModal();
    };
    gallery.append(card);
  }
  document.querySelector('sup').textContent = String(gallery.childElementCount).padStart(2,'0');
}
filters.forEach((button, i) => button.onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  render(i);
});
document.querySelector('#close').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
render(0);
