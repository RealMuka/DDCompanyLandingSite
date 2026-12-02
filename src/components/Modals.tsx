import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LeadForm } from './LeadForm';

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
  contextTitle?: string;
  onOpenPrivacy: () => void;
}

export function ConsultationModal({
  open,
  onClose,
  contextTitle,
  onOpenPrivacy,
}: ConsultationModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090C12]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-obsidian relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border border-white/15 p-6 sm:p-8 text-white shadow-2xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F25C05] to-transparent"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#F25C05] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-10">
          <p className="text-xs font-bold tracking-wide text-[#FF7A2F]">
            Бесплатный расчёт и выезд инженера
          </p>
          <h2
            id="consultation-modal-title"
            className="mt-2 text-2xl font-extrabold leading-tight text-white"
          >
            {contextTitle || 'Рассчитаем стоимость отопления для вашего объекта'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Оставьте контакты — подготовим смету под вашу площадь, расскажем про рассрочку 0%, Указ
            №240 и льготный тариф.
          </p>
        </div>

        <div className="mt-6">
          <LeadForm onOpenPrivacy={onOpenPrivacy} onSuccessComplete={onClose} variant="modal" requestTitle={contextTitle} />
        </div>
      </div>
    </div>
  );
}

interface PrivacyPolicyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ open, onClose }: PrivacyPolicyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#090C12]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-[#12161F] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть политику конфиденциальности"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#12161F] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 id="privacy-modal-title" className="pr-10 text-xl sm:text-2xl font-bold text-[#12161F]">
          Политика конфиденциальности DD-Company
        </h2>

        <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-600">
          <p>
            Настоящая Политика конфиденциальности регулирует порядок сбора, хранения и обработки
            персональных данных пользователей сайта компании DD-Company в соответствии с
            законодательством Республики Беларусь о защите персональных данных.
          </p>
          <p>
            <strong className="font-semibold text-[#12161F]">1. Состав данных.</strong> При
            заполнении форм обратной связи на сайте пользователь добровольно предоставляет имя,
            контактный номер телефона и, при желании, населённый пункт.
          </p>
          <p>
            <strong className="font-semibold text-[#12161F]">2. Цели обработки.</strong> Данные
            используются исключительно для связи с клиентом, подготовки предварительного расчёта
            стоимости би-карбоновой системы электроотопления, согласования выезда инженера на замер
            и консультаций по Указу №240 и льготному тарифу.
          </p>
          <p>
            <strong className="font-semibold text-[#12161F]">3. Конфиденциальность.</strong>{' '}
            DD-Company не передаёт контактные данные третьим лицам, за исключением случаев,
            предусмотренных законодательством РБ. Вы можете отозвать согласие, направив запрос на{' '}
            <a
              href="mailto:ddcompanyminsk@gmail.com"
              className="font-semibold text-[#E65100] underline underline-offset-2"
            >
              ddcompanyminsk@gmail.com
            </a>
            .
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#12161F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1A202C] cursor-pointer"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}
