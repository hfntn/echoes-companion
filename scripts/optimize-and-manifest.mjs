import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC_IMAGES = path.join(ROOT, 'public', 'images');
const OUT_MANIFEST = path.join(ROOT, 'src', 'imageManifest.ts');
const CATEGORIES = ['echoes', 'recipes', 'ingredients', 'accessories', 'equipment', 'automatons', 'bottles'];
const VALID_EXTS = new Set(['.png', '.webp']);

function getPngDimensions(filePath) {
  try {
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(24);
    const bytesRead = fs.readSync(fd, buf, 0, 24, 0);
    fs.closeSync(fd);
    if (bytesRead === 24 && buf.toString('ascii', 12, 16) === 'IHDR') {
      return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
    }
    return { w: 0, h: 0 };
  } catch {
    return { w: 0, h: 0 };
  }
}

function main() {
  const entries = [];
  const summary = {};
  let resizedCount = 0;

  for (const cat of CATEGORIES) {
    const dir = path.join(PUBLIC_IMAGES, cat);
    if (!fs.existsSync(dir)) {
      summary[cat] = 0;
      continue;
    }

    const files = fs.readdirSync(dir).sort();
    let count = 0;

    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (!VALID_EXTS.has(ext)) continue;

      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (!stat.isFile() || stat.size === 0) continue;

      if (ext === '.png') {
        const { w, h } = getPngDimensions(fullPath);
        if (w > 200 || h > 200) {
          execFileSync('/usr/bin/sips', ['-Z', '200', fullPath], { stdio: 'ignore' });
          resizedCount++;
        }
      }

      const id = path.basename(file, ext);
      entries.push([id, `./images/${cat}/${file}`]);
      count++;
    }

    summary[cat] = count;
  }

  entries.sort((a, b) => a[0].localeCompare(b[0]));

  const lines = [
    '// Fichier généré par `npm run images:sync` — ne pas éditer manuellement.',
    'export const catalogAssetMap: Record<string, string> = {'
  ];
  for (const [id, rel] of entries) {
    lines.push(`  '${id}': '${rel}',`);
  }
  lines.push('};', '');

  fs.writeFileSync(OUT_MANIFEST, lines.join('\n'), 'utf8');

  console.log(
    JSON.stringify(
      {
        summary,
        totalAssets: entries.length,
        resizedPngs: resizedCount,
        manifest: 'src/imageManifest.ts'
      },
      null,
      2
    )
  );
}

main();
