import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, MessageSquare, X, ExternalLink, Copy, Check } from "lucide-react";

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const gmailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=xanderofm@gmail.com";
  const mailtoUrl = "mailto:xanderofm@gmail.com";
  const whatsappUrl = "https://wa.me/447745883933";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="kit-glass relative z-10 w-full max-w-lg overflow-hidden border border-border p-[clamp(1.5rem,3vw,2.25rem)] shadow-2xl text-foreground"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-destructive">
                  00 / Direct Contact
                </p>
                <h3 className="mt-1 font-heading text-[length:var(--text-h3)] leading-none tracking-[-0.045em]">
                  Contact Options
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex size-9 items-center justify-center border border-border text-foreground transition-colors hover:bg-foreground hover:text-background"
                aria-label="Close modal"
              >
                <X className="size-4" />
              </button>
            </div>

            <p className="mt-4 text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
              Select your preferred channel to get in touch directly:
            </p>

            {/* Options List */}
            <div className="mt-6 flex flex-col gap-4">
              {/* Gmail Option */}
              <div className="kit-card flex flex-col gap-3 border border-border p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center bg-destructive/15 text-destructive">
                      <Mail className="size-5" />
                    </div>
                    <div>
                      <p className="font-heading text-lg font-medium leading-tight">Gmail / Email</p>
                      <p className="mt-0.5 font-mono text-xs text-muted-foreground">xanderofm@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-2 pt-3 border-t border-border">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 justify-center gap-1.5 !px-3 !py-2 text-xs"
                  >
                    <span className="btn-label">Open in Gmail</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                  <a
                    href={mailtoUrl}
                    className="btn-secondary justify-center gap-1.5 !px-3 !py-2 text-xs"
                  >
                    <span className="btn-label">Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard("xanderofm@gmail.com", "email")}
                    className="flex size-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                    title="Copy email address"
                  >
                    {copied === "email" ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />}
                  </button>
                </div>
              </div>

              {/* WhatsApp Option */}
              <div className="kit-card flex flex-col gap-3 border border-border p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center bg-emerald-500/15 text-emerald-800">
                      <MessageSquare className="size-5" />
                    </div>
                    <div>
                      <p className="font-heading text-lg font-medium leading-tight">WhatsApp Chat</p>
                      <p className="mt-0.5 font-mono text-xs text-muted-foreground">+44 7745 883933</p>
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex items-center gap-2 pt-3 border-t border-border">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 justify-center gap-1.5 !px-3 !py-2 text-xs"
                  >
                    <span className="btn-label">Open WhatsApp</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard("+447745883933", "whatsapp")}
                    className="flex size-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                    title="Copy WhatsApp number"
                  >
                    {copied === "whatsapp" ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
