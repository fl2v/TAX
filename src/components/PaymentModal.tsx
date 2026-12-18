import React, { useEffect, useState } from 'react';
import {
  Award,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  Download,
  FileDown,
  Lock,
  Printer,
  Smartphone,
  Vote,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  AllocationItem,
  CitizenProfile,
  PaymentMethod,
  TaxCategory,
  TaxReceipt,
} from '../types/daribati';
import { CIVIC_RANK_UI, CivicRankEvaluation } from '../utils/civicRank';
import { downloadReceiptFile, downloadReceiptPdf } from '../utils/receiptExport';
import { DarkBlueNoiseBackdrop } from './DarkBlueNoiseBackdrop';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  taxBillDH: number;
  taxCategory: TaxCategory;
  allocationItems: AllocationItem[];
  citizenProfile: CitizenProfile;
  onConfirmPayment: (method: PaymentMethod, paymentRef: string) => TaxReceipt;
  onGoToTenders: () => void;
  onReceiptPdfDownloaded?: (filename: string) => void;
  civicRank?: CivicRankEvaluation;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  taxBillDH,
  taxCategory,
  allocationItems,
  citizenProfile,
  onConfirmPayment,
  onGoToTenders,
  onReceiptPdfDownloaded,
  civicRank,
}) => {
  const {
    t,
    locale,
    formatMoney,
    getTaxCategoryLabel,
    getPaymentMethodLabel,
    getSectorCopy,
    getSubSectorCopy,
  } = useLanguage();

  const [method, setMethod] = useState<PaymentMethod>('cmi_card');
  const [cardNumber, setCardNumber] = useState('4532  8910  4421  7709');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('418');
  const [fatouratiPhone, setFatouratiPhone] = useState('+212 6 61 48 29 10');
  const [fatouratiCode, setFatouratiCode] = useState('MTC-849201');
  const [bankRef, setBankRef] = useState('VIR-TGR-2026-8841');
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [issuedReceipt, setIssuedReceipt] = useState<TaxReceipt | null>(null);
  const [pdfSaved, setPdfSaved] = useState(false);

  const dateLocale = locale === 'fr' ? 'fr-FR' : locale === 'ar' ? 'ar-MA' : 'en-GB';

  useEffect(() => {
    if (isOpen) {
      setStep('form');
      setIssuedReceipt(null);
      setPdfSaved(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!pdfSaved) return;
    const timer = window.setTimeout(() => setPdfSaved(false), 2400);
    return () => window.clearTimeout(timer);
  }, [pdfSaved]);

  const handleDownloadPdf = (receipt: TaxReceipt) => {
    const result = downloadReceiptPdf(receipt, locale);
    setPdfSaved(true);
    onReceiptPdfDownloaded?.(result.filename);
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');

    const reference =
      method === 'cmi_card'
        ? `CMI-****${cardNumber.replace(/\s+/g, '').slice(-4) || '7709'}`
        : method === 'fatourati'
        ? fatouratiCode || 'MTC-849201'
        : bankRef || 'VIR-TGR-2026-8841';

    window.setTimeout(() => {
      const receipt = onConfirmPayment(method, reference);
      setIssuedReceipt(receipt);
      setStep('success');
    }, 1050);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A0B0E]/74 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
    >
      <div className="bg-[#FFF8F8] rounded-2xl border border-[#2A0B0E]/20 shadow-[0_24px_60px_rgba(42,11,14,0.38)] w-full max-w-2xl my-auto overflow-hidden">
        {/* Header Bar with Halftone Wave Crimson Backdrop */}
        <div className="relative overflow-hidden px-6 py-4 text-[#FFF8F8] flex items-center justify-between gap-4">
          <DarkBlueNoiseBackdrop variant="dark-card" />
          <div className="relative z-10 flex items-center gap-2.5">
            {step === 'success' ? (
              <Award className="w-5 h-5 text-[#F4DF8F] shrink-0" />
            ) : (
              <Lock className="w-4 h-4 text-[#FFD9DC] shrink-0" />
            )}
            <h2 id="payment-modal-title" className="font-display text-base font-bold text-[#FFF8F8]">
              {step === 'success' ? t.checkoutConfirmedTitle : t.checkoutTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="relative z-10 p-1.5 rounded-full text-[#FFF8F8]/85 hover:text-[#FFF8F8] hover:bg-[#FFF8F8]/15 transition-colors cursor-pointer"
            aria-label={t.closeCheckoutAria}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 1: Payment Form */}
        {step === 'form' && (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Summary Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#F7ECEC] border border-[#2A0B0E]/15">
              <div>
                <p className="text-xs font-semibold text-[#6B363B]">
                  {getTaxCategoryLabel(taxCategory)}
                </p>
                <p className="text-sm font-bold text-[#2A0B0E] mt-0.5">
                  {citizenProfile.fullName} · {t.cinLabel}{' '}
                  <span dir="ltr">{citizenProfile.cin}</span>
                </p>
                <p className="text-xs text-[#B5222A] font-medium mt-0.5">
                  {t.allocatedAcrossSubSectors(allocationItems.length)}
                </p>
              </div>
              <div className="sm:text-end shrink-0">
                <p className="text-[11px] font-semibold text-[#6B363B]">
                  {t.totalAmountDueLabel}
                </p>
                <p className="font-mono text-2xl font-bold text-[#2A0B0E] tabular-nums">
                  {formatMoney(taxBillDH)}
                </p>
              </div>
            </div>

            {/* Payment Rail Selector */}
            <div>
              <p className="text-xs font-semibold text-[#6B363B] mb-2.5">
                {t.selectPaymentChannelLabel}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    id: 'cmi_card' as PaymentMethod,
                    label: t.methodCmiLabel,
                    sub: t.methodCmiSub,
                    icon: CreditCard,
                  },
                  {
                    id: 'fatourati' as PaymentMethod,
                    label: t.methodFatouratiLabel,
                    sub: t.methodFatouratiSub,
                    icon: Smartphone,
                  },
                  {
                    id: 'bank_transfer' as PaymentMethod,
                    label: t.methodBankLabel,
                    sub: t.methodBankSub,
                    icon: Building2,
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = method === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMethod(opt.id)}
                      className={`p-3 rounded-xl border text-start transition-all cursor-pointer ${
                        active
                          ? 'bg-[#FDEEEF] border-[#C92A32] ring-1 ring-[#C92A32]'
                          : 'bg-[#FFF8F8] border-[#2A0B0E]/18 hover:border-[#C92A32]/50'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 mb-1.5 ${
                          active ? 'text-[#C92A32]' : 'text-[#6B363B]'
                        }`}
                      />
                      <p className="text-xs font-bold text-[#2A0B0E]">{opt.label}</p>
                      <p className="text-[11px] text-[#6B363B] mt-0.5">{opt.sub}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Conditional Payment Rail Fields */}
            {method === 'cmi_card' && (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                <div className="sm:col-span-12">
                  <label className="block text-xs font-semibold text-[#6B363B] mb-1">
                    {t.cardNumberLabel}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#F7ECEC]/60 border border-[#2A0B0E]/20 font-mono text-sm text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                  />
                </div>
                <div className="sm:col-span-6">
                  <label className="block text-xs font-semibold text-[#6B363B] mb-1">
                    {t.expiryDateLabel}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#F7ECEC]/60 border border-[#2A0B0E]/20 font-mono text-sm text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                  />
                </div>
                <div className="sm:col-span-6">
                  <label className="block text-xs font-semibold text-[#6B363B] mb-1">
                    {t.cvvLabel}
                  </label>
                  <input
                    type="password"
                    required
                    dir="ltr"
                    maxLength={4}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#F7ECEC]/60 border border-[#2A0B0E]/20 font-mono text-sm text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                  />
                </div>
              </div>
            )}

            {method === 'fatourati' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#6B363B] mb-1">
                    {t.fatouratiPhoneLabel}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={fatouratiPhone}
                    onChange={(e) => setFatouratiPhone(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#F7ECEC]/60 border border-[#2A0B0E]/20 font-mono text-sm text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B363B] mb-1">
                    {t.fatouratiTokenLabel}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={fatouratiCode}
                    onChange={(e) => setFatouratiCode(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#F7ECEC]/60 border border-[#2A0B0E]/20 font-mono text-sm text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                  />
                </div>
              </div>
            )}

            {method === 'bank_transfer' && (
              <div className="space-y-3 p-4 rounded-xl bg-[#F7ECEC] border border-[#2A0B0E]/15">
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <span className="text-[#6B363B]">{t.beneficiaryLabel}</span>
                  <span className="font-semibold text-[#2A0B0E]">
                    {t.beneficiaryValue}
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <span className="text-[#6B363B]">{t.moroccanRibLabel}</span>
                  <span className="font-mono font-semibold text-[#2A0B0E] tabular-nums" dir="ltr">
                    310 810 1000 02400 70123 01 44
                  </span>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B363B] mb-1">
                    {t.transferRefLabel}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={bankRef}
                    onChange={(e) => setBankRef(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-[#FFF8F8] border border-[#2A0B0E]/20 font-mono text-xs text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                  />
                </div>
              </div>
            )}

            {/* Compact Allocation Preview */}
            <div className="border-t border-[#2A0B0E]/12 pt-4">
              <p className="text-xs font-semibold text-[#6B363B] mb-2">
                {t.immediatelyFundLabel}
              </p>
              <div className="max-h-32 overflow-y-auto space-y-1.5 pe-1">
                {allocationItems.map((item) => {
                  const secCopy = getSectorCopy(
                    item.sectorId,
                    item.sectorTitle,
                    item.sectorTitle
                  );
                  const subCopy = getSubSectorCopy(
                    item.subSectorId,
                    item.subSectorName,
                    ''
                  );
                  return (
                    <div
                      key={item.subSectorId}
                      className="flex items-center justify-between text-xs gap-2"
                    >
                      <span className="text-[#2A0B0E] truncate pe-3">
                        {subCopy.name}{' '}
                        <span className="text-[#6B363B]">· {secCopy.shortTitle}</span>
                      </span>
                      <span className="font-mono font-semibold text-[#B5222A] tabular-nums shrink-0">
                        {formatMoney(item.amountDH)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#2A0B0E] bg-[#FFF8F8] border border-[#2A0B0E]/20 hover:border-[#C92A32] active:scale-[0.98] transition-all cursor-pointer"
              >
                {t.cancelBtn}
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#C92A32] hover:bg-[#B5222A] border border-[#7D141B] text-[#FFF8F8] font-display text-sm font-bold shadow-[0_6px_18px_rgba(181,34,42,0.28)] active:scale-[0.98] transition-all cursor-pointer"
              >
                {t.confirmAndPayBtn(formatMoney(taxBillDH))}
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Processing */}
        {step === 'processing' && (
          <div className="p-12 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full border-4 border-[#F7ECEC] border-t-[#C92A32] animate-spin" />
            <div>
              <h3 className="font-display text-lg font-bold text-[#2A0B0E]">
                {t.verifyingTitle}
              </h3>
              <p className="text-sm text-[#6B363B] mt-1">
                {t.verifyingDesc(formatMoney(taxBillDH))}
              </p>
            </div>
          </div>
        )}

        {/* Step 3: Celebratory Confirmation & Digital Receipt */}
        {step === 'success' && issuedReceipt && (
          <div className="p-6 space-y-6 max-h-[82vh] overflow-y-auto">
            {/* Premium Unlock Celebration Banner */}
            <div className="relative overflow-hidden p-5 rounded-xl text-[#FFF8F8] border border-[#D4AF37]/75">
              <DarkBlueNoiseBackdrop variant="dark-card" />
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6 text-[#F4DF8F]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#F4DF8F]">
                      {t.premiumStatusActiveBadge}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#FFF8F8] mt-0.5">
                      {t.thankYouAllocatedTitle(formatMoney(issuedReceipt.totalAmountDH))}
                    </h3>
                    <p className="text-xs text-[#FFD9DC] mt-1">
                      {t.badgeUnlockedDesc}
                    </p>
                    {civicRank && (
                      <p className="text-xs font-semibold text-[#FFD9DC] mt-2">
                        {CIVIC_RANK_UI[locale].modalRankPrefix}{' '}
                        <span className="text-[#FFF8F8] font-bold">
                          {CIVIC_RANK_UI[locale].tiers[civicRank.currentTier.id].title}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
                <CheckCircle2 className="w-8 h-8 text-[#FFF8F8] shrink-0 hidden sm:block" />
              </div>
            </div>

            {/* Official Digital Tax Receipt Card */}
            <div className="print-only-receipt rounded-xl border border-[#2A0B0E]/18 bg-[#F7ECEC]/65 p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#2A0B0E]/12">
                <div>
                  <p className="text-[11px] font-semibold text-[#B5222A]">
                    {t.officialDigitalReceiptLabel}
                  </p>
                  <p className="font-mono text-sm font-bold text-[#2A0B0E] mt-0.5" dir="ltr">
                    {issuedReceipt.id}
                  </p>
                </div>
                <div className="text-start sm:text-end text-xs text-[#6B363B]">
                  <p>{new Date(issuedReceipt.paidAt).toLocaleString(dateLocale)}</p>
                  <p className="font-mono text-[#2A0B0E] font-medium">
                    {getPaymentMethodLabel(issuedReceipt.paymentMethod)} ·{' '}
                    <span dir="ltr">{issuedReceipt.paymentReference}</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-[#6B363B]">{t.taxpayerLabel}</span>
                  <p className="font-semibold text-[#2A0B0E]">{issuedReceipt.citizenName}</p>
                </div>
                <div>
                  <span className="text-[#6B363B]">{t.cinCityLabel}</span>
                  <p className="font-semibold text-[#2A0B0E]">
                    <span dir="ltr">{issuedReceipt.citizenCIN}</span> · {issuedReceipt.citizenCity}
                  </p>
                </div>
                <div>
                  <span className="text-[#6B363B]">{t.taxCategoryLabel}</span>
                  <p className="font-semibold text-[#2A0B0E]">
                    {getTaxCategoryLabel(issuedReceipt.taxCategory)}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#2A0B0E]/12 pt-3">
                <p className="text-xs font-semibold text-[#6B363B] mb-2">
                  {t.itemizedDistributionLabel}
                </p>
                <div className="space-y-1.5">
                  {issuedReceipt.allocations.map((item) => {
                    const secCopy = getSectorCopy(
                      item.sectorId,
                      item.sectorTitle,
                      item.sectorTitle
                    );
                    const subCopy = getSubSectorCopy(
                      item.subSectorId,
                      item.subSectorName,
                      ''
                    );
                    return (
                      <div
                        key={item.subSectorId}
                        className="flex items-center justify-between text-xs py-1 border-b border-[#2A0B0E]/10 last:border-b-0 gap-2"
                      >
                        <span className="text-[#2A0B0E] font-medium">
                          {subCopy.name}{' '}
                          <span className="text-[#6B363B] font-normal">({secCopy.title})</span>
                        </span>
                        <span className="font-mono font-bold text-[#B5222A] tabular-nums shrink-0">
                          {formatMoney(item.amountDH)}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#2A0B0E]/20 text-sm font-bold text-[#2A0B0E]">
                  <span>{t.totalPaidVerifiedLabel}</span>
                  <span className="font-mono tabular-nums">
                    {formatMoney(issuedReceipt.totalAmountDH)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(issuedReceipt)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#FFF8F8] bg-[#C92A32] hover:bg-[#B5222A] border border-[#7D141B] shadow-[0_4px_12px_rgba(181,34,42,0.22)] active:scale-[0.98] transition-all cursor-pointer"
                >
                  {pdfSaved ? (
                    <Check className="w-3.5 h-3.5 text-[#FFF8F8]" />
                  ) : (
                    <FileDown className="w-3.5 h-3.5" />
                  )}
                  <span>{pdfSaved ? t.pdfDownloadedLabel : t.downloadPdfBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadReceiptFile(issuedReceipt, locale)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#2A0B0E] bg-[#FFF8F8] border border-[#2A0B0E]/20 hover:border-[#C92A32] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {t.downloadTxtBtn}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#2A0B0E] bg-[#FFF8F8] border border-[#2A0B0E]/20 hover:border-[#C92A32] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  {t.printReceiptBtn}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToTenders();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4A0A10] hover:bg-[#7D141B] border border-[#2A0B0E] text-[#FFF8F8] font-display text-sm font-bold shadow-sm active:scale-[0.98] transition-all cursor-pointer"
              >
                <Vote className="w-4 h-4" />
                {t.voteOnTendersNowBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
