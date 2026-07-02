import { waLink } from "@/lib/whatsapp";

export function WhatsAppFab() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SmartAI Labs on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] group"
    >
      <span className="absolute inset-0 rounded-full animate-ping" style={{ background: "#25D366", opacity: 0.35 }} />
      <span
        className="relative flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-transform group-hover:scale-110"
        style={{ background: "#25D366", boxShadow: "0 10px 30px -6px rgba(37,211,102,0.55)" }}
      >
        <WhatsAppIcon className="h-7 w-7 text-white" />
      </span>
      <span
        className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
        style={{ background: "white", color: "#111" }}
      >
        Chat with us
      </span>
    </a>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.003 3C9.376 3 4 8.373 4 15c0 2.375.694 4.583 1.884 6.451L4 29l7.744-1.851A11.94 11.94 0 0 0 16.003 27C22.63 27 28 21.627 28 15S22.63 3 16.003 3zm0 21.75c-1.885 0-3.65-.51-5.17-1.398l-.371-.22-4.596 1.098 1.117-4.481-.242-.386A9.71 9.71 0 0 1 6.25 15c0-5.376 4.377-9.75 9.753-9.75S25.75 9.624 25.75 15s-4.371 9.75-9.747 9.75zm5.579-7.294c-.305-.153-1.805-.891-2.084-.992-.279-.102-.482-.153-.686.153-.203.305-.786.992-.965 1.195-.178.204-.356.229-.66.076-.305-.152-1.29-.475-2.457-1.515-.908-.81-1.521-1.81-1.7-2.115-.178-.305-.019-.469.134-.62.138-.137.305-.356.457-.534.153-.178.203-.305.305-.508.102-.203.051-.381-.025-.534-.076-.152-.686-1.653-.94-2.263-.248-.594-.5-.513-.686-.523l-.585-.01c-.203 0-.534.076-.813.381-.279.305-1.067 1.042-1.067 2.542s1.092 2.949 1.245 3.152c.153.203 2.15 3.28 5.213 4.6.729.315 1.298.503 1.742.644.732.233 1.398.2 1.925.121.588-.088 1.805-.738 2.061-1.451.254-.712.254-1.322.178-1.451-.076-.128-.279-.204-.584-.356z"/>
    </svg>
  );
}

export function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}
