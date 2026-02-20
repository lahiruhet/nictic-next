'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ChevronRight } from 'lucide-react'

export default function TourDetail() {
  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-96 flex items-end">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/Ella42-819x1024-1.jpg"
            alt="Ella Tour"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="relative z-10 w-full pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-light text-white">
                Tour <span className="italic">Detail</span>
              </h1>
              <div className="flex gap-2 text-white text-sm mt-4">
                <Link href="/" className="hover:underline">HOME</Link>
                <span>/</span>
                <Link href="/itineraries" className="hover:underline">TOURS</Link>
                <span>/</span>
                <span>ELLA</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Our Tour</p>
                <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">
                  Ella <span className="italic">Highlands & Tea Trails</span>
                </h2>
                
                <p className="text-gray-700 mb-8 leading-relaxed">
                  Immerse yourself in the misty hills of Sri Lanka's tea country with this unforgettable journey to Ella, surrounded by rolling green estates, dramatic mountains, and charming villages. This perfect blend of nature, cultural heritage, and warm hospitality. Nictic's itinerary brings you tea plantations, and breathtaking views of the nine arches bridge. Our experienced guides will show you all the hidden gems, fascinating history and unforgettable beauty of Sri Lanka's highlands with Nictic's expert tour.
                </p>

                <div className="mb-8">
                  <h3 className="text-2xl font-light mb-6 text-gray-900">Itinerary</h3>
                  
                  <div className="space-y-8">
                    {[
                      {
                        day: 'Day 1: Arrival in Colombo',
                        activities: [
                          'Arrive at Bandaranaike International Airport',
                          'Meet your Nictic driver for a comfortable transfer to your Colombo hotel',
                          "Evening of leisure to explore the city's vibrant streets and sideside charm.",
                        ]
                      },
                      {
                        day: 'Day 2: Train to Nuwara Eliya',
                        activities: [
                          'Early morning transfer to Colombo station for the scenic train ride to Nuwara Eliya',
                          'Marvel at the scenic views of the plantations and misty hills en route',
                          'Check into your hill-country hotel and enjoy a relaxing evening.',
                        ]
                      },
                      {
                        day: 'Day 3: Exploring Ella',
                        activities: [
                          'Morning drive to Ella, a quaint town nestled in the highlands',
                          'Guided hike to Little Adam\'s Peak for panoramic views, followed by a visit to the Nine Arch Bridge',
                          'Return to your hotel for an overnight stay amidst the tranquil hills.',
                        ]
                      },
                      {
                        day: 'Day 4: Departure from Colombo',
                        activities: [
                          'Transfer back to Colombo via private vehicle',
                          "Head to the airport for your onward journey with memories of Sri Lanka's highlands.",
                        ]
                      },
                    ].map((itinerary, i) => (
                      <div key={i}>
                        <h4 className="font-medium text-gray-900 mb-3 text-lg italic">{itinerary.day}</h4>
                        <ul className="space-y-2">
                          {itinerary.activities.map((activity, j) => (
                            <li key={j} className="text-gray-600 text-sm flex gap-3">
                              <span className="text-gray-400 mt-1">•</span>
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-4">Price Includes</h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>✓ Accommodation in hotels (3 or 4-star optional)</li>
                      <li>✓ Transfers from the airport between destinations</li>
                      <li>✓ Train ticket for the Colombo to Nuwara Eliya journey</li>
                      <li>✓ Guided tours and tours with a local expert</li>
                      <li>✓ All breakfast and dinners with local cuisine</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-4">Price Excludes</h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• International flights</li>
                      <li>• Meals not specified in the program</li>
                      <li>• Additional activities (Kandy, Nuwara Eliya)</li>
                      <li>• Entrance Tickets</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 p-6 sticky top-24 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-6">Ready to embark on your next adventure?</h3>
                  
                  <Image
                    src="https://nictic.com/wp-content/uploads/2025/03/Ella42-819x1024-1.jpg"
                    alt="Ella"
                    width={300}
                    height={400}
                    className="w-full mb-6 rounded"
                  />

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="font-semibold text-gray-900">3 Days</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Activities</p>
                      <p className="font-semibold text-gray-900">4 Activities</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Price</p>
                      <p className="text-2xl font-light text-gray-900">$249</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full bg-gray-900 text-white py-3 font-medium hover:bg-black transition-colors rounded">
                      I have a question
                    </button>
                    <button className="w-full border-2 border-gray-300 text-gray-900 py-3 font-medium hover:bg-gray-100 transition-colors rounded">
                      Tell me more
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/photo-1546656495-fc83d8de15e5c-scaled-1.jpeg"
            alt="Colombo"
            fill
            className="object-cover -z-10"
          />
          <div className="absolute inset-0 bg-black/50 -z-10"></div>

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-8 text-balance">
              Creating <span className="italic">memories, one</span>
              <br />
              destination at a time
            </h2>
            <Link
              href="/contact"
              className="inline-block bg-white text-black px-6 py-3 font-medium hover:bg-gray-100 transition-colors"
            >
              START YOUR JOURNEY
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
