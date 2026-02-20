'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Facebook, Instagram, Youtube, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Partners Section */}
      <div className="bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm text-gray-400 mb-8">Trusted by more than 1000 companies around the world</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="flex h-10 items-center justify-center">
              <Image
                src="https://nictic.com/wp-content/uploads/2025/03/28holidays-logo-1024x292.png"
                alt="28 Holidays"
                width={120}
                height={40}
                className="h-8 w-auto opacity-50 hover:opacity-100 transition-opacity"
              />
            </div>
            <div className="flex h-10 items-center justify-center">
              <Image
                src="https://nictic.com/wp-content/uploads/2025/03/vitanova.png"
                alt="VitaNova"
                width={120}
                height={40}
                className="h-8 w-auto opacity-50 hover:opacity-100 transition-opacity"
              />
            </div>
            <div className="flex h-10 items-center justify-center">
              <Image
                src="https://www.sprgems.com/images/spr-transparent.png"
                alt="SPR Gems"
                width={120}
                height={40}
                className="h-8 w-auto opacity-50 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <Image
                src="https://nictic.com/wp-content/uploads/2025/03/nictic-logo-1024x325.png"
                alt="Nictic"
                width={120}
                height={40}
                className="h-8 w-auto mb-4"
              />
              <p className="text-sm text-gray-400">Creating memories, one destination at a time</p>
            </div>

            <div>
              <h3 className="text-sm font-bold mb-4 text-gray-300">Explore</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link href="/itineraries" className="hover:text-white transition-colors">Itineraries</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">FAQs</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold mb-4 text-gray-300">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Customer Service</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                <li><Link href="/returns" className="hover:text-white transition-colors">Returns & Refunds</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold mb-4 text-gray-300">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Youtube size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
              <p>
                Copyright © 2025 Nictic Tours Limited
                <span className="ml-2 text-gray-500">• Lahiru Hettiarachchi</span>
              </p>
              <div className="flex gap-4 mt-4 md:mt-0">
                <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
                <Link href="/returns" className="hover:text-white transition-colors">Returns</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
