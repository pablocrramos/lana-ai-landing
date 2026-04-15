import { MessageCircle } from "lucide-react";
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
    <footer className="border-t border-border py-12">
      <div className="max-w-content mx-auto px-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-display font-bold text-lg">
            Lana<span className="text-accent">.</span>AI
          </div>
          <p className="mt-2 text-sm text-text-muted max-w-md">
            Contabilidad inteligente. Respaldada por expertos, potenciada por
            IA.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm text-text-muted">
          <a href="#" className="hover:text-text">
            Aviso de privacidad
          </a>
          <a href="#" className="hover:text-text">
            Términos
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-text"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-text"
          >
            <MessageCircle size={18} />
          </a>
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 mt-8 text-xs text-text-muted">
        © 2026 LanaAI. Hecho en México.
      </div>
    </footer>
  );
}
