import React from 'react';
import { Award, Globe, LogOut, ShieldCheck } from 'lucide-react';
import { PactePage } from '../../data/pacteData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PACTE_COPY } from '../../i18n/pacteTranslations';
import { SUPPORTED_LOCALES } from '../../i18n/translations';

interface PacteHeaderProps {
  activePage: PactePage;
  onSelectPage: (page: PactePage) => void;
  isPremiumUnlocked: boolean;
  receiptCount: number;
  username: string;
  onLogout: () => void;
}

export const PacteHeader: React.FC<PacteHeaderProps> = ({
  activePage,
  onSelectPage,
  isPremiumUnlocked,
  receiptCount,
  username,
  onLogout,
}) => {
  const { locale, setLocale, t } = useLanguage();
  const copy = PACTE_COPY[locale];

  const navLinks: { id: PactePage; label: string; isCta?: boolean }[] = [
    { id: 'accueil', label: copy.nav.accueil },
    { id: 'comprendre', label: copy.nav.comprendre },
    { id: 'voir', label: copy.nav.voir },
    { id: 'participer', label: copy.nav.participer },
    { id: 'agir', label: copy.nav.agir, isCta: true },
  ];

  return (
    <>
      <header className="no-print sticky top-0 z-40 bg-[#4A0A10]/95 backdrop-blur-md text-[#FFF8F8] border-b border-[#FFF8F8]/18">
        <div className="max-w-[1220px] mx-auto px-4 lg:px-5 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectPage('accueil')}
            className="font-pacte-display text-[1.05rem] lg:text-[1.12rem] font-extrabold text-[#FFF8F8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFF8F8] focus-visible:outline-offset-2 rounded"
          >
            {copy.brandPrefix}{' '}
            <span className="text-[#FFD9DC]">{copy.brandAccent}</span>
          </button>

          <nav
            className="hidden md:flex items-center gap-3 lg:gap-4"
            aria-label={t.navPrimaryAria}
          >
            {navLinks.map((link) => {
              const isCurrent = activePage === link.id;
              if (link.isCta) {
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => onSelectPage(link.id)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`px-4 py-1.5 rounded-full text-[0.86rem] lg:text-[0.9rem] font-bold whitespace-nowrap shrink-0 border transition-all active:scale-[0.98] cursor-pointer ${
                      isCurrent
                        ? 'bg-[#FFF8F8] text-[#2A0B0E] border-[#FFF8F8]'
                        : 'bg-[#C92A32] text-[#FFF8F8] border-[#FFF8F8]/40 hover:bg-[#B5222A]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              }
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onSelectPage(link.id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`py-1.5 px-1 text-[0.86rem] lg:text-[0.9rem] font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[#FFF8F8] border-[#FFF8F8]'
                      : 'text-[#F5D0D3] border-transparent hover:text-[#FFF8F8]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* 3-Language Switcher: French, Arabic, English */}
            <div
              className="flex items-center bg-[#2A0B0E]/45 rounded-full p-0.5 border border-[#FFF8F8]/20 shrink-0"
              role="group"
              aria-label={t.languageSelectorAria}
            >
              <Globe className="w-3.5 h-3.5 text-[#FFD9DC] ms-2 me-1 hidden sm:block shrink-0" />
              {SUPPORTED_LOCALES.map((lang) => {
                const active = locale === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLocale(lang.code)}
                    aria-pressed={active}
                    title={lang.nativeName}
                    className={`px-2.5 py-1 rounded-full text-[0.72rem] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFF8F8] text-[#2A0B0E]'
                        : 'text-[#F5D0D3] hover:text-[#FFF8F8] hover:bg-[#FFF8F8]/10'
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onSelectPage('profil')}
              aria-current={activePage === 'profil' ? 'page' : undefined}
              title={username}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 border transition-all active:scale-[0.98] cursor-pointer ${
                isPremiumUnlocked
                  ? 'bg-[#FFF8F8] text-[#B5222A] border-[#FFF8F8] hover:bg-[#F7ECEC]'
                  : 'bg-[#7D141B]/70 text-[#FFF8F8] border-[#FFF8F8]/30 hover:bg-[#9E1C24]'
              }`}
            >
              {isPremiumUnlocked ? (
                <Award className="w-3.5 h-3.5 text-[#C92A32] shrink-0" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5 text-[#FFD9DC] shrink-0" />
              )}
              <span className="hidden lg:inline">
                {isPremiumUnlocked ? copy.verifiedCitizen(receiptCount) : copy.mySpace}
              </span>
              <span className="lg:hidden">
                {receiptCount > 0 ? copy.receiptsShort(receiptCount) : copy.profileShort}
              </span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              title={copy.logout}
              aria-label={copy.logout}
              className="p-2 rounded-full bg-[#2A0B0E]/45 text-[#F5D0D3] border border-[#FFF8F8]/20 hover:bg-[#FFF8F8]/15 hover:text-[#FFF8F8] transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom tab navigation */}
      <nav
        className="no-print md:hidden fixed left-0 right-0 bottom-0 z-40 flex bg-[#4A0A10]/98 backdrop-blur-md border-t border-[#FFF8F8]/20 px-1.5 py-1.5 gap-1"
        aria-label={t.navMobileAria}
      >
        {navLinks.map((link) => {
          const isCurrent = activePage === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onSelectPage(link.id)}
              aria-current={isCurrent ? 'page' : undefined}
              className={`flex-1 text-center font-bold text-[0.7rem] leading-tight py-1.5 px-1.5 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isCurrent ? 'bg-[#FFF8F8] text-[#2A0B0E]' : 'text-[#F5D0D3]'
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </nav>
    </>
  );
};
