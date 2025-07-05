export function scanHeadings(md){return md.split('\n').flatMap(l=>{const m=l.match(/^#{1,6}\s+(.+)$/);return m?[{text:m[1]}]:[];});}
