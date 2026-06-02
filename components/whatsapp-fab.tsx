import { company } from "@/lib/site-data";

export function WhatsAppFab() {
  return (
    <a
      href={company.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-95"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M20.5 3.5A11.77 11.77 0 0 0 12.07 0C5.56 0 .25 5.24.25 11.7a11.6 11.6 0 0 0 1.58 5.83L0 24l6.7-1.74a11.94 11.94 0 0 0 5.37 1.28h.01c6.51 0 11.82-5.25 11.82-11.71a11.6 11.6 0 0 0-3.4-8.33Zm-8.43 18.05h-.01a9.94 9.94 0 0 1-5.08-1.4l-.36-.21-3.98 1.03 1.07-3.88-.24-.4a9.63 9.63 0 0 1-1.49-5.04c0-5.39 4.44-9.78 9.9-9.78a9.92 9.92 0 0 1 7.02 2.9 9.58 9.58 0 0 1 2.88 6.99c0 5.39-4.45 9.79-9.91 9.79Zm5.43-7.36c-.3-.15-1.78-.87-2.06-.96-.28-.1-.49-.15-.69.15-.2.3-.79.96-.97 1.16-.18.2-.37.22-.67.08-.3-.15-1.27-.46-2.42-1.47-.9-.79-1.5-1.76-1.67-2.06-.18-.3-.02-.46.13-.61.13-.12.3-.33.45-.49.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.08-.15-.69-1.64-.95-2.24-.24-.58-.49-.5-.68-.5l-.58-.01c-.2 0-.52.07-.79.37s-1.05 1.01-1.05 2.45c0 1.44 1.08 2.84 1.22 3.03.15.2 2.13 3.38 5.26 4.6.74.29 1.31.47 1.76.6.74.23 1.41.2 1.95.12.59-.09 1.78-.72 2.04-1.41.25-.69.25-1.28.18-1.41-.07-.12-.27-.2-.57-.34Z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
