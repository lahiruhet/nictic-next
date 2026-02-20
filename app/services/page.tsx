'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function Services() {
  const services = [
    {
      number: '01',
      title: 'Guide Tours Service',
      description: 'Explore Sri Lanka with our expert local guides who share insider knowledge about the island\'s hidden gems, fascinating history, and hidden gems. From ancient temples to hidden gems, transform your way of travelling through.',
    },
    {
      number: '02',
      title: 'Customized Itineraries',
      description: "We design a personalized plan that fits your budget and interests, with a cultural twist and on. Whether you're seeking adventure or a cultural deep dive, we craft exactly what you need.",
    },
    {
      number: '03',
      title: 'Accommodation Booking',
      description: 'Start easy journey with carefully selected guesthouses, or resorts that complement your Sri Lankan escape. From luxury hotels to charming hidden gems, we curate the perfect place you can call home away on Sri Lanka.',
    },
    {
      number: '04',
      title: 'Activities and Excursions',
      description: "Add excitement with handpicked experiences like tea tasting in Nuwara Eliya, surfing in Mirissa, tea, or wildlife safari in Yala. Whether you're seeking hidden gems, or a step back in time, activities are waiting for you.",
    },
    {
      number: '05',
      title: 'Transportation Arrangements',
      description: 'Our clean, safe, reliable, and comfortable travel solutions transport guests from airport transfers to scenic road trips across the country. Sit back and enjoy the views as we handle the driving.',
    },
    {
      number: '06',
      title: 'Destination Recommendations',
      description: "Not sure where to go? Our team will guide you to Sri Lanka's best-kept secrets, based on your interests and preferences. From misty mountain peaks to tropical beaches, discover hidden gems tailored to your preferences.",
    },
  ]

  const workflow = [
    {
      number: 'I',
      title: 'Appointment & Consultation',
      description: 'Connect with us to share your travel dreams and budget. We listen closely and craft the perfect trip for your adventure.'
    },
    {
      number: 'II',
      title: 'Customized Itinerary Creation',
      description: "We design a personalized plan that captures Sri Lanka's essence. You'll review every detail and we'll adjust until it's perfect for you."
    },
    {
      number: 'III',
      title: 'Review and Adjustments',
      description: "Fine-tune the itinerary and we'll plan it so you're covered for every step. Our team ensures everything is prepared for your adventure."
    },
    {
      number: 'IV',
      title: 'Seamless Execution',
      description: 'To book as we handle the logistics—transport, bookings, and engaging Sri Lanka. Our team ensures you have an amazing, stress-free journey.'
    },
  ]

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-96 flex items-end">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/Buddha-statues-in-Colombo-Sri-Lanka-Tours-On-The-Go-Tours-286321455553253.jpg"
            alt="Services"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="relative z-10 w-full pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-light text-white">
                Our <span className="italic">Services</span>
              </h1>
              <div className="flex gap-2 text-white text-sm mt-4">
                <Link href="/" className="hover:underline">HOME</Link>
                <span>/</span>
                <span>SERVICES</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Services */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Our Services</p>
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-gray-900">
              Journey Beyond Your
              <br />
              <span className="italic">Imagination</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <div key={i} className="border-l-4 border-gray-300 pl-6 py-4">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-2">{service.number}</p>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Process of Works</p>
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-gray-900">
              Curating <span className="italic">Unforgettable</span>
              <br />
              Travel <span className="italic">Experiences</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {workflow.map((step, i) => (
                <div key={i} className="bg-white p-8">
                  <p className="text-4xl font-light text-gray-300 mb-4">{step.number}</p>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-gradient-to-r from-gray-800 to-gray-600 p-8 rounded-lg text-white">
              <p className="text-sm leading-relaxed">
                <span className="font-semibold">How it works?</span> We design a personalized plan that fits your budget and interests. Whether you're seeking adventure or a cultural deep dive, we craft exactly what you need. Our team curates every detail, from handpicked accommodations to must-see destinations, ensuring your Sri Lankan escape is uniquely yours. Let us turn your travel dreams into reality!
              </p>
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
              <span className="italic">Experience With Nictic</span> Exceptional
            </h2>
            <Link
              href="/contact"
              className="inline-block bg-white text-black px-6 py-3 font-medium hover:bg-gray-100 transition-colors"
            >
              GET STARTED
            </Link>
          </div>
        </section>

        {/* Testimonials */}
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
      </main>
      <Footer />
    </>
  )
}
