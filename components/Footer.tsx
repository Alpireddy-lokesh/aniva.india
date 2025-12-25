import Link from 'next/link';
import Image from 'next/image';
import { Instagram, MessageCircle, Mail, Phone, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img
                src="/aniva.india_logo.png"
                alt="Aniva.India"
                className="w-12 h-12 object-contain"
              />
              <span className="text-xl font-serif font-bold">Aniva.India</span>
            </div>
            <p className="text-gray-300 text-sm">
              Elegance in Every Drape. Premium Indian ethnic wear for the modern woman.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/shop?category=sarees" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Sarees
                </Link>
              </li>
              <li>
                <Link href="/shop?category=dresses" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Ethnic Dresses
                </Link>
              </li>
              <li>
                <Link href="/shop?category=festive" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Festive Wear
                </Link>
              </li>
              <li>
                <Link href="/shop?category=casual" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Casual Wear
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="space-y-3">
              <a
                href="mailto:aniva.india24@gmail.com"
                className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span className="text-sm">aniva.india24@gmail.com</span>
              </a>
              <a
                href="tel:+919121353532"
                className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span className="font-mono">+91 91213 53532</span>
              </a>
              <div className="flex space-x-3 pt-2">
                <a
                  href="https://www.instagram.com/aniva.india?igsh=ajFva2Q3cDFpbW44&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-xl"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/share/1CtMJfo5Wn/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-xl"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com/@aniva.india02?si=sv3f_gMOEeH1SP7u"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-xl"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/919121353532"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-xl"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Aniva.India. All rights reserved.</p>
          <p className="mt-2">Crafted with love for Indian ethnic fashion</p>
        </div>
      </div>
    </footer>
  );
}
