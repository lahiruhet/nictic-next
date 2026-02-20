'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ChevronRight } from 'lucide-react'

export default function Itineraries() {
  const tours = [
    {
      title: 'Sigiriya & Dambulla Heritage Tour',
      duration: '4 Days',
      activities: '5 Activities',
      price: '$299',
      image: 'https://nictic.com/wp-content/uploads/2025/03/sigiriya-1-819x1024.jpg',
      slug: 'sigiriya-dambulla'
    },
    {
      title: 'Ella Highlands & Tea Trails',
      duration: '3 Days',
      activities: '4 Activities',
      price: '$249',
      image: 'https://nictic.com/wp-content/uploads/2025/03/Ella42-819x1024-1.jpg',
      slug: 'ella-highlands'
    },
    {
      title: 'Galle Southern Beaches',
      duration: '2 Days',
      activities: '3 Activities',
      price: '$199',
      image: 'https://nictic.com/wp-content/uploads/2025/03/459b211c4f0754febc97a7d118e2625c.jpg',
      slug: 'galle-beaches'
    },
    {
      title: 'Yala National Park Safari',
      duration: '2 Days',
      activities: '3 Activities',
      price: '$249',
      image: 'https://nictic.com/wp-content/uploads/2025/03/yala-819x1024.webp',
      slug: 'yala-safari'
    },
    {
      title: 'Kandy Cultural Escape',
      duration: '2 Days',
      activities: '4 Activities',
      price: '$179',
      image: 'https://nictic.com/wp-content/uploads/2025/03/kandy-819x1024.webp',
      slug: 'kandy-cultural'
    },
    {
      title: 'Trincomalee Coastal Journey',
      duration: '3 Days',
      activities: '5 Activities',
      price: '$279',
      image: 'https://nictic.com/wp-content/uploads/2025/03/trinco-819x1024.webp',
      slug: 'trincomalee-coastal'
    },
  ]

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-96 flex items-end">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/photo-1546656495-fc83d8de15e5c-scaled-1.jpeg"
            alt="Tours"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="relative z-10 w-full pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-light text-white">
                Available <span className="italic">Tours</span>
              </h1>
              <div className="flex gap-2 text-white text-sm mt-4">
                <Link href="/" className="hover:underline">HOME</Link>
                <span>/</span>
                <span>ITINERARIES</span>
              </div>
            </div>
          </div>
        </section>

        {/* Tours Grid */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Featured Experiences</p>
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-gray-900">
              <span className="italic">Unforgettable Moments,</span>
              <br />
              Crafted for You
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tours.map((tour) => (
                <Link
                  key={tour.slug}
                  href={`/itineraries/${tour.slug}`}
                  className="group"
                >
                  <div className="relative overflow-hidden bg-gray-200 h-96 mb-4">
                    <Image
                      src={tour.image}
                      alt={tour.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-light mb-2 text-gray-900">{tour.title}</h3>
                  <div className="flex gap-4 text-sm text-gray-600 mb-4">
                    <span>⏱️ {tour.duration}</span>
                    <span>🎯 {tour.activities}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">{tour.price}</span>
                    <ChevronRight size={20} className="text-gray-400 group-hover:text-gray-900 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/shutterstock_Dambulla-Cave-Temple-1-788x537-1.webp"
            alt="Dambulla"
            fill
            className="object-cover -z-10"
          />
          <div className="absolute inset-0 bg-black/50 -z-10"></div>

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <h2 className="text-4xl font-light text-white mb-8 text-balance">
              See What Makes Each
              <br />
              <span className="italic">Nictic Tour</span> Exceptional
            </h2>
            <Link
              href="/contact"
              className="inline-block bg-white text-black px-6 py-3 font-medium hover:bg-gray-100 transition-colors"
            >
              BOOK NOW
            </Link>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">FAQs</p>
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-gray-900">
              Frequently Asked <span className="italic">Questions</span>
            </h2>

            <div className="space-y-6">
              {[
                {
                  question: "How long has Nictic been helping travelers explore Sri Lanka?",
                  answer: "Nictic has been a trusted travel partner for over 25 years, helping thousands of travelers discover the beauty and culture of Sri Lanka."
                },
                {
                  question: "How much does a typical tour cost?",
                  answer: "Tour prices vary depending on the destination, duration, and services included. Our tours range from budget-friendly options to premium experiences."
                },
                {
                  question: "How many guides and staff does Nictic have?",
                  answer: "We have a dedicated team of experienced guides, drivers, and staff members who are passionate about providing exceptional service."
                },
                {
                  question: "Are there opportunities to volunteer with Nictic?",
                  answer: "Yes! We have various volunteer opportunities available. Please reach out to our team to learn more about how you can get involved."
                },
                {
                  question: "How do I book a tour or transportation with Nictic?",
                  answer: "You can easily book through our website or contact our team directly for personalized assistance."
                },
                {
                  question: "What inclusions come with your tour packages?",
                  answer: "Our packages include accommodations, guided tours, transportation, meals, and activities. Details vary by tour—check each package for specifics."
                },
              ].map((faq, i) => (
                <details key={i} className="border-b border-gray-200 pb-6">
                  <summary className="font-medium text-gray-900 cursor-pointer flex items-center justify-between">
                    <span>{faq.question}</span>
                    <span className="text-gray-400">+</span>
                  </summary>
                  <p className="text-gray-600 text-sm mt-4">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
