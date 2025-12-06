import { Hero } from './components/Hero';
import { Founders } from './components/Founders';
import { Business } from './components/Business';
import { Offers } from './components/Offers';
import { UpcomingProducts } from './components/UpcomingProducts';
import { PartnerForm } from './components/PartnerForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Founders />
      <Business />
      <Offers />
      <UpcomingProducts />
      <PartnerForm />
      <Footer />
    </div>
  );
}