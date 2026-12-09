import type { TeamMember } from "@/data/team";
import TeamAvatar from "./TeamAvatar";

// Team grid card: monogram/photo, role eyebrow, name, and short bio
export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article id={member.slug} className="group scroll-mt-28">
      <div className="overflow-hidden rounded-[22px]">
        <TeamAvatar member={member} className="aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <p className="eyebrow mt-5">{member.role}</p>
      <h3 className="t-h4 mt-2">{member.name}</h3>
      <p className="mt-3 font-sans text-[14px] leading-6 text-neutral-600">{member.short}</p>
    </article>
  );
}
