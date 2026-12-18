import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { calculateTaxFromName } from '../utils/taxCalculator';
import { HalftoneWaveBackground } from './HalftoneWaveBackground';

export interface LoginSuccessPayload {
  username: string;
  totalTaxDue: number;
  token: string;
}

interface LoginPageProps {
  onLoginSuccess: (payload: LoginSuccessPayload) => void;
}

const CAPTCHA_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const CAPTCHA_LENGTH = 5;

function generateCaptchaCode(): string {
  let code = '';
  for (let i = 0; i < CAPTCHA_LENGTH; i += 1) {
    const idx = Math.floor(Math.random() * CAPTCHA_ALPHABET.length);
    code += CAPTCHA_ALPHABET[idx];
  }
  return code;
}

function drawCaptchaCanvas(canvas: HTMLCanvasElement, code: string): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;

  ctx.fillStyle = '#FFF8F8';
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 28; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(181, 34, 42, 0.2)' : 'rgba(42, 11, 14, 0.16)';
    ctx.beginPath();
    ctx.arc(Math.random() * width, Math.random() * height, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(201, 42, 50, 0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(4, height * (0.3 + Math.random() * 0.4));
  ctx.bezierCurveTo(
    width * 0.33,
    height * Math.random(),
    width * 0.66,
    height * Math.random(),
    width - 4,
    height * (0.3 + Math.random() * 0.4)
  );
  ctx.stroke();

  const charSlot = (width - 18) / code.length;
  for (let i = 0; i < code.length; i += 1) {
    const ch = code[i];
    const x = 11 + i * charSlot + charSlot * 0.42;
    const y = height / 2 + (Math.random() * 6 - 3);
    const angle = (Math.random() - 0.5) * 0.42;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.font = 'bold 21px "IBM Plex Mono", "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = i % 2 === 0 ? '#2A0B0E' : '#B5222A';
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }

  ctx.strokeStyle = '#2A0B0E';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  const yStart = height * (0.42 + Math.random() * 0.18);
  const yEnd = height * (0.42 + Math.random() * 0.18);
  ctx.moveTo(6, yStart);
  ctx.lineTo(width - 6, yEnd);
  ctx.stroke();
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [totalTaxDue, setTotalTaxDue] = useState<number>(0);
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState<string>(() => generateCaptchaCode());
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const latestCalcRequestId = useRef(0);

  const renderCanvas = useCallback((code: string) => {
    if (canvasRef.current) {
      drawCaptchaCanvas(canvasRef.current, code);
    }
  }, []);

  useEffect(() => {
    renderCanvas(captchaCode);
  }, [captchaCode, renderCanvas]);

  const requestServerTaxCalculation = useCallback(async (nameValue: string) => {
    const reqId = ++latestCalcRequestId.current;
    const localTax = Math.max(0, Math.round(calculateTaxFromName(nameValue)));
    setTotalTaxDue(localTax);

    try {
      const response = await fetch('/api/calculate-tax', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameValue }),
      });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/json')) return;
      const data = (await response.json()) as { totalTaxDue?: unknown };
      if (reqId !== latestCalcRequestId.current) return;
      if (typeof data.totalTaxDue === 'number' && Number.isFinite(data.totalTaxDue)) {
        setTotalTaxDue(Math.max(0, Math.round(data.totalTaxDue)));
      }
    } catch {
      // Static hosting (e.g. GitHub Pages) uses local deterministic calculation
    }
  }, []);

  const handleRefreshCaptcha = () => {
    const nextCode = generateCaptchaCode();
    setCaptchaCode(nextCode);
    setCaptchaInput('');
    setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedUser = username.trim();
    const trimmedCaptcha = captchaInput.trim().toUpperCase();

    if (!trimmedUser || !password) {
      setErrorMessage(
        'Veuillez saisir votre identifiant et votre identifiant fiscal / الرجاء إدخال اسم المستخدم والمعرّف الضريبي'
      );
      return;
    }

    if (!trimmedCaptcha || trimmedCaptcha !== captchaCode) {
      setErrorMessage('Le code captcha saisi est incorrect');
      const nextCode = generateCaptchaCode();
      setCaptchaCode(nextCode);
      setCaptchaInput('');
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    const completeStaticLogin = () => {
      const computedTax = Math.max(0, Math.round(calculateTaxFromName(trimmedUser)));
      const staticToken = `static-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      setTotalTaxDue(computedTax);
      onLoginSuccess({
        username: trimmedUser,
        totalTaxDue: computedTax,
        token: staticToken,
      });
    };

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: trimmedUser,
          password,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        completeStaticLogin();
        return;
      }

      const data = (await response.json()) as {
        ok?: boolean;
        token?: string;
        username?: string;
        totalTaxDue?: number;
        error?: string;
      };

      if (!response.ok || !data.ok || typeof data.token !== 'string') {
        setErrorMessage(
          data.error ||
            'Veuillez saisir votre identifiant et votre identifiant fiscal / الرجاء إدخال اسم المستخدم والمعرّف الضريبي'
        );
        return;
      }

      const serverTaxDue =
        typeof data.totalTaxDue === 'number' && Number.isFinite(data.totalTaxDue)
          ? Math.max(0, Math.round(data.totalTaxDue))
          : 0;

      setTotalTaxDue(serverTaxDue);
      onLoginSuccess({
        username: data.username || trimmedUser,
        totalTaxDue: serverTaxDue,
        token: data.token,
      });
    } catch {
      completeStaticLogin();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      dir="ltr"
      className="relative min-h-screen w-full bg-[#F7ECEC] flex flex-col items-center justify-center px-4 py-8 sm:px-6 text-[#2A0B0E]"
    >
      <HalftoneWaveBackground variant="canvas" />

      <div className="relative z-10 w-full max-w-[440px] bg-[#FFF8F8] rounded-2xl shadow-[0_18px_46px_rgba(42,11,14,0.14)] border border-[#2A0B0E]/20 px-6 py-8 sm:px-9 sm:py-9">
        {/* 1. Header & Logo */}
        <header className="flex flex-col items-center text-center">
          <span className="w-14 h-14 mb-3.5 shrink-0 rounded-xl bg-gradient-to-br from-[#4A0A10] via-[#9E1C24] to-[#C92A32] p-1.5 shadow-[0_6px_16px_rgba(181,34,42,0.3)] border border-[#FFF8F8]/40 flex items-center justify-center">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/Code_Generated_Image__3__59e44276.png`}
              alt="Logo"
              className="w-full h-full object-contain drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
            />
          </span>

          <h1 className="font-pacte-display text-[19px] sm:text-[21px] font-bold leading-snug text-[#B5222A] tracking-tight">
            <span className="block">Simpl-Enregistrement et Timbre</span>
            <span
              className="block mt-1 text-[20px] sm:text-[22px] font-semibold"
              style={{ fontFamily: '"IBM Plex Sans Arabic", sans-serif' }}
              dir="rtl"
              lang="ar"
            >
              واجبات التسجيل و التمبر
            </span>
          </h1>

          <hr className="w-full border-0 border-t border-[#E6CCCE] mt-5 mb-5" />
        </header>

        {/* 2. Welcome & Instructions */}
        <div className="text-center space-y-2 mb-6">
          <p className="text-[14px] sm:text-[15px] font-semibold text-[#2A0B0E] leading-relaxed">
            <span>Bienvenue sur votre espace adhérent</span>
            <span className="mx-1.5 text-[#9B6B6F]">/</span>
            <span style={{ fontFamily: '"IBM Plex Sans Arabic", sans-serif' }} lang="ar">
              مرحبا بكم في فضاء المنخرطين
            </span>
          </p>

          <p className="text-[12.5px] sm:text-[13px] text-[#6B363B] leading-relaxed">
            <span>Veuillez saisir votre identifiant et votre identifiant fiscal :</span>
            <span className="mx-1.5 text-[#9B6B6F]">/</span>
            <span style={{ fontFamily: '"IBM Plex Sans Arabic", sans-serif' }} lang="ar">
              الرجاء إدخال اسم المستخدم والمعرّف الضريبي الخاص بك
            </span>
          </p>

          {errorMessage && (
            <div
              role="alert"
              aria-live="polite"
              className="pt-1.5 text-[13px] font-semibold text-[#B5222A]"
            >
              {errorMessage}
            </div>
          )}
        </div>

        {/* 3. Form Inputs (Minimalist Underline Style) */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <input
              id="login-username"
              name="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              onBlur={() => {
                void requestServerTaxCalculation(username);
              }}
              placeholder="Nom d'utilisateur / إسم المستخدم"
              aria-label="Nom d'utilisateur / إسم المستخدم"
              className="w-full bg-transparent border-0 border-b border-[#D5B2B5] rounded-none px-0.5 py-2.5 text-[14px] text-[#2A0B0E] placeholder:text-[#8E5B60] focus:outline-none focus:border-[#C92A32] transition-colors"
            />
          </div>

          <div>
            <input
              id="login-password"
              name="password"
              type="text"
              autoComplete="off"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="Identifiant fiscal / المعرّف الضريبي"
              aria-label="Identifiant fiscal / المعرّف الضريبي"
              className="w-full bg-transparent border-0 border-b border-[#D5B2B5] rounded-none px-0.5 py-2.5 text-[14px] text-[#2A0B0E] placeholder:text-[#8E5B60] focus:outline-none focus:border-[#C92A32] transition-colors"
            />
          </div>

          {/* Read-only Total Tax Due (DH) field computed server-side */}
          <div>
            <label
              htmlFor="login-total-tax-due"
              className="block text-[12px] font-medium text-[#6B363B] mb-0.5"
            >
              Total Tax Due (DH)
            </label>
            <input
              id="login-total-tax-due"
              name="totalTaxDue"
              type="text"
              readOnly
              aria-readonly="true"
              value={`${totalTaxDue} DH`}
              className="w-full bg-transparent border-0 border-b border-[#D5B2B5] rounded-none px-0.5 py-2 text-[14px] font-semibold text-[#2A0B0E] tabular-nums cursor-default focus:outline-none"
            />
          </div>

          {/* 4. Captcha Section: Two-column row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end pt-1">
            <div className="flex items-center gap-2">
              <div className="bg-[#FFF8F8] border border-[#2A0B0E] inline-flex items-center justify-center shrink-0">
                <canvas
                  ref={canvasRef}
                  width={136}
                  height={40}
                  aria-label="Code captcha"
                  className="block"
                />
              </div>
              <button
                type="button"
                onClick={handleRefreshCaptcha}
                aria-label="Actualiser le code captcha"
                title="Actualiser le captcha"
                className="p-2 rounded-full text-[#6B363B] hover:text-[#C92A32] hover:bg-[#F7ECEC] border border-transparent hover:border-[#C92A32]/30 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C92A32]"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            <div>
              <input
                id="login-captcha"
                name="captcha"
                type="text"
                autoComplete="off"
                maxLength={5}
                value={captchaInput}
                onChange={(e) => {
                  setCaptchaInput(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Captcha"
                aria-label="Captcha"
                className="w-full bg-transparent border-0 border-b border-[#D5B2B5] rounded-none px-0.5 py-2.5 text-[14px] text-[#2A0B0E] placeholder:text-[#8E5B60] tracking-widest uppercase focus:outline-none focus:border-[#C92A32] transition-colors"
              />
            </div>
          </div>

          {/* 5. Submit Button & Footer */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#C92A32] hover:bg-[#B5222A] active:scale-[0.98] disabled:opacity-70 text-[#FFF8F8] border border-[#7D141B] font-semibold text-[14px] tracking-wide py-2.5 px-5 rounded-full shadow-[0_6px_18px_rgba(181,34,42,0.28)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C92A32]"
            >
              LOGIN / الدخول
            </button>
          </div>
        </form>

        <footer className="mt-7 pt-2 text-center">
          <p className="text-[12px] text-[#8E5B60]">Version 19.1.2</p>
        </footer>
      </div>
    </div>
  );
};
