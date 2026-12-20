// Credit strip at the very bottom of every page (the static homepage has its
// own copy in public/late-checkout/index.html).
export default function MadeBy() {
  return (
    <p className="madeby">
      Made with <span role="img" aria-label="love">❤️</span> by <strong>Ascent-Intelligent-Technologies</strong>
    </p>
  );
}
