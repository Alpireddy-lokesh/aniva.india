'use client';

import HeroCarousel from '@/components/HeroCarousel';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { motion } from 'framer-motion';
import { Package, Shield, Headphones, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  // Get featured products for the home page
  const featuredProducts = products.filter(p => p.featured).slice(0, 6);

  return (
    <div className="bg-white">
      {/* Hero Section - Full Screen */}
      <HeroCarousel />

      {/* Trust Badges Section - Mobile First */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { icon: Package, title: 'Free Shipping', desc: 'Orders above ₹999' },
              { icon: Shield, title: '100% Authentic', desc: 'Quality certified' },
              { icon: Sparkles, title: 'Handcrafted', desc: 'By artisans' },
              { icon: Headphones, title: '24/7 Support', desc: 'Always here' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 bg-white rounded-full flex items-center justify-center shadow-md">
                  <item.icon className="w-6 h-6 sm:w-7 sm:h-7 text-gray-900" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products - Mobile Optimized */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-12"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-3">
              Featured Collection
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Handpicked premium pieces that define elegance
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/shop"
              className="inline-block px-8 py-4 bg-black text-white text-sm font-semibold uppercase tracking-wider hover:bg-gray-800 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              View All Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Category Highlight - Mobile First */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-12"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-3">
              Shop by Category
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Explore our curated collections
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sarees */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Link href="/shop?category=sarees" className="group block relative aspect-[4/5] overflow-hidden bg-black">
                <Image
                  src="/dolly12.jpg"
                  alt="Sarees Collection"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                  <h3 className="text-2xl sm:text-3xl font-playfair font-bold mb-2">Sarees</h3>
                  <p className="text-sm sm:text-base opacity-90 mb-4">Timeless elegance</p>
                  <span className="inline-block text-sm uppercase tracking-wider border-b-2 border-white pb-1">
                    Explore →
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Dresses */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link href="/shop?category=dresses" className="group block relative aspect-[4/5] overflow-hidden bg-black">
                <Image
                  src="/dolly17.jpg"
                  alt="Dresses Collection"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                  <h3 className="text-2xl sm:text-3xl font-playfair font-bold mb-2">Dresses</h3>
                  <p className="text-sm sm:text-base opacity-90 mb-4">Contemporary style</p>
                  <span className="inline-block text-sm uppercase tracking-wider border-b-2 border-white pb-1">
                    Explore →
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Story - Minimal */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-6">
              Where Art Meets Fashion
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              <p>
                Aniva.india was created with a vision to turn art into something you can wear. 
                Inspired by creativity, textures, and storytelling, each design transforms artistic 
                expression into thoughtfully crafted outfits.
              </p>
              <p>
                This brand is about more than fashion — it&apos;s about individuality, meaning, and 
                wearing pieces that feel personal and timeless.
              </p>
            </div>
            <Link
              href="/about"
              className="inline-block mt-8 px-8 py-3 border-2 border-black text-black text-sm font-semibold uppercase tracking-wider hover:bg-black hover:text-white transition-all duration-300"
            >
              Our Story
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
