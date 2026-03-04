import Link from "next/link";

const PRIMARY = "#1a73e8";

export const metadata = {
  title: "Privacy Policy — REFinder",
};

export default function PrivacyPolicy() {
  const updated = "March 4, 2025";
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg" style={{ color: PRIMARY }}>
            REFinder
          </Link>
        </div>
      </nav>

      <main className="pt-28 pb-24 px-6">
        <div className="max-w-2xl mx-auto prose prose-gray">
          <h1 className="text-3xl font-extrabold mb-2">Privacy Policy</h1>
          <p className="text-gray-400 text-sm mb-10">Last updated: {updated}</p>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">1. Information We Collect</h2>
            <p className="text-gray-600 leading-relaxed">
              REFinder collects your device&apos;s GPS location solely to surface nearby real-estate
              listings. Location data is used in real time and is not stored on our servers.
              We do not collect your name, email address, or any personally identifiable information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">2. How We Use Your Location</h2>
            <p className="text-gray-600 leading-relaxed">
              Your latitude and longitude are sent to our listing API to retrieve properties near you.
              When background location is enabled, the app continues sending location updates so you can
              discover new listings while the app is minimized. You can disable background tracking at
              any time from within the app.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">3. Data Storage</h2>
            <p className="text-gray-600 leading-relaxed">
              All data — including recently viewed properties and fetch history — is stored locally on
              your device using SQLite. This data never leaves your device and can be cleared from
              within the app at any time.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">4. Third-Party Services</h2>
            <p className="text-gray-600 leading-relaxed">
              REFinder uses Sentry for crash and error reporting. Crash reports may include
              general device information and anonymized diagnostic data, but do not include your
              precise location or any personally identifiable information. For more information, see
              the{" "}
              <a href="https://sentry.io/privacy/" className="underline" style={{ color: PRIMARY }}>
                Sentry Privacy Policy
              </a>
              .
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">5. Data Sharing</h2>
            <p className="text-gray-600 leading-relaxed">
              We do not sell, trade, or otherwise transfer your information to third parties.
              Listing data is sourced from publicly available MLS feeds.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">6. Children&apos;s Privacy</h2>
            <p className="text-gray-600 leading-relaxed">
              REFinder is not directed at children under 13 and we do not knowingly collect
              data from children.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">7. Changes to This Policy</h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy from time to time. Changes will be posted on this
              page with an updated date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">8. Contact</h2>
            <p className="text-gray-600 leading-relaxed">
              Questions? Email us at{" "}
              <a href="mailto:support@refinder.app" className="underline" style={{ color: PRIMARY }}>
                support@refinder.app
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <footer className="py-8 px-6 bg-gray-900 text-gray-400 text-sm text-center">
        <Link href="/" className="text-white font-bold">REFinder</Link>
        <span className="mx-3">·</span>
        <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
        <span className="mx-3">·</span>
        <Link href="/terms" className="hover:text-white transition">Terms of Use</Link>
      </footer>
    </div>
  );
}
