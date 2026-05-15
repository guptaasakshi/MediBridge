// src/pages/LandingPage.jsx
import Navbar from '../components/landing/Navbar'
import HeroSection from '../components/landing/HeroSection'
import Features from '../components/landing/Features'
import HowItWorks from '../components/landing/HowItWorks'
import Footer from '../components/landing/Footer'

export default function LandingPage() {
    return (
        <div className="bg-gray-50 text-gray-800">
            <Navbar />
            <HeroSection />
            <Features />
            <HowItWorks />
            <Footer />
        </div>
    )
}