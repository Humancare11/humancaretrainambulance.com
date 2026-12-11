import React, { useEffect, Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Lazy-loaded Main Pages
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Trainambulance = lazy(() => import("./pages/Trainambulance"));
const AboutSection = lazy(() => import("./components/AboutSection"));
const TrainAmbulanceSection = lazy(
  () => import("./components/TrainAmbulanceSection"),
);
const WhyChooseUs = lazy(() => import("./components/WhyChooseUs"));
const TestimonialsSection = lazy(
  () => import("./components/TestimonialsSection"),
);
const ContactSection = lazy(() => import("./components/ContactSection"));
const Contact = lazy(() => import("./pages/Contact"));
const Testimonial = lazy(() => import("./pages/Testimonial"));
const VideoPlayer = lazy(() => import("./components/VideoPlayer"));
const Herobanner = lazy(() => import("./components/Herobanner"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const Privacypolicy = lazy(() => import("./pages/Privacypolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PaymentPage = lazy(() => import("./pages/PaymentPage"));
const Success = lazy(() => import("./pages/Success"));
const Failure = lazy(() => import("./pages/Failure"));
const India = lazy(() => import("./pages/India")); // location pages

// City Pages
const Train_ambulance_varanari = lazy(
  () => import("./pages/City-Pages/Train_ambulance_varanari"),
);
const TrainAmbulanceServiceMumbai = lazy(
  () => import("./pages/City-Pages/TrainAmbulanceServiceMumbai"),
);
const TrainAmbulanceKolkata = lazy(
  () => import("./pages/City-Pages/TrainAmbulanceKolkata"),
);
const Chennai = lazy(() => import("./pages/City-Pages/Chennai"));
const Delhi = lazy(() => import("./pages/City-Pages/Delhi"));
const Bengaluru = lazy(() => import("./pages/City-Pages/Bengaluru"));
const Hyderabad = lazy(() => import("./pages/City-Pages/Hyderabad"));
const Guwahati = lazy(() => import("./pages/City-Pages/Guwahati"));
const Pune = lazy(() => import("./pages/City-Pages/Pune"));
const Jaipur = lazy(() => import("./pages/City-Pages/Jaipur"));
const Ahmedabad = lazy(() => import("./pages/City-Pages/Ahmedabad"));
const Lucknow = lazy(() => import("./pages/City-Pages/Lucknow"));
const Patna = lazy(() => import("./pages/City-Pages/Patna"));
const Bhopal = lazy(() => import("./pages/City-Pages/Bhopal"));
const Indore = lazy(() => import("./pages/City-Pages/Indore"));
const Nagpur = lazy(() => import("./pages/City-Pages/Nagpur"));
const Ranchi = lazy(() => import("./pages/City-Pages/Ranchi"));
const Jamshedpur = lazy(() => import("./pages/City-Pages/Jamshedpur"));
const Siliguri = lazy(() => import("./pages/City-Pages/Siliguri"));
const Raipur = lazy(() => import("./pages/City-Pages/Raipur"));
const Surat = lazy(() => import("./pages/City-Pages/Surat"));
const Bhubaneswar = lazy(() => import("./pages/City-Pages/Bhubaneswar"));
const Chandigarh = lazy(() => import("./pages/City-Pages/Chandigarh"));
const Coimbatore = lazy(() => import("./pages/City-Pages/Coimbatore"));
const Vellore = lazy(() => import("./pages/City-Pages/Vellore"));
const Kanpur = lazy(() => import("./pages/City-Pages/Kanpur"));
const Prayagraj = lazy(() => import("./pages/City-Pages/Prayagraj"));
const Vijayawada = lazy(() => import("./pages/City-Pages/Vijayawada"));
const Visakhapatnam = lazy(() => import("./pages/City-Pages/Visakhapatnam"));
const Amritsar = lazy(() => import("./pages/City-Pages/Amritsar"));
const Kochi = lazy(() => import("./pages/City-Pages/Kochi"));
const Madurai = lazy(() => import("./pages/City-Pages/Madurai"));
const Thiruvananthapuram = lazy(
  () => import("./pages/City-Pages/Thiruvananthapuram"),
);
const Mangaluru = lazy(() => import("./pages/City-Pages/Mangaluru"));
const Dehradun = lazy(() => import("./pages/City-Pages/Dehradun"));
const Agra = lazy(() => import("./pages/City-Pages/Agra"));
const Vadodara = lazy(() => import("./pages/City-Pages/Vadodara"));
const Nashik = lazy(() => import("./pages/City-Pages/Nashik"));
const Jabalpur = lazy(() => import("./pages/City-Pages/Jabalpur"));
const Meerut = lazy(() => import("./pages/City-Pages/Meerut"));
const Jodhpur = lazy(() => import("./pages/City-Pages/Jodhpur"));
const Jammu = lazy(() => import("./pages/City-Pages/Jammu"));
const Gwalior = lazy(() => import("./pages/City-Pages/Gwalior"));
const Rajkot = lazy(() => import("./pages/City-Pages/Rajkot"));
const Kota = lazy(() => import("./pages/City-Pages/Kota"));
const Gaya = lazy(() => import("./pages/City-Pages/Gaya"));
const Rourkela = lazy(() => import("./pages/City-Pages/Rourkela"));
const Deoghar = lazy(() => import("./pages/City-Pages/Deoghar"));
const Tirupati = lazy(() => import("./pages/City-Pages/Tirupati"));
const Kolhapur = lazy(() => import("./pages/City-Pages/Kolhapur"));
const Bhavnagar = lazy(() => import("./pages/City-Pages/Bhavnagar"));
const Bareilly = lazy(() => import("./pages/City-Pages/Bareilly"));
const Tiruchirappalli = lazy(
  () => import("./pages/City-Pages/Tiruchirappalli"),
);
const Ujjain = lazy(() => import("./pages/City-Pages/Ujjain"));
const Hubballi = lazy(() => import("./pages/City-Pages/Hubballi"));
// STATE PAGES
const Maharashtra = lazy(() => import("./pages/State-Pages/Maharashtra"));
const Gujarat = lazy(() => import("./pages/State-Pages/Gujarat"));
const UttarPradesh = lazy(() => import("./pages/State-Pages/UttarPradesh"));
const MadhyaPradesh = lazy(() => import("./pages/State-Pages/MadhyaPradesh"));
const TamilNadu = lazy(() => import("./pages/State-Pages/TamilNadu"));
const Rajasthan = lazy(() => import("./pages/State-Pages/Rajasthan"));
const Karnataka = lazy(() => import("./pages/State-Pages/Karnataka"));
const AndhraPradesh = lazy(() => import("./pages/State-Pages/AndhraPradesh"));
const Jharkhand = lazy(() => import("./pages/State-Pages/Jharkhand"));
const WestBengal = lazy(() => import("./pages/State-Pages/WestBengal"));
const Bihar = lazy(() => import("./pages/State-Pages/Bihar"));
const Kerala = lazy(() => import("./pages/State-Pages/Kerala"));
const Odisha = lazy(() => import("./pages/State-Pages/Odisha"));
const Assam = lazy(() => import("./pages/State-Pages/Assam"));
const Telangana = lazy(() => import("./pages/State-Pages/Telangana"));
const Chhattisgarh = lazy(() => import("./pages/State-Pages/Chhattisgarh"));
const Punjab = lazy(() => import("./pages/State-Pages/Punjab"));
const Uttarakhand = lazy(() => import("./pages/State-Pages/Uttarakhand"));
const DelhiState = lazy(() => import("./pages/State-Pages/Delhi"));
const ChandigarhState = lazy(() => import("./pages/State-Pages/Chandigarh"));
const JammuKashmir = lazy(() => import("./pages/State-Pages/JammuKashmir"));
// Google ADS
const LandingPage = lazy(() => import("./ads/LandingPage"));
const Core = lazy(() => import("./ads/Core"));
const Cost = lazy(() => import("./ads/Cost"));
const Location = lazy(() => import("./ads/Location"));

// Blogs
const BlogCard = lazy(() => import("./blogs/BlogCard"));
const DynamicBlog = lazy(() => import("./blogs/DynamicBlog"));

// Admin panel (lazy – never loaded for public visitors)
const AdminRoutes = lazy(() => import("./admin/AdminRoutes"));

// Loading fallback component
const PageLoader = () => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "60vh",
      width: "100%",
    }}
  >
    <div
      style={{
        width: "48px",
        height: "48px",
        border: "4px solid #e2e8f0",
        borderTop: "4px solid #2563eb",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }}
    />
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

// ✅ ScrollToTop Component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // optional for smooth scrolling
    });
  }, [pathname]);

  return null;
}

// Header/Footer are hidden inside the admin panel only
function HideOnAdmin({ children }) {
  const { pathname } = useLocation();
  return pathname.startsWith("/admin") ? null : children;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <HideOnAdmin>
        <Header />
      </HideOnAdmin>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/AboutSection" element={<AboutSection />} />

          <Route
            path="/TrainAmbulanceSection"
            element={<TrainAmbulanceSection />}
          />
          <Route path="/WhyChooseUs" element={<WhyChooseUs />} />
          <Route
            path="/TestimonialsSection"
            element={<TestimonialsSection />}
          />
          <Route path="/ContactSection" element={<ContactSection />} />
          <Route path="/Trainambulance" element={<Trainambulance />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Testimonial" element={<Testimonial />} />
          <Route path="/VideoPlayer" element={<VideoPlayer />} />
          <Route path="/Herobanner" element={<Herobanner />} />
          <Route path="/TermsAndConditions" element={<TermsAndConditions />} />
          <Route path="/Privacypolicy" element={<Privacypolicy />} />
          <Route path="/PaymentPage" element={<PaymentPage />} />
          <Route path="/Success" element={<Success />} />
          <Route path="/failure" element={<Failure />} />
          <Route path="*" element={<NotFound />} />

          {/* Location Page */}
          <Route path="/india" element={<India />} />
          {/* City Pages */}
          <Route
            path="/india/uttar-pradesh/train-ambulance-service-in-varanasi"
            element={<Train_ambulance_varanari />}
          />
          <Route
            path="/india/maharashtra/train-ambulance-service-in-mumbai"
            element={<TrainAmbulanceServiceMumbai />}
          />
          <Route
            path="/india/west-bengal/train-ambulance-service-in-kolkata"
            element={<TrainAmbulanceKolkata />}
          />
          <Route
            path="/india/tamil-nadu/train-ambulance-service-in-chennai"
            element={<Chennai />}
          />
          <Route
            path="/india/delhi/train-ambulance-service-in-delhi"
            element={<Delhi />}
          />
          <Route
            path="/india/karnataka/train-ambulance-service-in-bengaluru"
            element={<Bengaluru />}
          />
          <Route
            path="/india/telangana/train-ambulance-service-in-hyderabad"
            element={<Hyderabad />}
          />
          <Route
            path="/india/assam/train-ambulance-service-in-guwahati"
            element={<Guwahati />}
          />
          <Route
            path="/india/maharashtra/train-ambulance-service-in-pune"
            element={<Pune />}
          />
          <Route
            path="/india/rajasthan/train-ambulance-service-in-jaipur"
            element={<Jaipur />}
          />
          <Route
            path="/india/gujarat/train-ambulance-service-in-ahmedabad"
            element={<Ahmedabad />}
          />
          <Route
            path="/india/uttar-pradesh/train-ambulance-service-in-lucknow"
            element={<Lucknow />}
          />
          <Route
            path="/india/bihar/train-ambulance-service-in-patna"
            element={<Patna />}
          />
          <Route
            path="/india/madhya-pradesh/train-ambulance-service-in-bhopal"
            element={<Bhopal />}
          />
          <Route
            path="/india/madhya-pradesh/train-ambulance-service-in-indore"
            element={<Indore />}
          />
          <Route
            path="/india/maharashtra/train-ambulance-service-in-nagpur"
            element={<Nagpur />}
          />
          <Route
            path="/india/jharkhand/train-ambulance-service-in-ranchi"
            element={<Ranchi />}
          />
          <Route
            path="/india/jharkhand/train-ambulance-service-in-jamshedpur"
            element={<Jamshedpur />}
          />
          <Route
            path="/india/west-bengal/train-ambulance-service-in-siliguri"
            element={<Siliguri />}
          />
          <Route
            path="/india/chhattisgarh/train-ambulance-service-in-raipur"
            element={<Raipur />}
          />
          <Route
            path="/india/gujarat/train-ambulance-service-in-surat"
            element={<Surat />}
          />
          <Route
            path="/india/odisha/train-ambulance-service-in-bhubaneswar"
            element={<Bhubaneswar />}
          />
          <Route
            path="/india/chandigarh/train-ambulance-service-in-chandigarh"
            element={<Chandigarh />}
          />
          <Route
            path="/india/tamil-nadu/train-ambulance-service-in-coimbatore"
            element={<Coimbatore />}
          />
          <Route
            path="/india/tamil-nadu/train-ambulance-service-in-vellore"
            element={<Vellore />}
          />

          <Route
            path="/india/uttar-pradesh/train-ambulance-service-in-kanpur"
            element={<Kanpur />}
          />
          <Route
            path="/india/uttar-pradesh/train-ambulance-service-in-prayagraj"
            element={<Prayagraj />}
          />
          <Route
            path="/india/andhra-pradesh/train-ambulance-service-in-vijayawada"
            element={<Vijayawada />}
          />
          <Route
            path="/india/andhra-pradesh/train-ambulance-service-in-visakhapatnam"
            element={<Visakhapatnam />}
          />
          <Route
            path="/india/punjab/train-ambulance-service-in-amritsar"
            element={<Amritsar />}
          />
          <Route
            path="/india/kerala/train-ambulance-service-in-kochi"
            element={<Kochi />}
          />
          <Route
            path="/india/tamil-nadu/train-ambulance-service-in-madurai"
            element={<Madurai />}
          />
          <Route
            path="/india/kerala/train-ambulance-service-in-thiruvananthapuram"
            element={<Thiruvananthapuram />}
          />
          <Route
            path="/india/karnataka/train-ambulance-service-in-mangaluru"
            element={<Mangaluru />}
          />
          <Route
            path="/india/uttarakhand/train-ambulance-service-in-dehradun"
            element={<Dehradun />}
          />
          <Route
            path="/india/uttar-pradesh/train-ambulance-service-in-agra"
            element={<Agra />}
          />
          <Route
            path="/india/gujarat/train-ambulance-service-in-vadodara"
            element={<Vadodara />}
          />
          <Route
            path="/india/maharashtra/train-ambulance-service-in-nashik"
            element={<Nashik />}
          />
          <Route
            path="/india/madhya-pradesh/train-ambulance-service-in-jabalpur"
            element={<Jabalpur />}
          />
          <Route
            path="/india/uttar-pradesh/train-ambulance-service-in-meerut"
            element={<Meerut />}
          />
          <Route
            path="/india/rajasthan/train-ambulance-service-in-jodhpur"
            element={<Jodhpur />}
          />
          <Route
            path="/india/jammu-and-kashmir/train-ambulance-service-in-jammu"
            element={<Jammu />}
          />
          <Route
            path="/india/madhya-pradesh/train-ambulance-service-in-gwalior"
            element={<Gwalior />}
          />
          <Route
            path="/india/gujarat/train-ambulance-service-in-rajkot"
            element={<Rajkot />}
          />
          <Route
            path="/india/rajasthan/train-ambulance-service-in-kota"
            element={<Kota />}
          />
          <Route
            path="/india/bihar/train-ambulance-service-in-gaya"
            element={<Gaya />}
          />
          <Route
            path="/india/odisha/train-ambulance-service-in-rourkela"
            element={<Rourkela />}
          />
          <Route
            path="/india/jharkhand/train-ambulance-service-in-deoghar"
            element={<Deoghar />}
          />
          <Route
            path="/india/andhra-pradesh/train-ambulance-service-in-tirupati"
            element={<Tirupati />}
          />
          <Route
            path="/india/maharashtra/train-ambulance-service-in-kolhapur"
            element={<Kolhapur />}
          />
          <Route
            path="/india/gujarat/train-ambulance-service-in-bhavnagar"
            element={<Bhavnagar />}
          />
          <Route
            path="/india/uttar-pradesh/train-ambulance-service-in-bareilly"
            element={<Bareilly />}
          />
          <Route
            path="/india/tamil-nadu/train-ambulance-service-in-tiruchirappalli"
            element={<Tiruchirappalli />}
          />
          <Route
            path="/india/madhya-pradesh/train-ambulance-service-in-ujjain"
            element={<Ujjain />}
          />
          <Route
            path="/india/karnataka/train-ambulance-service-in-hubballi"
            element={<Hubballi />}
          />

          {/* STATE PAGES */}
          <Route path="/india/maharashtra" element={<Maharashtra />} />
          <Route path="/india/gujarat" element={<Gujarat />} />
          <Route path="/india/uttar-pradesh" element={<UttarPradesh />} />
          <Route path="/india/madhya-pradesh" element={<MadhyaPradesh />} />
          <Route path="/india/tamil-nadu" element={<TamilNadu />} />
          <Route path="/india/rajasthan" element={<Rajasthan />} />
          <Route path="/india/karnataka" element={<Karnataka />} />
          <Route path="/india/andhra-pradesh" element={<AndhraPradesh />} />
          <Route path="/india/jharkhand" element={<Jharkhand />} />
          <Route path="/india/west-bengal" element={<WestBengal />} />
          <Route path="/india/bihar" element={<Bihar />} />
          <Route path="/india/kerala" element={<Kerala />} />
          <Route path="/india/odisha" element={<Odisha />} />
          <Route path="/india/assam" element={<Assam />} />
          <Route path="/india/telangana" element={<Telangana />} />
          <Route path="/india/chhattisgarh" element={<Chhattisgarh />} />
          <Route path="/india/punjab" element={<Punjab />} />
          <Route path="/india/uttarakhand" element={<Uttarakhand />} />
          <Route path="/india/delhi" element={<DelhiState />} />
          <Route path="/india/chandigarh" element={<ChandigarhState />} />
          <Route path="/india/jammu-and-kashmir" element={<JammuKashmir />} />
          {/* ----------------Ads--------------- */}
          <Route path="/train-ambulance-services" element={<LandingPage />} />
          <Route path="/rail-ambulance-services" element={<Core />} />
          <Route
            path="/train-ambulance-service-across-india"
            element={<Cost />}
          />
          <Route path="/pan-india" element={<Location />} />

          {/* -----------blogs------------------- */}
          <Route path="/blogs" element={<BlogCard />} />

          {/* Legacy blog URLs now use the CMS-backed article renderer. */}
          <Route
            path="/train-ambulance-service-in-varanasi"
            element={
              <DynamicBlog slugOverride="train-ambulance-service-in-varanasi" />
            }
          />
          <Route
            path="/train-ambulance-from-kolkata-to-vellore"
            element={
              <DynamicBlog slugOverride="train-ambulance-from-kolkata-to-vellore" />
            }
          />
          <Route
            path="/train-ambulance-process"
            element={<DynamicBlog slugOverride="train-ambulance-process" />}
          />
          <Route
            path="/train-ambulance-eligibility"
            element={<DynamicBlog slugOverride="train-ambulance-eligibility" />}
          />
          <Route
            path="/train-ambulance-safety"
            element={<DynamicBlog slugOverride="train-ambulance-safety" />}
          />
          <Route
            path="/train-ambulance-for-bedridden-patients"
            element={
              <DynamicBlog slugOverride="train-ambulance-for-bedridden-patients" />
            }
          />

          {/* All /blogs/:slug pages, including formerly hardcoded pages, use CMS data. */}
          <Route path="/blogs/:slug" element={<DynamicBlog />} />

          {/* Admin panel */}
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Routes>
      </Suspense>
      <HideOnAdmin>
        <Footer />
      </HideOnAdmin>
    </Router>
  );
}

export default App;
