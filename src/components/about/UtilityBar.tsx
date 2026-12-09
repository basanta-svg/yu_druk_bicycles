import { CONTACT } from "@/data/site";

// Thin black bar above the header with the support phone number
export default function UtilityBar() {
  return (
    <div className="uppercase tracking-[0.3px] bg-black text-[10px] text-white">
      <div className="container-x flex h-8 items-center">
        <p className="truncate">
          Support / Services:{" "}
          <a href={CONTACT.phoneHref} className="transition-colors duration-300 hover:text-accent">
            {CONTACT.phoneDisplay}
          </a>
        </p>
      </div>
    </div>
  );
}
