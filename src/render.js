import { slugify } from './slug.js';
export function renderToc(headings, depth=6){return headings.filter(h=>h.level<=depth).map(x=>`- [${x.text}](#${slugify(x.text)})`).join('\n');}
