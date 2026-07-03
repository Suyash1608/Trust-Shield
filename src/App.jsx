import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { ThemeProvider } from '@/app/providers/ThemeContext';
import MainLayout from '@/app/layouts/MainLayout';
import DashboardLayout from '@/app/layouts/DashboardLayout';
import ScrollToTop from '@/app/router/ScrollToTop';

// Pages
import Home from '@/features/public/pages/Home';
import About from '@/features/public/pages/About';
import InsurancePlans from '@/features/public/pages/InsurancePlans';
import MotorInsurance from '@/features/quotes/pages/MotorInsurance';
import CarInsurance from '@/features/quotes/pages/CarInsurance';
import BikeInsurance from '@/features/quotes/pages/BikeInsurance';
import CommercialInsurance from '@/features/quotes/pages/CommercialInsurance';
import CommercialQuestions from '@/features/quotes/pages/CommercialQuestions';
import CarQuestions from '@/features/quotes/pages/CarQuestions';
import BikeQuestions from '@/features/quotes/pages/BikeQuestions';
import HealthInsurance from '@/features/quotes/pages/HealthInsurance';
import HealthInsuranceAge from '@/features/quotes/pages/HealthInsuranceAge';
import HealthInsuranceCity from '@/features/quotes/pages/HealthInsuranceCity';
import HealthInsuranceMobile from '@/features/quotes/pages/HealthInsuranceMobile';
import HealthInsurancePED from '@/features/quotes/pages/HealthInsurancePED';
import HealthInsuranceHomeVisit from '@/features/quotes/pages/HealthInsuranceHomeVisit';
import HealthQuotes from '@/features/quotes/pages/HealthQuotes';
import TravelInsurance from '@/features/quotes/pages/TravelInsurance';
import TravelQuotes from '@/features/quotes/pages/TravelQuotes';
import LifeInsurance from '@/features/quotes/pages/LifeInsurance';
import LifeQuotes from '@/features/quotes/pages/LifeQuotes';
import InvestmentPlans from '@/features/quotes/pages/InvestmentPlans';
import InvestmentQuotes from '@/features/quotes/pages/InvestmentQuotes';
import ClaimProcess from '@/features/claims/pages/ClaimProcess';
import FAQ from '@/features/public/pages/FAQ';
import Contact from '@/features/public/pages/Contact';
import Login from '@/features/auth/pages/Login';
import UserDashboard from '@/features/dashboard/pages/UserDashboard';
import AdminDashboard from '@/features/dashboard/pages/AdminDashboard';
import NotFound from '@/features/public/pages/NotFound';
import Quotes from '@/features/quotes/pages/Quotes';

import { AuthProvider } from '@/app/providers/AuthContext';

import ProtectedRoute from '@/app/router/ProtectedRoute';
import { CONFIG } from '@/app/config';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
        <ScrollToTop />
        <Routes>
            {/* Public routes with MainLayout (Navbar + Footer) */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/insurance-plans" element={<InsurancePlans />} />

              <Route path="/motor-insurance" element={<MotorInsurance />} />
              <Route path="/car-insurance" element={<CarInsurance />} />
              <Route path="/bike-insurance" element={<BikeInsurance />} />
              <Route path="/commercial-insurance" element={<CommercialInsurance />} />
              <Route path="/commercial-questions" element={<CommercialQuestions />} />
              <Route path="/car-questions" element={<CarQuestions />} />
              <Route path="/bike-questions" element={<BikeQuestions />} />
              <Route path="/health-insurance" element={<HealthInsurance />} />
              <Route path="/health-insurance-age" element={<HealthInsuranceAge />} />
              <Route path="/health-insurance-city" element={<HealthInsuranceCity />} />
              <Route path="/health-insurance-mobile" element={<HealthInsuranceMobile />} />
              <Route path="/health-insurance-ped" element={<HealthInsurancePED />} />
              <Route path="/health-insurance-home-visit" element={<HealthInsuranceHomeVisit />} />
              <Route path="/health-quotes" element={<HealthQuotes />} />
              <Route path="/travel-insurance" element={<TravelInsurance />} />
              <Route path="/travel-quotes" element={<TravelQuotes />} />
              <Route path="/life-insurance" element={<LifeInsurance />} />
              <Route path="/life-quotes" element={<LifeQuotes />} />
              <Route path="/investment-plans" element={<InvestmentPlans />} />
              <Route path="/investment-quotes" element={<InvestmentQuotes />} />
              <Route path="/claim-process" element={<ClaimProcess />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/quotes" element={<Quotes />} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            
            {/* Protected routes with DashboardLayout (Sidebar) */}
            <Route element={<ProtectedRoute allowedRoles={[CONFIG.ROLES.USER]} />}>
                <Route element={<DashboardLayout />}>
                    <Route path="/user-dashboard" element={<UserDashboard />} />
                    {/* Add more user routes here as they are built */}
                </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={[CONFIG.ROLES.ADMIN]} />}>
                <Route element={<DashboardLayout />}>
                    <Route path="/admin-dashboard" element={<AdminDashboard />} />
                    {/* Add more admin routes here as they are built */}
                </Route>
            </Route>
        </Routes>
      </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
