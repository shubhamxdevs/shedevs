import { FaWhatsapp } from "react-icons/fa";
import { BRAND } from "../config";
import "./WhatsappButton.css";

export default function WhatsappButton() {
  const message = encodeURIComponent(
    `Hi ${BRAND.name}, I would like to book an appointment.`
  );

  return (
    <a
      className="wa-btn"
      href={`https://wa.me/${BRAND.whatsapp}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}