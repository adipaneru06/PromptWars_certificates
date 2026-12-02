import { jsPDF } from 'jspdf';

/**
 * Local certificate template path in /public/assets.
 * Native dimensions: 3334 x 2500 (4:3 aspect ratio).
 */
export const CERTIFICATE_TEMPLATE_PATH = '/assets/certificate.jpg';

/**
 * Tunable placement & typography constants (in native template pixels: 3334x2500).
 * Starting point corresponds to x=800, y=705, 72px font, 1100px maxWidth on a 1600x1200 scale.
 */
export const NAME_CENTER_X = 1667;
export const NAME_BASELINE_Y = 1475;
export const NAME_FONT_FAMILY = 'Google Sans';
export const NAME_FONT_WEIGHT = '700';
export const NAME_TEXT_COLOR = '#1a1a1a';
export const NAME_INITIAL_FONT_SIZE = 150;
export const NAME_MIN_FONT_SIZE = 56;
export const NAME_MAX_WIDTH = 1900;

export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 30;

const ALLOWED_NAME_REGEX = /^[\p{L}\s.'-]+$/u;
const HAS_LETTER_REGEX = /\p{L}/u;

export type NameValidationResult =
  | { valid: true; normalized: string }
  | { valid: false; normalized: string; error: string };

/**
 * Normalizes whitespace by trimming ends and collapsing internal whitespace runs to a single space.
 */
export function normalizeParticipantName(rawName: string): string {
  return rawName.trim().replace(/\s+/g, ' ');
}

/**
 * Validates a participant name according to PromptWars x CSSS certificate rules:
 * - Trims and collapses extra spaces
 * - Allows letters, spaces, dots, hyphens, and apostrophes only
 * - Enforces 2 to 30 characters
 */
export function validateParticipantName(rawName: string): NameValidationResult {
  const normalized = normalizeParticipantName(rawName);

  if (normalized.length === 0) {
    return {
      valid: false,
      normalized,
      error: 'Please enter your full name.',
    };
  }

  if (!ALLOWED_NAME_REGEX.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Name can only contain letters, spaces, dots, hyphens, and apostrophes.',
    };
  }

  if (!HAS_LETTER_REGEX.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Name must include at least one letter.',
    };
  }

  if (normalized.length < MIN_NAME_LENGTH) {
    return {
      valid: false,
      normalized,
      error: `Name must be at least ${MIN_NAME_LENGTH} characters long.`,
    };
  }

  if (normalized.length > MAX_NAME_LENGTH) {
    return {
      valid: false,
      normalized,
      error: `Name must be ${MAX_NAME_LENGTH} characters or fewer (${normalized.length}/${MAX_NAME_LENGTH}).`,
    };
  }

  return { valid: true, normalized };
}

/**
 * Builds the canonical download filename:
 * PromptWars-CSSS-Certificate-<Name-With-Dashes>.<ext>
 */
export function buildCertificateFilename(name: string, ext: 'png' | 'pdf'): string {
  const normalized = normalizeParticipantName(name);
  const slug = normalized
    .replace(/\s+/g, '-')
    .replace(/[^A-Za-z0-9._-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  const safeSlug = slug || 'Participant';
  return `PromptWars-CSSS-Certificate-${safeSlug}.${ext}`;
}

function loadTemplateImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load certificate template: ${src}`));
    img.src = src;
  });
}

async function ensureCanvasFontLoaded(sampleText: string): Promise<void> {
  await document.fonts.ready;
  await document.fonts.load(
    `${NAME_FONT_WEIGHT} ${NAME_INITIAL_FONT_SIZE}px "${NAME_FONT_FAMILY}"`,
    sampleText,
  );
}

function computeFittedFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  initialSize: number,
  minSize: number,
  maxWidth: number,
): number {
  let fontSize = initialSize;
  while (fontSize > minSize) {
    ctx.font = `${NAME_FONT_WEIGHT} ${fontSize}px "${NAME_FONT_FAMILY}", sans-serif`;
    if (ctx.measureText(text).width <= maxWidth) {
      break;
    }
    fontSize -= 2;
  }
  return Math.max(fontSize, minSize);
}

/**
 * Renders a participant's certificate onto an offscreen canvas at the template's
 * full native resolution with the uppercase bold Google Sans name centered cleanly above the divider.
 */
export async function renderCertificate(participantName: string): Promise<HTMLCanvasElement> {
  const normalized = normalizeParticipantName(participantName);
  const displayText = normalized.toUpperCase();

  const [templateImg] = await Promise.all([
    loadTemplateImage(CERTIFICATE_TEMPLATE_PATH),
    ensureCanvasFontLoaded(displayText),
  ]);

  const width = templateImg.naturalWidth;
  const height = templateImg.naturalHeight;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to acquire 2D canvas rendering context.');
  }

  ctx.drawImage(templateImg, 0, 0, width, height);

  const fontSize = computeFittedFontSize(
    ctx,
    displayText,
    NAME_INITIAL_FONT_SIZE,
    NAME_MIN_FONT_SIZE,
    NAME_MAX_WIDTH,
  );

  ctx.font = `${NAME_FONT_WEIGHT} ${fontSize}px "${NAME_FONT_FAMILY}", sans-serif`;
  ctx.fillStyle = NAME_TEXT_COLOR;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(displayText, NAME_CENTER_X, NAME_BASELINE_Y, NAME_MAX_WIDTH);

  return canvas;
}

/**
 * Encodes the rendered certificate canvas as a lossless PNG Blob.
 */
export function toPNGBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Failed to export certificate canvas to PNG Blob.'));
        return;
      }
      resolve(blob);
    }, 'image/png');
  });
}

/**
 * Wraps the rendered certificate PNG data into a single-page landscape PDF
 * matching the exact aspect ratio of the template.
 */
export function toPDF(canvas: HTMLCanvasElement): Blob {
  const width = canvas.width;
  const height = canvas.height;

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [width, height],
    hotfixes: ['px_scaling'],
    compress: true,
  });

  const pngDataUrl = canvas.toDataURL('image/png');
  pdf.addImage(pngDataUrl, 'PNG', 0, 0, width, height, undefined, 'FAST');

  return pdf.output('blob');
}

/**
 * Triggers a browser file download for a generated Blob.
 */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
