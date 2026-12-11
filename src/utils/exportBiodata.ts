import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

function makeSafeFilename(name: string, ext: string): string {
  const cleaned = name
    .trim()
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, '_');
  const base = cleaned || 'Marathi_Biodata';
  return `${base}_Biodata.${ext}`;
}

async function renderPngDataUrl(element: HTMLElement): Promise<string> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  return toPng(element, {
    width: 794,
    height: 1123,
    pixelRatio: 2.5,
    cacheBust: true,
    backgroundColor: '#ffffff',
  });
}

export async function exportBiodataAsPng(
  element: HTMLElement,
  personName: string
): Promise<void> {
  const dataUrl = await renderPngDataUrl(element);
  const link = document.createElement('a');
  link.download = makeSafeFilename(personName, 'png');
  link.href = dataUrl;
  link.click();
}

export async function exportBiodataAsPdf(
  element: HTMLElement,
  personName: string
): Promise<void> {
  const dataUrl = await renderPngDataUrl(element);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  pdf.addImage(dataUrl, 'PNG', 0, 0, pageWidth, pageHeight, undefined, 'FAST');
  pdf.save(makeSafeFilename(personName, 'pdf'));
}

export async function shareBiodataImage(
  element: HTMLElement,
  personName: string
): Promise<'shared' | 'downloaded'> {
  const dataUrl = await renderPngDataUrl(element);
  const filename = makeSafeFilename(personName, 'png');

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], filename, { type: 'image/png' });

      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: personName ? `${personName} — विवाह बायोडाटा` : 'मराठी विवाह बायोडाटा',
          text: 'शुभमंगल बायोडाटा मेकरद्वारे तयार केलेला विवाह बायोडाटा',
          files: [file],
        });
        return 'shared';
      }
    } catch (err) {
      // User cancelled share sheet or device doesn't support file share; fall through cleanly
      if (err instanceof Error && err.name === 'AbortError') {
        return 'shared';
      }
    }
  }

  // Fallback to direct PNG download
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
  return 'downloaded';
}
