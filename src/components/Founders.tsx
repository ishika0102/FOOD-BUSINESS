import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChefHat, Calendar } from 'lucide-react';

export function Founders() {
  return (
    <section id="story" className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-amber-50 py-20 px-6 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-6xl md:text-7xl text-orange-600 mb-6" style={{ fontWeight: 700 }}>
            Our Story
          </h2>
          <div className="flex items-center justify-center gap-3 text-orange-800 mb-4">
            <Calendar className="w-6 h-6" />
            <p className="text-xl">Founded in 2025</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-orange-400 to-amber-500 rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80"
                alt="Renowned Chef"
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center"
            >
              <ChefHat className="w-12 h-12 text-white" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-4xl md:text-5xl text-orange-900" style={{ fontWeight: 600 }}>
              Crafted by Excellence
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed">
              Rasayana was born from a passion for authentic flavors and culinary excellence. Founded by a renowned chef with decades of experience, we craft premium seasonings that transform ordinary snacks into extraordinary taste experiences.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed">
              Our journey began with a simple vision: to bring restaurant-quality seasonings to businesses and food entrepreneurs. Each blend is meticulously crafted using traditional recipes enhanced with modern innovation.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed">
              Today, Rasayana partners with shops, brands, and entrepreneurs across the region, helping them elevate their snack offerings with our signature seasonings.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}