import { motion } from 'motion/react';
import { Package, Beaker, TrendingUp, Users, ArrowRight, TrendingDown, Clock, Award } from 'lucide-react';

const stats = [
  {
    icon: TrendingDown,
    value: '30%',
    label: 'Bulk Savings',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    icon: Clock,
    value: '24h',
    label: 'Fast Response',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Award,
    value: '100+',
    label: 'Happy Partners',
    gradient: 'from-green-500 to-emerald-500'
  }
];

const offers = [
  {
    icon: Package,
    title: 'Bulk Order Discounts',
    description: 'Special pricing for large quantity orders. Perfect for shops and brands looking to stock premium seasonings.',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    icon: Beaker,
    title: 'Free Sample Trial',
    description: 'Try before you buy! Get sample packs of our best-selling seasonings to test with your products.',
    gradient: 'from-amber-500 to-yellow-500'
  },
  {
    icon: TrendingUp,
    title: 'New Business Support',
    description: 'Starting fresh? We provide special packages and guidance for new entrepreneurs entering the snack business.',
    gradient: 'from-orange-600 to-amber-600'
  },
  {
    icon: Users,
    title: 'Partnership Program',
    description: 'Join our growing network of partners. Get exclusive benefits, priority support, and custom blends.',
    gradient: 'from-red-500 to-orange-600'
  }
];

const scrollToPartner = () => {
  const element = document.getElementById('partner');
  element?.scrollIntoView({ behavior: 'smooth' });
};

export function Offers() {
  return (
    <section id="bulk-orders" className="min-h-screen bg-gradient-to-tr from-amber-50 via-orange-50 to-yellow-100 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-6xl md:text-7xl text-orange-600 mb-6" style={{ fontWeight: 700 }}>
            Exciting Offers
          </h2>
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto">
            We support businesses at every stage with flexible options and competitive pricing
          </p>
        </motion.div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-2xl"
              >
                <div className={`bg-gradient-to-br ${stat.gradient} p-8 text-center`}>
                  <Icon className="w-12 h-12 text-white mx-auto mb-4" />
                  <div className="text-5xl text-white mb-2" style={{ fontWeight: 700 }}>
                    {stat.value}
                  </div>
                  <div className="text-xl text-white/90">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.03 }}
                className="relative group"
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow h-full border-2 border-orange-200 flex flex-col">
                  <div className={`bg-gradient-to-br ${offer.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-3xl text-orange-900 mb-4" style={{ fontWeight: 600 }}>
                    {offer.title}
                  </h3>
                  
                  <p className="text-lg text-gray-700 leading-relaxed mb-6 flex-1">
                    {offer.description}
                  </p>

                  <button
                    onClick={scrollToPartner}
                    className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-shadow group/btn"
                  >
                    Get Started
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-12 text-center shadow-2xl"
        >
          <h3 className="text-4xl text-white mb-4" style={{ fontWeight: 700 }}>
            Ready to Elevate Your Business?
          </h3>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Whether you&apos;re an established brand or just starting out, Rasayana has the perfect seasoning solution for your needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}