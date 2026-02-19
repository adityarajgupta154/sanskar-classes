import React from 'react';
import Section from './ui/Section';

const Faculty: React.FC = () => {
  return (
    <Section id="faculty" className="bg-slate-50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-primary-600 font-bold tracking-widest uppercase text-sm">Mentors</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mt-2">
          Meet Your Guides
        </h2>
        <p className="text-slate-600 mt-4 text-lg">
          Experienced educators dedicated to shaping the future of students in Hajipur.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Gaurav Sir */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col md:flex-row group h-full border border-slate-100">
          <div className="md:w-5/12 h-80 md:h-auto overflow-hidden relative bg-slate-200">
            <img
              src="https://gcdnb.pbrd.co/images/nXrMWs1Xeujq.png?o=1"
              alt="Gaurav Sir - Director of Sanskar Classes"
              className="w-full h-full object-cover object-[50%_15%] md:object-top transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                // Fallback if local image is missing
                (e.target as HTMLImageElement).src = 'https://gcdnb.pbrd.co/images/nXrMWs1Xeujq.png?o=1';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent md:hidden"></div>
            <div className="absolute bottom-4 left-4 text-white font-bold md:hidden text-lg">Gaurav Sir</div>
          </div>
          <div className="p-8 md:w-7/12 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-slate-900 hidden md:block mb-1">Gaurav Sir</h3>
            <p className="text-accent-600 font-bold uppercase text-xs tracking-wider mb-4">Senior Faculty</p>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Known for his disciplined approach and unique teaching methodology. Gaurav Sir specializes in simplifying complex mathematical concepts and fostering a scientific temper in students.
            </p>
            <div className="mt-auto flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100">Mathematics</span>
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100">Science</span>
            </div>
          </div>
        </div>

        {/* Nikhil Sir */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col md:flex-row group h-full border border-slate-100">
          <div className="md:w-5/12 h-80 md:h-auto overflow-hidden relative bg-slate-200">
            <img
              src="https://gcdnb.pbrd.co/images/hGCtbQ73QJGb.png?o=1"
              alt="Nikhil Sir - Senior Faculty"
              className="w-full h-full object-cover object-[50%_20%] md:object-top transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                // Fallback if local image is missing
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent md:hidden"></div>
            <div className="absolute bottom-4 left-4 text-white font-bold md:hidden text-lg">Nikhil Sir</div>
          </div>
          <div className="p-8 md:w-7/12 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-slate-900 hidden md:block mb-1">Nikhil Sir</h3>
            <p className="text-accent-600 font-bold uppercase text-xs tracking-wider mb-4">Senior Faculty & Motivator</p>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              A dedicated mentor who focuses on building strong linguistic foundations. Nikhil Sir is celebrated for his ability to motivate students and guide them toward academic excellence.
            </p>
            <div className="mt-auto flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-bold border border-orange-100">English</span>
              <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-bold border border-orange-100">Social Science</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Faculty;