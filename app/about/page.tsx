'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function About() {
  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-96 flex items-end">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/Buddha-statues-in-Colombo-Sri-Lanka-Tours-On-The-Go-Tours-286321455553253.jpg"
            alt="About Us"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="relative z-10 w-full pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-light text-white">
                About <span className="italic">Us</span>
              </h1>
              <div className="flex gap-2 text-white text-sm mt-4">
                <Link href="/" className="hover:underline">HOME</Link>
                <span>/</span>
                <span>ABOUT</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <Image
                  src="https://nictic.com/wp-content/uploads/2025/03/photo-1546656495-fc83d8de15e5c-scaled-1.jpeg"
                  alt="Colombo"
                  width={400}
                  height={500}
                  className="w-full"
                />
              </div>
              
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">About Nictic</p>
                <h2 className="text-4xl font-light mb-6 text-gray-900">
                  Curating Exceptional <span className="italic">Travel</span>
                  <br />
                  <span className="italic">Experiences</span>
                </h2>
                
                <div className="space-y-4 text-gray-700 mb-8">
                  <p className="text-sm leading-relaxed">Welcome to Nictic</p>
                  <p className="text-sm leading-relaxed">Founded with a deep love for Sri Lanka's rich culture, stunning landscapes, and warm hospitality, Nictic is your trusted partner in discovering the magic of this incredible island. Our journey began.</p>
                  <p className="text-sm leading-relaxed">With years of expertise and a team of passionate locals, we've made it our goal to share the hidden gems, fascinating history and unforgettable beauty of Sri Lanka with travelers from around the world. At Nictic, we specialize in:</p>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div>
                    <p className="text-3xl font-light text-gray-900">25+</p>
                    <p className="text-sm text-gray-600">Years of Experience</p>
                  </div>
                  <div>
                    <p className="text-3xl font-light text-gray-900">300+</p>
                    <p className="text-sm text-gray-600">Trip Destinations</p>
                  </div>
                  <div>
                    <p className="text-3xl font-light text-gray-900">14K+</p>
                    <p className="text-sm text-gray-600">Happy Customers</p>
                  </div>
                </div>

                <Link
                  href="/itineraries"
                  className="inline-block bg-gray-900 text-white px-6 py-3 text-sm font-medium hover:bg-black transition-colors"
                >
                  Explore Tours
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Core Values</p>
            <h2 className="text-4xl font-light mb-12 text-gray-900">
              Ignite Your <span className="italic">Wanderlust,</span>
              <br />
              Explore the <span className="italic">World</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: '📍',
                  title: 'Tour Guide Services',
                  description: 'Our team of experienced and passionate local guides will share the island\'s hidden gems, fascinating history and hidden gems.'
                },
                {
                  icon: '🌍',
                  title: 'Cultural Exploration',
                  description: 'Immerse yourself in the diverse culture of Sri Lanka with our curated experiences. From spiritual landmarks to performing nature.'
                },
                {
                  icon: '✨',
                  title: 'Customized Itineraries',
                  description: 'No two travelers are the same, and neither are our tours. We work closely with you to design a unique, personalized tour, and create a truly unique experience.'
                },
              ].map((value, i) => (
                <div key={i} className="bg-white p-8 rounded-lg">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-4">
                    <span className="text-xl">{value.icon}</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                </div>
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
              href="/itineraries"
              className="inline-block bg-white text-black px-6 py-3 font-medium hover:bg-gray-100 transition-colors"
            >
              EXPLORE TOURS
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
