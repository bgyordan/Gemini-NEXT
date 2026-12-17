// Малка лилава връзка „Viber“ до основния номер на центъра (служебният телефон има Viber).
// Отваря чат във Viber с номера — на телефон и на компютър с инсталиран Viber.
export const viberHref = (phone: string) => 'viber://chat?number=' + encodeURIComponent(phone.replace(/[^\d+]/g, ''));

export default function ViberLink({ phone, lang = 'bg', className = '' }: { phone: string; lang?: 'bg' | 'en'; className?: string }) {
  const label = lang === 'en' ? `Message us on Viber: ${phone}` : `Пишете ни във Viber: ${phone}`;
  return (
    <a href={viberHref(phone)} className={`viber-link ${className}`.trim()} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5c-5 0-9 3.3-9 8 0 2.6 1.2 4.6 3 5.9V21l3.4-2.1c.8.2 1.7.3 2.6.3 5 0 9-3.4 9-8.2s-4-8.5-9-8.5z" />
        <path className="vl-ph" d="M9.3 7.6c.3-.2.7-.2.9.1l.9 1.3c.2.3.1.6-.1.8l-.5.4c.4.9 1.1 1.7 2 2.2l.5-.5c.2-.2.6-.3.8-.1l1.3.9c.3.2.3.6.1.9l-.4.6c-.3.4-.9.6-1.4.4-2.2-.8-3.9-2.6-4.6-4.8-.2-.5 0-1.1.4-1.4z" />
      </svg>
      <span>Viber</span>
    </a>
  );
}
