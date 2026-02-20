'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Phone, MapPin, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react'
import { FormEvent, useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    tourType: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-96 flex items-end">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/photo-1546656495-fc83d8de15e5c-scaled-1.jpeg"
            alt="Contact Us"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="relative z-10 w-full pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-light text-white">
                Contact <span className="italic">Us</span>
              </h1>
              <div className="flex gap-2 text-white text-sm mt-4">
                <Link href="/" className="hover:underline">HOME</Link>
                <span>/</span>
                <span>CONTACT</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Our Contact</p>
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-gray-900">
              Get In Touch With <span className="italic">Nictic</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Let's talk about adventure! Ready to explore Sri Lanka's stunning landscapes, immerse in cultural treasures, or ask questions about your journey? Fill in the form here or reach out via WhatsApp. Our friendly team is ready to craft your perfect experience.
                </p>

                <Image
                  src="https://nictic.com/wp-content/uploads/2025/03/photo-1546656495-fc83d8de15e5c-scaled-1.jpeg"
                  alt="Contact"
                  width={400}
                  height={300}
                  className="w-full rounded-lg"
                />
              </div>

              <div className="bg-gray-900 text-white p-8 rounded-lg">
                <p className="text-sm mb-6 leading-relaxed">
                  Let's talk about adventure! Ready to explore Sri Lanka's stunning landscapes, immerse in cultural treasures, and cultural treasures? Our friendly team is just a call or click away. Contact us today and let's design your unforgettable journey!
                </p>

                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold mb-2 uppercase tracking-wide">Address</p>
                    <p className="text-sm">Ward Place,</p>
                    <p className="text-sm">Colombo 7, Sri Lanka</p>
                    <a
                      href="https://www.google.com/maps/search/Ward%20Place%2C%20Colombo%2C%20Sri%20Lanka/@6.9156,79.8732,17z?hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-2 text-xs text-gray-300 hover:text-white transition-colors"
                    >
                      <MapPin size={14} />
                      Open in Google Maps
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-semibold mb-2 uppercase tracking-wide">Phone</p>
                    <a
                      href="tel:+94788888761"
                      className="inline-flex items-center gap-2 text-sm hover:text-gray-300 transition-colors"
                    >
                      <Phone size={14} />
                      +94788888761
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-semibold mb-2 uppercase tracking-wide">Email</p>
                    <p className="text-sm">info@nictic.com</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold mb-2 uppercase tracking-wide">Follow us</p>
                    <div className="flex gap-4">
                      <a href="#" className="hover:text-gray-400 transition-colors"><Facebook size={20} /></a>
                      <a href="#" className="hover:text-gray-400 transition-colors"><Instagram size={20} /></a>
                      <a href="#" className="hover:text-gray-400 transition-colors"><Youtube size={20} /></a>
                      <a href="#" className="hover:text-gray-400 transition-colors"><Linkedin size={20} /></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 text-white p-12 rounded-lg mb-16">
              <p className="text-xs font-semibold mb-4 uppercase tracking-wide">Get Started</p>
              <h3 className="text-4xl md:text-5xl font-light mb-8 text-balance">
                Curating <span className="italic">Unforgettable</span>
                <br />
                Travel <span className="italic">Experiences</span>
              </h3>

              <p className="text-sm text-gray-300 mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sed nibh finibus ante sed maximus.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-semibold block mb-2 uppercase tracking-wide">First Name</label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-gray-400 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-2 uppercase tracking-wide">Last Name</label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-gray-400 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-semibold block mb-2 uppercase tracking-wide">Tour Type</label>
                    <select
                      className="w-full bg-transparent border-b border-gray-400 py-2 text-white focus:outline-none focus:border-white transition-colors"
                      value={formData.tourType}
                      onChange={(e) => setFormData({...formData, tourType: e.target.value})}
                    >
                      <option value="">Tour Type</option>
                      <option value="cultural">Cultural Tour</option>
                      <option value="adventure">Adventure Tour</option>
                      <option value="beach">Beach Tour</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-2 uppercase tracking-wide">Contact Number</label>
                    <input
                      type="tel"
                      className="w-full bg-transparent border-b border-gray-400 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                      placeholder="Contact number"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-2 uppercase tracking-wide">Email</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-gray-400 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-2 uppercase tracking-wide">Additional Note</label>
                  <textarea
                    className="w-full bg-transparent border-b border-gray-400 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors resize-none"
                    placeholder="Additional Note"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-white text-black px-6 py-3 font-medium hover:bg-gray-100 transition-colors rounded"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Help Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Image
                src="https://nictic.com/wp-content/uploads/2025/03/photo-1546656495-fc83d8de15e5c-scaled-1.jpeg"
                alt="We Are Here to Help"
                width={400}
                height={500}
                className="w-full rounded-lg"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Our Contact</p>
              <h2 className="text-4xl md:text-5xl font-light mb-8 text-gray-900">
                We Are Here to <span className="italic">Help</span>
              </h2>

              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                Whether you need assistance with transportation, tour details, or destination advice, our friendly team is just a call or click away. Contact us anytime—we're excited to help you. Contact us anytime—we're here to craft the perfect trip!
              </p>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Address</p>
                  <p className="text-gray-700">Ward Place,</p>
                  <p className="text-gray-700">Colombo 7, Sri Lanka</p>
                  <a
                    href="https://www.google.com/maps/search/Ward%20Place%2C%20Colombo%2C%20Sri%20Lanka/@6.9156,79.8732,17z?hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <MapPin size={16} />
                    Open in Google Maps
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Phone</p>
                  <a
                    href="tel:+94788888761"
                    className="inline-flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <Phone size={16} />
                    +94788888761
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Email</p>
                  <p className="text-gray-700">info@nictic.com</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Follow us</p>
                  <div className="flex gap-4">
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors"><Facebook size={20} /></a>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors"><Instagram size={20} /></a>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors"><Youtube size={20} /></a>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors"><Linkedin size={20} /></a>
                  </div>
                </div>
              </div>
            </div>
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

        {/* Final CTA Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <Image
            src="https://nictic.com/wp-content/uploads/2025/03/shutterstock_Dambulla-Cave-Temple-1-788x537-1.webp"
            alt="Dambulla"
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
