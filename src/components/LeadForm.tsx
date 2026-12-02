import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface LeadFormProps {
  onOpenPrivacy: () => void;
  onSuccessComplete?: () => void;
  variant?: 'section' | 'modal';
  requestTitle?: string;
}

function formatBelarusPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';

  let normalized = digits;
  if (normalized.startsWith('80')) {
    normalized = '375' + normalized.slice(2);
  } else if (normalized.startsWith('375')) {
    // keep as is
  } else if (normalized.length <= 9) {
    normalized = '375' + normalized;
  }

  const body = normalized.slice(3, 12);
  let result = '+375';
  if (body.length > 0) result += ` (${body.slice(0, 2)}`;
  if (body.length >= 2) result += ')';
  if (body.length > 2) result += ` ${body.slice(2, 5)}`;
  if (body.length > 5) result += `-${body.slice(5, 7)}`;
  if (body.length > 7) result += `-${body.slice(7, 9)}`;
  return result;
}

export function LeadForm({
  onOpenPrivacy,
  onSuccessComplete,
  variant = 'section',
  requestTitle,
}: LeadFormProps) {
  const [name, setName] = useState('');
  const [locality, setLocality] = useState('');
  const [region, setRegion] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    region?: string;
    agreed?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  const handlePhoneChange = (value: string) => {
    if (value.trim() === '' || value === '+') {
      setPhone('');
      return;
    }
    setPhone(formatBelarusPhone(value));
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; region?: string; agreed?: string } = {};

    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      nextErrors.name = 'Введите ваше имя (минимум 2 символа)';
    }
    if (digits.length !== 12 || !digits.startsWith('375')) {
      nextErrors.phone = 'Укажите корректный номер телефона в формате +375 (XX) XXX-XX-XX';
    }
    if (!region) {
      nextErrors.region = 'Выберите область';
    }
    if (!agreed) {
      nextErrors.agreed = 'Подтвердите согласие с политикой конфиденциальности';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone,
          region,
          locality: locality.trim(),
          requestTitle: requestTitle || 'Бесплатный расчёт',
          formType: variant === 'modal' ? 'Модальное окно' : 'Форма на странице',
          page: window.location.href,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'Не удалось отправить заявку. Попробуйте ещё раз.');
      }
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Ошибка отправки. Попробуйте ещё раз.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setLocality('');
    setRegion('');
    setPhone('');
    setAgreed(true);
    setErrors({});
    setSubmitted(false);
    if (onSuccessComplete) {
      onSuccessComplete();
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-white/15 bg-[#161C28] p-7 text-left text-white"
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-white">Заявка успешно отправлена</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          Спасибо, <span className="font-semibold text-white">{name.trim()}</span>! Инженер
          DD-Company свяжется с вами по номеру{' '}
          <span className="font-semibold tabular-nums text-white">{phone}</span> в ближайшее
          рабочее время для бесплатного расчёта и согласования замера.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="btn-ember inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-2.5 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C05] whitespace-nowrap cursor-pointer"
          >
            {variant === 'modal' ? 'Закрыть окно' : 'Отправить ещё одну заявку'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor={`lead-name-${variant}`}
          className="mb-1.5 block text-sm font-medium text-slate-200"
        >
          Ваше имя
        </label>
        <input
          id={`lead-name-${variant}`}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Например, Александр"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          aria-invalid={Boolean(errors.name)}
          className={`w-full min-h-[48px] rounded-xl bg-white px-4 py-3 text-[15px] text-[#12161F] placeholder:text-slate-400 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#F25C05] ${
            errors.name ? 'border-red-500' : 'border-slate-200'
          }`}
        />
        {errors.name && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`lead-phone-${variant}`}
          className="mb-1.5 block text-sm font-medium text-slate-200"
        >
          Телефон для связи
        </label>
        <input
          id={`lead-phone-${variant}`}
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+375 (29) 000-00-00"
          value={phone}
          onChange={(e) => handlePhoneChange(e.target.value)}
          aria-invalid={Boolean(errors.phone)}
          className={`w-full min-h-[48px] rounded-xl bg-white px-4 py-3 text-[15px] tabular-nums text-[#12161F] placeholder:text-slate-400 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#F25C05] ${
            errors.phone ? 'border-red-500' : 'border-slate-200'
          }`}
        />
        {errors.phone && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.phone}</span>
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`lead-region-${variant}`}
          className="mb-1.5 block text-sm font-medium text-slate-200"
        >
          Область
        </label>
        <select
          id={`lead-region-${variant}`}
          name="region"
          value={region}
          onChange={(e) => {
            setRegion(e.target.value);
            if (errors.region) setErrors((prev) => ({ ...prev, region: undefined }));
          }}
          aria-invalid={Boolean(errors.region)}
          className={`w-full min-h-[48px] rounded-xl bg-white px-4 py-3 text-[15px] text-[#12161F] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#F25C05] ${
            errors.region ? 'border-red-500' : 'border-slate-200'
          }`}
        >
          <option value="">Выберите область</option>
          <option value="Могилёвская область">Могилёвская область</option>
          <option value="Гродненская область">Гродненская область</option>
          <option value="Витебская область">Витебская область</option>
          <option value="Гомельская область">Гомельская область</option>
        </select>
        {errors.region && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.region}</span>
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`lead-locality-${variant}`}
          className="mb-1.5 block text-sm font-medium text-slate-200"
        >
          Населённый пункт <span className="text-slate-400 font-normal">(необязательно)</span>
        </label>
        <input
          id={`lead-locality-${variant}`}
          name="locality"
          type="text"
          placeholder="Город или агрогородок"
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
          className="w-full min-h-[48px] rounded-xl border border-slate-200 bg-white px-4 py-3 text-[15px] text-[#12161F] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#F25C05]"
        />
      </div>

      <div className="pt-1">
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (errors.agreed) setErrors((prev) => ({ ...prev, agreed: undefined }));
            }}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#F25C05] cursor-pointer shrink-0"
          />
          <span className="text-xs leading-relaxed text-slate-300">
            Я даю согласие на обработку персональных данных и принимаю условия{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="font-medium text-[#FF8A4C] underline underline-offset-2 hover:text-white transition-colors cursor-pointer"
            >
              политики конфиденциальности
            </button>
            .
          </span>
        </label>
        {errors.agreed && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.agreed}</span>
          </p>
        )}
      </div>

      {submitError && (
        <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-300">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-ember mt-2 flex w-full min-h-[52px] items-center justify-center rounded-xl px-6 py-3.5 text-[15px] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C05] disabled:cursor-wait disabled:opacity-60 cursor-pointer"
      >
        {isSubmitting ? 'Отправляем заявку…' : 'Оставить заявку на бесплатный расчёт'}
      </button>
    </form>
  );
}
