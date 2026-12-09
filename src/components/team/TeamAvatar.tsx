import Image from "next/image";
import { initials, type TeamMember } from "@/data/team";
import { unsplash } from "@/lib/format";

const tones: Record<TeamMember["tone"], string> = {
  black: "bg-black text-white",
  orange: "bg-accent text-white",
  grey: "bg-card text-black",
};

// Member photo, or a large monogram tile in the site style when there's no photo yet
export default function TeamAvatar({ member, className = "", textSize = "text-[clamp(3.5rem,8vw,6rem)]" }: { member: TeamMember; className?: string; textSize?: string }) {
  return (
    <div className={`relative overflow-hidden ${tones[member.tone]} ${className}`}>
      {member.photo ? (
        <Image src={unsplash(member.photo)} alt={member.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
      ) : (
        <>
          {/* Thin bike-wheel rings as a subtle backdrop */}
          <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute -right-10 -bottom-10 h-[75%] w-[75%] opacity-15" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="100" cy="100" r="90" />
            <circle cx="100" cy="100" r="60" />
            <circle cx="100" cy="100" r="8" />
            <path d="M100 10v180M10 100h180M36 36l128 128M164 36 36 164" />
          </svg>
          <span role="img" aria-label={member.name} className={`absolute inset-0 flex items-center justify-center font-display ${textSize}`}>
            {initials(member.name)}
          </span>
        </>
      )}
    </div>
  );
}
