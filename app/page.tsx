import Link from "next/link";

const PRIMARY = "#1a73e8";

const features = [
  {
    icon: "📍",
    title: "Location-Aware",
    body: "Automatically surfaces listings near your current GPS position as you drive around neighborhoods.",
  },
  {
    icon: "🏠",
    title: "Live Listings",
    body: "Powered by real-time MLS data. Prices, beds, baths, square footage, and agent info — always up to date.",
  },
  {
    icon: "🗺️",
    title: "Map & List View",
    body: "Pin every nearby listing on an interactive map, or sort by distance, price, or date in list view.",
  },
  {
    icon: "📲",
    title: "Share via Text",
    body: "Select multiple properties and send their addresses and Zillow links to anyone in one tap.",
  },
  {
    icon: "🔔",
    title: "Background Tracking",
    body: "Keep discovering new listings even when the app is in your pocket. REFinder runs quietly in the background.",
  },
  {
    icon: "⏱️",
    title: "Recent History",
    body: "Every property you view and every fetch is saved locally so you can review them anytime.",
  },
];

const steps = [
  {
    n: "1",
    title: "Open the app",
    body: "Grant location permission and REFinder instantly shows you what's for sale nearby.",
  },
  {
    n: "2",
    title: "Explore the map",
    body: "Tap any pin to see price, details, and photos. Swipe through the card carousel at the bottom.",
  },
  {
    n: "3",
    title: "Share & compare",
    body: "Select your favorites and send them to your partner, agent, or family with one tap.",
  },
];

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M3.18 23.76c.33.18.7.24 1.06.18l11.55-11.55-2.83-2.83L3.18 23.76zm15.4-13.49-3.06-1.76-3.18 3.18 3.18 3.18 3.08-1.78c.88-.51.88-2.31-.02-2.82zM1.01 1.37C.69 1.73.5 2.27.5 2.95v18.1c0 .68.19 1.22.52 1.58l.08.08L12.27 11.5v-.27L1.09 1.29l-.08.08zm10.4 10.38L1.01 1.37" />
  </svg>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-lg" style={{ color: PRIMARY }}>REFinder</span>
          <a
            href="#download"
            className="text-sm font-semibold px-4 py-2 rounded-full text-white transition hover:opacity-90"
            style={{ background: PRIMARY }}
          >
            Get the App
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 text-center bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            🏡 Free Android App
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight leading-tight mb-5">
            Find Properties<br />
            <span style={{ color: PRIMARY }}>As You Drive</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 leading-relaxed">
            REFinder shows you every home for sale near your current location —
            in real time. No searching required. Just open the app and start exploring.
          </p>
          <div id="download" className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-white font-semibold text-lg shadow-lg hover:opacity-90 transition"
              style={{ background: PRIMARY }}
            >
              <PlayIcon />
              Download on Google Play
            </a>
          </div>
          <p className="text-sm text-gray-400 mt-4">Android · Free</p>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">Everything you need to house-hunt smarter</h2>
          <p className="text-center text-gray-500 mb-14 text-lg">No typing, no searching. Just drive and discover.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-blue-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-14">How it works</h2>
          <div className="flex flex-col gap-10">
            {steps.map((s) => (
              <div key={s.n} className="flex items-start gap-6">
                <div
                  className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-xl"
                  style={{ background: PRIMARY }}
                >
                  {s.n}
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">{s.title}</h3>
                  <p className="text-gray-500">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center" style={{ background: PRIMARY }}>
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to start exploring?</h2>
          <p className="text-blue-100 mb-10 text-lg">
            Download REFinder free and find your next home on the go.
          </p>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-3 bg-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:opacity-90 transition"
            style={{ color: PRIMARY }}
          >
            <PlayIcon />
            Download on Google Play
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 bg-gray-900 text-gray-400 text-sm">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="font-bold text-white text-base">REFinder</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms of Use</Link>
            <a href="mailto:support@refinder.app" className="hover:text-white transition">Contact</a>
          </div>
          <span>© {new Date().getFullYear()} REFinder. All rights reserved.</span>
        </div>
      </footer>

    </div>
  );
}
