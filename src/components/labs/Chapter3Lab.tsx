import React, { useState } from 'react';
import { Calendar, Globe, Heart, Mail, RefreshCw, Trash2 } from 'lucide-react';
import type { AppLanguage } from '../../utils/i18n';
import { soundFX } from '../../utils/soundEffects';
import { ReadAloudButton } from '../ReadAloudButton';

interface Chapter3LabProps {
  lang?: AppLanguage;
  onExplore: () => void;
}

const COLOR_SCHEMES = [
  { id: 'berry', nameEn: 'Magenta Rose', nameMs: 'Ros Magenta', primary: '#BE185D', secondary: '#FDF2F8', accent: '#F59E0B' },
  { id: 'ocean', nameEn: 'Lagoon Teal', nameMs: 'Biru Laguna', primary: '#0F766E', secondary: '#F0FDFA', accent: '#0284C7' },
  { id: 'plum', nameEn: 'Royal Plum', nameMs: 'Plum Diraja', primary: '#6D28D9', secondary: '#F5F3FF', accent: '#EC4899' },
];

const FONT_SCHEMES = [
  { id: 'modern', nameEn: 'Jakarta + Sans', nameMs: 'Jakarta + Sans', major: 'font-heading font-extrabold', minor: 'font-sans' },
  { id: 'classic', nameEn: 'Editorial Serif + Sans', nameMs: 'Serif Editorial + Sans', major: 'font-serif font-bold', minor: 'font-sans' },
  { id: 'tech', nameEn: 'Mono + Jakarta', nameMs: 'Mono + Jakarta', major: 'font-mono font-bold', minor: 'font-sans' },
];

export const Chapter3Lab: React.FC<Chapter3LabProps> = ({ lang = 'en', onExplore }) => {
  const isMs = lang === 'ms';
  const [activeStudio, setActiveStudio] = useState<'card' | 'calendar' | 'website'>('card');

  const [cardPanel, setCardPanel] = useState<'front' | 'insideLeft' | 'insideRight' | 'back'>('front');
  const [schemeIdx, setSchemeIdx] = useState(0);
  const [fontSchemeIdx, setFontSchemeIdx] = useState(0);
  const [cardVerse, setCardVerse] = useState('Thank you for inspiring our class with creativity and kindness every day!');

  const [calMode, setCalMode] = useState<'Monthly' | 'Yearly'>('Monthly');
  const [includeEvents, setIncludeEvents] = useState(true);
  const [contactDeleted, setContactDeleted] = useState(false);
  const [dateFontSize, setDateFontSize] = useState(14);
  const [calPhoto, setCalPhoto] = useState<'campus' | 'library'>('campus');

  const [sitePage, setSitePage] = useState<'Home' | 'Projects' | 'Staff' | 'Links'>('Home');
  const [showVerticalNav, setShowVerticalNav] = useState(true);
  const [showBottomNav, setShowBottomNav] = useState(true);
  const [siteLogo, setSiteLogo] = useState<'star' | 'compass' | 'bolt'>('star');
  const [businessName, setBusinessName] = useState('Oakridge Multimedia Dept.');

  const scheme = COLOR_SCHEMES[schemeIdx];
  const fontScheme = FONT_SCHEMES[fontSchemeIdx];

  const pageLabels: Record<'Home' | 'Projects' | 'Staff' | 'Links', string> = {
    Home: isMs ? 'Utama' : 'Home',
    Projects: isMs ? 'Projek' : 'Projects',
    Staff: isMs ? 'Staf' : 'Staff',
    Links: isMs ? 'Pautan' : 'Links',
  };

  return (
    <div className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div>
            <h3 className="font-heading font-bold text-lg text-slate-900">
              {isMs ? 'Suite Penerbitan Kreatif Interaktif' : 'Creative Publishing Interactive Suite'}
            </h3>
            <p className="text-xs text-slate-500">
              {isMs
                ? 'Tukar antara kesemua tiga penerbitan Bab 3: Kad Ucapan 4-Panel, Kalendar Bulanan, dan Laman Web Berbilang Halaman.'
                : 'Switch between all three Chapter 3 publications: 4-Panel Greeting Card, Monthly Calendar, and Multi-Page Web Site.'}
            </p>
          </div>
          <ReadAloudButton
            id={`ch3-lab-suite-${lang}`}
            text={
              isMs
                ? 'Suite Penerbitan Kreatif Interaktif. Tukar antara kesemua tiga penerbitan Bab 3: Kad Ucapan 4-Panel, Kalendar Bulanan, dan Laman Web Berbilang Halaman.'
                : 'Creative Publishing Interactive Suite. Switch between all three Chapter 3 publications: 4-Panel Greeting Card, Monthly Calendar, and Multi-Page Web Site.'
            }
            lang={lang}
          />
        </div>

        <div className="inline-flex rounded-xl bg-pink-50 border border-pink-200 p-1 gap-1">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setActiveStudio('card');
              onExplore();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeStudio === 'card' ? 'bg-pink-600 text-white' : 'text-pink-900 hover:bg-pink-100'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            {isMs ? 'Kad Ucapan' : 'Greeting Card'}
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setActiveStudio('calendar');
              onExplore();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeStudio === 'calendar' ? 'bg-pink-600 text-white' : 'text-pink-900 hover:bg-pink-100'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            {isMs ? 'Kalendar' : 'Calendar'}
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setActiveStudio('website');
              onExplore();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeStudio === 'website' ? 'bg-pink-600 text-white' : 'text-pink-900 hover:bg-pink-100'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            {isMs ? 'Laman Web' : 'Web Site'}
          </button>
        </div>
      </div>

      {/* STUDIO 1: GREETING CARD */}
      {activeStudio === 'card' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 rounded-xl border border-pink-100 bg-pink-50/40 p-5 flex flex-col justify-between">
            <div
              className="rounded-xl border-2 p-6 min-h-[220px] flex flex-col justify-between shadow-sm transition-colors"
              style={{ backgroundColor: scheme.secondary, borderColor: scheme.primary }}
            >
              <div className="flex items-center justify-between text-xs font-semibold" style={{ color: scheme.primary }}>
                <span>
                  {isMs ? 'Panel Lipatan Suku:' : 'Quarter-Fold Panel:'} {cardPanel.toUpperCase()}
                </span>
                <Heart className="w-4 h-4" />
              </div>

              {cardPanel === 'front' && (
                <div className="text-center my-auto py-4">
                  <h4 className={`text-2xl ${fontScheme.major}`} style={{ color: scheme.primary }}>
                    {isMs ? 'Terima Kasih Banyak!' : 'Thank You So Much!'}
                  </h4>
                  <p className={`mt-2 text-sm text-slate-700 ${fontScheme.minor}`}>
                    {isMs
                      ? 'Nota penghargaan yang direka dengan Skema Warna & Skema Fon berkoordinasi'
                      : 'A heartfelt note designed with coordinated Color & Font Schemes'}
                  </p>
                </div>
              )}

              {cardPanel === 'insideLeft' && (
                <div className="text-center my-auto py-4">
                  <div
                    className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-white font-bold text-xl"
                    style={{ backgroundColor: scheme.accent }}
                  >
                    ★
                  </div>
                  <p className={`mt-3 text-xs text-slate-600 ${fontScheme.minor}`}>
                    {isMs ? 'Panel hiasan dalam-kiri' : 'Decorative inside-left artwork panel'}
                  </p>
                </div>
              )}

              {cardPanel === 'insideRight' && (
                <div className="my-auto py-2">
                  <p className={`text-base text-center leading-relaxed ${fontScheme.minor}`} style={{ color: scheme.primary }}>
                    “{cardVerse}”
                  </p>
                </div>
              )}

              {cardPanel === 'back' && (
                <div className="text-center mt-auto pt-8">
                  <p className={`text-xs text-slate-600 ${fontScheme.minor}`}>
                    {isMs
                      ? 'Dicipta dalam Studio Penerbitan Kreatif Spotlight'
                      : 'Created in Spotlight Creative Publishing Studio'}
                  </p>
                </div>
              )}

              <div className="h-1.5 rounded-full w-full" style={{ backgroundColor: scheme.primary }} />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {(
                [
                  { id: 'front', labelEn: '1. Front', labelMs: '1. Hadapan' },
                  { id: 'insideLeft', labelEn: '2. Inside Left', labelMs: '2. Dalam Kiri' },
                  { id: 'insideRight', labelEn: '3. Inside Right', labelMs: '3. Dalam Kanan' },
                  { id: 'back', labelEn: '4. Back', labelMs: '4. Belakang' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setCardPanel(p.id);
                    onExplore();
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    cardPanel === p.id
                      ? 'bg-pink-600 text-white border-pink-600'
                      : 'bg-white text-slate-700 border-pink-200 hover:bg-pink-50'
                  }`}
                >
                  {isMs ? p.labelMs : p.labelEn}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-pink-200 bg-pink-50/60 p-4 space-y-4">
            <div>
              <div className="text-xs font-semibold text-slate-700 mb-1.5">
                {isMs ? 'Skema Warna (Color Scheme · Pelajaran 3-1)' : 'Color Scheme (Lesson 3-1)'}
              </div>
              <div className="flex flex-wrap gap-2">
                {COLOR_SCHEMES.map((cs, idx) => (
                  <button
                    key={cs.id}
                    type="button"
                    onClick={() => {
                      soundFX.playPop();
                      setSchemeIdx(idx);
                      onExplore();
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-2 ${
                      schemeIdx === idx ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-800 border-slate-200'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cs.primary }} />
                    {isMs ? cs.nameMs : cs.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-700 mb-1.5">
                {isMs ? 'Skema Fon (Pasangan Major + Minor)' : 'Font Scheme (Major + Minor Pair)'}
              </div>
              <div className="flex flex-wrap gap-2">
                {FONT_SCHEMES.map((fs, idx) => (
                  <button
                    key={fs.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setFontSchemeIdx(idx);
                      onExplore();
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${
                      fontSchemeIdx === idx ? 'bg-pink-600 text-white border-pink-600' : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {isMs ? fs.nameMs : fs.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="ch3-verse" className="block text-xs font-semibold text-slate-700 mb-1">
                {isMs ? 'Ubah Suai Ucapan Dalam-Kanan' : 'Customize Inside-Right Verse'}
              </label>
              <textarea
                id="ch3-verse"
                rows={3}
                value={cardVerse}
                onChange={(e) => {
                  setCardVerse(e.target.value);
                  setCardPanel('insideRight');
                  onExplore();
                }}
                className="w-full rounded-lg border border-pink-200 bg-white px-3 py-2 text-xs text-slate-800"
              />
            </div>
          </div>
        </div>
      )}

      {/* STUDIO 2: CALENDAR */}
      {activeStudio === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 rounded-xl border border-pink-200 bg-white p-4">
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-pink-100">
              <div>
                <h4 className="font-heading font-bold text-lg text-pink-800">
                  {calMode === 'Monthly'
                    ? isMs
                      ? 'Oktober 2026 — Penjejak Bacaan'
                      : 'October 2026 — Reading Tracker'
                    : isMs
                      ? 'Ringkasan Tahunan 2026'
                      : '2026 Yearly Overview'}
                </h4>
                {!contactDeleted && (
                  <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-0.5 mt-1 inline-block">
                    {isMs
                      ? 'Kotak Pemegang Tempat: Contoh Perniagaan · 555-0199 (Padam dengan Ctrl+Shift+X!)'
                      : 'Placeholder Box: Sample Business · 555-0199 (Delete me with Ctrl+Shift+X!)'}
                  </p>
                )}
              </div>
              <div className="w-24 h-14 rounded-lg overflow-hidden border border-pink-200 bg-pink-50 flex items-center justify-center text-[10px] font-semibold text-pink-800 shrink-0">
                {calPhoto === 'campus'
                  ? isMs
                    ? '🏫 Foto Sekolah'
                    : '🏫 School Photo'
                  : isMs
                    ? '📚 Foto Perpustakaan'
                    : '📚 Library Photo'}
              </div>
            </div>

            <div className={`grid gap-3 ${includeEvents ? 'grid-cols-1 sm:grid-cols-4' : 'grid-cols-1'}`}>
              <div className={includeEvents ? 'sm:col-span-3' : ''}>
                {calMode === 'Monthly' ? (
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {(isMs
                      ? ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab']
                      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
                    ).map((d) => (
                      <div key={d} className="text-[11px] font-bold text-pink-700 py-1 bg-pink-50 rounded">
                        {d}
                      </div>
                    ))}
                    {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
                      <div
                        key={day}
                        className="border border-slate-200 rounded p-1.5 min-h-[38px] flex items-start justify-between text-slate-800 font-mono tabular-nums"
                        style={{ fontSize: `${dateFontSize}px` }}
                      >
                        <span className="font-bold">{day}</span>
                        {day === 12 && <span className="text-[9px] text-pink-600 font-sans">{isMs ? 'Pesta' : 'Fair'}</span>}
                        {day === 24 && <span className="text-[9px] text-emerald-700 font-sans">{isMs ? 'Sasaran' : 'Goal'}</span>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {(isMs
                      ? ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogos', 'Sep', 'Okt', 'Nov', 'Dis']
                      : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
                    ).map((m) => (
                      <div key={m} className="border border-pink-200 rounded-lg p-2.5 text-center bg-pink-50/40">
                        <span className="font-heading font-bold text-xs text-pink-900">{m} 2026</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {includeEvents && (
                <div className="rounded-xl bg-pink-50 border border-pink-200 p-3 space-y-2">
                  <div className="font-heading font-bold text-xs text-pink-900">
                    {isMs ? 'Jadual Acara' : 'Schedule of Events'}
                  </div>
                  <ul className="text-xs text-slate-700 space-y-1.5">
                    <li>{isMs ? '12 Okt · Poster Pesta Buku' : 'Oct 12 · Book Fair Poster Due'}</li>
                    <li>{isMs ? '19 Okt · 120 Minit Membaca' : 'Oct 19 · 120 Reading Minutes'}</li>
                    <li>{isMs ? '24 Okt · Ulang Kaji Kuiz Sains' : 'Oct 24 · Science Quiz Review'}</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-pink-200 bg-pink-50/60 p-4 space-y-3">
            <div className="text-xs font-semibold text-pink-900">
              {isMs ? 'Panel Pilihan Kalendar' : 'Calendar Options Task Pane'}
            </div>
            <div className="flex gap-2">
              {(['Monthly', 'Yearly'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setCalMode(m);
                    onExplore();
                  }}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border ${
                    calMode === m ? 'bg-pink-600 text-white border-pink-600' : 'bg-white text-slate-700 border-pink-200'
                  }`}
                >
                  {isMs ? (m === 'Monthly' ? 'Bulanan' : 'Tahunan') : m}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setIncludeEvents((v) => !v);
                onExplore();
              }}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold bg-white border border-pink-200 text-slate-800 hover:bg-pink-100 text-left"
            >
              {isMs
                ? `Jadual Acara: ${includeEvents ? 'Sertakan (Hidup)' : 'Tiada (Mati)'}`
                : `Schedule of Events: ${includeEvents ? 'Include (On)' : 'None (Off)'}`}
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playPop();
                setContactDeleted((d) => !d);
                onExplore();
              }}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold bg-white border border-rose-200 text-rose-800 hover:bg-rose-50 inline-flex items-center gap-2"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {contactDeleted
                ? isMs
                  ? 'Pulihkan Kotak Pemegang Tempat'
                  : 'Restore Placeholder Box'
                : isMs
                  ? 'Ctrl+Shift+X: Padam Kotak Tidak Diperlukan'
                  : 'Ctrl+Shift+X: Delete Unwanted Box'}
            </button>

            <div>
              <label htmlFor="cal-font" className="block text-xs font-semibold text-slate-700 mb-1">
                {isMs ? 'Besarkan Saiz Fon Tarikh:' : 'Increase Date Font Size:'}{' '}
                <span className="font-mono tabular-nums">{dateFontSize}px</span>
              </label>
              <input
                id="cal-font"
                type="range"
                min={11}
                max={20}
                value={dateFontSize}
                onChange={(e) => {
                  setDateFontSize(Number(e.target.value));
                  onExplore();
                }}
                className="w-full accent-pink-600"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setCalPhoto((p) => (p === 'campus' ? 'library' : 'campus'));
                onExplore();
              }}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold bg-pink-600 text-white hover:bg-pink-700"
            >
              {isMs ? 'Tukar Foto Peribadi' : 'Swap Personal Photo'}
            </button>
          </div>
        </div>
      )}

      {/* STUDIO 3: WEBSITE BUILDER */}
      {activeStudio === 'website' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 rounded-xl border-2 border-pink-200 overflow-hidden bg-white flex flex-col">
            <div className="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="font-mono">
                {isMs ? 'Pratonton Laman Web' : 'Web Page Preview'} · /{sitePage.toLowerCase()}.html
              </span>
              <span>{isMs ? 'Logo Terselaras Aktif' : 'Synced Logo Active'}</span>
            </div>

            <div className="p-4 flex-1 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-pink-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-600 text-white flex items-center justify-center font-bold text-lg shadow-xs">
                    {siteLogo === 'star' ? '★' : siteLogo === 'compass' ? '🧭' : '⚡'}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-base text-slate-900">{businessName}</h4>
                    <p className="text-xs text-pink-700">
                      {isMs ? 'Jabatan Perniagaan & Komputer' : 'Business & Computer Department'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 flex-1">
                {showVerticalNav && (
                  <nav
                    className="w-32 shrink-0 bg-pink-50 rounded-xl p-2 flex flex-col gap-1 border border-pink-100"
                    aria-label={isMs ? 'Navigasi menegak laman' : 'Vertical site navigation'}
                  >
                    <span className="text-[10px] font-bold text-pink-800 px-2 py-1">
                      {isMs ? 'Navigasi Menegak' : 'Vertical Nav'}
                    </span>
                    {(['Home', 'Projects', 'Staff', 'Links'] as const).map((pg) => (
                      <button
                        key={pg}
                        type="button"
                        onClick={() => {
                          soundFX.playClick();
                          setSitePage(pg);
                          onExplore();
                        }}
                        className={`text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          sitePage === pg ? 'bg-pink-600 text-white' : 'text-slate-700 hover:bg-pink-100'
                        }`}
                      >
                        {pageLabels[pg]}
                      </button>
                    ))}
                  </nav>
                )}

                <div className="flex-1 rounded-xl border border-slate-200 p-4 bg-slate-50/70">
                  <h5 className="font-heading font-bold text-base text-slate-900 mb-2">
                    {isMs ? `Halaman ${pageLabels[sitePage]}` : `${sitePage} Page`}
                  </h5>
                  {sitePage === 'Home' && (
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {isMs
                        ? `Selamat datang ke ${businessName}! Perhatikan bagaimana logo maskot bersama kami dikemas kini secara automatik pada halaman Utama, Projek, Staf dan Pautan apabila ditukar dalam Pilihan Logo.`
                        : `Welcome to ${businessName}! Notice how our shared mascot logo updates automatically on Home, Projects, Staff, and Links whenever changed in Logo Options.`}
                    </p>
                  )}
                  {sitePage === 'Projects' && (
                    <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-4">
                      <li>{isMs ? 'Unit 1: Risalah Penerbitan Meja' : 'Unit 1: Desktop Publishing Flyers'}</li>
                      <li>{isMs ? 'Unit 2: Penanda Buku Dipangkas & Diwarna Semula' : 'Unit 2: Cropped & Recolored Bookmarks'}</li>
                      <li>{isMs ? 'Unit 3: Laman Web Jabatan Berbilang Halaman' : 'Unit 3: Multi-Page Department Website'}</li>
                    </ul>
                  )}
                  {sitePage === 'Staff' && (
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {isMs
                        ? 'Kenali tenaga pengajar Multimedia & Penerbitan kami yang membimbing pelajar menguasai susun atur, tipografi dan penyuntingan video digital.'
                        : 'Meet our Multimedia & Publications instructors helping students master layout design, typography, and digital video editing.'}
                    </p>
                  )}
                  {sitePage === 'Links' && (
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {isMs
                        ? 'Sumber Pelajar Berguna: Portal Latihan Menaip, Panduan Ergonomik Pengkomputeran Sihat, dan Perpustakaan Media Sekolah.'
                        : 'Helpful Student Resources: Typing Practice Portal, Healthy Computing Ergonomics Guide, and School Media Library.'}
                    </p>
                  )}
                </div>
              </div>

              {showBottomNav && (
                <div className="pt-3 border-t border-pink-100 flex flex-wrap items-center justify-center gap-4 text-xs">
                  {(['Home', 'Projects', 'Staff', 'Links'] as const).map((pg) => (
                    <button
                      key={pg}
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSitePage(pg);
                      }}
                      className={`underline font-medium ${sitePage === pg ? 'text-pink-700 font-bold' : 'text-slate-600'}`}
                    >
                      {pageLabels[pg]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-pink-200 bg-pink-50/60 p-4 space-y-3.5">
            <div>
              <label htmlFor="ch3-biz-name" className="block text-xs font-semibold text-slate-700 mb-1">
                {isMs ? 'Nama Perniagaan / Sekolah' : 'Business / School Name'}
              </label>
              <input
                id="ch3-biz-name"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full rounded-lg border border-pink-200 bg-white px-3 py-1.5 text-sm"
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700">
                {isMs ? 'Pilihan Bar Navigasi (Pelajaran 3-3)' : 'Navigation Bar Options (Lesson 3-3)'}
              </div>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setShowVerticalNav((v) => !v);
                  onExplore();
                }}
                className="w-full py-1.5 px-3 rounded-lg text-xs font-semibold bg-white border border-pink-200 text-left"
              >
                {isMs
                  ? `Bar Navigasi Menegak: ${showVerticalNav ? 'Kelihatan' : 'Tersembunyi'}`
                  : `Vertical Navigation Bar: ${showVerticalNav ? 'Visible' : 'Hidden'}`}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setShowBottomNav((v) => !v);
                  onExplore();
                }}
                className="w-full py-1.5 px-3 rounded-lg text-xs font-semibold bg-white border border-pink-200 text-left"
              >
                {isMs
                  ? `Bar Navigasi Bawah: ${showBottomNav ? 'Kelihatan' : 'Tersembunyi'}`
                  : `Bottom Navigation Bar: ${showBottomNav ? 'Visible' : 'Hidden'}`}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundFX.playPop();
                setSiteLogo((l) => (l === 'star' ? 'compass' : l === 'compass' ? 'bolt' : 'star'));
                onExplore();
              }}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold bg-pink-600 text-white hover:bg-pink-700 inline-flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {isMs ? 'Tukar Logo Bersama (Selaras Semua 4 Halaman)' : 'Change Shared Logo (Syncs All 4 Pages)'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
