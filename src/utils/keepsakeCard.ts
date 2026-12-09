import { MOOD_SECTIONS, Poem } from '../data/poems';

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length === 0) return [''];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function sanitizeFilename(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'verse'
  );
}

export async function downloadKeepsakeCard(poem: Poem): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to create keepsake image');
  }

  const moodMeta =
    MOOD_SECTIONS.find((m) => m.mood === poem.mood) ?? MOOD_SECTIONS[0];
  const bgImg = await loadImage(moodMeta.image);

  // Fallback gradient base
  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  baseGrad.addColorStop(0, '#231A26');
  baseGrad.addColorStop(0.55, '#342333');
  baseGrad.addColorStop(1, '#1A141D');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Cover-fit background photograph
  if (bgImg) {
    const scale = Math.max(width / bgImg.width, height / bgImg.height);
    const drawW = bgImg.width * scale;
    const drawH = bgImg.height * scale;
    const drawX = (width - drawW) / 2;
    const drawY = (height - drawH) / 2;
    ctx.drawImage(bgImg, drawX, drawY, drawW, drawH);
  }

  // Deep atmospheric contrast scrim
  const scrim = ctx.createLinearGradient(0, 0, 0, height);
  scrim.addColorStop(0, 'rgba(23, 17, 26, 0.84)');
  scrim.addColorStop(0.5, 'rgba(23, 17, 26, 0.70)');
  scrim.addColorStop(1, 'rgba(23, 17, 26, 0.90)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, width, height);

  // Editorial inset frame
  ctx.strokeStyle = 'rgba(244, 162, 186, 0.36)';
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  ctx.strokeStyle = 'rgba(217, 179, 130, 0.28)';
  ctx.lineWidth = 1;
  ctx.strokeRect(72, 72, width - 144, height - 144);

  const marginX = 128;
  const maxTextWidth = width - marginX * 2;

  // Top header metadata
  ctx.fillStyle = '#F4A2BA';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'top';
  ctx.fillText(
    `${moodMeta.indexLabel}  ·  ${poem.mood.toUpperCase()}  ·  ${poem.language.toUpperCase()}`,
    marginX,
    132
  );

  ctx.fillStyle = '#EAE2EE';
  ctx.font = '500 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(poem.title, marginX, 178);

  // Gold accent rule
  ctx.fillStyle = 'rgba(217, 179, 130, 0.65)';
  ctx.fillRect(marginX, 232, 88, 2);

  // Verse lines
  const isBangla = poem.language === 'Bangla';
  const verseFontSize = isBangla ? 48 : 54;
  const verseLineHeight = isBangla ? 78 : 82;
  ctx.font = isBangla
    ? `500 ${verseFontSize}px "Noto Serif Bengali", Georgia, serif`
    : `500 ${verseFontSize}px "Playfair Display", Georgia, serif`;
  ctx.fillStyle = '#FBF8F3';

  const wrappedVerse: string[] = [];
  poem.lines.forEach((rawLine) => {
    wrappedVerse.push(...wrapLines(ctx, rawLine, maxTextWidth));
  });

  const maxVerseBlockH = 560;
  const totalVerseH = wrappedVerse.length * verseLineHeight;
  let y = Math.max(320, 320 + (maxVerseBlockH - Math.min(totalVerseH, maxVerseBlockH)) / 2 - 40);

  wrappedVerse.slice(0, 8).forEach((line) => {
    ctx.fillText(line, marginX, y);
    y += verseLineHeight;
  });

  // Translation or note below verse
  if (poem.translation) {
    y += 28;
    ctx.fillStyle = 'rgba(244, 162, 186, 0.45)';
    ctx.fillRect(marginX, y, 56, 1.5);
    y += 28;

    ctx.font = '400 27px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#DED6E2';
    const wrappedTrans = wrapLines(ctx, poem.translation, maxTextWidth);
    wrappedTrans.slice(0, 4).forEach((tLine) => {
      ctx.fillText(tLine, marginX, y);
      y += 42;
    });
  }

  // Footer signature
  ctx.strokeStyle = 'rgba(251, 248, 243, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(marginX, height - 188);
  ctx.lineTo(width - marginX, height - 188);
  ctx.stroke();

  ctx.fillStyle = '#FBF8F3';
  ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText("Ayesha's BookVerse", marginX, height - 156);

  ctx.fillStyle = '#D8CEDE';
  ctx.font = '400 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Words that feel like home  ·  ' + poem.note, marginX, height - 114);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png')
  );
  if (!blob) {
    throw new Error('Could not generate image file');
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${sanitizeFilename(poem.title)}-bookverse.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
