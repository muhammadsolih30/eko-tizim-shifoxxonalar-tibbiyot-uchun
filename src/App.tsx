import { useState } from 'react';
import { Presentation } from 'lucide-react';
import { BlueprintSearchBar } from './components/BlueprintSearchBar';
import { EcosystemArchitectureSection } from './components/EcosystemArchitectureSection';
import { RolesAndRbacSection } from './components/RolesAndRbacSection';
import { HospitalAndPharmacySection } from './components/HospitalAndPharmacySection';
import { ClinicalAndPlatformSection } from './components/ClinicalAndPlatformSection';
import { TechnicalBlueprintSection } from './components/TechnicalBlueprintSection';
import { RoadmapAndStandardsSection } from './components/RoadmapAndStandardsSection';
import { SlideDeckModal } from './components/SlideDeckModal';

export default function App() {
  const [slideDeckOpen, setSlideDeckOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Sticky 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display"
          >
            MedEkotizim
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Asosiy navigatsiya"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#ekotizim"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Ekotizim
            </a>
            <a
              href="#rollar"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Rollar va RBAC
            </a>
            <a
              href="#klinika-dorixona"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Klinika va Dorixona
            </a>
            <a
              href="#texnik-arxitektura"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Texnik Arxitektura
            </a>
            <a
              href="#yol-xaritasi"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Yo‘l Xaritasi
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setSlideDeckOpen(true)}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer"
            >
              <Presentation className="w-4 h-4 text-teal-400" aria-hidden="true" />
              <span>Slayd rejimi</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs font-medium text-teal-800 mb-3">
                  <span>O‘zbekiston va Xalqaro Tibbiyot Ekotizimi</span>
                  <span aria-hidden="true">·</span>
                  <span>To‘liq Loyiha Taqdimoti</span>
                </div>

                <h1
                  className="font-bold tracking-tight text-slate-900 text-balance leading-[1.12]"
                  style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
                >
                  Yagona raqamli tibbiyot ekotizimi — Healthcare Super Platform
                </h1>

                <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-xl">
                  Davlat va xususiy shifoxonalar, klinikalar, laboratoriyalar, dorixona tarmoqlari, shifokorlar va bemorlarni yagona multi-tenant raqamli tizimga birlashtiruvchi to‘liq arxitektura va biznes taqdimoti.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSlideDeckOpen(true)}
                    className="px-6 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Taqdimot Slaydlarini Ochish
                  </button>
                  <a
                    href="#ekotizim"
                    className="px-5 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    To‘liq Arxitekturani Ko‘rish
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[300px] lg:min-h-[420px]">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/hero_healthcare_ecosystem_1796117131894.jpg"
                    alt="Zamonaviy raqamli tibbiyot markazi va shifoxona majmuasi"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-slate-100 to-teal-50">
                    <div className="text-lg font-bold text-slate-900">MedEkotizim Super Platform</div>
                    <div className="text-sm text-slate-600 mt-1">
                      15 Tashkilot Turi · 6 Asosiy Interfeys · 52 Entity PostgreSQL
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Full-Width 4-Column Summary Bar Below Hero Split */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-slate-200">
              <div>
                <div className="text-3xl font-bold font-mono text-slate-900 tabular-nums">17</div>
                <div className="text-sm font-medium text-slate-800 mt-1">Foydalanuvchi Roli</div>
                <div className="text-xs text-slate-500 mt-0.5">RBAC + ABAC va Break-glass</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono text-slate-900 tabular-nums">52</div>
                <div className="text-sm font-medium text-slate-800 mt-1">Ma’lumotlar Bazasi Entity</div>
                <div className="text-xs text-slate-500 mt-0.5">PostgreSQL + Soft/Immutable himoya</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono text-slate-900 tabular-nums">21</div>
                <div className="text-sm font-medium text-slate-800 mt-1">Backend Biznes Moduli</div>
                <div className="text-xs text-slate-500 mt-0.5">Modular Monolith · 8 qatlam</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono text-slate-900 tabular-nums">37</div>
                <div className="text-sm font-medium text-slate-800 mt-1">Spetsifikatsiya Bo‘limi</div>
                <div className="text-xs text-slate-500 mt-0.5">Hech bir tafsilot tushirilmagan</div>
              </div>
            </div>
          </div>
        </section>

        {/* Global 37-Section Search & Index Bar */}
        <BlueprintSearchBar />

        {/* All Sections 1 through 37 */}
        <EcosystemArchitectureSection />
        <RolesAndRbacSection />
        <HospitalAndPharmacySection />
        <ClinicalAndPlatformSection />
        <TechnicalBlueprintSection />
        <RoadmapAndStandardsSection />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-bold text-slate-900 font-display">MedEkotizim</div>
            <p className="text-xs text-slate-500 mt-1">
              Yagona raqamli tibbiyot ekotizimi — 37 bo‘limdan iborat to‘liq arxitektura va biznes taqdimoti.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <a href="#ekotizim" className="hover:text-slate-900">Ekotizim</a>
            <a href="#rollar" className="hover:text-slate-900">Rollar</a>
            <a href="#klinika-dorixona" className="hover:text-slate-900">Shifoxona va Dorixona</a>
            <a href="#texnik-arxitektura" className="hover:text-slate-900">Texnik Baza</a>
            <a href="#yol-xaritasi" className="hover:text-slate-900">Yo‘l Xaritasi</a>
          </div>
        </div>
      </footer>

      {/* Interactive Pitch Deck Mode */}
      <SlideDeckModal isOpen={slideDeckOpen} onClose={() => setSlideDeckOpen(false)} />
    </div>
  );
}
