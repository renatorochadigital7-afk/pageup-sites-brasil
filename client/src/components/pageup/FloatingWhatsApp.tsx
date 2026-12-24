import { MessageCircle } from "lucide-react";
import { pageCopy, whatsappUrl } from "../../content/pageup";

export default function FloatingWhatsApp() {
  return (
    <a
      className="floating-contact"
      href={whatsappUrl(pageCopy.contact.shortMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a PageUp pelo WhatsApp no número +55 77 98818-0629. Abre uma mensagem pronta em português."
      title="Falar com a PageUp pelo WhatsApp"
    >
      <MessageCircle size={21} aria-hidden="true" />
      <span className="floating-contact__label">WhatsApp</span>
    </a>
  );
}
