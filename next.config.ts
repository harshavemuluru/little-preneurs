import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // The Late Checkout site is plain static HTML in public/late-checkout.
      beforeFiles: [
        { source: "/", destination: "/late-checkout/index.html" },
        // Tolerate the common spelling slip in shared links.
        { source: "/littleprenerus", destination: "/littlepreneurs" },
      ],
    };
  },
  async redirects() {
    const to = (source: string, destination: string) => ({ source, destination, permanent: false });
    return [
      // Staff tools used to live at the site root, then under /littlepreneurs.
      ...["login", "verify", "onboard", "admin", "guests"].flatMap((p) => [
        to(`/${p}`, `/staff/${p}`),
        to(`/littlepreneurs/${p}`, `/staff/${p}`),
      ]),
      to("/staff", "/staff/verify"),
      // The guest registration link always leads to the current event.
      to("/register", "/seoulful/register"),
      to("/littlepreneurs/register", "/seoulful/register"),
      // Likely guesses at the address.
      ...["kfest", "k-fest", "kfest-asia", "k-fest-asia"].map((p) => to(`/${p}`, "/seoulful")),
    ];
  },
};

export default nextConfig;
