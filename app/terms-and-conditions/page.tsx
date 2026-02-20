'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function TermsAndConditionsPage() {
  return (
    <>
      <Header />
      <main className="pt-16 bg-white">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Legal</p>
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
              Terms & <span className="italic">Conditions</span>
            </h1>
            <p className="text-sm text-gray-600 mb-10">Last updated: February 20, 2026</p>

            <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">1. Scope</h2>
                <p>
                  These Terms apply to bookings for itinerary packages, private tours, and vehicle rentals
                  made through Nictic Tours Limited using online payment methods including PayHere IPG.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">2. Booking and Payments</h2>
                <p>
                  A booking is confirmed only after successful payment authorization through PayHere and
                  receipt of a booking confirmation from Nictic. By paying through the gateway, you confirm
                  you are authorized to use the selected payment method.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">3. Pricing and Currency</h2>
                <p>
                  Prices displayed at checkout are the final booking prices before applicable gateway or
                  statutory charges. Where required, pricing may be shown in LKR and/or other supported
                  currencies based on your checkout flow.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">4. Itinerary and Rental Fulfillment</h2>
                <p>
                  Service delivery details, inclusions, exclusions, pickup timing, and rental terms are shared
                  at confirmation. Customers must provide accurate traveler details, dates, and contact
                  information to avoid delays.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">5. Customer Responsibilities</h2>
                <p>
                  Customers are responsible for valid travel documents, timely arrival, compliance with local
                  laws, and adherence to safety guidance from drivers, guides, and service partners.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">6. Cancellations and Changes</h2>
                <p>
                  Cancellations, date changes, and no-show handling are governed by our Returns & Refunds
                  Policy. Approved refunds are processed back to the original payment method when possible.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">7. Chargebacks and Disputes</h2>
                <p>
                  Before initiating a payment dispute, customers agree to contact Nictic support to resolve the
                  matter. Fraudulent or abusive chargeback claims may lead to booking suspension and legal
                  action where applicable.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">8. Liability</h2>
                <p>
                  Nictic coordinates third-party services in good faith. Liability is limited to the amount paid
                  for the affected booking, except where prohibited by applicable law.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-gray-900 mb-2">9. Contact</h2>
                <p>
                  For legal, booking, or payment support, contact us via{' '}
                  <Link href="/contact" className="underline hover:no-underline">
                    the contact page
                  </Link>
                  .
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
