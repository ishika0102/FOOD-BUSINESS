import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

const quickLinks = [
  { name: 'Our Story', id: 'story' },
  { name: 'Products', id: 'products' },
  { name: 'Bulk Orders', id: 'bulk-orders' },
  { name: 'Coming Soon', id: 'coming-soon' },
  { name: 'Partner with Us', id: 'partner' }
];

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-4xl mb-4 text-orange-400" style={{ fontWeight: 700 }}>
              Rasayana
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Chef-crafted seasonings for snacks & food businesses. Elevating flavors since 2025 with premium, authentic blends trusted by businesses across India.
            </p>
            
            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              <motion.a
                href="https://www.facebook.com/rasayana"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, backgroundColor: '#1877f2' }}
                className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/rasayana"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, backgroundColor: '#e4405f' }}
                className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-2xl mb-6 text-orange-400" style={{ fontWeight: 600 }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-orange-400 transition-colors text-lg"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Us */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-2xl mb-6 text-orange-400" style={{ fontWeight: 600 }}>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                <a 
                  href="mailto:sales@rasayana.com" 
                  className="text-gray-300 hover:text-orange-400 transition-colors text-lg"
                >
                  sales@rasayana.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                <a 
                  href="tel:+919876543210" 
                  className="text-gray-300 hover:text-orange-400 transition-colors text-lg"
                >
                  +91-9876543210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">
                  India
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-8 border-t border-gray-700 text-center"
        >
          <p className="text-gray-400 text-lg">
            © 2025 Rasayana. All rights reserved. | Crafted with passion for flavor excellence.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
