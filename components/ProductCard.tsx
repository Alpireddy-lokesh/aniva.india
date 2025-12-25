'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group h-full"
    >
      <Link href={`/product/${product.id}`} className="block h-full">
        <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 border-0 shadow-md hover:shadow-xl bg-white">
          {/* Image Container - Mobile First */}
          <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            
            {/* Badges */}
            {product.featured && (
              <Badge className="absolute top-3 left-3 bg-black/80 text-white border-0">
                Featured
              </Badge>
            )}
            
            {/* Quick Actions - Hidden on Mobile, Visible on Hover Desktop */}
            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex">
              <button 
                className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  // Add to wishlist logic
                }}
              >
                <Heart className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            {/* Quick Add to Cart - Mobile Visible */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
              <button className="w-full py-2 px-4 bg-white text-black text-sm font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                Quick View
              </button>
            </div>
          </div>

          {/* Content - Mobile Optimized */}
          <CardContent className="p-4 flex-1 flex flex-col">
            {/* Product Name */}
            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2 line-clamp-2 group-hover:text-gray-600 transition-colors">
              {product.name}
            </h3>

            {/* Category & Fabric Tags */}
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline" className="text-xs capitalize border-gray-300 text-gray-600">
                {product.category}
              </Badge>
              <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-600">
                {product.fabric}
              </Badge>
            </div>

            {/* Description - Hidden on Mobile */}
            <p className="hidden sm:block text-sm text-gray-600 mb-4 line-clamp-2 flex-1">
              {product.description}
            </p>

            {/* Price - Prominent on Mobile */}
            <div className="flex items-center justify-between mt-auto">
              <div>
                <span className="text-xl sm:text-2xl font-bold text-gray-900">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
