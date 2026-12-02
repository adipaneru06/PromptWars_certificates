import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Pencil,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  buildCertificateFilename,
  downloadBlob,
  toPDF,
  toPNGBlob,
} from '../lib/renderCertificate';

interface ReadyViewProps {
  participantName: string;
  canvas: HTMLCanvasElement;
  onChangeName: () => void;
}

export function ReadyView({
  participantName,
  canvas,
  onChangeName,
}: ReadyViewProps) {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [exportingType, setExportingType] = useState<'png' | 'pdf' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [zoomDataUrl, setZoomDataUrl] = useState<string | null>(null);

  // Mount the actual full-resolution HTMLCanvasElement into the preview frame
  // and scale it down purely via CSS so exports remain native resolution.
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    canvas.className = 'w-full h-auto block select-none';
    canvas.setAttribute(
      'aria-label',
      `Participation certificate for ${participantName}`,
    );
    canvas.setAttribute('role', 'img');

    host.replaceChildren(canvas);

    return () => {
      if (canvas.parentElement === host) {
        host.removeChild(canvas);
      }
    };
  }, [canvas, participantName]);

  const handleDownloadPNG = async () => {
    setExportingType('png');
    try {
      const blob = await toPNGBlob(canvas);
      const filename = buildCertificateFilename(participantName, 'png');
      downloadBlob(blob, filename);
      setFeedback(`Downloaded ${filename}`);
    } finally {
      setExportingType(null);
    }
  };

  const handleDownloadPDF = () => {
    setExportingType('pdf');
    try {
      const blob = toPDF(canvas);
      const filename = buildCertificateFilename(participantName, 'pdf');
      downloadBlob(blob, filename);
      setFeedback(`Downloaded ${filename}`);
    } finally {
      setExportingType(null);
    }
  };

  const handleOpenZoom = () => {
    setZoomDataUrl(canvas.toDataURL('image/png'));
  };

  return (
    <section
      aria-labelledby="ready-heading"
      className="flex flex-col w-full relative pb-space-lg sm:pb-space-xl pt-space-sm sm:pt-space-md"
    >
      {/* Mobile small top-right sphere accent (mirrors promptwars_2026_mobile_certificate_ready) */}
      <div
        aria-hidden="true"
        className="sm:hidden absolute top-0 right-0 w-14 h-14 pointer-events-none select-none z-0 flex items-center justify-center"
      >
        <div className="absolute inset-0 rounded-full bg-[#ff7daf]/30 blur-md" />
        <img
          src="/assets/sphere.png"
          alt=""
          className="w-12 h-12 rounded-full relative z-10 object-contain drop-shadow-[0_0_12px_rgba(255,125,175,0.4)]"
        />
      </div>

      {/* Desktop top-right concentric orb accent (mirrors promptwars_2026_certificate_ready) */}
      <div
        aria-hidden="true"
        className="hidden sm:flex absolute -top-6 right-4 lg:right-12 pointer-events-none select-none z-0"
      >
        <div className="w-[132px] h-[132px] rounded-full relative flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#ff7daf] to-[#ffd427] blur-2xl opacity-35" />
          <div className="w-24 h-24 rounded-full relative overflow-hidden shadow-2xl p-[2.5px] bg-gradient-to-tr from-[#ff7daf] via-[#ffd427] to-[#ff7daf]/80">
            <div className="w-full h-full rounded-full bg-surface-container-lowest flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ff7daf]/30 via-surface-container-highest to-surface-container-lowest flex items-center justify-center shadow-inner">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-surface-dim via-surface-container-lowest to-surface-bright flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_#ffdd6b]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header Text Section: left-aligned with right clearance on mobile, centered on sm+ */}
      <div className="relative z-10 flex flex-col items-start text-left sm:items-center sm:text-center pr-16 sm:pr-0 mt-1 sm:mt-2 mb-space-md sm:mb-space-lg max-w-2xl sm:mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high/80 border border-white/[0.08] backdrop-blur-md shadow-sm mb-space-sm">
          <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#ffd427]" />
          <span className="font-label-sm text-label-sm text-on-surface tracking-wide uppercase">
            Ready to download
          </span>
        </div>

        <h1
          id="ready-heading"
          className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-[#f0f0f0] font-bold tracking-tight"
        >
          Your certificate is{' '}
          <span className="bg-gradient-to-r from-[#ff7daf] via-primary-container to-[#ffd427] bg-clip-text text-transparent">
            ready
          </span>
          !
        </h1>

        <p className="font-body-sm sm:font-label-md text-body-sm sm:text-label-md text-[#a0a0a0] mt-1.5 sm:font-mono">
          Participation certificate for PromptWars x CSSS, MIT Moradabad.
        </p>
      </div>

      {/* Landscape Certificate Preview Frame */}
      <div className="relative z-10 w-full max-w-4xl mx-auto">
        <div
          aria-hidden="true"
          className="absolute -inset-1 rounded-[20px] sm:rounded-[24px] bg-gradient-to-r from-[#ff7daf]/30 via-[#ffd427]/20 to-[#ff7daf]/30 blur-xl opacity-60"
        />
        <div className="relative p-[1.5px] rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#ff7daf]/40 via-white/[0.08] to-[#ffd427]/40 shadow-2xl">
          <div className="relative rounded-[18.5px] sm:rounded-[22.5px] bg-surface-container-low/95 backdrop-blur-xl p-2.5 sm:p-5">
            <div className="relative w-full rounded-[12px] sm:rounded-[16px] overflow-hidden shadow-2xl bg-white">
              <div
                ref={canvasHostRef}
                className="w-full"
                style={{ aspectRatio: `${canvas.width} / ${canvas.height}` }}
              />
              <button
                type="button"
                onClick={handleOpenZoom}
                aria-label="Expand certificate preview"
                className="sm:hidden absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-highest/85 backdrop-blur-sm text-on-surface border border-white/[0.1] active:scale-95 transition-transform"
              >
                <ZoomIn className="w-3 h-3 text-secondary" aria-hidden="true" />
                <span className="font-label-sm text-[9px] tracking-wider">TAP TO EXPAND</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Action Controls (full-width stacked on mobile, horizontal pills on sm+) */}
      <div className="relative z-10 flex flex-col items-center mt-space-lg gap-space-sm sm:gap-space-md w-full">
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-space-sm sm:gap-space-md w-full sm:w-auto">
          <button
            type="button"
            onClick={handleDownloadPNG}
            disabled={exportingType !== null}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-space-xl py-3 rounded-full bg-gradient-to-r from-[#ff7daf] to-[#ffd427] text-[#1e1e1e] font-headline-sm text-body-md font-bold tracking-tight shadow-lg shadow-primary/25 hover:shadow-[0_0_24px_rgba(255,125,175,0.4)] hover:-translate-y-[1px] active:translate-y-0 transition-all cursor-pointer disabled:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd427] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e1e1e]"
          >
            {exportingType === 'png' ? (
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="w-5 h-5" aria-hidden="true" />
            )}
            <span>Download PNG</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={exportingType !== null}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-space-xl py-3 rounded-full bg-surface-container-high/40 hover:bg-primary/10 border border-[#ff7daf] text-[#f0f0f0] font-headline-sm text-body-md font-medium tracking-tight shadow-md hover:-translate-y-[1px] active:translate-y-0 transition-all cursor-pointer disabled:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7daf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e1e1e]"
          >
            {exportingType === 'pdf' ? (
              <Loader2 className="w-5 h-5 animate-spin text-primary-container" aria-hidden="true" />
            ) : (
              <FileText className="w-5 h-5 text-primary-container" aria-hidden="true" />
            )}
            <span>Download PDF</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onChangeName}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-white/[0.06] font-mono font-label-md text-label-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
        >
          <Pencil className="w-4 h-4" aria-hidden="true" />
          <span>Change name</span>
        </button>

        <p className="font-label-sm text-label-sm text-on-surface-variant font-mono text-center">
          Check the spelling of your name before downloading.
        </p>

        <div
          aria-live="polite"
          className={`min-h-[24px] font-mono font-label-sm text-label-sm text-secondary flex items-center gap-1.5 transition-opacity duration-300 ${
            feedback ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {feedback ? (
            <>
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{feedback}</span>
            </>
          ) : null}
        </div>
      </div>

      {/* Mobile Fullscreen Zoom Modal */}
      {zoomDataUrl ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded certificate preview"
          className="fixed inset-0 z-50 bg-[#131313]/90 backdrop-blur-xl flex flex-col items-center justify-center p-margin-mobile"
        >
          <div className="w-full max-w-lg flex justify-end mb-space-sm">
            <button
              type="button"
              onClick={() => setZoomDataUrl(null)}
              aria-label="Close expanded preview"
              className="w-11 h-11 rounded-full bg-surface-container-high border border-white/[0.1] flex items-center justify-center text-on-surface hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div className="w-full max-w-lg rounded-[16px] overflow-hidden shadow-2xl bg-white">
            <img
              src={zoomDataUrl}
              alt={`Expanded certificate for ${participantName}`}
              className="w-full h-auto block"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
