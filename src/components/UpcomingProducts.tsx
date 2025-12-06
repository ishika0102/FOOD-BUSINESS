import { motion } from 'motion/react';
import { Sparkles, Rocket } from 'lucide-react';

const upcomingProducts = [
  {
    category: 'Ketchups',
    items: ['Classic Tomato', 'Spicy Chilli', 'Tangy Tamarind', 'Sweet & Sour'],
    color: 'from-red-500 to-red-700'
  },
  {
    category: 'Kitchen Masalas',
    items: ['Kitchen King', 'Chaat Masala', 'Chole Masala', 'Paneer Masala', 'Garam Masala', 'Pav Bhaji Masala'],
    color: 'from-yellow-600 to-orange-600'
  }
];

export function UpcomingProducts() {
  return (
    <section id="coming-soon" className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-100 to-yellow-100 py-20 px-6 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div 
            className="flex items-center justify-center gap-4 mb-6"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Rocket className="w-12 h-12 text-orange-500" />
            <h2 className="text-6xl md:text-7xl text-orange-600" style={{ fontWeight: 700 }}>
              Coming Soon
            </h2>
            <Rocket className="w-12 h-12 text-orange-500" />
          </motion.div>
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto">
            Expanding our range with premium ketchups and authentic kitchen masalas
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {upcomingProducts.map((product, index) => (
            <motion.div
              key={product.category}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-3xl p-8 shadow-2xl h-full">
                <div className={`bg-gradient-to-br ${product.color} rounded-2xl p-6 mb-6`}>
                  <h3 className="text-4xl text-white text-center" style={{ fontWeight: 700 }}>
                    {product.category}
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {product.items.map((item, itemIndex) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5, delay: index * 0.2 + itemIndex * 0.1 }}
                      className="flex items-center gap-3 bg-amber-50 rounded-xl p-4"
                    >
                      <Sparkles className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      <span className="text-lg text-gray-800">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-orange-100 border-2 border-orange-200 rounded-3xl p-8 max-w-3xl mx-auto shadow-lg">
            <p className="text-2xl text-gray-800">
              Stay tuned for these exciting additions to our product line. Same quality, same excellence, more variety!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}