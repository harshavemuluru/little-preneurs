import type { Metadata } from "next";
import EntryForm from "@/components/EntryForm";
import PageHeader from "@/components/PageHeader";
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
        <PageHeader eyebrow={`${EVENT.edition} · ${EVENT.dateShort}, ${EVENT.hours}`} title="Guest registration">
          {EVENT.venue}, {EVENT.city} · You&apos;re specially invited. Share your details and your QR pass is ready right away — show it at the door and you&apos;re in.
        </PageHeader>

        {EVENT.registrationOpen ? (
          <EntryForm variant="guest" initialKind="guest" />
        ) : (
          <div className="acard acard--top">
            <h2 style={{ fontFamily: "var(--f-head)", fontSize: 28, fontWeight: 400 }}>{EVENT.closedTitle}</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>{EVENT.closedNote}</p>
          </div>
        )}
      </main>
      <p className="app__foot">
        By {EVENT.presenter} · <a href="/littlepreneurs/login">Staff login</a>
      </p>
    </div>
  );
}
