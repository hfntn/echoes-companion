import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MAP_DIR = path.join(ROOT, 'public', 'images', 'map');
const API_URL = 'https://zeldawiki.wiki/w/api.php';
const USER_AGENT = 'EchoesCompanionFansite/1.0 (non-commercial Zelda fansite)';

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'application/json'
    }
  });
  const contentType = res.headers.get('content-type') || '';
  const text = await res.text();
  if (res.status === 403 || res.status === 429 || res.status === 503) {
    throw new Error(`Blocage HTTP ${res.status} sur ${url}`);
  }
  if (!contentType.includes('application/json')) {
    throw new Error(`Réponse non-JSON (${res.status}, ${contentType}) sur ${url}`);
  }
  if (!res.ok) {
    throw new Error(`Erreur HTTP ${res.status} sur ${url}`);
  }
  return JSON.parse(text);
}

async function downloadFile(url, destPath) {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) return false;
  const ct = res.headers.get('content-type') || '';
  if (!ct.startsWith('image/')) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length === 0) return false;
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, buf);
  return true;
}

async function main() {
  fs.mkdirSync(MAP_DIR, { recursive: true });

  // 1. Lister Category:Echoes_of_Wisdom_Maps
  const mapMembers = [];
  let cmcontinue = null;
  do {
    const params = new URLSearchParams({
      action: 'query',
      list: 'categorymembers',
      cmtitle: 'Category:Echoes_of_Wisdom_Maps',
      cmtype: 'file',
      cmlimit: '100',
      format: 'json'
    });
    if (cmcontinue) params.set('cmcontinue', cmcontinue);
    const data = await fetchJson(`${API_URL}?${params}`);
    for (const m of data?.query?.categorymembers || []) {
      if (m.title) mapMembers.push(m.title);
    }
    cmcontinue = data?.continue?.cmcontinue || null;
  } while (cmcontinue);

  const mapFiles = [];
  for (let i = 0; i < mapMembers.length; i += 50) {
    const chunk = mapMembers.slice(i, i + 50);
    const params = new URLSearchParams({
      action: 'query',
      titles: chunk.join('|'),
      prop: 'imageinfo',
      iiprop: 'url|size|mime',
      format: 'json'
    });
    const data = await fetchJson(`${API_URL}?${params}`);
    for (const page of Object.values(data?.query?.pages || {})) {
      const info = page?.imageinfo?.[0];
      if (info?.url) {
        mapFiles.push({
          title: page.title,
          width: info.width || 0,
          height: info.height || 0,
          size: info.size || 0,
          url: info.url
        });
      }
    }
  }

  console.log('Cartes trouvées dans Category:Echoes_of_Wisdom_Maps :');
  mapFiles.sort((a, b) => b.width * b.height - a.width * a.height);
  for (const f of mapFiles) {
    console.log(` - ${f.title} (${f.width}x${f.height}, ${Math.round(f.size / 1024)} Ko)`);
  }

  // Chercher la carte globale d'Hyrule en parchemin coloré (EoW Map of Hyrule.png)
  const worldMap =
    mapFiles.find(f => /^File:EoW_Map_of_Hyrule\.png$/i.test(f.title.replace(/ /g, '_'))) ||
    mapFiles.find(f => /hyrule_map|world_map|overworld_map|eow_map\./i.test(f.title.replace(/ /g, '_'))) ||
    mapFiles.find(f => f.width >= 1400 && f.height >= 900 && !/dungeon|sanctum|ruins|castle_b|temple|house|cave/i.test(f.title));

  let downloadedWorldMap = null;
  if (worldMap) {
    const rawDest = '/tmp/hyrule-raw.png';
    const ok = await downloadFile(worldMap.url, rawDest);
    if (ok) {
      downloadedWorldMap = { title: worldMap.title, width: worldMap.width, height: worldMap.height, path: rawDest };
      console.log(`Carte globale téléchargée : ${worldMap.title} -> ${rawDest}`);
    }
  } else {
    console.log('Aucune carte globale complète trouvée dans Category:Echoes_of_Wisdom_Maps (utilisation du fond vectoriel parchemin).');
  }

  // 2. Chercher les icônes de carte EoW_*
  const allIconHits = [];
  let aicontinue = null;
  do {
    const params = new URLSearchParams({
      action: 'query',
      list: 'allimages',
      aiprefix: 'EoW_',
      ailimit: '500',
      format: 'json'
    });
    if (aicontinue) params.set('aicontinue', aicontinue);
    const data = await fetchJson(`${API_URL}?${params}`);
    for (const item of data?.query?.allimages || []) {
      if (
        /Waypoint|Great_Fairy_Shrine|Smoothie_Shop|Piece_of_Heart|Might_Crystal|Stamp_Stand|Lueburry|Damp/i.test(
          item.name
        ) &&
        /Icon/i.test(item.name)
      ) {
        allIconHits.push({ name: item.name, url: item.url });
      }
    }
    aicontinue = data?.continue?.aicontinue || null;
  } while (aicontinue);

  const iconTargets = [
    { out: 'waypoint.png', re: /Waypoint.*Icon/i },
    { out: 'great-fairy.png', re: /Great_Fairy_Shrine_Icon/i },
    { out: 'smoothie-shop.png', re: /Smoothie_Shop_Icon/i },
    { out: 'lueburry-house.png', re: /Lueburry.*House_Icon/i },
    { out: 'dampe-studio.png', re: /Damp.*Studio_Icon/i },
    { out: 'heart-piece.png', re: /^EoW_Piece_of_Heart_Icon/i },
    { out: 'heart-piece-map.png', re: /Piece_of_Heart_Map_Icon/i },
    { out: 'might-crystal.png', re: /^EoW_Might_Crystal_Icon\.png$/i },
    { out: 'might-crystal-map.png', re: /Might_Crystal_Map_Icon/i },
    { out: 'stamp.png', re: /Stamp_Stand_Icon/i }
  ];

  const downloadedIcons = [];
  for (const t of iconTargets) {
    const hit = allIconHits.find(h => t.re.test(h.name));
    if (!hit) continue;
    const dest = path.join(MAP_DIR, t.out);
    if (await downloadFile(hit.url, dest)) {
      downloadedIcons.push(t.out);
    }
  }

  console.log(JSON.stringify({ downloadedWorldMap, downloadedIcons, allIconHits: allIconHits.map(x => x.name) }, null, 2));
}

main().catch(err => {
  console.error('Erreur :', err.message);
  process.exit(1);
});
