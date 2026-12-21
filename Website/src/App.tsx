import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyProteinBox } from './components/WhyProteinBox';
import { MenuSection } from './components/MenuSection';
import { SubscriptionOverview } from './components/SubscriptionOverview';
import { HowItWorks } from './components/HowItWorks';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';
import { CartDrawer } from './components/CartDrawer';

export function App() {
  return (
    <CartProvider>
      <div className="ambient-page-bg min-h-screen text-white">
        <Navbar />
        <main>
          <Hero />
          <WhyProteinBox />
          <MenuSection />
          <SubscriptionOverview />
          <HowItWorks />
          <AboutSection />
          <ReviewsSection />
          <FaqSection />
        </main>
        <ContactFooter />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
