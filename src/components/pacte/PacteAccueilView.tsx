import React from 'react';
import { PactePage } from '../../data/pacteData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PACTE_COPY } from '../../i18n/pacteTranslations';
import { HalftoneWaveBackground } from '../HalftoneWaveBackground';
import { PacteFigureCard, PacteIndicatorsList, PacteOtherDoors } from './PacteShared';

interface PacteAccueilViewProps {
  onSelectPage: (page: PactePage) => void;
  username: string;
  taxBillDH: number;
  isPremiumUnlocked: boolean;
}

export const PacteAccueilView: React.FC<PacteAccueilViewProps> = ({
  onSelectPage,
  username,
  taxBillDH,
  isPremiumUnlocked,
}) => {
  const { locale, formatMoney } = useLanguage();
  const copy = PACTE_COPY[locale];

  return (
    <div>
      {/* Hero section with deep crimson halftone wave focal surface */}
      <div className="relative overflow-hidden text-[#FFF8F8] py-12 sm:py-14 border-b border-[#2A0B0E]/25">
        <HalftoneWaveBackground variant="crimson-card" />

        <div className="relative z-10 max-w-[1040px] mx-auto px-5">
          <p className="text-[#FFD9DC] text-[0.8rem] font-semibold mb-2.5">
            {copy.accueil.kicker}
          </p>
          <h1 className="font-pacte-display font-extrabold text-[clamp(2.2rem,6vw,4.1rem)] leading-[1.12] max-w-[16ch] text-[#FFF8F8]">
            {copy.accueil.heroTitle}
          </h1>
          <p className="max-w-[54ch] text-[#FFF0F0]/90 text-[1.08rem] mt-3.5">
            {copy.accueil.heroLead}
          </p>

          {/* Personalized session action strip connecting Login -> Voir */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-[#2A0B0E]/80 backdrop-blur-md border border-[#FFF8F8]/25 rounded-2xl px-5 py-4">
            <div className="text-sm text-[#FFF0F0]">
              {copy.accueil.welcomeUser}{' '}
              <strong className="text-[#FFF8F8]">{username}</strong> ·{' '}
              {copy.accueil.estimatedTax}{' '}
              <strong className="text-[#FFD9DC] tabular-nums">{formatMoney(taxBillDH)}</strong> ·{' '}
              <span className={isPremiumUnlocked ? 'text-[#A7F3D0] font-semibold' : 'text-[#FFF0F0]'}>
                {isPremiumUnlocked ? copy.accueil.statusPaid : copy.accueil.statusPending}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSelectPage('voir')}
              className="px-5 py-2.5 rounded-full bg-[#FFF8F8] text-[#2A0B0E] border border-[#FFF8F8] font-bold text-sm hover:bg-[#F7ECEC] transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              {isPremiumUnlocked ? copy.accueil.ctaPaid : copy.accueil.ctaPending}
            </button>
          </div>
        </div>
      </div>

      <main className="py-10 pb-14">
        <div className="max-w-[1040px] mx-auto px-5">
          <div className="bg-[#FFF8F8]/95 border border-[#2A0B0E]/18 rounded-2xl p-6 sm:p-7 shadow-[0_6px_24px_rgba(42,11,14,0.05)]">
            <h2 className="font-pacte-display font-extrabold text-[clamp(1.75rem,3.8vw,2.4rem)] text-[#2A0B0E] mb-1.5">
              {copy.accueil.threeFiguresTitle}
            </h2>
            <p className="text-[#6B363B] max-w-[64ch] mb-5 text-[0.95rem]">
              {copy.accueil.threeFiguresSub}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <PacteFigureCard
                title={copy.accueil.fig1Title}
                question={copy.accueil.fig1Q}
                big={copy.accueil.fig1Big}
                description={copy.accueil.fig1Desc}
                source={copy.accueil.fig1Src}
                onLinkClick={() => onSelectPage('comprendre')}
              />
              <PacteFigureCard
                title={copy.accueil.fig2Title}
                question={copy.accueil.fig2Q}
                big={copy.accueil.fig2Big}
                description={copy.accueil.fig2Desc}
                source={copy.accueil.fig2Src}
                onLinkClick={() => onSelectPage('voir')}
              />
              <PacteFigureCard
                title={copy.accueil.fig3Title}
                question={copy.accueil.fig3Q}
                big={copy.accueil.fig3Big}
                description={copy.accueil.fig3Desc}
                source={copy.accueil.fig3Src}
                onLinkClick={() => onSelectPage('voir')}
                smallBig
              />
            </div>

            {/* 4 direct entry doors */}
            <PacteOtherDoors onSelectPage={onSelectPage} />
          </div>

          <div className="mt-8 bg-[#FFF8F8]/95 border border-[#2A0B0E]/18 rounded-2xl p-6 sm:p-7 shadow-[0_6px_24px_rgba(42,11,14,0.05)]">
            <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mb-3">
              {copy.accueil.conceptTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5">
                <b className="text-[#B5222A]">{copy.accueil.obj1Title}</b>
                <p className="mt-1.5 text-[0.92rem] text-[#6B363B]">{copy.accueil.obj1Desc}</p>
              </div>
              <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5">
                <b className="text-[#B5222A]">{copy.accueil.obj2Title}</b>
                <p className="mt-1.5 text-[0.92rem] text-[#6B363B]">{copy.accueil.obj2Desc}</p>
              </div>
              <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5">
                <b className="text-[#B5222A]">{copy.accueil.obj3Title}</b>
                <p className="mt-1.5 text-[0.92rem] text-[#6B363B]">{copy.accueil.obj3Desc}</p>
              </div>
            </div>

            <p className="text-[#6B363B] mt-3.5 text-[0.95rem]">{copy.accueil.audienceNote}</p>

            <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-2">
              {copy.accueil.commitmentsTitle}
            </h3>
            <p className="text-[#6B363B] mb-4 text-[0.95rem]">{copy.accueil.commitmentsSub}</p>
            <PacteIndicatorsList />

            <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-2">
              {copy.accueil.expectedTitle}
            </h3>
            <div className="overflow-x-auto bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl mb-3.5">
              <table className="w-full border-collapse text-[0.9rem]">
                <thead>
                  <tr className="bg-[#F7ECEC]">
                    <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                      {copy.accueil.colExpected}
                    </th>
                    <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                      {copy.accueil.colIndicator}
                    </th>
                    <th className="text-start p-3.5 border-b border-[#2A0B0E]/15 font-semibold text-[#2A0B0E]">
                      {copy.accueil.colTarget}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {copy.accueil.expectedRows.map(([res, ind, target]) => (
                    <tr key={res}>
                      <td className="p-3.5 border-b border-[#2A0B0E]/12 text-[#2A0B0E]">
                        <b>{res}</b>
                      </td>
                      <td className="p-3.5 border-b border-[#2A0B0E]/12 text-[#6B363B]">{ind}</td>
                      <td className="p-3.5 border-b border-[#2A0B0E]/12 tabular-nums font-bold text-[#B5222A]">
                        {target}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[0.78rem] text-[#6B363B]">{copy.accueil.trackingNote}</p>
          </div>
        </div>
      </main>
    </div>
  );
};
