import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { EVENT, stallEnquiryUrl } from "@/utils/event";

const title = `${EVENT.name} · ${EVENT.presenter} · ${EVENT.dateShort} 2027`;
const description = `Korean food, K-pop, beauty, fashion and workshops under one roof. ${EVENT.dateLong}, ${EVENT.hours} at ${EVENT.venue}, ${EVENT.city}. Tickets from ${EVENT.priceFrom}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/seoulful" },
  openGraph: { title, description, images: [{ url: "/assets/img/kfest-og.jpg", width: 1200, height: 600 }] },
  twitter: { card: "summary_large_image" },
};

const PROGRAMME = [
  ["Korean food & street eats", "Street favourites, snacks, drinks and flavours from across Asia."],
  ["K-pop & dance", "Music, performances and choreography all through the day."],
  ["Shopping", "Clothing, accessories, stationery and collectibles from homegrown brands."],
  ["K-beauty & skincare", "Korean skincare, cosmetics and the trends behind them."],
  ["Creative workshops", "Hands-on sessions inspired by Korean and Asian culture. Take home what you make."],
  ["Cultural experiences", "Themed activities and interactive installations."],
] as const;

const Tickets = ({ className = "" }: { className?: string }) => (
  <a className={`btn ${className}`} href={EVENT.ticketUrl} target="_blank" rel="noopener">
    Book tickets · from {EVENT.priceFrom}
  </a>
);

export default function SeoulfulPage() {
  return (
    <>
      <header className="knav">
        <Link href="/" className="knav__home">Late Checkout</Link>
        <nav aria-label="Main">
          <a href="#inside">What&apos;s inside</a>
          <a href="#last-time">Last time</a>
          <a href="#stalls">Book a stall</a>
        </nav>
        <a className="btn btn--small" href={EVENT.ticketUrl} target="_blank" rel="noopener">Tickets</a>
      </header>

      <main>
        <section className="khero">
          <picture>
            <source media="(max-width: 700px)" srcSet="/assets/img/kfest-poster.webp" width={1136} height={1408} />
            <img
              src="/assets/img/kfest-banner.webp"
              alt="K-Fest Asia, Third Edition: celebrating Korea and the rest of Asia. An illustrated night market with hanbok, street food and lanterns in front of a Korean palace."
              width={2048}
              height={1024}
              fetchPriority="high"
            />
          </picture>
          <div className="wrap khero__body">
            <div>
              <h1>The biggest Korean experience in Hyderabad is back.</h1>
              <p className="lede">
                One day of food, K-pop, beauty, fashion and culture from Korea and the rest of Asia, by Seoulful Pop Up and Late
                Checkout.
              </p>
            </div>
            <div className="kfacts">
              <dl>
                <div><dt>Date</dt><dd>{EVENT.dateLong}</dd></div>
                <div><dt>Time</dt><dd>{EVENT.hours}</dd></div>
                <div>
                  <dt>Venue</dt>
                  <dd>
                    <a href="https://www.google.com/maps/search/?api=1&query=Akan%20Hyderabad" target="_blank" rel="noopener">
                      {EVENT.venue}, {EVENT.city}
                    </a>
                  </dd>
                </div>
                <div><dt>Who</dt><dd>All ages</dd></div>
              </dl>
              <Tickets className="btn--block" />
            </div>
          </div>
        </section>

        <section className="section" id="inside">
          <div className="wrap">
            <h2>All things Korean, under one roof.</h2>
            <ul className="kprog">
              {PROGRAMME.map(([name, text]) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section knight" id="last-time">
          <div className="wrap">
            <h2>Last time, 2,200 people came.</h2>
            <p className="lede lede--light">
              The Look East Edition filled three floors of Akan in June 2026 with food, art, live dance, workshops and styling
              stations. It sold out.
            </p>
            <div className="kphotos">
              <img src="/assets/img/lookeast-crowd.webp" alt="A packed terrace at the Look East Edition" width={720} height={1280} loading="lazy" />
              <img src="/assets/img/lookeast-racks.webp" alt="Clothing rails beside arched windows at Akan" width={720} height={1280} loading="lazy" />
              <img src="/assets/img/lookeast-food.webp" alt="Two guests eating and drinking at the Look East Edition" width={720} height={1280} loading="lazy" />
            </div>
            <p className="kback">
              Backed by NAREDCO Telangana, Coca-Cola India, Nongshim, BMW Kun Exclusives and MINI Kun Exclusives.
            </p>
          </div>
        </section>

        <section className="section" id="stalls">
          <div className="wrap kstall">
            <div>
              <h2>Bring your brand to the floor.</h2>
              <p className="lede">
                Stall bookings are open for food, fashion, beauty, lifestyle and homegrown brands. Places are limited.
              </p>
            </div>
            <div className="kstall__cta">
              <a className="btn" href={stallEnquiryUrl} target="_blank" rel="noopener">Book a stall on WhatsApp</a>
              <a className="btn btn--ghost" href="https://www.instagram.com/seoulfulpopup/" target="_blank" rel="noopener">Message @seoulfulpopup</a>
            </div>
          </div>
        </section>

        <section className="kclose">
          <div className="wrap">
            <img src={EVENT.logo.src} alt="" width={EVENT.logo.width} height={EVENT.logo.height} loading="lazy" />
            <p>{EVENT.dateLong} · {EVENT.hours}<br />{EVENT.venue}, {EVENT.city}</p>
            <Tickets />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__in">
          <span><a href="https://www.instagram.com/seoulfulpopup/" target="_blank" rel="noopener">@seoulfulpopup</a> × <a href="https://www.instagram.com/latecheckout.hyd/" target="_blank" rel="noopener">@latecheckout.hyd</a></span>
          <span><Link href="/">Late Checkout home</Link></span>
          <span><Link href="/staff/login">Staff login</Link></span>
        </div>
      </footer>
      <Script src="/late-checkout/js/petals.js" strategy="lazyOnload" />
    </>
  );
}
