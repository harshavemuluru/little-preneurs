import type { Metadata } from "next";
import EntryForm from "@/components/EntryForm";
import PublicBar from "@/components/PublicBar";
import { EVENT } from "@/utils/event";

const title = `You're invited · ${EVENT.name}`;
const description = `Guest registration for ${EVENT.name}, ${EVENT.dateLong}, ${EVENT.hours} at ${EVENT.venue}, ${EVENT.city}.`;

export const metadata: Metadata = {
  title,
  description,
  // By invitation: the link is shared directly, not found through search.
  robots: { index: false },
  openGraph: { title, description, images: [{ url: "/assets/img/kfest-og.jpg", width: 1200, height: 600 }] },
};

export default function RegisterPage() {
  return (
    <div className="app">
      <PublicBar />
      <header className="kinvite">
        <div className="kinvite__in">
          <p className="kinvite__edition">{EVENT.editionShort}</p>
          <img src={EVENT.logo.src} alt={EVENT.name} width={EVENT.logo.width} height={EVENT.logo.height} />
          <p className="kinvite__by">{EVENT.presenter}</p>
          <p className="kinvite__date">
            <span className="nw">Tuesday, {EVENT.dateShort}</span> <span className="nw">{EVENT.hours}</span>
          </p>
          <p className="kinvite__venue">{EVENT.venue}, {EVENT.city}</p>
        </div>
      </header>
      <main className="app__main">
        <div className="ihero__intro">
          <h1>You&apos;re on our guest list</h1>
          <p>
            We&apos;ve saved you a spot at {EVENT.name}. Come spend the day with us: Korean food, K-pop, beauty, fashion and
            workshops under one roof.
          </p>
        </div>

        <div className="acard welcome invite">
          <h2>What&apos;s waiting for you</h2>
          <ul className="invite-list">
            <li>🍜 Korean food and street eats</li>
            <li>🎤 K-pop music and performances</li>
            <li>💃 K-pop dance</li>
            <li>🛍️ Korean and Asian shopping</li>
            <li>🧴 K-beauty and skincare</li>
            <li>🎨 Creative workshops</li>
            <li>🏮 Cultural experiences and installations</li>
          </ul>
        </div>

        <div className="invite-steps">
          <p>Fill in your details, save your QR pass, and show it at the entrance.</p>
        </div>

        {EVENT.registrationOpen ? (
          <EntryForm variant="guest" initialKind="guest" />
        ) : (
          <div className="acard acard--top">
            <h2 style={{ fontFamily: "var(--f-head)", fontSize: 28 }}>{EVENT.closedTitle}</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>{EVENT.closedNote}</p>
          </div>
        )}
        <p className="invite-signoff">See you there! ❤️</p>
      </main>
      <p className="app__foot">
        <a href="/staff/login">Staff login</a>
      </p>
    </div>
  );
}
