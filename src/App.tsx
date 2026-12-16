import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Download,
  Edit3,
  Eye,
  FileImage,
  FileText,
  Palette,
  Printer,
  RotateCcw,
  Share2,
  Sparkles,
  UserCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BiodataForm } from './components/BiodataForm';
import { BiodataA4Sheet } from './components/BiodataTemplates';
import {
  DesignCustomizerBar,
  MobileDesignsView,
  TemplatePickerStrip,
} from './components/DesignPanel';
import {
  RewardedDownloadModal,
  type RewardedExportKind,
} from './components/RewardedDownloadModal';
import {
  DEFAULT_DESIGN_CONFIG,
  EMPTY_BIODATA,
  SAMPLE_BRIDE_BIODATA,
  SAMPLE_GROOM_BIODATA,
  TEMPLATES,
} from './data/presets';
import type { BiodataInfo, DesignConfig, TemplateId } from './types/biodata';
import {
  exportBiodataAsPdf,
  exportBiodataAsPng,
  shareBiodataImage,
} from './utils/exportBiodata';

const STORAGE_DATA_KEY = 'shubhamangal_biodata_v1';
const STORAGE_DESIGN_KEY = 'shubhamangal_design_v1';

function loadInitialData(): BiodataInfo {
  try {
    const raw = localStorage.getItem(STORAGE_DATA_KEY);
    if (raw) {
      return { ...SAMPLE_BRIDE_BIODATA, ...JSON.parse(raw) };
    }
  } catch {
    // ignore storage errors
  }
  return SAMPLE_BRIDE_BIODATA;
}

function loadInitialDesign(): DesignConfig {
  try {
    const raw = localStorage.getItem(STORAGE_DESIGN_KEY);
    if (raw) {
      return { ...DEFAULT_DESIGN_CONFIG, ...JSON.parse(raw) };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_DESIGN_CONFIG;
}

export function App() {
  const [biodata, setBiodata] = useState<BiodataInfo>(loadInitialData);
  const [design, setDesign] = useState<DesignConfig>(loadInitialDesign);
  const [mobileTab, setMobileTab] = useState<'edit' | 'designs' | 'preview'>('edit');
  const [showExportSheet, setShowExportSheet] = useState(false);
  const [showSampleSheet, setShowSampleSheet] = useState(false);
  const [rewardedKind, setRewardedKind] = useState<RewardedExportKind | null>(null);

  const [zoomOffset, setZoomOffset] = useState<number>(0);
  const [autoScale, setAutoScale] = useState<number>(0.68);
  const [exportingType, setExportingType] = useState<'pdf' | 'png' | 'share' | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const previewViewportRef = useRef<HTMLDivElement>(null);
  const exportSheetRef = useRef<HTMLDivElement>(null);

  // Save automatically to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(biodata));
    } catch {
      // ignore quota errors
    }
  }, [biodata]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DESIGN_KEY, JSON.stringify(design));
    } catch {
      // ignore quota errors
    }
  }, [design]);

  // Responsive A4 fit inside preview pane
  useEffect(() => {
    const el = previewViewportRef.current;
    if (!el) return;

    const updateScale = () => {
      const pad = window.innerWidth < 1024 ? 16 : 32;
      const availWidth = el.clientWidth - pad;
      if (availWidth <= 0) return;
      const computed = Math.min(0.88, Math.max(0.32, availWidth / 794));
      setAutoScale(Number(computed.toFixed(2)));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [mobileTab]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleSelectTemplate = (templateId: TemplateId) => {
    const meta = TEMPLATES.find((t) => t.id === templateId);
    if (!meta) return;
    setDesign((prev) => ({
      ...prev,
      templateId,
      accentColor: meta.defaultAccent,
      fontStyle: meta.defaultFont,
      photoShape: meta.defaultPhotoShape,
    }));
  };

  const handleLoadSample = (kind: 'bride' | 'groom') => {
    const sample = kind === 'bride' ? SAMPLE_BRIDE_BIODATA : SAMPLE_GROOM_BIODATA;
    setBiodata((prev) => ({
      ...sample,
      sacredIcon: prev.sacredIcon,
      sacredIconScale: prev.sacredIconScale ?? 1,
      photoDataUrl: prev.photoDataUrl,
      photoZoom: prev.photoZoom ?? 1,
      photoOffsetX: prev.photoOffsetX ?? 0,
      photoOffsetY: prev.photoOffsetY ?? 0,
      photoRotate: prev.photoRotate ?? 0,
      photoScale: prev.photoScale ?? 1,
    }));
    setShowSampleSheet(false);
    showToast(kind === 'bride' ? 'मुलीचा नमुना बायोडाटा भरला!' : 'मुलाचा नमुना बायोडाटा भरला!');
  };

  const handleReset = () => {
    setBiodata(EMPTY_BIODATA);
    setShowSampleSheet(false);
    showToast('सर्व माहिती रिकामी केली आहे.');
  };

  const requestRewardedExport = (kind: RewardedExportKind) => {
    setShowExportSheet(false);
    setRewardedKind(kind);
  };

  const executeRewardedExport = useCallback(
    async (kind: RewardedExportKind) => {
      if (!exportSheetRef.current || exportingType) return;
      setExportingType(kind);
      try {
        if (kind === 'pdf') {
          await exportBiodataAsPdf(exportSheetRef.current, biodata.fullName);
          showToast('PDF यशस्वीरित्या डाउनलोड झाली!');
        } else if (kind === 'png') {
          await exportBiodataAsPng(exportSheetRef.current, biodata.fullName);
          showToast('HD इमेज (PNG) डाउनलोड झाली!');
        } else {
          const outcome = await shareBiodataImage(exportSheetRef.current, biodata.fullName);
          setRewardedKind(null);
          if (outcome === 'downloaded') {
            showToast('HD इमेज (PNG) सेव्ह झाली — आता WhatsApp वर पाठवा!');
          }
        }
      } catch (err) {
        console.error(err);
        showToast(
          kind === 'pdf'
            ? 'PDF तयार करताना अडचण आली. कृपया "प्रिंट / Save PDF" वापरा.'
            : 'फाईल्स तयार करताना अडचण आली.'
        );
      } finally {
        setExportingType(null);
      }
    },
    [biodata.fullName, exportingType]
  );

  const activeTemplateMeta = TEMPLATES.find((t) => t.id === design.templateId) ?? TEMPLATES[0];
  const effectiveScale = Math.min(1.05, Math.max(0.32, autoScale + zoomOffset));

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6f0] text-stone-900">
      {/* Top App Bar */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-amber-200/80 shadow-xs">
        {/* Mobile Native App Header (< lg) */}
        <div className="lg:hidden h-14 px-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-800 to-amber-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-extrabold text-stone-900 leading-tight truncate">
                शुभमंगल बायोडाटा
              </h1>
              <p className="text-[11px] font-medium text-amber-800 truncate">
                {activeTemplateMeta.nameMr} • {TEMPLATES.length} डिझाईन्स
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowSampleSheet(true)}
              className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-100 active:bg-stone-200 px-3 py-1.5 text-xs font-bold text-stone-800 transition"
            >
              <UserCheck className="w-3.5 h-3.5 text-amber-800" />
              नमुना
            </button>
            <button
              type="button"
              onClick={() => setShowExportSheet(true)}
              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-red-800 to-amber-700 text-white px-3 py-1.5 text-xs font-bold shadow-xs active:scale-95 transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              शेअर
            </button>
          </div>
        </div>

        {/* Desktop Studio Navbar (>= lg) */}
        <div className="hidden lg:flex max-w-[1600px] mx-auto px-4 py-2.5 items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-600 to-red-800 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-stone-900 leading-tight">
                शुभमंगल बायोडाटा मेकर
              </h1>
              <p className="text-[11px] text-stone-500">
                मराठी वधू-वर परिचय पत्र — माहिती भरा व सुंदर डिझाईनमध्ये डाउनलोड करा
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-lg border border-stone-200">
              <span className="text-[11px] font-semibold text-stone-500 px-1.5">नमुना:</span>
              <button
                type="button"
                onClick={() => handleLoadSample('bride')}
                className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white hover:bg-rose-50 text-rose-800 border border-stone-200 transition"
              >
                मुलीचा नमुना
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample('groom')}
                className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white hover:bg-sky-50 text-sky-900 border border-stone-200 transition"
              >
                मुलाचा नमुना
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md text-stone-600 hover:bg-stone-200/70 transition"
                title="माहिती रिकामी करा"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                रिकामे करा
              </button>
            </div>

            <button
              type="button"
              onClick={() => requestRewardedExport('png')}
              disabled={exportingType !== null}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-700 bg-amber-50 hover:bg-amber-100 text-amber-900 px-3 py-1.5 text-xs font-bold transition disabled:opacity-60"
            >
              <FileImage className="w-4 h-4" />
              {exportingType === 'png' ? 'तयार होत आहे...' : 'इमेज (PNG)'}
            </button>

            <button
              type="button"
              onClick={() => requestRewardedExport('pdf')}
              disabled={exportingType !== null}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-red-800 to-amber-700 hover:from-red-900 hover:to-amber-800 text-white px-3.5 py-1.5 text-xs font-bold shadow-sm transition disabled:opacity-60"
            >
              {exportingType === 'pdf' ? (
                <>
                  <Download className="w-4 h-4 animate-bounce" />
                  PDF तयार होत आहे...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" />
                  PDF डाउनलोड
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 px-3 py-1.5 text-xs font-semibold transition"
              title="थेट प्रिंट किंवा Save as PDF"
            >
              <Printer className="w-4 h-4" />
              प्रिंट
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[460px_1fr] xl:grid-cols-[510px_1fr] gap-0 lg:gap-4 lg:p-4">
        {/* Left: Form Editor (Desktop always visible; Mobile visible when tab === 'edit') */}
        <section
          className={`no-print ${
            mobileTab === 'edit' ? 'block' : 'hidden lg:block'
          } p-3 pb-24 sm:p-4 sm:pb-24 lg:p-0 lg:pb-0 lg:h-[calc(100vh-88px)] lg:overflow-y-auto lg:pr-1`}
        >
          <BiodataForm data={biodata} onChange={setBiodata} />
        </section>

        {/* Mobile Dedicated Designs Gallery Tab (< lg) */}
        {mobileTab === 'designs' && (
          <section className="no-print lg:hidden p-3.5">
            <MobileDesignsView
              config={design}
              onSelectTemplate={handleSelectTemplate}
              onChangeConfig={setDesign}
              onGoPreview={() => setMobileTab('preview')}
            />
          </section>
        )}

        {/* Right: Template Switcher + Customizer + Live A4 Preview */}
        <section
          className={`print-section ${
            mobileTab === 'preview' ? 'flex' : 'hidden lg:flex'
          } flex-col gap-2.5 lg:gap-3 p-2.5 pb-24 sm:p-4 sm:pb-24 lg:p-0 min-w-0`}
        >
          {/* Desktop Template Strip */}
          <div className="no-print hidden lg:block bg-white border border-stone-200 rounded-xl p-2.5 shadow-xs">
            <TemplatePickerStrip
              selectedId={design.templateId}
              onSelect={handleSelectTemplate}
            />
          </div>

          {/* Mobile Quick Switcher Strip on Preview Screen */}
          <div className="no-print lg:hidden bg-white border border-stone-200 rounded-2xl p-2 shadow-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {TEMPLATES.map((tpl) => {
                const active = tpl.id === design.templateId;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      active
                        ? 'bg-amber-700 text-white border-amber-700 shadow-xs'
                        : 'bg-stone-50 text-stone-700 border-stone-200'
                    }`}
                  >
                    {tpl.nameMr}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Style Customizer */}
          <div className="no-print hidden lg:block">
            <DesignCustomizerBar config={design} onChange={setDesign} />
          </div>

          {/* Preview Canvas Area */}
          <div
            ref={previewViewportRef}
            className="print-viewport relative flex-1 rounded-2xl border border-stone-200 bg-stone-200/75 p-2 lg:p-4 flex flex-col items-center overflow-auto min-h-[480px] lg:max-h-[calc(100vh-250px)]"
          >
            {/* Zoom controls */}
            <div className="no-print sticky top-0 z-20 self-end mb-2 flex items-center gap-1 bg-white/95 backdrop-blur border border-stone-300 rounded-full px-2.5 py-1 shadow-xs">
              <button
                type="button"
                onClick={() => setZoomOffset((z) => Math.max(-0.25, z - 0.08))}
                className="p-1 text-stone-600 hover:text-stone-900"
                title="लहान पहा"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-semibold text-stone-700 w-10 text-center">
                {Math.round(effectiveScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoomOffset((z) => Math.min(0.4, z + 0.08))}
                className="p-1 text-stone-600 hover:text-stone-900"
                title="मोठे पहा"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Scaled Wrapper matching exact scaled height so scrollbars work cleanly */}
            <div
              className="print-reset-scale"
              style={{
                width: `${794 * effectiveScale}px`,
                height: `${1123 * effectiveScale}px`,
                position: 'relative',
              }}
            >
              <div
                className="print-reset-scale"
                style={{
                  transform: `scale(${effectiveScale})`,
                  transformOrigin: 'top left',
                  width: '794px',
                  height: '1123px',
                }}
              >
                <BiodataA4Sheet data={biodata} config={design} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Native Fixed Bottom Navigation Bar (< lg) */}
      <nav
        aria-label="Mobile Navigation"
        className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 safe-bottom shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
      >
        <div className="grid grid-cols-4 h-16 px-1">
          <button
            type="button"
            onClick={() => setMobileTab('edit')}
            className={`flex flex-col items-center justify-center gap-0.5 rounded-xl transition ${
              mobileTab === 'edit'
                ? 'text-red-800 font-bold'
                : 'text-stone-500 font-medium'
            }`}
          >
            <span
              className={`px-3 py-1 rounded-full transition ${
                mobileTab === 'edit' ? 'bg-amber-100 text-red-800' : ''
              }`}
            >
              <Edit3 className="w-4 h-4" />
            </span>
            <span className="text-[11px]">माहिती</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileTab('designs')}
            className={`flex flex-col items-center justify-center gap-0.5 rounded-xl transition ${
              mobileTab === 'designs'
                ? 'text-red-800 font-bold'
                : 'text-stone-500 font-medium'
            }`}
          >
            <span
              className={`px-3 py-1 rounded-full transition ${
                mobileTab === 'designs' ? 'bg-amber-100 text-red-800' : ''
              }`}
            >
              <Palette className="w-4 h-4" />
            </span>
            <span className="text-[11px]">डिझाईन्स</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`flex flex-col items-center justify-center gap-0.5 rounded-xl transition ${
              mobileTab === 'preview'
                ? 'text-red-800 font-bold'
                : 'text-stone-500 font-medium'
            }`}
          >
            <span
              className={`px-3 py-1 rounded-full transition ${
                mobileTab === 'preview' ? 'bg-amber-100 text-red-800' : ''
              }`}
            >
              <Eye className="w-4 h-4" />
            </span>
            <span className="text-[11px]">पहा</span>
          </button>

          <button
            type="button"
            onClick={() => setShowExportSheet(true)}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl text-amber-900 font-bold"
          >
            <span className="px-3 py-1 rounded-full bg-gradient-to-r from-red-800 to-amber-700 text-white shadow-xs">
              <Download className="w-4 h-4" />
            </span>
            <span className="text-[11px]">डाउनलोड</span>
          </button>
        </div>
      </nav>

      {/* Mobile Sample Picker Bottom Sheet */}
      {showSampleSheet && (
        <div
          className="no-print lg:hidden fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-end"
          onClick={() => setShowSampleSheet(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-5 safe-bottom animate-slide-up shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-stone-300 rounded-full mx-auto mb-4" />
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-extrabold text-stone-900">
                तयार नमुना भरा किंवा रिकामे करा
              </h2>
              <button
                type="button"
                onClick={() => setShowSampleSheet(false)}
                className="p-1.5 rounded-full bg-stone-100 text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 pb-2">
              <button
                type="button"
                onClick={() => handleLoadSample('bride')}
                className="w-full flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50/70 px-4 py-3.5 text-left active:scale-[0.99] transition"
              >
                <div>
                  <div className="text-sm font-bold text-rose-900">मुलीचा नमुना भरा</div>
                  <div className="text-xs text-rose-700/80">कु. पूर्वा राजेश देशमुख (पुणे)</div>
                </div>
                <Sparkles className="w-5 h-5 text-rose-700" />
              </button>

              <button
                type="button"
                onClick={() => handleLoadSample('groom')}
                className="w-full flex items-center justify-between rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-3.5 text-left active:scale-[0.99] transition"
              >
                <div>
                  <div className="text-sm font-bold text-sky-900">मुलाचा नमुना भरा</div>
                  <div className="text-xs text-sky-700/80">चि. अथर्व संदीप पाटील (नाशिक)</div>
                </div>
                <Sparkles className="w-5 h-5 text-sky-700" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="w-full flex items-center justify-between rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-left active:scale-[0.99] transition"
              >
                <div>
                  <div className="text-sm font-bold text-stone-800">सर्व माहिती रिकामी करा</div>
                  <div className="text-xs text-stone-500">नवीन कोरा बायोडाटा सुरू करा</div>
                </div>
                <RotateCcw className="w-4 h-4 text-stone-600" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Export & Share Bottom Sheet */}
      {showExportSheet && (
        <div
          className="no-print lg:hidden fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-end"
          onClick={() => setShowExportSheet(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-5 safe-bottom animate-slide-up shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-stone-300 rounded-full mx-auto mb-4" />
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-base font-extrabold text-stone-900">
                  बायोडाटा सेव्ह / शेअर करा
                </h2>
                <p className="text-xs text-stone-500">
                  निवडलेली डिझाईन: {activeTemplateMeta.nameMr}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowExportSheet(false)}
                className="p-1.5 rounded-full bg-stone-100 text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 pb-2">
              <button
                type="button"
                onClick={() => requestRewardedExport('share')}
                disabled={exportingType !== null}
                className="w-full flex items-center justify-between rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-700 text-white px-4 py-3.5 text-left shadow-sm active:scale-[0.99] transition disabled:opacity-60"
              >
                <div>
                  <div className="text-sm font-bold">
                    {exportingType === 'share' ? 'तयार होत आहे...' : 'WhatsApp / शेअर करा'}
                  </div>
                  <div className="text-xs text-emerald-100">
                    थेट HD इमेज शेअर मेनू उघडेल
                  </div>
                </div>
                <Share2 className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => requestRewardedExport('pdf')}
                disabled={exportingType !== null}
                className="w-full flex items-center justify-between rounded-2xl bg-gradient-to-r from-red-800 to-amber-700 text-white px-4 py-3.5 text-left shadow-sm active:scale-[0.99] transition disabled:opacity-60"
              >
                <div>
                  <div className="text-sm font-bold">
                    {exportingType === 'pdf' ? 'PDF तयार होत आहे...' : 'PDF डाउनलोड करा'}
                  </div>
                  <div className="text-xs text-amber-100">
                    प्रिंटिंगसाठी उत्तम A4 PDF फाईल
                  </div>
                </div>
                <FileText className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => requestRewardedExport('png')}
                disabled={exportingType !== null}
                className="w-full flex items-center justify-between rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-left active:scale-[0.99] transition disabled:opacity-60"
              >
                <div>
                  <div className="text-sm font-bold text-amber-950">
                    {exportingType === 'png' ? 'तयार होत आहे...' : 'गॅलरीत सेव्ह करा (PNG)'}
                  </div>
                  <div className="text-xs text-amber-800">HD फोटो स्वरूपात डाउनलोड</div>
                </div>
                <FileImage className="w-5 h-5 text-amber-800" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowExportSheet(false);
                  setTimeout(() => window.print(), 150);
                }}
                className="w-full flex items-center justify-between rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-left active:scale-[0.99] transition"
              >
                <div>
                  <div className="text-sm font-bold text-stone-800">थेट प्रिंट करा</div>
                  <div className="text-xs text-stone-500">सिस्टीम प्रिंट / Save as PDF</div>
                </div>
                <Printer className="w-4 h-4 text-stone-600" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rewarded Ad Download Modal */}
      {rewardedKind && (
        <RewardedDownloadModal
          key={rewardedKind}
          kind={rewardedKind}
          isExporting={exportingType !== null}
          onClose={() => setRewardedKind(null)}
          onExecuteExport={executeRewardedExport}
        />
      )}

      {/* Offscreen full-size unscaled A4 render used strictly for crisp PNG / PDF export */}
      <div
        aria-hidden="true"
        className="no-print"
        style={{
          position: 'fixed',
          left: '-12000px',
          top: '0px',
          width: '794px',
          height: '1123px',
          pointerEvents: 'none',
          opacity: 1,
        }}
      >
        <BiodataA4Sheet ref={exportSheetRef} data={biodata} config={design} />
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="no-print fixed bottom-20 lg:bottom-5 left-4 right-4 lg:left-auto lg:right-5 z-50 bg-stone-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg border border-stone-700 text-center lg:text-left">
          {toastMsg}
        </div>
      )}
    </div>
  );
}

export default App;
