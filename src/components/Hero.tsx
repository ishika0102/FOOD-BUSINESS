import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="h-screen relative flex flex-col overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 50%, #FDB813 100%)'
      }}
    >
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 relative z-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl text-gray-800" style={{ fontWeight: 600 }}>Rasayana</h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-8"
        >
          <button 
            onClick={() => scrollToSection('story')}
            className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
          >
            Story
          </button>
          <button 
            onClick={() => scrollToSection('products')}
            className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
          >
            Products
          </button>
          <button 
            onClick={() => scrollToSection('bulk-orders')}
            className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
          >
            Bulk Orders
          </button>
          <button 
            onClick={() => scrollToSection('coming-soon')}
            className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
          >
            Coming Soon
          </button>
          <button 
            onClick={() => scrollToSection('partner')}
            className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
          >
            Partner
          </button>
        </motion.div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center relative z-10 px-4">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1 className="text-[100px] md:text-[140px] tracking-tight text-gray-800 mb-4" style={{ fontWeight: 800 }}>
              RASAYANA
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-2xl md:text-3xl text-gray-700 mb-12"
          >
            Chef-crafted seasonings for snacks &amp; food businesses
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-lg text-gray-600">Scroll to learn more</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="w-8 h-8 text-gray-600" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative circles */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.1, 0.15]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white"
      />
      <motion.div
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.05, 0.1]
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-32 left-32 w-96 h-96 rounded-full bg-white"
      />
    </section>
  );
}