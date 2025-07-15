import { slugify } from './slug.js';
export function renderToc(h){return h.map(x=>`- [${x.text}](#${slugify(x.text)})`).join('\n');}
