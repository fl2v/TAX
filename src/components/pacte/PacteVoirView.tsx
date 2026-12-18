import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  ExternalLink,
  FileText,
  Lock,
  MapPin,
  Trophy,
  Vote,
} from 'lucide-react';
import {
  FES_MEKNES_CITIES,
  PACTE_REGIONS,
  PactePage,
} from '../../data/pacteData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PACTE_DATA_L10N } from '../../i18n/pacteDataL10n';
import { PACTE_COPY } from '../../i18n/pacteTranslations';
import { PublicTender, TaxCategory } from '../../types/daribati';
import { HalftoneWaveBackground } from '../HalftoneWaveBackground';
import { formatMon, PacteIndicatorsList, PacteOtherDoors } from './PacteShared';

interface PacteVoirViewProps {
  taxBillDH: number;
  onChangeTaxBill: (amount: number) => void;
  taxCategory: TaxCategory;
  onChangeTaxCategory: (cat: TaxCategory) => void;
  onOpenPaymentModal: () => void;
  isPremiumUnlocked: boolean;
  tenders: PublicTender[];
  tenderPriorityOrder: string[];
  onMoveTenderPriority: (tenderId: string, direction: 'up' | 'down' | 'first') => void;
  userVotes: Record<string, string>;
  onCastVote: (tenderId: string, bidId: string) => void;
  onSelectPage: (page: PactePage) => void;
}

const TAX_CATEGORIES: TaxCategory[] = [
  'IS — Impôt sur les Sociétés',
  "Taxe d'Habitation",
  'Taxe Professionnelle',
  'Combined Annual Civic Tax',
];

export const PacteVoirView: React.FC<PacteVoirViewProps> = ({
  taxBillDH,
  onChangeTaxBill,
  taxCategory,
  onChangeTaxCategory,
  onOpenPaymentModal,
  isPremiumUnlocked,
  tenders,
  tenderPriorityOrder,
  onMoveTenderPriority,
  userVotes,
  onCastVote,
  onSelectPage,
}) => {
  const { locale, dir, currencyUnit } = useLanguage();
  const copy = PACTE_COPY[locale];
  const data = PACTE_DATA_L10N[locale];

  const [customCurrency, setCustomCurrency] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>(FES_MEKNES_CITIES[0]);
  const [expandedBidIds, setExpandedBidIds] = useState<Record<string, boolean>>({});
  const [openCandidateTenderId, setOpenCandidateTenderId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const fesMeknesRegion = useMemo(
    () => PACTE_REGIONS.find((r) => r.id === 'fes-meknes') ?? PACTE_REGIONS[0],
    []
  );

  // Order Appels d'Offres according to the citizen's chosen priority
  const orderedTenders = useMemo(() => {
    const map = new Map(tenders.map((t) => [t.id, t]));
    const ordered: PublicTender[] = [];
    tenderPriorityOrder.forEach((id) => {
      const found = map.get(id);
      if (found) ordered.push(found);
    });
    tenders.forEach((t) => {
      if (!ordered.some((o) => o.id === t.id)) ordered.push(t);
    });
    return ordered;
  }, [tenders, tenderPriorityOrder]);

  const getRankedBids = (tender: PublicTender) => {
    const selectedBidId = userVotes[tender.id];
    const withVotes = tender.bids.map((bid) => ({
      bid,
      votes: bid.initialCitizenVotes + (selectedBidId === bid.id ? 1 : 0),
    }));
    const totalVotes = withVotes.reduce((s, item) => s + item.votes, 0);
    const scored = withVotes
      .map(({ bid, votes }) => {
        const voteSharePct = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
        const citizenBonusPts = (voteSharePct / 100) * 15;
        const totalScore = bid.technicalPriceScore + citizenBonusPts;
        return { bid, votes, voteSharePct, citizenBonusPts, totalScore, rank: 1 };
      })
      .sort((a, b) => b.totalScore - a.totalScore);

    scored.forEach((item, idx) => {
      item.rank = idx + 1;
    });
    return { ranked: scored, totalVotes };
  };

  const curLabel = (customCurrency !== null ? customCurrency : currencyUnit).trim() || currencyUnit;
  const canPay = taxBillDH > 0;
  const localizedCity = data.cities[selectedCity] ?? selectedCity;
  const arrowJoin = dir === 'rtl' ? ' ← ' : ' → ';
  const unitSuffix = locale === 'ar' ? ' مليار' : locale === 'en' ? ' Bn' : ' Md';
  const roadValue = locale === 'ar' ? '5 300 كلم' : '5 300 km';
  const nationalRoadValue = locale === 'ar' ? '48 000 كلم' : '48 000 km';

  return (
    <main className="py-10 pb-14">
      <div className="max-w-[1040px] mx-auto px-5">
        <div className="bg-[#FFF8F8]/96 border border-[#2A0B0E]/18 rounded-2xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(42,11,14,0.06)]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="font-pacte-display font-extrabold text-[clamp(1.75rem,3.8vw,2.4rem)] text-[#2A0B0E] mb-1.5">
                {copy.voir.title}
              </h2>
              <p className="text-[#6B363B] max-w-[64ch] text-[0.95rem]">{copy.voir.subtitle}</p>
            </div>
            {isPremiumUnlocked && (
              <button
                type="button"
                onClick={() => onSelectPage('profil')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C92A32] text-[#FFF8F8] text-sm font-bold border border-[#7D141B] hover:bg-[#B5222A] active:scale-[0.98] transition-all cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>{copy.voir.verifiedBtn}</span>
              </button>
            )}
          </div>

          {/* 1. Left: Mon impôt & paiement | Right: Observatoire territorial Fès-Meknès */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Left card: Tax amount, category, Ville/Province in Fès-Meknès & Pay Tax button */}
            <div className="lg:col-span-5 bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-pacte-display font-bold text-[1.15rem] text-[#2A0B0E] mb-3">
                  {copy.voir.taxCardTitle}
                </h3>

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="voir-tax-cat"
                      className="block font-semibold text-[0.86rem] text-[#2A0B0E] mb-1"
                    >
                      {copy.voir.taxCatLabel}
                    </label>
                    <select
                      id="voir-tax-cat"
                      value={taxCategory}
                      onChange={(e) => onChangeTaxCategory(e.target.value as TaxCategory)}
                      className="w-full px-3 py-2.5 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] text-sm focus:outline-none focus:border-[#C92A32]"
                    >
                      {TAX_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {data.taxCategories[cat] ?? cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="col-span-2">
                      <label
                        htmlFor="voir-amt"
                        className="block font-semibold text-[0.86rem] text-[#2A0B0E] mb-1"
                      >
                        {copy.voir.taxAmountLabel}
                      </label>
                      <input
                        id="voir-amt"
                        type="number"
                        min={0}
                        max={500000}
                        value={taxBillDH}
                        onChange={(e) =>
                          onChangeTaxBill(Math.max(0, Math.min(500000, Number(e.target.value) || 0)))
                        }
                        className="w-full px-3 py-2.5 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] tabular-nums font-semibold focus:outline-none focus:border-[#C92A32]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="voir-cur"
                        className="block font-semibold text-[0.86rem] text-[#2A0B0E] mb-1"
                      >
                        {copy.voir.currencyLabel}
                      </label>
                      <input
                        id="voir-cur"
                        value={customCurrency !== null ? customCurrency : currencyUnit}
                        maxLength={8}
                        onChange={(e) => setCustomCurrency(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="voir-reg"
                        className="block font-semibold text-[0.86rem] text-[#2A0B0E] mb-1"
                      >
                        {copy.voir.regionLabel}
                      </label>
                      <input
                        id="voir-reg"
                        type="text"
                        readOnly
                        value={data.regionName}
                        className="w-full px-3 py-2.5 rounded-lg border border-[#2A0B0E]/18 bg-[#F7ECEC] text-[#2A0B0E] text-sm font-semibold cursor-default"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="voir-city"
                        className="block font-semibold text-[0.86rem] text-[#2A0B0E] mb-1"
                      >
                        {copy.voir.cityLabel}
                      </label>
                      <select
                        id="voir-city"
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] text-sm focus:outline-none focus:border-[#C92A32]"
                      >
                        {FES_MEKNES_CITIES.map((city) => (
                          <option key={city} value={city}>
                            {data.cities[city] ?? city}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pay Tax CTA Box */}
              <div className="mt-5 pt-4 border-t border-[#2A0B0E]/15 space-y-2.5">
                {isPremiumUnlocked ? (
                  <div className="p-3 rounded-lg bg-[#EAF7F0] border border-[#18794E]/35 text-[#2A0B0E] text-xs flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#18794E] shrink-0 mt-0.5" />
                    <div>
                      <b>{copy.voir.paidBannerTitle}</b>
                      <p className="text-[#4E3A3C] mt-0.5">
                        {copy.voir.paidBannerDesc(localizedCity)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-[#F7ECEC] border border-[#C92A32]/40 text-[#2A0B0E] text-xs">
                    <b className="text-[#B5222A]">{copy.voir.unpaidBannerPrefix}</b>{' '}
                    <span className="tabular-nums font-bold">
                      {formatMon(taxBillDH, curLabel, locale)}
                    </span>{' '}
                    — {copy.voir.unpaidBannerDesc}
                  </div>
                )}

                <button
                  type="button"
                  disabled={!canPay}
                  onClick={onOpenPaymentModal}
                  className={`w-full py-3 px-5 rounded-full font-bold text-[0.95rem] border flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                    canPay
                      ? 'bg-[#C92A32] text-[#FFF8F8] border-[#7D141B] hover:bg-[#B5222A] shadow-[0_6px_18px_rgba(181,34,42,0.24)] cursor-pointer'
                      : 'bg-[#EAD3D5] text-[#8E5B60] border-[#D5B2B5] cursor-not-allowed'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>
                    {isPremiumUnlocked
                      ? copy.voir.payNewBtn(formatMon(taxBillDH, curLabel, locale))
                      : copy.voir.payNowBtn(formatMon(taxBillDH, curLabel, locale))}
                  </span>
                </button>
              </div>
            </div>

            {/* Right card: Observatoire territorial — Fès-Meknès */}
            <div className="lg:col-span-7 bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="font-pacte-display font-extrabold text-[1.25rem] text-[#2A0B0E]">
                    {copy.voir.obsTitle}
                  </h3>
                  <span className="text-xs font-semibold text-[#B5222A]">
                    {copy.voir.obsFocus(localizedCity)}
                  </span>
                </div>
                <p className="text-[0.85rem] text-[#6B363B] mb-4">{copy.voir.obsSub}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
                  <div className="p-4 rounded-xl bg-[#F7ECEC] border border-[#2A0B0E]/15">
                    <div className="text-xs font-semibold text-[#6B363B]">
                      {copy.voir.obsRevTitle}
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-2.5">
                      <div>
                        <div className="text-xs text-[#6B363B]">IS</div>
                        <div className="font-pacte-display text-lg font-extrabold text-[#C92A32] tabular-nums">
                          {fesMeknesRegion.recettesMdDH.is}
                          {unitSuffix}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B363B]">TVA</div>
                        <div className="font-pacte-display text-lg font-extrabold text-[#9E1C24] tabular-nums">
                          {fesMeknesRegion.recettesMdDH.tva}
                          {unitSuffix}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B363B]">IR</div>
                        <div className="font-pacte-display text-lg font-extrabold text-[#2A0B0E] tabular-nums">
                          {fesMeknesRegion.recettesMdDH.ir}
                          {unitSuffix}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F7ECEC] border border-[#2A0B0E]/15">
                    <div className="text-xs font-semibold text-[#6B363B]">
                      {copy.voir.obsExpTitle}
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2.5">
                      <div>
                        <div className="text-xs text-[#6B363B]">{copy.voir.obsInvest}</div>
                        <div className="font-pacte-display text-lg font-extrabold text-[#B5222A] tabular-nums">
                          {fesMeknesRegion.depensesMdDH.investissement}
                          {unitSuffix} {curLabel}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B363B]">{copy.voir.obsFunc}</div>
                        <div className="font-pacte-display text-lg font-extrabold text-[#2A0B0E] tabular-nums">
                          {fesMeknesRegion.depensesMdDH.fonctionnement}
                          {unitSuffix} {curLabel}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative overflow-hidden grid grid-cols-3 gap-3 p-4 rounded-xl text-[#FFF8F8] border border-[#7D141B]">
                  <HalftoneWaveBackground variant="crimson-card" />
                  <div className="relative z-10">
                    <div className="font-pacte-display font-extrabold text-xl text-[#FFF8F8] tabular-nums">
                      1 590
                    </div>
                    <div className="text-xs text-[#FFD9DC]">{copy.voir.obsSchools}</div>
                  </div>
                  <div className="relative z-10">
                    <div className="font-pacte-display font-extrabold text-xl text-[#FFF8F8] tabular-nums">
                      3 200
                    </div>
                    <div className="text-xs text-[#FFD9DC]">{copy.voir.obsBeds}</div>
                  </div>
                  <div className="relative z-10">
                    <div className="font-pacte-display font-extrabold text-xl text-[#FFF8F8] tabular-nums">
                      {roadValue}
                    </div>
                    <div className="text-xs text-[#FFD9DC]">{copy.voir.obsRoads}</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#2A0B0E]/15 text-xs text-[#6B363B]">
                {copy.voir.obsSource}
              </div>
            </div>
          </div>

          {/* 2. Appels d'Offres publics — Fès-Meknès */}
          <div className="mt-10 pt-8 border-t border-[#2A0B0E]/18">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
              <div>
                <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E]">
                  {copy.voir.tendersTitle}
                </h3>
                <p className="text-[#6B363B] text-[0.95rem]">{copy.voir.tendersSub}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B5222A]">
                <MapPin className="w-3.5 h-3.5" />
                {copy.voir.tendersCountBadge(orderedTenders.length)}
              </span>
            </div>

            {!isPremiumUnlocked ? (
              <div className="relative overflow-hidden text-[#FFF8F8] rounded-xl p-5 mb-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#7D141B]">
                <HalftoneWaveBackground variant="crimson-card" />
                <div className="relative z-10 flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-[#FFD9DC] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-pacte-display font-bold text-base text-[#FFF8F8]">
                      {copy.voir.lockTitle}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#FFF0F0]/90 mt-1">{copy.voir.lockDesc}</p>
                  </div>
                </div>
                <div className="relative z-10 flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    disabled={!canPay}
                    onClick={onOpenPaymentModal}
                    className="px-4 py-2 rounded-full bg-[#FFF8F8] text-[#2A0B0E] border border-[#FFF8F8] font-bold text-xs sm:text-sm hover:bg-[#F7ECEC] active:scale-[0.98] disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    {copy.voir.payBtnShort}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPage('agir')}
                    className="px-4 py-2 rounded-full bg-[#2A0B0E]/45 text-[#FFF8F8] border border-[#FFF8F8]/35 font-semibold text-xs sm:text-sm hover:bg-[#2A0B0E]/65 cursor-pointer whitespace-nowrap"
                  >
                    {copy.voir.declareBtnShort}
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden text-[#FFF8F8] rounded-xl px-5 py-3.5 mb-5 flex flex-wrap items-center justify-between gap-3 border border-[#7D141B]">
                <HalftoneWaveBackground variant="crimson-card" />
                <div className="relative z-10 flex items-center gap-2.5 text-sm">
                  <Award className="w-5 h-5 text-[#FFD9DC] shrink-0" />
                  <span>
                    <b>{copy.voir.prioritySummaryPrefix}</b>{' '}
                    {orderedTenders
                      .map((t, i) => `#${i + 1} ${data.tenders[t.id]?.sectorTitle ?? t.sectorTitle}`)
                      .join(arrowJoin)}
                  </span>
                </div>
                <span className="relative z-10 text-xs font-bold text-[#FFD9DC] tabular-nums">
                  {copy.voir.votesCountLabel(Object.keys(userVotes).length, orderedTenders.length)}
                </span>
              </div>
            )}

            {/* Tender Cards */}
            <div className="space-y-6">
              {orderedTenders.map((tender, tenderIdx) => {
                const { ranked, totalVotes } = getRankedBids(tender);
                const userVotedBidId = userVotes[tender.id];
                const showCandidateGuide = openCandidateTenderId === tender.id;
                const isFirstPriority = tenderIdx === 0;
                const tCopy = data.tenders[tender.id];
                const tTitle = tCopy?.title ?? tender.title;
                const tRegion = tCopy?.region ?? tender.region;
                const tSector = tCopy?.sectorTitle ?? tender.sectorTitle;
                const tDeadline = tCopy?.deadlineDate ?? tender.deadlineDate;
                const tSummary = tCopy?.summary ?? tender.summary;

                return (
                  <article
                    key={tender.id}
                    className={`bg-[#FFF8F8] rounded-xl overflow-hidden border transition-colors ${
                      isFirstPriority
                        ? 'border-[#C92A32] shadow-[0_0_0_1px_rgba(201,42,50,0.22)]'
                        : 'border-[#2A0B0E]/18'
                    }`}
                  >
                    {/* Priority Rank Control Bar */}
                    <div
                      className={`px-5 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
                        isFirstPriority
                          ? 'bg-[#FBEAEC] border-[#C92A32]/30'
                          : 'bg-[#F7ECEC] border-[#2A0B0E]/15'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold tabular-nums border ${
                            isFirstPriority
                              ? 'bg-[#C92A32] text-[#FFF8F8] border-[#7D141B]'
                              : 'bg-[#FFF8F8] text-[#2A0B0E] border-[#2A0B0E]/20'
                          }`}
                        >
                          {copy.voir.priorityBadge(tenderIdx + 1, isFirstPriority)}
                        </span>
                        <span className="text-xs text-[#6B363B]">
                          {tSector} · {tRegion}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {!isFirstPriority && (
                          <button
                            type="button"
                            onClick={() => onMoveTenderPriority(tender.id, 'first')}
                            className="px-3 py-1 rounded-full bg-[#C92A32] text-[#FFF8F8] border border-[#7D141B] text-xs font-bold hover:bg-[#B5222A] active:scale-[0.98] transition-all cursor-pointer"
                          >
                            {isPremiumUnlocked
                              ? copy.voir.moveFirstUnlocked
                              : copy.voir.moveFirstLocked}
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={tenderIdx === 0}
                          onClick={() => onMoveTenderPriority(tender.id, 'up')}
                          aria-label={`Up ${tTitle}`}
                          className="p-1.5 rounded-full bg-[#FFF8F8] border border-[#2A0B0E]/20 text-[#2A0B0E] hover:border-[#C92A32] hover:text-[#B5222A] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={tenderIdx === orderedTenders.length - 1}
                          onClick={() => onMoveTenderPriority(tender.id, 'down')}
                          aria-label={`Down ${tTitle}`}
                          className="p-1.5 rounded-full bg-[#FFF8F8] border border-[#2A0B0E]/20 text-[#2A0B0E] hover:border-[#C92A32] hover:text-[#B5222A] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Tender Header & Image */}
                    <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#2A0B0E]/15">
                      <div className="md:col-span-4 relative min-h-[190px] bg-[#4A0A10] overflow-hidden">
                        {!failedImages[tender.id] ? (
                          <img
                            src={tender.imageUrl}
                            alt={tTitle}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [tender.id]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-5 text-[#FFF8F8] text-center">
                            <Building2 className="w-9 h-9 text-[#FFD9DC] mb-2" />
                            <span className="font-bold text-sm">{tTitle}</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2A0B0E]/85 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3.5 right-3.5 text-[#FFF8F8] flex items-center justify-between text-xs">
                          <span className="font-mono font-semibold">{tender.code}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#FFD9DC]" />
                            {tRegion}
                          </span>
                        </div>
                      </div>

                      <div className="md:col-span-8 p-5 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B363B] mb-1">
                            <span>{copy.voir.deadlineLabel(tDeadline)}</span>
                            <span className="font-bold text-[#18794E]">{copy.voir.openTenderTag}</span>
                          </div>
                          <h4 className="font-pacte-display font-extrabold text-xl text-[#2A0B0E]">
                            {tTitle}
                          </h4>
                          <p className="text-sm text-[#6B363B] mt-1.5">{tSummary}</p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2A0B0E]/12 text-xs">
                          <div className="flex flex-wrap items-center gap-4 tabular-nums">
                            <span>
                              {copy.voir.budgetLabel}{' '}
                              <b className="text-[#2A0B0E]">
                                {formatMon(tender.budgetDH, curLabel, locale)}
                              </b>
                            </span>
                            <span>
                              {copy.voir.citizenVotesLabel}{' '}
                              <b className="text-[#B5222A]">{totalVotes}</b>
                            </span>
                            <span>
                              {copy.voir.leaderLabel}{' '}
                              <b className="text-[#C92A32]">{ranked[0].bid.companyName}</b>
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenCandidateTenderId(showCandidateGuide ? null : tender.id)
                              }
                              className="px-3.5 py-1.5 rounded-full bg-[#FFF8F8] text-[#2A0B0E] border border-[#2A0B0E]/20 font-semibold hover:border-[#C92A32] cursor-pointer"
                            >
                              {copy.voir.applySmeBtn}
                            </button>
                            <a
                              href="https://www.marchespublics.gov.ma"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#4A0A10] text-[#FFF8F8] border border-[#2A0B0E] font-semibold hover:bg-[#7D141B]"
                            >
                              <span>marchespublics.gov.ma</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>

                        {showCandidateGuide && (
                          <div className="p-3 rounded-lg bg-[#F7ECEC] border border-[#2A0B0E]/15 text-xs text-[#2A0B0E] space-y-1">
                            <b>{copy.voir.applyGuideTitle(tender.code)}</b>
                            <p className="text-[#6B363B]">{copy.voir.applyGuideBody}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Competing Bids */}
                    <div className="p-5 space-y-3">
                      {ranked.map(({ bid, votes, voteSharePct, citizenBonusPts, totalScore, rank }) => {
                        const isVoted = userVotedBidId === bid.id;
                        const isExpanded = !!expandedBidIds[bid.id];
                        const bCopy = data.bids[bid.id];
                        const bType = bCopy?.enterpriseType ?? bid.enterpriseType;
                        const bCity = bCopy?.city ?? bid.city;
                        const bCerts = bCopy?.certifications ?? bid.certifications;
                        const bSummary = bCopy?.summary ?? bid.summary;

                        return (
                          <div
                            key={bid.id}
                            className={`rounded-xl border p-4 ${
                              isVoted
                                ? 'bg-[#FBEAEC] border-[#C92A32] ring-1 ring-[#C92A32]/25'
                                : rank === 1
                                ? 'bg-[#FFFDF9] border-[#B5222A]/55'
                                : 'bg-[#FFF8F8] border-[#2A0B0E]/15'
                            }`}
                          >
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                              <div className="md:col-span-4">
                                <div className="flex items-center gap-1.5 text-xs">
                                  <span className="font-bold text-[#B5222A] tabular-nums">
                                    #{rank} {rank === 1 ? copy.voir.rankHead : copy.voir.rankOther}
                                  </span>
                                  {rank === 1 && <Trophy className="w-3.5 h-3.5 text-[#C92A32]" />}
                                  <span className="text-[#6B363B]">· {bType}</span>
                                </div>
                                <div className="font-pacte-display font-bold text-base text-[#2A0B0E] mt-0.5">
                                  {bid.companyName}
                                </div>
                                <div className="text-xs text-[#6B363B] tabular-nums">
                                  {bCity} · {copy.voir.offerLabel}{' '}
                                  {formatMon(bid.bidPriceDH, curLabel, locale)}
                                </div>
                              </div>

                              <div className="md:col-span-5 space-y-1.5">
                                <div className="flex items-baseline justify-between text-xs tabular-nums">
                                  <span className="text-[#6B363B]">
                                    {copy.voir.scoreBreakdown(
                                      bid.technicalPriceScore,
                                      citizenBonusPts.toFixed(2)
                                    )}
                                  </span>
                                  <b className="text-sm text-[#2A0B0E]">{totalScore.toFixed(2)}/100</b>
                                </div>
                                <div className="h-2.5 w-full bg-[#EAD3D5] rounded-full overflow-hidden flex">
                                  <div
                                    className="h-full bg-[#7D141B]"
                                    style={{ width: `${bid.technicalPriceScore}%` }}
                                  />
                                  <div
                                    className="h-full bg-[#E0535B]"
                                    style={{ width: `${citizenBonusPts}%` }}
                                  />
                                </div>
                                <div className="flex items-center justify-between text-xs text-[#6B363B]">
                                  <span className="tabular-nums">
                                    {copy.voir.votesShare(votes, voteSharePct.toFixed(1))}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setExpandedBidIds((prev) => ({
                                        ...prev,
                                        [bid.id]: !prev[bid.id],
                                      }))
                                    }
                                    className="inline-flex items-center gap-1 font-semibold text-[#B5222A] hover:underline cursor-pointer"
                                  >
                                    <span>
                                      {isExpanded ? copy.voir.hideDetails : copy.voir.showDetails}
                                    </span>
                                    {isExpanded ? (
                                      <ChevronUp className="w-3.5 h-3.5" />
                                    ) : (
                                      <ChevronDown className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>
                              </div>

                              <div className="md:col-span-3 flex md:justify-end">
                                {!isPremiumUnlocked ? (
                                  <button
                                    type="button"
                                    onClick={onOpenPaymentModal}
                                    className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#F7ECEC] text-[#2A0B0E] border border-[#2A0B0E]/20 hover:border-[#C92A32] hover:text-[#B5222A] text-xs font-semibold cursor-pointer"
                                  >
                                    <Lock className="w-3.5 h-3.5" />
                                    <span>{copy.voir.payToVoteBtn}</span>
                                  </button>
                                ) : isVoted ? (
                                  <button
                                    type="button"
                                    disabled
                                    className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#4A0A10] text-[#FFF8F8] border border-[#2A0B0E] text-xs font-bold"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    <span>{copy.voir.voteRecordedBtn}</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => onCastVote(tender.id, bid.id)}
                                    className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#C92A32] text-[#FFF8F8] border border-[#7D141B] hover:bg-[#B5222A] active:scale-[0.98] transition-all text-xs font-bold cursor-pointer"
                                  >
                                    <Vote className="w-3.5 h-3.5" />
                                    <span>
                                      {userVotedBidId
                                        ? copy.voir.switchVoteBtn
                                        : copy.voir.castVoteBtn}
                                    </span>
                                  </button>
                                )}
                              </div>
                            </div>

                            {isExpanded && (
                              <div className="mt-3 pt-3 border-t border-[#2A0B0E]/15 text-xs text-[#6B363B] space-y-2">
                                <p className="text-[#2A0B0E]">{bSummary}</p>
                                <div className="flex flex-wrap gap-4 tabular-nums">
                                  <span>
                                    {copy.voir.delayLabel}{' '}
                                    <b className="text-[#2A0B0E]">
                                      {bid.deliveryMonths} {copy.voir.monthsUnit}
                                    </b>
                                  </span>
                                  <span>
                                    {copy.voir.ecoLabel}{' '}
                                    <b className="text-[#18794E]">{bid.ecoRating}</b>
                                  </span>
                                  <span>
                                    {copy.voir.jobsLabel}{' '}
                                    <b className="text-[#2A0B0E]">{bid.localJobsCreated}</b>
                                  </span>
                                  <span>
                                    {copy.voir.certLabel} {bCerts}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* 3. Impact national 2025 */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-2">
            {copy.voir.nationalImpactTitle}
          </h3>
          <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5">
            <div className="text-[0.78rem] text-[#6B363B]">{copy.voir.nationalImpactQ}</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
              <div>
                <div className="font-pacte-display font-extrabold text-[2.1rem] text-[#C92A32] leading-none tabular-nums">
                  12 400
                </div>
                <div className="text-[0.9rem] mt-1 text-[#2A0B0E]">{copy.voir.nationalImpactSchools}</div>
              </div>
              <div>
                <div className="font-pacte-display font-extrabold text-[2.1rem] text-[#B5222A] leading-none tabular-nums">
                  27 000
                </div>
                <div className="text-[0.9rem] mt-1 text-[#2A0B0E]">{copy.voir.nationalImpactBeds}</div>
              </div>
              <div>
                <div className="font-pacte-display font-extrabold text-[2.1rem] text-[#7D141B] leading-none tabular-nums">
                  {nationalRoadValue}
                </div>
                <div className="text-[0.9rem] mt-1 text-[#2A0B0E]">{copy.voir.nationalImpactRoads}</div>
              </div>
            </div>
            <div className="text-[0.78rem] text-[#6B363B] mt-3">{copy.voir.nationalImpactSrc}</div>
          </div>

          {/* 4. Tableau de bord */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-1.5">
            {copy.voir.dashboardTitle}
          </h3>
          <p className="text-[#6B363B] text-[0.95rem] mb-4">{copy.voir.dashboardSub}</p>
          <PacteIndicatorsList />

          {isPremiumUnlocked && (
            <div className="mt-6 bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm text-[#2A0B0E]">
                <FileText className="w-4 h-4 text-[#C92A32]" />
                <span>{copy.voir.receiptsBannerText}</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectPage('profil')}
                className="px-4 py-2 rounded-full bg-[#C92A32] text-[#FFF8F8] border border-[#7D141B] text-xs font-bold hover:bg-[#B5222A] active:scale-[0.98] transition-all cursor-pointer"
              >
                {copy.voir.openReceiptsBtn}
              </button>
            </div>
          )}

          <PacteOtherDoors skip="voir" onSelectPage={onSelectPage} />
        </div>
      </div>
    </main>
  );
};
