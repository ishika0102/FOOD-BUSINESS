import { motion } from 'motion/react';
import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export function PartnerForm() {
  const [formData, setFormData] = useState({
    name: '',
    shopName: '',
    phone: '',
    email: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const GOOGLE_SHEETS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzy3g6Hjkp7GZoHJmrLMa79gSbRXg3_IISUg5OsXazf3dI3WWfNuRXHr1Di96MHuaQ-rQ/exec';


  const validate = () => {
    const newErrors: { name?: string; phone?: string; email?: string } = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (/\d/.test(formData.name)) {
      newErrors.name = 'Please enter a valid name (no numbers)';
    }

    // Phone validation
    const rawPhone = formData.phone.trim();
    const digitsOnly = rawPhone.replace(/\D/g, '');

    if (!rawPhone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d+$/.test(rawPhone)) {
      newErrors.phone = 'Please enter numbers only in phone number';
    } else if (digitsOnly.length !== 10) {
      newErrors.phone = 'Please enter a 10 digit phone number';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'Please add a correct email address (must contain @)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validate();
    if (!isValid) return;

    try {
      setIsSubmitting(true);

      await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      setSubmitted(true);
      setFormData({ name: '', shopName: '', phone: '', email: '' });
      setErrors({});
    } catch (error) {
      console.error('Error submitting form', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="partner" className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-100 py-20 px-6 flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-6xl md:text-7xl text-orange-600 mb-6" style={{ fontWeight: 700 }}>
            Partner With Us
          </h2>
          <p className="text-2xl text-gray-700 max-w-2xl mx-auto">
            Join the Rasayana family and bring premium seasonings to your business
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
              >
                <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
              </motion.div>
              <h3 className="text-4xl text-gray-800 mb-4" style={{ fontWeight: 700 }}>
                Thank You!
              </h3>
              <p className="text-xl text-gray-600">
                We&apos;ll get back to you soon with more information about partnering with Rasayana.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-lg text-gray-700 mb-2" style={{ fontWeight: 500 }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none text-lg transition-colors"
                  placeholder="Enter your name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="shopName" className="block text-lg text-gray-700 mb-2" style={{ fontWeight: 500 }}>
                  Shop/Brand Name <span className="text-gray-400">(Optional)</span>
                </label>
                <input
                  type="text"
                  id="shopName"
                  name="shopName"
                  value={formData.shopName}
                  onChange={handleChange}
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none text-lg transition-colors"
                  placeholder="Enter your shop or brand name"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-lg text-gray-700 mb-2" style={{ fontWeight: 500 }}>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none text-lg transition-colors"
                  placeholder="Enter your phone number"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-lg text-gray-700 mb-2" style={{ fontWeight: 500 }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none text-lg transition-colors"
                  placeholder="Enter your email address"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-4 px-6 rounded-2xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ fontWeight: 600 }}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Partnership Request'}
                <Send className="w-6 h-6" />
              </motion.button>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-gray-600">
            Have questions? We&apos;re here to help you grow your business with premium seasonings.
          </p>
        </motion.div>
      </div>
    </section>
  );
}