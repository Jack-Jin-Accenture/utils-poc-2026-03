import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
      else {
        div.className = 'cards-card-body';

        // Find the last paragraph with a link — this is the CTA
        const paragraphs = [...div.querySelectorAll('p')];
        const ctaParagraph = [...paragraphs].reverse().find((p) => p.querySelector('a') && p.children.length === 1);
        if (ctaParagraph) {
          const link = ctaParagraph.querySelector('a');
          link.classList.add('cards-card-cta');
          ctaParagraph.classList.add('cards-card-cta-wrapper');

          // Add chevron SVG to the CTA link
          const chevron = document.createElement('span');
          chevron.classList.add('cards-card-cta-icon');
          chevron.setAttribute('aria-hidden', 'true');
          link.append(chevron);

          // Insert a horizontal rule before the CTA
          const hr = document.createElement('hr');
          hr.setAttribute('aria-hidden', 'true');
          div.insertBefore(hr, ctaParagraph);
        }

        // Mark "Best for:" paragraphs
        paragraphs.forEach((p) => {
          if (p.querySelector('strong')?.textContent.trim().startsWith('Best for')) {
            p.classList.add('cards-card-tag');
          }
        });
      }
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => img.closest('picture')
    .replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }])));
  block.replaceChildren(ul);
}
