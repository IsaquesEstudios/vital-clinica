import type { ReactNode } from "react";
import { trackWhatsAppClick, WHATSAPP_URL } from "@/lib/whatsapp";
import "./WhatsAppLink.css";

// The published Button only renders <button>; reuse its unchanged skin for a native link.
export function WhatsAppLink({
  children,
  position,
  variant = "secondary",
}: {
  children: ReactNode;
  position: "home" | "service" | "footer";
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      className={`vc-button vc-button--${variant} vc-button--md whatsapp-link`}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-whatsapp-position={position}
      onClick={() => trackWhatsAppClick(position)}
      onAuxClick={(event) => {
        if (event.button === 1) trackWhatsAppClick(position);
      }}
    >
      <span>{children}</span>
    </a>
  );
}