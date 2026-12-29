/**
 * Gera as versões WebP das fotos em larguras menores, para o celular não baixar
 * a foto do computador. Rodar depois de incluir ou trocar uma foto:
 *   npm run fotos
 */
import fs from 'node:fs';
import sharp from 'sharp';

const LARGURAS = [640, 960, 1440];
const medidas = {};
for (const pasta of ['ensaio', 'home']) {
  const saida = `public/${pasta}/w`;
  fs.rmSync(saida, { recursive: true, force: true });
  fs.mkdirSync(saida, { recursive: true });
  for (const f of fs.readdirSync(`public/${pasta}`).filter((n) => n.endsWith('.jpg'))) {
    const nome = f.replace('.jpg', '');
    const { width } = await sharp(`public/${pasta}/${f}`).metadata();
    const larguras = [...LARGURAS.filter((l) => l < width * 0.9), width];
    for (const l of larguras) {
      await sharp(`public/${pasta}/${f}`).resize(l).webp({ quality: 80, effort: 6, smartSubsample: true }).toFile(`${saida}/${nome}-${l}.webp`);
    }
    medidas[`/${pasta}/${f}`] = larguras;
  }
}
fs.writeFileSync('src/data/fotos.json', JSON.stringify(medidas, null, 2) + '\n');
