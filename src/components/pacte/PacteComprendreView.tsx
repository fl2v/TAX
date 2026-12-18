import React, { useState } from 'react';
import { PactePage } from '../../data/pacteData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PACTE_DATA_L10N } from '../../i18n/pacteDataL10n';
import { PACTE_COPY } from '../../i18n/pacteTranslations';
import { HalftoneWaveBackground } from '../HalftoneWaveBackground';
import { PacteFigureCard, PacteOtherDoors } from './PacteShared';

interface PacteComprendreViewProps {
  onSelectPage: (page: PactePage) => void;
}

const EXPLAINER_VIDEO_URL = `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Video_2026-12-18_at_13.11.52_64c88c71.mp4`;

export const PacteComprendreView: React.FC<PacteComprendreViewProps> = ({ onSelectPage }) => {
  const { locale } = useLanguage();
  const copy = PACTE_COPY[locale];
  const data = PACTE_DATA_L10N[locale];
  const [showRightsSheet, setShowRightsSheet] = useState(false);

  return (
    <main className="py-10 pb-14">
      <div className="max-w-[1040px] mx-auto px-5">
        <div className="bg-[#FFF8F8]/96 border border-[#2A0B0E]/18 rounded-2xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(42,11,14,0.06)]">
          <h2 className="font-pacte-display font-extrabold text-[clamp(1.75rem,3.8vw,2.4rem)] text-[#2A0B0E] mb-1.5">
            {copy.comprendre.title}
          </h2>
          <p className="text-[#6B363B] max-w-[64ch] mb-6 text-[0.95rem]">
            {copy.comprendre.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
            <PacteFigureCard
              title={copy.accueil.fig1Title}
              question={copy.accueil.fig1Q}
              big={copy.accueil.fig1Big}
              description={copy.accueil.fig1Desc}
              source={copy.accueil.fig1Src}
            />

            <div className="relative overflow-hidden text-[#FFF8F8] rounded-xl p-5 flex flex-col justify-between gap-3 border border-[#7D141B] shadow-[0_8px_24px_rgba(42,11,14,0.16)]">
              <HalftoneWaveBackground variant="crimson-card" />
              <div className="relative z-10">
                <p className="text-[#FFD9DC] text-[0.8rem] font-semibold mb-1">
                  {copy.comprendre.videoKicker}
                </p>
                <h3 className="font-pacte-display font-extrabold text-[1.25rem] text-[#FFF8F8]">
                  {copy.comprendre.videoTitle}
                </h3>
                <p className="text-[#FFF0F0]/90 text-[0.86rem] mt-1">{copy.comprendre.videoDesc}</p>
              </div>
              <div className="relative z-10 rounded-lg overflow-hidden bg-[#2A0B0E] border border-[#FFF8F8]/25">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-video block"
                  src={EXPLAINER_VIDEO_URL}
                />
              </div>
            </div>
          </div>

          {/* Taux et barèmes actualisés + Projection 2027 */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-2">
            {copy.comprendre.ratesTitle}
          </h3>
          <p className="text-[#6B363B] mb-4 text-[0.95rem]">{copy.comprendre.ratesSub}</p>
          <div className="overflow-x-auto bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl mb-3">
            <table className="w-full border-collapse text-[0.9rem]">
              <thead>
                <tr className="bg-[#F7ECEC]">
                  <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                    {copy.comprendre.colTax}
                  </th>
                  <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                    {copy.comprendre.colRate2025}
                  </th>
                  <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                    {copy.comprendre.colProj2027}
                  </th>
                  <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                    {copy.comprendre.colImpact}
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.taxRates.map((row) => (
                  <tr key={row.impot}>
                    <td className="p-3.5 border-b border-[#2A0B0E]/12 font-bold text-[#2A0B0E]">
                      {row.impot}
                    </td>
                    <td className="p-3.5 border-b border-[#2A0B0E]/12 text-[#2A0B0E]">
                      {row.actuel2025}
                    </td>
                    <td className="p-3.5 border-b border-[#2A0B0E]/12 text-[#B5222A] font-semibold">
                      {row.projection2027}
                    </td>
                    <td className="p-3.5 border-b border-[#2A0B0E]/12 text-[#6B363B]">{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Régimes simplifiés */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-2">
            {copy.comprendre.regimesTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-3">
            {data.regimes.map((reg) => (
              <div
                key={reg.name}
                className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-pacte-display font-bold text-[1.05rem] text-[#2A0B0E]">
                    {reg.name}
                  </h4>
                  <p className="text-[0.82rem] text-[#6B363B] mt-1">{reg.who}</p>
                  <p className="text-[0.9rem] font-semibold text-[#B5222A] mt-2.5">{reg.rate}</p>
                </div>
                <p className="mt-3 pt-3 border-t border-[#2A0B0E]/12 text-[0.84rem] text-[#2A0B0E]">
                  {reg.example}
                </p>
              </div>
            ))}
          </div>
          <div className="text-[0.8rem] text-[#6B363B] flex flex-wrap items-center justify-between gap-2">
            <span>{copy.comprendre.regimesMeta}</span>
            <a
              href="https://www.tax.gov.ma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B5222A] font-semibold hover:underline"
            >
              {copy.comprendre.regimesLink}
            </a>
          </div>

          {/* Feuille de route de la réforme */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-2">
            {copy.comprendre.roadmapTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {data.roadmap.map((step, idx) => {
              const badgeColor =
                idx <= 1 ? 'text-[#18794E]' : idx === 2 ? 'text-[#B5222A]' : 'text-[#9C5810]';
              return (
                <div key={step.period} className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#2A0B0E] tabular-nums">{step.period}</span>
                    <span className={`font-bold ${badgeColor}`}>{step.statusLabel}</span>
                  </div>
                  <h4 className="font-pacte-display font-bold text-[1rem] text-[#2A0B0E] mt-2">
                    {step.title}
                  </h4>
                  <p className="text-[0.85rem] text-[#6B363B] mt-1.5">{step.detail}</p>
                </div>
              );
            })}
          </div>

          {/* Questions fréquentes */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-2">
            {copy.comprendre.faqTitle}
          </h3>
          <div className="space-y-2">
            {copy.comprendre.faqItems.map(([q, a], idx) => (
              <details
                key={q}
                open={idx === 0}
                className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-[10px] px-4 py-3.5"
              >
                <summary className="cursor-pointer font-semibold text-[#2A0B0E]">{q}</summary>
                <p className="mt-2 text-[#6B363B] text-[0.92rem]">{a}</p>
              </details>
            ))}
          </div>

          {/* Contrat de confiance État-Citoyen */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-2">
            {copy.comprendre.contractTitle}
          </h3>
          <p className="text-[#6B363B] mb-4 text-[0.95rem]">{copy.comprendre.contractSub}</p>
          <div className="overflow-x-auto bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl mb-3.5">
            <table className="w-full border-collapse text-[0.9rem]">
              <thead>
                <tr className="bg-[#F7ECEC]">
                  <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                    {copy.comprendre.colCitizen}
                  </th>
                  <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                    {copy.comprendre.colState}
                  </th>
                  <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                    {copy.comprendre.colPublished}
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.contratRows.map((r, i) => (
                  <tr key={i}>
                    <td className="p-3.5 border-b border-[#2A0B0E]/12 text-[#2A0B0E]">
                      {r[0] ? (
                        <>
                          <b>{r[0]}</b>
                          <br />
                          <span className="text-[#6B363B]">{r[1]}</span>
                        </>
                      ) : null}
                    </td>
                    <td className="p-3.5 border-b border-[#2A0B0E]/12">
                      <b className="text-[#B5222A]">{r[2]}</b>
                      <br />
                      <span className="text-[#6B363B]">{r[3]}</span>
                    </td>
                    <td className="p-3.5 border-b border-[#2A0B0E]/12 text-[#6B363B]">{r[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5">
            <div className="flex justify-between items-center gap-3 flex-wrap">
              <div>
                <b className="text-[#2A0B0E]">{copy.comprendre.rightsTitle}</b>
                <div className="text-[0.78rem] text-[#6B363B] mt-0.5">
                  {copy.comprendre.rightsSub}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowRightsSheet((prev) => !prev)}
                className="px-4 py-2 rounded-full bg-[#FFF8F8] text-[#2A0B0E] border border-[#2A0B0E]/25 font-semibold text-[0.85rem] hover:border-[#C92A32] hover:text-[#B5222A] active:scale-[0.98] transition-all cursor-pointer"
              >
                {showRightsSheet ? copy.comprendre.rightsClose : copy.comprendre.rightsOpen}
              </button>
            </div>
            {showRightsSheet && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3.5 pt-3.5 border-t border-[#2A0B0E]/15">
                <div>
                  <b className="text-[#2A0B0E]">{copy.comprendre.yourRights}</b>
                  <ul className="mt-1.5 ps-5 list-disc text-[#6B363B] text-[0.9rem] space-y-1">
                    {copy.comprendre.rightsList.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <b className="text-[#2A0B0E]">{copy.comprendre.yourDuties}</b>
                  <ul className="mt-1.5 ps-5 list-disc text-[#6B363B] text-[0.9rem] space-y-1">
                    {copy.comprendre.dutiesList.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <p className="text-[0.78rem] text-[#6B363B] mt-3">{copy.comprendre.correctionNote}</p>

          <PacteOtherDoors skip="comprendre" onSelectPage={onSelectPage} />
        </div>
      </div>
    </main>
  );
};
