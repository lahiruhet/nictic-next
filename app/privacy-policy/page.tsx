'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="pt-16 bg-white">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Legal</p>
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
              Privacy <span className="italic">Policy</span>
            </h1>
            <p className="text-sm text-gray-600 mb-10">Last updated: February 20, 2026</p>

            <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">1. Information We Collect</h2>
                <p>
                  We collect information required to process itinerary and vehicle rental bookings, including
                  name, email, phone number, travel dates, pickup details, and payment status metadata.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">2. Payment Data and PayHere IPG</h2>
                <p>
                  Payments are processed through PayHere IPG. Card details are handled by the payment
                  gateway and are not stored on our servers. We may receive transaction identifiers, payment
                  status, and limited metadata needed for reconciliation and support.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">3. How We Use Data</h2>
                <p>
                  We use your data to confirm bookings, coordinate services, prevent fraud, provide customer
                  support, and comply with legal and accounting obligations.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">4. Sharing of Data</h2>
                <p>
                  We share only necessary information with service providers such as drivers, hotels, guides,
                  and payment processors to fulfill your booking. We do not sell personal information.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">5. Data Retention</h2>
                <p>
                  Booking and transaction records are retained for operational, legal, fraud-prevention, and tax
                  purposes for the minimum period required by applicable law.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">6. Security</h2>
                <p>
                  We use reasonable administrative and technical safeguards to protect personal information.
                  No internet transmission or storage system is guaranteed to be fully secure.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">7. Your Rights</h2>
                <p>
                  You may request access, correction, or deletion of personal information, subject to legal
                  retention requirements. Contact us for privacy-related requests.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">8. Contact</h2>
                <p>
                  Questions about this Policy can be sent through our contact channels listed on the website.
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
