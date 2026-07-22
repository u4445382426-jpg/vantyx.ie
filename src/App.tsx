import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeTab from './components/HomeTab';
import ServicesTab from './components/ServicesTab';
import CaseStudiesTab from './components/CaseStudiesTab';
import WebDesignTab from './components/WebDesignTab';
import DigitalMarketingTab from './components/DigitalMarketingTab';
import BlogTab from './components/BlogTab';
import { ActiveTab, ServiceSubTab } from './types';
import { ShieldCheck, Info } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    try {
      const saved = localStorage.getItem('vantyx_active_tab');
      if (saved && ['home', 'services', 'case-studies', 'web-design', 'digital-marketing', 'blog'].includes(saved)) {
        return saved as ActiveTab;
      }
    } catch (e) {
      console.error('Error reading localStorage for activeTab:', e);
    }
    return 'home';
  });

  const [serviceSubTab, setServiceSubTab] = useState<ServiceSubTab>(() => {
    try {
      const saved = localStorage.getItem('vantyx_service_sub_tab');
      if (saved && ['speed2lead', 'seo-google-ads', 'meta-ads', 'email-marketing'].includes(saved)) {
        return saved as ServiceSubTab;
      }
    } catch (e) {
      console.error('Error reading localStorage for serviceSubTab:', e);
    }
    return 'speed2lead';
  });

  const [loading, setLoading] = useState(true);
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [loadingText, setLoadingText] = useState('Connecting to Vantyx...');

  // Persist activeTab to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('vantyx_active_tab', activeTab);
    } catch (e) {
      console.error('Error writing activeTab to localStorage:', e);
    }
  }, [activeTab]);

  // Persist serviceSubTab to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('vantyx_service_sub_tab', serviceSubTab);
    } catch (e) {
      console.error('Error writing serviceSubTab to localStorage:', e);
    }
  }, [serviceSubTab]);

  // Super-optimized loading screen diagnostic ticker
  useEffect(() => {
    let current = 0;
    const texts = [
      'Connecting to Vantyx...',
      'Synchronizing live lead pipelines...',
      'Launching Vantyx console...',
    ];

    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 8; // even faster, high responsiveness
      if (current >= 100) {
        current = 100;
        setLoadingPercent(100);
        setLoadingText('Connection secure. Launching Vantyx...');
        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
        }, 200); // quick fade cushion
      } else {
        setLoadingPercent(current);
        const textIdx = Math.min(
          texts.length - 1,
          Math.floor((current / 100) * texts.length)
        );
        setLoadingText(texts[textIdx]);
      }
    }, 30); // ~500ms snappy loading cycle

    return () => clearInterval(interval);
  }, []);

  // Smooth scroll helper to booking form
  const navigateToBooking = () => {
    setActiveTab('home');
    // Allow React state transition to complete before triggering scroll query
    setTimeout(() => {
      const el = document.getElementById('booking-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        // Fallback to top if element not mounted
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    }, 150);
  };

  const navigateToServices = (sub: ServiceSubTab) => {
    setActiveTab('services');
    setServiceSubTab(sub);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SEO Schema dynamic ingestion on load
  useEffect(() => {
    // Add rich schema metadata for Vantyx as Tipperary LocalBusiness and FAQ schema
    const schemaData = [
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Vantyx Lead Systems Ltd",
        "image": "https://ais-pre-bdf3rbk75ergcb7npyfbhd-86360367697.europe-west1.run.app/assets/logo.png",
        "@id": "https://vantyx.ie",
        "url": "https://vantyx.ie",
        "telephone": "+353620000",
        "priceRange": "$$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Main Street",
          "addressLocality": "Tipperary",
          "addressRegion": "Tipperary",
          "postalCode": "E34 XY88",
          "addressCountry": "IE"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 52.4736,
          "longitude": -8.1619
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          "opens": "09:00",
          "closes": "17:30"
        },
        "sameAs": [
          "https://www.linkedin.com/company/vantyx",
          "https://twitter.com/vantyx"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How does Vantyx's pay-per-lead model work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "With Vantyx, you pay a risk-aligned down payment for your first lead batch, and thereafter you are only charged on a per-lead basis when a pre-screened, qualified buyer lands directly in your CRM. There are zero monthly retainer fees, design fees, or ad setup overheads."
            }
          },
          {
            "@type": "Question",
            "name": "How fast is the Vantyx setup and deployment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We deploy our custom-vetted lead generation infrastructure in under 12 hours from the moment your down payment clears. Campaigns go live and start capturing traffic immediately on search and social channels."
            }
          },
          {
            "@type": "Question",
            "name": "What parameters qualify a lead before delivery?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Every lead is funneled through our interactive pre-screening quiz. We validate their project budget, timelines, and decision authority before syncing full transcripts directly into your CRM."
            }
          },
          {
            "@type": "Question",
            "name": "What is the difference between Pay-Per-Lead (PPL) and Pay-Per-Shown-Appointment (PPSA)?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Under the PPL model, you pay strictly for qualified, pre-screened leads. Under the PPSA model, we integrate a dedicated outbound appointment-setting cell to follow up, nurture, and schedule direct sales calls on your team's calendar; you pay only when the appointment actively shows up."
            }
          },
          {
            "@type": "Question",
            "name": "Does Vantyx integrate with my existing CRM?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we build custom webhooks that integrate seamlessly with HubSpot, Salesforce, Pipedrive, GoHighLevel, or any standard webhook-compatible CRM system to pipe leads or appointments in real-time."
            }
          }
        ]
      }
    ];

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#060608] z-50 flex flex-col items-center justify-center p-6 select-none text-white">
        {/* Subtle glowing gold accent in the background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-vx-yellow/[0.04] rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10 text-center animate-pulse">
          {/* Vantyx Logo Image in loading screen */}
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="relative">
              <img
                src="https://res.cloudinary.com/diwxs2xe8/image/upload/v1781975346/erasebg-transformed_ies8rk.png"
                alt="Vantyx"
                className="h-20 sm:h-24 md:h-28 w-auto object-contain brightness-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -inset-2 rounded-full bg-vx-yellow/5 blur-md opacity-40"></div>
            </div>
            
            <div className="space-y-1">
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">
                CONNECTING TO SYSTEMS
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-vx-black text-white flex flex-col justify-between selection:bg-vx-yellow selection:text-vx-black">
      {/* Top sticky Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        serviceSubTab={serviceSubTab}
        setServiceSubTab={setServiceSubTab}
        onNavigateToBooking={navigateToBooking}
      />

      {/* Main active route rendering */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomeTab
            onNavigateToBooking={navigateToBooking}
            onNavigateToServices={navigateToServices}
          />
        )}

        {activeTab === 'services' && (
          <ServicesTab
            subTab={serviceSubTab}
            setSubTab={setServiceSubTab}
            onNavigateToBooking={navigateToBooking}
          />
        )}

        {activeTab === 'case-studies' && (
          <CaseStudiesTab onNavigateToBooking={navigateToBooking} />
        )}

        {activeTab === 'web-design' && (
          <WebDesignTab onNavigateToBooking={navigateToBooking} />
        )}

        {activeTab === 'digital-marketing' && (
          <DigitalMarketingTab
            onNavigateToBooking={navigateToBooking}
            onNavigateToServices={navigateToServices}
          />
        )}

        {activeTab === 'blog' && <BlogTab />}
      </main>

      {/* Bottom Footer block */}
      <Footer
        setActiveTab={setActiveTab}
        setServiceSubTab={setServiceSubTab}
        onNavigateToBooking={navigateToBooking}
      />
    </div>
  );
}
