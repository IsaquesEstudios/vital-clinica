import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/design-system/vital-clinica-a4fa5f";
import { buildWhatsAppMessage, buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import "./WhatsAppLink.css";

type Position = "home" | "service" | "footer" | "contact";

// The published Button only renders <button>; reuse its unchanged skin for a native link.
export function WhatsAppLink({
  children,
  position,
  variant = "secondary",
  size = "md",
  serviceTitle,
}: {
  children: ReactNode;
  position: Position;
  variant?: "primary" | "secondary" | "quiet";
  size?: "sm" | "md" | "lg";
  serviceTitle?: string;
}) {
  const [open, setOpen] = useState(false);
  const message = buildWhatsAppMessage(serviceTitle);
  const url = buildWhatsAppUrl(message);
  return (
    <>
      {/* The href keeps the link working without JavaScript; with it, the notice opens first. */}
      <a
        className={`vc-button vc-button--${variant} vc-button--${size} whatsapp-link`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-haspopup="dialog"
        data-whatsapp-position={position}
        onClick={(event) => {
          event.preventDefault();
          setOpen(true);
        }}
        onAuxClick={(event) => {
          if (event.button === 1) trackWhatsAppClick(position);
        }}
      >
        <span>{children}</span>
      </a>
      {open ? <WhatsAppNotice message={message} url={url} position={position} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function WhatsAppNotice({ message, url, position, onClose }: { message: string; url: string; position: Position; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const node = dialog.current;
    if (node && !node.open) node.showModal();
  }, []);
  return createPortal(
    <dialog
      ref={dialog}
      className="whatsapp-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <Card className="whatsapp-dialog-card">
        <CardHeader>
          <CardTitle id={titleId}>Atendimento via WhatsApp</CardTitle>
        </CardHeader>
        <CardContent className="whatsapp-dialog-content">
          <p>Você será direcionado para conversar diretamente com a nossa equipe pelo WhatsApp.</p>
          <p className="whatsapp-dialog-label">Mensagem que será enviada:</p>
          <p className="whatsapp-dialog-message">{message}</p>
        </CardContent>
        <CardFooter className="whatsapp-dialog-actions">
          <a
            className="vc-button vc-button--primary vc-button--md whatsapp-link"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp-confirm={position}
            onClick={() => {
              trackWhatsAppClick(position);
              onClose();
            }}
            onAuxClick={(event) => {
              if (event.button === 1) trackWhatsAppClick(position);
            }}
          >
            <span>Continuar para o WhatsApp</span>
          </a>
          <Button variant="quiet" type="button" onClick={onClose}>Cancelar</Button>
        </CardFooter>
      </Card>
    </dialog>,
    document.body,
  );
}
