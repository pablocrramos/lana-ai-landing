import { MessageCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { LINKEDIN_URL, WHATSAPP_URL } from "@/lib/constants";

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.852 3.37-1.852 3.601 0 4.267 2.37 4.267 5.455v6.288zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-[var(--space-stack-2xl)]">
      <Container>
        <div className="flex flex-col gap-[var(--space-stack-xl)] md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-display text-3xl leading-none tracking-[var(--tracking-tighter)] text-ink-0">
              lana<span className="italic text-ink-2">/</span>ai
            </div>
            <p className="mt-3 max-w-md text-[length:var(--text-body-sm)] leading-[var(--leading-body)] text-ink-2">
              Contabilidad inteligente. Respaldada por contadores, potenciada
              por IA.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[length:var(--text-body-sm)] text-ink-2">
            <a href="#" className="hover:text-ink-0 transition-colors">
              Aviso de privacidad
            </a>
            <a href="#" className="hover:text-ink-0 transition-colors">
              Términos
            </a>
            <span className="h-4 w-px bg-line-strong" aria-hidden />
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-ink-0 transition-colors"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-ink-0 transition-colors"
            >
              <MessageCircle size={18} strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="mt-[var(--space-stack-2xl)] flex flex-col gap-2 font-sans text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-button)] text-ink-3 md:flex-row md:justify-between">
          <span>© 2026 LanaAI</span>
          <span>Hecho en México</span>
        </div>
      </Container>
    </footer>
  );
}
