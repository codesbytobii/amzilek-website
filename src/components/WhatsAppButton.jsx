import { company } from "../data/site";

function WhatsAppButton() {
  return (
    <a
      className="amz-whatsapp"
      href={company.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <i className="fa-brands fa-whatsapp" />
    </a>
  );
}

export default WhatsAppButton;
