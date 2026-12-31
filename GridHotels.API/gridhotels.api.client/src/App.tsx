import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteImagesProvider } from './context/SiteImagesContext';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AboutUsPage } from './pages/AboutUsPage';
import { CorporateTravelsPage } from './pages/CorporateTravelsPage';
import { PropertyOwnersPage } from './pages/PropertyOwnersPage';
import { ContactUsPage } from './pages/ContactUsPage';

export function App() {
    return (
        <BrowserRouter>
            <SiteImagesProvider>
                <SmoothScroll />
                <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-zinc-800">
                    <Navbar />
                    <main className="flex-1">
                        <Routes>
                            <Route path="/" element={<AboutUsPage />} />
                            <Route path="/corporate-travels" element={<CorporateTravelsPage />} />
                            <Route path="/property-owners" element={<PropertyOwnersPage />} />
                            <Route path="/contact-us" element={<ContactUsPage />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </SiteImagesProvider>
        </BrowserRouter>
    );
}

export default App;