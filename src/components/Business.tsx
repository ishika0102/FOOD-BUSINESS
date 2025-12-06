import { motion } from 'motion/react';
import { useState } from 'react';
import { Sparkles, X } from 'lucide-react';

const seasonings = [
  { 
    name: 'Peri Peri', 
    color: 'from-red-500 to-orange-500', 
    description: 'Fiery and bold African spice blend',
    ingredients: ['Red Chili', 'Garlic', 'Lemon', 'Paprika', 'Herbs', 'Sea Salt'],
    pricing: '₹250/100g | ₹450/250g | ₹850/500g'
  },
  { 
    name: 'Mexican', 
    color: 'from-yellow-500 to-red-600', 
    description: 'Authentic south-of-the-border flavor',
    ingredients: ['Cumin', 'Chili Powder', 'Oregano', 'Garlic', 'Onion', 'Paprika'],
    pricing: '₹230/100g | ₹420/250g | ₹800/500g'
  },
  { 
    name: 'Pani Puri', 
    color: 'from-green-500 to-teal-500', 
    description: 'Classic street food essence',
    ingredients: ['Black Salt', 'Cumin', 'Mint', 'Coriander', 'Dried Mango', 'Tamarind'],
    pricing: '₹200/100g | ₹380/250g | ₹720/500g'
  },
  { 
    name: 'Theeka Chaska', 
    color: 'from-red-600 to-pink-500', 
    description: 'Spicy and tangy adventure',
    ingredients: ['Red Chili', 'Black Pepper', 'Amchur', 'Rock Salt', 'Lemon', 'Spices'],
    pricing: '₹220/100g | ₹400/250g | ₹760/500g'
  },
  { 
    name: 'Tangy Tomato', 
    color: 'from-red-500 to-orange-400', 
    description: 'Rich and zesty tomato perfection',
    ingredients: ['Tomato Powder', 'Sugar', 'Salt', 'Citric Acid', 'Herbs', 'Spices'],
    pricing: '₹240/100g | ₹440/250g | ₹840/500g'
  },
  { 
    name: 'Achari', 
    color: 'from-yellow-600 to-amber-600', 
    description: 'Traditional pickle spice medley',
    ingredients: ['Mustard', 'Fenugreek', 'Fennel', 'Nigella', 'Turmeric', 'Asafoetida'],
    pricing: '₹260/100g | ₹480/250g | ₹900/500g'
  }
];

export function Business() {
  const [selectedSeasoning, setSelectedSeasoning] = useState<typeof seasonings[0] | null>(null);

  return (
    <section id="products" className="min-h-screen bg-gradient-to-bl from-yellow-50 via-orange-50 to-amber-100 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="w-10 h-10 text-orange-500" />
            <h2 className="text-6xl md:text-7xl text-orange-600" style={{ fontWeight: 700 }}>
              Our Best Sellers
            </h2>
            <Sparkles className="w-10 h-10 text-orange-500" />
          </div>
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto">
            Premium seasonings crafted by expert chefs for chips, dalmouths, dry green peas, and more
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {seasonings.map((seasoning, index) => (
            <motion.div
              key={seasoning.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedSeasoning(seasoning)}
              className="relative group cursor-pointer"
            >
              <div className={`bg-gradient-to-br ${seasoning.color} rounded-3xl p-8 shadow-2xl h-full`}>
                <h3 className="text-3xl text-white mb-4" style={{ fontWeight: 700 }}>
                  {seasoning.name}
                </h3>
                <p className="text-lg text-white/90 mb-4">
                  {seasoning.description}
                </p>
                <p className="text-sm text-white/80">Click for details</p>
                
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-3xl"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Perfect for snack shops, food brands, and entrepreneurs looking to add premium flavors to their products. Each seasoning is prepared in-house by our renowned chef using carefully selected ingredients.
          </p>
        </motion.div>
      </div>

      {/* Modal */}
      {selectedSeasoning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedSeasoning(null)}
        >
          {/* Backdrop blur */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          
          {/* Modal content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-3xl p-8 md:p-12 max-w-2xl w-full shadow-2xl"
          >
            <button
              onClick={() => setSelectedSeasoning(null)}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>

            <div className={`bg-gradient-to-br ${selectedSeasoning.color} rounded-2xl p-6 mb-8`}>
              <h3 className="text-5xl text-white" style={{ fontWeight: 700 }}>
                {selectedSeasoning.name}
              </h3>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-2xl text-gray-800 mb-4" style={{ fontWeight: 600 }}>
                  Ingredients
                </h4>
                <div className="flex flex-wrap gap-3">
                  {selectedSeasoning.ingredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="bg-amber-100 text-orange-800 px-4 py-2 rounded-full"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-2xl text-gray-800 mb-4" style={{ fontWeight: 600 }}>
                  Pricing
                </h4>
                <p className="text-xl text-gray-700">
                  {selectedSeasoning.pricing}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  *Bulk discounts available on orders above 5kg
                </p>
              </div>

              <div className="bg-orange-50 rounded-2xl p-6">
                <p className="text-lg text-gray-700">
                  {selectedSeasoning.description}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}