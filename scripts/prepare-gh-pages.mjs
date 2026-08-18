import { copyFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = 'www';

copyFileSync(join(outputDir, 'index.html'), join(outputDir, '404.html'));
writeFileSync(join(outputDir, '.nojekyll'), '');

console.log('GitHub Pages artifacts ready (404.html + .nojekyll).');
