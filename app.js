const projects = [
  [9, 'HyperRender 3D', 'Rotate nine original 3D models, adjust lighting and materials, inspect wireframes and export GLB files in this React and Three.js studio.', true],
  [2, 'Aetheria Voyages', 'A multi-page travel website connecting destination discovery, tour listings and a booking form. Try the trip search, then explore a destination.'],
  [10, 'BMW M2 Competition', 'Explore the 2020 BMW M2 Competition on a race circuit. Scroll through the film, jump to the cockpit or open the performance specifications.', true],
  [11, 'Tbilisi from Above', 'An interactive portrait of Tbilisi. Browse six landmarks, play the city film or scroll through it frame by frame, then compare three city tours.', true],
  [8, 'AetherFlow AI', 'Try the workflow simulator and estimate the value of time saved by changing your team size, workflow count and hourly rate.', true],
  [7, 'Snakes of Georgia', 'A field guide to native species with a searchable catalogue, illustrated species profiles and a dedicated safety section.'],
  [4, 'Pawfect Haven', 'A pet care storefront that combines a product catalogue, shopping cart and grooming appointment form.'],
  [3, 'Fluxboard', 'Explore the workflow dashboard, try a simulated API request and compare pricing plans.', true],
  [6, 'CyberPulse Arena', 'Choose a seat on the floor plan and compare hourly rates. The session calculator updates as you change the station or duration.'],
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
      <small>${id === 11 ? "React · TypeScript · CSS" : id === 9 ? 'React · Three.js · Tailwind CSS' : react ? 'React · Tailwind CSS' : 'HTML · CSS · JavaScript'}</small>`;
    card.querySelector('button').onclick = () => {
      dialog.querySelector('img').src = 'media/' + id + '.webp';
      dialog.querySelector('h2').textContent = title;
      dialog.querySelector('p').textContent = description;
      const [live, source] = dialog.querySelectorAll('a');
      live.href = url;
      source.href = 'https://github.com/voodude2/portfolio/tree/main/' + folder;
      dialog.showModal();
      dialog.querySelector('.project-scroll').scrollTop=0;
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
