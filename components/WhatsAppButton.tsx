
"use client";

export default function WhatsAppButton() {
  const phoneNumber = "916283575797";
  const message = "Hello, I want to know more about Punjabi Dairy Delight products.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
    >
      <svg viewBox="0 0 32 32" width="32" height="32" fill="currentColor">
        <path d="M16 .5A15.5 15.5 0 0 0 2.7 24l-2 7.5 7.7-2A15.5 15.5 0 1 0 16 .5Zm0 28.3a12.7 12.7 0 0 1-6.5-1.8l-.5-.3-4.5 1.2 1.2-4.4-.3-.5A12.8 12.8 0 1 1 16 28.8Zm7-9.6c-.4-.2-2.2-1.1-2.6-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.5-.2.3-.5.3-.9.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.3 0-.5 0-.7l-1.2-2.8c-.3-.7-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.9c.2.3 2.6 4 6.3 5.6 3.7 1.5 3.7 1 4.4 1 .7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.1-.4-.3-.8-.5Z"/>
      </svg>
    </a>
  );
}
