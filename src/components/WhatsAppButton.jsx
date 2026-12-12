import whatsappLogo from '../assets/images/whatsapp-logo.svg';

const chatUrl = 'https://wa.me/256705149399';

export default function WhatsAppButton({ className = 'whatsapp-button' }) {
  return (
    <a
      className={className}
      href={chatUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Abbey on WhatsApp"
    >
      <img src={whatsappLogo} alt="" width="28" height="28" />
    </a>
  );
}
