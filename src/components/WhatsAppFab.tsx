import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '@/lib/contact-links';

const WhatsAppFab = () => (
  <a
    href={getWhatsAppLink()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with Medinex on WhatsApp"
    title="Chat with Medinex on WhatsApp"
    className="fixed bottom-5 right-5 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:inline-flex"
  >
    <MessageCircle className="h-6 w-6" aria-hidden="true" />
  </a>
);

export default WhatsAppFab;