import Link from "next/link";

const PRIMARY = "#1a73e8";

export const metadata = {
  title: "Terms of Use — REFinder",
};

export default function TermsOfUse() {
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
          <h1 className="text-3xl font-extrabold mb-2">Terms of Use</h1>
          <p className="text-gray-400 text-sm mb-10">Last updated: {updated}</p>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">1. Acceptance of Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              By downloading or using REFinder, you agree to be bound by these Terms of Use.
              If you do not agree, do not use the app.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">2. Use of the App</h2>
            <p className="text-gray-600 leading-relaxed">
              REFinder is provided for personal, non-commercial use only. You may not use the app
              to scrape, resell, or redistribute listing data. You agree not to reverse-engineer,
              decompile, or tamper with the app.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">3. Listing Data Accuracy</h2>
            <p className="text-gray-600 leading-relaxed">
              Property listings are sourced from third-party MLS data feeds. REFinder makes no
              warranty regarding the accuracy, completeness, or timeliness of listing information.
              Always verify details directly with the listing agent before making real-estate decisions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">4. Location Services</h2>
            <p className="text-gray-600 leading-relaxed">
              The app requires location permission to function. You are responsible for ensuring
              that location usage complies with any applicable laws in your jurisdiction.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">5. Disclaimer of Warranties</h2>
            <p className="text-gray-600 leading-relaxed">
              REFinder is provided &quot;as is&quot; without warranties of any kind, express or implied.
              We do not guarantee uninterrupted availability or error-free operation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">6. Limitation of Liability</h2>
            <p className="text-gray-600 leading-relaxed">
              To the fullest extent permitted by law, REFinder and its developers shall not be
              liable for any indirect, incidental, or consequential damages arising from your use
              of the app.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">7. Changes to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to update these Terms at any time. Continued use of the app
              after changes are posted constitutes acceptance of the new Terms.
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
