import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PAGES_DIR = path.join(__dirname, '../content/pages');

function fixImagePathsInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  content = content.replace(
    /\]\((?:\.\.\/\.\.\/assets\/images|\/src\/assets\/images)\/([^)]+)\)/g,
    (match, p1) => {
      const replacement = `](../../assets/images/${p1})`;
      if (match !== replacement) {
        changed = true;
      }
      return replacement;
    },
  );

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`path-fixes: ${path.basename(filePath)} - updated`);
  }
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath);
    } else if (
      entry.isFile() &&
      entry.name !== 'README.md' &&
      (fullPath.endsWith('.md') || fullPath.endsWith('.mdx'))
    ) {
      fixImagePathsInFile(fullPath);
    }
  });
}

walkDir(PAGES_DIR);
