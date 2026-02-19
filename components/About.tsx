import React, { useState } from 'react';
import Section from './ui/Section';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  // State to handle image loading errors (common with Google Drive links)
  const [imgError, setImgError] = useState(false);

  const highlights = [
    "Disciplined Learning Environment",
    "Personalized Attention to Every Student",
    "Regular Parent-Teacher Meetings",
    "Focus on Concept Building"
  ];

  // The fixed Direct Link for Google Drive
  const driveImage = "https://drive.google.com/uc?export=view&id=1G1RYB8N6cmlCdG3-wJfxcBd_pCo1jM_r";
  
  // High-quality fallback in case Google Drive hits rate limits
  const fallbackImage = "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80";

  return (
    <Section id="about" className="bg-white">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 relative">
           <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-100 rounded-full z-0"></div>
           <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-100 rounded-full z-0"></div>
           
           {/* 
              Optimized Image Loading:
              1. Uses the corrected /uc?export=view Google Drive link.
              2. onError handler switches to fallback if Drive blocks the request.
              3. loading="lazy" improves performance.
           */}
           <img 
            src={imgError ? fallbackImage : driveImage}
            onError={() => setImgError(true)}
            loading="lazy"
            alt="Students studying at Sanskar Classes" 
            className="relative z-10 rounded-2xl shadow-xl w-full object-cover h-[400px] bg-slate-100"
           />
        </div>
        
        <div className="order-1 md:order-2 space-y-6">
          <span className="text-accent-600 font-bold tracking-widest uppercase text-sm">About Institute</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
            Dedicated to Academic Excellence & Moral Values
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            At <strong>Sanskar Classes</strong>, we believe that education is not just about rote learning but about building a strong foundation for the future. Located on Hajipur–Mahnar Road, our institute has been a beacon of quality education for students of CBSE and Bihar Board.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Under the expert guidance of <strong>Gaurav Sir</strong> and <strong>Nikhil Sir</strong>, we nurture young minds to achieve their highest potential through rigorous practice, regular assessment, and systematic study plans.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                <span className="font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;