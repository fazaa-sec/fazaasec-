import { WHATSAPP_URL } from '@/lib/site';
import { Icon } from './Icons';

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400 text-black shadow-lg shadow-emerald-400/30"
    >
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
