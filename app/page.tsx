'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ChevronRight } from 'lucide-react'

export default function Home() {
  const itineraries = [
    {
      title: 'Sigiriya & Dambulla Heritage Tour',
      duration: '4 Days',
      activities: '5 Activities',
      price: '$299',
      image: 'https://nictic.com/wp-content/uploads/2025/03/sigiriya-1-819x1024.jpg',
    },
    {
      title: 'Ella Highlands & Tea Trails',
      duration: '3 Days',
      activities: '4 Activities',
      price: '$249',
      image: 'https://nictic.com/wp-content/uploads/2025/03/Ella42-819x1024-1.jpg',
    },
    {
      title: 'Galle Southern Beaches',
      duration: '2 Days',
      activities: '3 Activities',
      price: '$199',
      image: 'https://nictic.com/wp-content/uploads/2025/03/459b211c4f0754febc97a7d118e2625c.jpg',
    },
  ]

  const services = [
    {
      icon: '🎯',
      title: 'Guide Tours Service',
      description: 'Our team of experienced and passionate local guides will share the island\'s hidden gems, fascinating history and hidden gems.'
    },
    {
      icon: '🗺️',
      title: 'Cultural Exploration',
      description: 'Immerse yourself in the diverse culture of Sri Lanka with our curated experiences. From spiritual landmarks to bustling markets.'
    },
    {
      icon: '✨',
      title: 'Customized Itineraries',
      description: 'No two travelers are the same, and neither are our tours. We work closely with you to design a unique travel experience.'
    },
  ]

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-screen flex items-end">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/Buddha-statues-in-Colombo-Sri-Lanka-Tours-On-The-Go-Tours-286321455553253.jpg"
            alt="Sri Lanka Buddha Statues"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="relative z-10 w-full pb-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-light text-white mb-4 text-balance">
                Discover <span className="italic">Sri Lanka,</span>
                <br />
                Your Way
              </h1>
              <p className="text-white text-lg mb-8 max-w-xl">Unforgettable experiences tailored just for you</p>
              <Link
                href="/itineraries"
                className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 font-medium hover:bg-gray-100 transition-colors"
              >
                Explore Tours <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Featured Itineraries</p>
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-gray-900">
              <span className="italic">Unforgettable Moments,</span>
              <br />
              Tailored for You
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {itineraries.map((item) => (
                <Link key={item.title} href="/itineraries" className="group">
                  <div className="relative overflow-hidden bg-gray-200 h-96 mb-4">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-light mb-2 text-gray-900">{item.title}</h3>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>⏱️ {item.duration}</span>
                    <span>🎯 {item.activities}</span>
                    <span className="ml-auto font-semibold text-gray-900">{item.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Our Services</p>
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-gray-900">
              Your Gateway to Sri Lanka's
              <br />
              <span className="italic">Wonders</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service) => (
                <div key={service.title} className="bg-white p-8">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-medium mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/shutterstock_Dambulla-Cave-Temple-1-788x537-1.webp"
            alt="Dambulla Cave Temple"
            fill
            className="object-cover -z-10"
          />
          <div className="absolute inset-0 bg-black/50 -z-10"></div>

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-8 text-balance">
              See What Makes Each
              <br />
              <span className="italic">Nictic Tour</span> Exceptional
            </h2>
            <Link
              href="#tours"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 font-medium hover:bg-gray-100 transition-colors"
            >
              EXPLORE TOURS
            </Link>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-gray-900">
              Elevate Your <span className="italic">Wanderlust</span>
              <br />
              With Us
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  quote: "Nictic made our Sri Lanka trip a breeze—the transport was spot-on, and our guides' stories brought every destination to life.",
                  name: "Janet Folkers",
                  role: "Guest"
                },
                {
                  quote: "From the tea hills of Ella to Galle's beaches, Nictic's planning was flawless. We loved every moment.",
                  name: "Lucas Demian",
                  role: "Guest"
                },
                {
                  quote: "The transportation was so smooth, and the itinerary was perfect for us. Nictic really knows Sri Lanka!",
                  name: "Ruby Lammons",
                  role: "Guest"
                },
                {
                  quote: "An incredible experience—reliable drivers, great hotels, and a team that cared about every detail!",
                  name: "Jake Mether",
                  role: "Guest"
                },
              ].map((testimonial, i) => (
                <div key={i} className="border-l-4 border-gray-300 pl-6 py-4">
                  <div className="text-4xl text-gray-300 mb-2">❝</div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.quote}"</p>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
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
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 font-medium hover:bg-gray-100 transition-colors"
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
