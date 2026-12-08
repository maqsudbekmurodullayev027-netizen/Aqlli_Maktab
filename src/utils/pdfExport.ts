import { jsPDF } from 'jspdf';
import { Subject, TestResult, Topic } from '../types/school';

export interface ExportTestPdfParams {
  result: TestResult;
  subject?: Subject;
  studentName: string;
  topics?: Topic[];
}

const PAGE_W = 1240;
const PAGE_H = 1754;
const MARGIN_X = 76;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_SAFE = 72;
const BOTTOM_SAFE = PAGE_H - 96;

const DIFFICULTY_LABELS: Record<string, string> = {
  all: 'Aralash daraja',
  oson: 'Oson',
  orta: 'O‘rta',
  qiyin: 'Qiyin',
};

function sanitizeFileSegment(value: string): string {
  return value
    .replace(/['‘’`"]/g, '')
    .replace(/[^a-zA-Z0-9\u0400-\u04FF_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40) || 'Fan';
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill?: string,
  stroke?: string,
  lineWidth = 1.5
) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
  ctx.restore();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  font: string
): string[] {
  ctx.font = font;
  const paragraphs = String(text || '').split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        // Handle single very long token
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width > maxWidth) {
              if (chunk) lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines.length > 0 ? lines : [''];
}

export async function exportTestResultToPdf({
  result,
  subject,
  studentName,
  topics = [],
}: ExportTestPdfParams): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // proceed with loaded fallback fonts
    }
  }

  const pages: HTMLCanvasElement[] = [];

  const createPage = (): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; y: number } => {
    const canvas = document.createElement('canvas');
    canvas.width = PAGE_W;
    canvas.height = PAGE_H;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);
    pages.push(canvas);
    return { canvas, ctx, y: TOP_SAFE };
  };

  let page = createPage();
  let ctx = page.ctx;
  let cursorY = page.y;

  const ensureSpace = (neededHeight: number) => {
    if (cursorY + neededHeight > BOTTOM_SAFE) {
      page = createPage();
      ctx = page.ctx;
      cursorY = TOP_SAFE;
    }
  };

  const subjectName = subject?.name || result.subjectId;
  const topicObj =
    result.topicId !== 'all' ? topics.find((t) => t.id === result.topicId) : undefined;
  const topicLabel =
    result.topicId === 'all' ? 'Barcha mavzular' : topicObj?.name || result.topicId;

  const completedDate = new Date(result.completedAt);
  const formattedDate = completedDate.toLocaleString('uz-UZ', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
  const mins = Math.floor(result.durationSeconds / 60);
  const secs = result.durationSeconds % 60;
  const durationLabel = `${mins} daqiqa ${secs} soniya`;

  // --- Top Branded Header ---
  const headerH = 136;
  const grad = ctx.createLinearGradient(MARGIN_X, cursorY, MARGIN_X + CONTENT_W, cursorY + headerH);
  grad.addColorStop(0, '#1D4ED8');
  grad.addColorStop(1, '#4F46E5');
  drawRoundedRect(ctx, MARGIN_X, cursorY, CONTENT_W, headerH, 20, undefined);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(MARGIN_X, cursorY, CONTENT_W, headerH, 20);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#BFDBFE';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('SMART SCHOOL · INTERAKTIV TA’LIM VA IQ PLATFORMASI', MARGIN_X + 32, cursorY + 42);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 34px "Outfit", "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Test natijalari bo‘yicha xulosa hisoboti', MARGIN_X + 32, cursorY + 86);

  ctx.fillStyle = '#E0E7FF';
  ctx.font = '500 17px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`Sana: ${formattedDate}`, MARGIN_X + 32, cursorY + 116);

  cursorY += headerH + 26;

  // --- Student & Test Metadata Card ---
  const metaH = 128;
  drawRoundedRect(ctx, MARGIN_X, cursorY, CONTENT_W, metaH, 16, '#F8FAFC', '#E2E8F0', 1.5);

  const colW = (CONTENT_W - 64) / 2;
  const leftX = MARGIN_X + 28;
  const rightX = MARGIN_X + 36 + colW;

  const drawMetaField = (x: number, y: number, label: string, value: string) => {
    ctx.fillStyle = '#64748B';
    ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(label, x, y);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
    const clipped =
      ctx.measureText(value).width > colW - 10 ? `${value.slice(0, 38)}…` : value;
    ctx.fillText(clipped, x, y + 26);
  };

  drawMetaField(leftX, cursorY + 34, 'O‘quvchi', `${studentName} (${result.grade}-sinf)`);
  drawMetaField(rightX, cursorY + 34, 'Fan va mavzu', `${subjectName} · ${topicLabel}`);
  drawMetaField(
    leftX,
    cursorY + 90,
    'Qiyinlik darajasi',
    DIFFICULTY_LABELS[result.difficulty] || result.difficulty
  );
  drawMetaField(rightX, cursorY + 90, 'Sarflangan vaqt', durationLabel);

  cursorY += metaH + 24;

  // --- 4 KPI Summary Cards ---
  const kpiGap = 18;
  const kpiW = (CONTENT_W - kpiGap * 3) / 4;
  const kpiH = 112;
  const kpis = [
    {
      label: 'Umumiy natija',
      value: `${result.percentage}%`,
      sub: result.gradeLabel,
      bg: '#EFF6FF',
      border: '#BFDBFE',
      valColor: '#1D4ED8',
    },
    {
      label: 'To‘g‘ri javoblar',
      value: `${result.correctCount} / ${result.totalQuestions}`,
      sub: 'Aniq yechilgan savollar',
      bg: '#ECFDF5',
      border: '#A7F3D0',
      valColor: '#047857',
    },
    {
      label: 'Xato va javobsiz',
      value: `${result.incorrectCount} / ${result.unansweredCount}`,
      sub: 'Xato · Javobsiz',
      bg: '#FFF1F2',
      border: '#FECDD3',
      valColor: '#BE123C',
    },
    {
      label: 'To‘plangan ball',
      value: `+${result.scorePoints}`,
      sub: 'Reyting ochkolari',
      bg: '#F5F3FF',
      border: '#DDD6FE',
      valColor: '#6D28D9',
    },
  ];

  kpis.forEach((k, i) => {
    const kx = MARGIN_X + i * (kpiW + kpiGap);
    drawRoundedRect(ctx, kx, cursorY, kpiW, kpiH, 16, k.bg, k.border, 1.5);
    ctx.fillStyle = '#475569';
    ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(k.label, kx + 18, cursorY + 30);
    ctx.fillStyle = k.valColor;
    ctx.font = '700 30px "Outfit", "JetBrains Mono", system-ui, sans-serif';
    ctx.fillText(k.value, kx + 18, cursorY + 68);
    ctx.fillStyle = '#64748B';
    ctx.font = '500 14px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(k.sub, kx + 18, cursorY + 94);
  });

  cursorY += kpiH + 28;

  // --- Topic Breakdown (if multiple topics present) ---
  const topicStats = new Map<string, { total: number; correct: number }>();
  for (const ans of result.answers) {
    const cur = topicStats.get(ans.topicId) || { total: 0, correct: 0 };
    cur.total += 1;
    if (ans.isCorrect) cur.correct += 1;
    topicStats.set(ans.topicId, cur);
  }

  if (topicStats.size > 1) {
    const rows = Array.from(topicStats.entries());
    const boxH = 62 + rows.length * 36;
    ensureSpace(boxH + 20);
    drawRoundedRect(ctx, MARGIN_X, cursorY, CONTENT_W, boxH, 16, '#FFFFFF', '#E2E8F0', 1.5);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 20px "Outfit", "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Mavzular kesimidagi natijalar', MARGIN_X + 24, cursorY + 36);

    rows.forEach(([tId, stat], idx) => {
      const ry = cursorY + 72 + idx * 36;
      const tName = topics.find((t) => t.id === tId)?.name || tId;
      const pct = Math.round((stat.correct / Math.max(1, stat.total)) * 100);
      ctx.fillStyle = '#334155';
      ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(tName.slice(0, 48), MARGIN_X + 24, ry);

      // Bar
      const barX = MARGIN_X + 520;
      const barW = 380;
      drawRoundedRect(ctx, barX, ry - 12, barW, 12, 6, '#E2E8F0');
      drawRoundedRect(
        ctx,
        barX,
        ry - 12,
        Math.max(8, Math.round((pct / 100) * barW)),
        12,
        6,
        pct >= 75 ? '#10B981' : pct >= 50 ? '#3B82F6' : '#F43F5E'
      );

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.fillText(`${stat.correct}/${stat.total} (${pct}%)`, MARGIN_X + 920, ry);
    });

    cursorY += boxH + 28;
  }

  // --- Detailed Question-by-Question Review ---
  ensureSpace(64);
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 23px "Outfit", "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Savollar bo‘yicha batafsil tahlil', MARGIN_X, cursorY + 24);
  cursorY += 44;

  const promptFont = '700 19px "Plus Jakarta Sans", system-ui, sans-serif';
  const bodyFont = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';
  const noteFont = '500 15px "Plus Jakarta Sans", system-ui, sans-serif';

  result.questions.forEach((q, idx) => {
    const rec = result.answers.find((a) => a.questionId === q.id);
    const selIdx = rec?.selectedIndex ?? null;
    const isCorrect = Boolean(rec?.isCorrect);
    const isUnanswered = selIdx === null;

    const promptLines = wrapTextLines(ctx, `${idx + 1}. ${q.prompt}`, CONTENT_W - 48, promptFont);
    const pickedText =
      selIdx !== null
        ? `Sizning javobingiz: ${String.fromCharCode(65 + selIdx)}) ${q.options[selIdx] || ''}`
        : 'Sizning javobingiz: Belgilanmagan';
    const correctText = `To‘g‘ri javob: ${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex] || ''}`;

    const pickedLines = wrapTextLines(ctx, pickedText, CONTENT_W - 48, bodyFont);
    const correctLines = wrapTextLines(ctx, correctText, CONTENT_W - 48, bodyFont);
    const expText = q.explanation?.summary
      ? `Izoh: ${q.explanation.summary}${q.explanation.formulaOrRule ? ` (${q.explanation.formulaOrRule})` : ''}`
      : '';
    const expLines = expText ? wrapTextLines(ctx, expText, CONTENT_W - 48, noteFont) : [];

    const cardHeight =
      44 + // status row
      promptLines.length * 26 +
      10 +
      pickedLines.length * 22 +
      4 +
      (isCorrect ? 0 : correctLines.length * 22 + 4) +
      (expLines.length > 0 ? 8 + expLines.length * 21 : 0) +
      20;

    ensureSpace(cardHeight + 16);

    const statusBg = isCorrect ? '#ECFDF5' : isUnanswered ? '#F8FAFC' : '#FFF1F2';
    const statusBorder = isCorrect ? '#A7F3D0' : isUnanswered ? '#CBD5E1' : '#FECDD3';
    const statusTextColor = isCorrect ? '#047857' : isUnanswered ? '#475569' : '#BE123C';
    const statusLabel = isCorrect ? 'TO‘G‘RI' : isUnanswered ? 'JAVOBSIZ' : 'XATO';

    drawRoundedRect(ctx, MARGIN_X, cursorY, CONTENT_W, cardHeight, 14, '#FFFFFF', statusBorder, 1.5);

    // Status strip header inside card
    drawRoundedRect(ctx, MARGIN_X + 16, cursorY + 14, 128, 28, 8, statusBg);
    ctx.fillStyle = statusTextColor;
    ctx.font = '700 14px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(statusLabel, MARGIN_X + 30, cursorY + 33);

    let innerY = cursorY + 62;

    // Prompt lines
    ctx.fillStyle = '#0F172A';
    ctx.font = promptFont;
    for (const line of promptLines) {
      ctx.fillText(line, MARGIN_X + 24, innerY);
      innerY += 26;
    }

    innerY += 6;

    // Picked answer
    ctx.fillStyle = isCorrect ? '#047857' : isUnanswered ? '#475569' : '#BE123C';
    ctx.font = bodyFont;
    for (const line of pickedLines) {
      ctx.fillText(line, MARGIN_X + 24, innerY);
      innerY += 22;
    }

    // Correct answer (only separately if wrong or unanswered)
    if (!isCorrect) {
      innerY += 4;
      ctx.fillStyle = '#047857';
      ctx.font = '700 16px "Plus Jakarta Sans", system-ui, sans-serif';
      for (const line of correctLines) {
        ctx.fillText(line, MARGIN_X + 24, innerY);
        innerY += 22;
      }
    }

    // Explanation summary
    if (expLines.length > 0) {
      innerY += 8;
      ctx.fillStyle = '#475569';
      ctx.font = noteFont;
      for (const line of expLines) {
        ctx.fillText(line, MARGIN_X + 24, innerY);
        innerY += 21;
      }
    }

    cursorY += cardHeight + 16;
  });

  // --- Stamp Page Footers ---
  const totalPages = pages.length;
  pages.forEach((canvas, idx) => {
    const pCtx = canvas.getContext('2d')!;
    const footerY = PAGE_H - 52;
    pCtx.strokeStyle = '#E2E8F0';
    pCtx.lineWidth = 1.2;
    pCtx.beginPath();
    pCtx.moveTo(MARGIN_X, footerY - 22);
    pCtx.lineTo(MARGIN_X + CONTENT_W, footerY - 22);
    pCtx.stroke();

    pCtx.fillStyle = '#64748B';
    pCtx.font = '500 15px "Plus Jakarta Sans", system-ui, sans-serif';
    pCtx.fillText(
      'SMART SCHOOL · Mualliflar: Murodullayev Maqsud va G‘aniyeva Gulandon',
      MARGIN_X,
      footerY
    );

    const pageStr = `Sahifa ${idx + 1} / ${totalPages}`;
    pCtx.font = '600 15px "JetBrains Mono", monospace';
    const w = pCtx.measureText(pageStr).width;
    pCtx.fillText(pageStr, MARGIN_X + CONTENT_W - w, footerY);
  });

  // --- Build jsPDF Document ---
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pages.forEach((canvas, idx) => {
    if (idx > 0) doc.addPage();
    const imgData = canvas.toDataURL('image/png');
    doc.addImage(imgData, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  });

  const datePart = result.completedAt.slice(0, 10);
  const fileName = `SMART_SCHOOL_${sanitizeFileSegment(subjectName)}_${datePart}.pdf`;
  doc.save(fileName);
  return fileName;
}
