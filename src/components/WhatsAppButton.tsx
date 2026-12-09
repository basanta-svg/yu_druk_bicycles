"use client";

import { SITE_URL, enquiryMessage, whatsappLink, type Enquiry } from "@/data/site";
import { ChatIcon } from "@/components/icons";

type Props = Omit<Enquiry, "link"> & {
  path: string; // product page path, e.g. "/shop/apex-headset-kit" or "/bikes/marlin-6-gen-3"
  className?: string;
  label?: string;
};

// "Buy on WhatsApp": opens a chat with the shop, pre-filled with the enquiry message.
// The full product link is built on click, so it uses the real site address.
export default function WhatsAppButton({ path, className = "btn btn-primary", label = "Buy on WhatsApp", ...enquiry }: Props) {
  const linkFor = (origin: string) => whatsappLink(enquiryMessage({ ...enquiry, link: `${origin}${path}` }));

  return (
    <a
      href={linkFor(SITE_URL)}
      onClick={(e) => {
        e.currentTarget.href = linkFor(SITE_URL || window.location.origin);
      }}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${enquiry.name} (opens WhatsApp in a new tab)`}
      className={className}
    >
      {label} <ChatIcon size={16} />
    </a>
  );
}
