import Link from "next/link";
import { EVENT } from "@/utils/event";

export default function PublicBar({ label }: { label?: string }) {
  return (
    <div className="app__bar">
      <div className="app__bar-in">
        <Link href={EVENT.home} className="app__brand" aria-label={`${EVENT.name} home`}>
          <img src={EVENT.logo.src} alt={EVENT.name} width={61} height={34} />
          {label && <span className="eyebrow">{label}</span>}
        </Link>
        <Link href={EVENT.home} className="app__logout">← Event page</Link>
      </div>
    </div>
  );
}
