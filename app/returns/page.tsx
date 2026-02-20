'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function ReturnsPage() {
  return (
    <>
      <Header />
      <main className="pt-16 bg-white">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Legal</p>
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
              Returns & <span className="italic">Refunds</span>
            </h1>
            <p className="text-sm text-gray-600 mb-10">Last updated: February 20, 2026</p>

            <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">1. Digital Service Nature</h2>
                <p>
                  Itinerary bookings and vehicle rental reservations are time-based travel services. There are
                  no physical goods to return. Refund eligibility depends on cancellation timing and confirmed
                  supplier costs.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">2. Customer Cancellation Windows</h2>
                <p>
                  Cancellations made 7 or more days before service start are generally eligible for partial or
                  full refund minus payment gateway and non-recoverable supplier charges. Cancellations made
                  within 7 days may be partially refundable based on committed costs.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">3. No-Show and Late Arrival</h2>
                <p>
                  No-shows, unused services, or late arrivals that cause service loss are usually non-refundable
                  unless otherwise agreed in writing.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">4. Operator Cancellations</h2>
                <p>
                  If Nictic cancels a confirmed service due to operational constraints or force majeure, we may
                  offer rebooking, service credit, or refund based on the affected components.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">5. Refund Processing</h2>
                <p>
                  Approved refunds are processed via PayHere back to the original payment method whenever
                  possible. Processing timelines depend on banks, card issuers, and gateway settlement cycles.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">6. Disputes</h2>
                <p>
                  If you believe there was a billing or service error, contact us first with your booking
                  reference and supporting details so we can resolve it quickly.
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
