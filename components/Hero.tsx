import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary-900">
      {/* Background overlay with image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://i.pinimg.com/736x/6d/99/a5/6d99a5f11b0cbd5d6fb54004803a1807.jpg"
          alt="Sanskar Classes Logo"
          className="w-full h-full object-contain opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-900/90 to-primary-800/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white space-y-8"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight">
            Shape Your Future with <span className="text-accent-400">Sanskar</span> Classes
          </h1>

          <p className="text-lg md:text-xl text-blue-100 max-w-lg leading-relaxed">
            Empowering students from Class 1st to 10th (CBSE & Bihar Board) with discipline, quality education, and result-oriented guidance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#enquiry"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-accent-500/30 flex items-center justify-center gap-2"
            >
              Enquire Now <ArrowRight size={20} />
            </a>
            <a
              href="#courses"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-lg font-bold text-lg transition-all flex items-center justify-center"
            >
              Explore Courses
            </a>
          </div>

          <div className="pt-8 border-t border-white/10 flex gap-8">
            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-sm text-blue-200 uppercase tracking-wider">Pass Rate</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">10+</p>
              <p className="text-sm text-blue-200 uppercase tracking-wider">Years Exp.</p>
            </div>
          </div>
        </motion.div>

        {/* Decorative Right Side (Hidden on mobile mostly) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[400px] md:h-[600px] mt-12 md:mt-0 w-full"
        >
          <div className="absolute top-10 right-0 md:right-10 w-full md:w-64 h-80 bg-accent-500 rounded-2xl -rotate-6 opacity-20 transform scale-90 md:scale-100"></div>
          <div className="absolute top-0 right-0 md:right-20 w-full md:w-80 h-80 md:h-96 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-4 md:p-6 flex flex-col justify-end">
            <div className="h-full w-full bg-slate-800 rounded-xl overflow-hidden relative">
              <img
                src="https://i.pinimg.com/736x/1c/5a/ba/1c5aba1925d31e7e1748008620dbf117.jpg"
                alt="Classroom"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white font-bold">Concept Clarity</p>
                <p className="text-white/80 text-sm">Focus on fundamentals</p>
              </div>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 md:bottom-10 left-1/2 md:left-[-20px] lg:left-10 transform -translate-x-1/2 md:translate-x-0 w-64 h-auto md:h-64 bg-white rounded-xl shadow-2xl p-6 flex flex-col items-start justify-center gap-4 z-20"
          >
            <div className="p-3 bg-primary-50 rounded-full">
              <Star className="text-primary-600 w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Top Results</h3>
              <p className="text-slate-600 mt-1 text-sm">Consistent academic excellence in board exams.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;