import type { Metadata } from "next";
import EntryForm from "@/components/EntryForm";
import PublicBar from "@/components/PublicBar";
import { EVENT } from "@/utils/event";

export const metadata: Metadata = {
  title: `Guest registration · ${EVENT.name} ${EVENT.editionShort}`,
  description: `Guest registration for ${EVENT.name} ${EVENT.edition}, ${EVENT.dateShort} at ${EVENT.venue}, ${EVENT.city}.`,
};

export default function RegisterPage() {
  return (
    <div className="app">
      <PublicBar />
      <main className="app__main">
        <header className="ihero">
          <img className="ihero__logo" src="/assets/img/logo.webp" alt="LittlePreneurs" width={1500} height={500} />
          <p className="ihero__edition">
            <span className="nw">{EVENT.editionShort}</span> · <mark className="nw">Christmas Special</mark>
          </p>
          <img className="ihero__art" src="/assets/img/kids-stall.webp" alt="Kids running a Christmas market stall" width={800} height={340} />
          <p className="ihero__date">
            <span className="nw">Sunday, {EVENT.dateShort}</span> <span className="nw">· {EVENT.hours}</span>
          </p>
          <p className="ihero__venue">📍 {EVENT.venue}, {EVENT.city}</p>
        </header>

        <div className="ihero__intro">
          <h1>You&apos;re special to us</h1>
          <p>
            We&apos;ve saved you a spot on the guest list for {EVENT.name} Season 2! 🎄 Come spend the coolest Sunday of the
            year with us.
          </p>
        </div>

        <div className="acard welcome invite">
          <p className="eyebrow eyebrow--red">What&apos;s waiting for you</p>
          <ul className="invite-list">
            <li>🎁 North Pole Marketplace run by kids</li>
            <li>🍪 Santa&apos;s Food &amp; Bakery Zone</li>
            <li>🎨 All-day workshops, games and activities for everyone</li>
            <li>🤖 Science and robotics workshops</li>
            <li>💃 Christmas dance workshop with Varsha</li>
            <li>🎅 Santa meet &amp; greet</li>
            <li>🎭 Mini skit by the kids of Ameya Group</li>
            <li>🎶 The cutest Christmas choir by Siate Felici students</li>
          </ul>
          <p className="invite-finale">
            ✨ And the grand finale! A spectacular live science show by Lab n Box, all the way from Chennai. You won&apos;t want
            to miss it!
          </p>
        </div>

        <div className="invite-steps">
          <p className="eyebrow eyebrow--red">Your guest-list entry</p>
          <p>Fill in your details below, get your QR pass, and scan it at the entrance — that&apos;s it.</p>
        </div>

        {EVENT.registrationOpen ? (
          <EntryForm variant="guest" initialKind="guest" />
        ) : (
          <div className="acard acard--top">
            <h2 style={{ fontFamily: "var(--f-head)", fontSize: 28, fontWeight: 400 }}>{EVENT.closedTitle}</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>{EVENT.closedNote}</p>
          </div>
        )}
        <p className="invite-signoff">
          See you there! ❤️
          <span>Late Checkout × Dolce Amore</span>
        </p>
      </main>
      <p className="app__foot">
        By {EVENT.presenter} · <a href="/littlepreneurs/login">Staff login</a>
      </p>
    </div>
  );
}
