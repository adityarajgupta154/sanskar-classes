import React from 'react';
import Section from './ui/Section';
import { BookOpen, Clock, Users, Award, ClipboardList, PenTool } from 'lucide-react';

const features = [
  {
    icon: <ClipboardList className="w-8 h-8 text-primary-600" />,
    title: "Free Weekly Tests",
    description: "Regular assessment every week to track progress and identify areas of improvement free of cost."
  },
  {
    icon: <BookOpen className="w-8 h-8 text-accent-500" />,
    title: "Complete Study Notes",
    description: "Comprehensive and structured notes for all subjects to simplify complex topics."
  },
  {
    icon: <Users className="w-8 h-8 text-primary-600" />,
    title: "Expert Guidance",
    description: "Direct mentorship by Gaurav Sir & Nikhil Sir ensures personal attention for every student."
  },
  {
    icon: <PenTool className="w-8 h-8 text-accent-500" />,
    title: "Answer Writing Skills",
    description: "Special focus on how to write answers effectively for board exams to maximize scoring."
  },
  {
    icon: <Clock className="w-8 h-8 text-primary-600" />,
    title: "Doubt Clearing Sessions",
    description: "Extra time allocated specifically for clearing individual doubts and concept reinforcement."
  },
  {
    icon: <Award className="w-8 h-8 text-accent-500" />,
    title: "Result Oriented",
    description: "A proven track record of producing toppers in both CBSE and Bihar Board examinations."
  }
];

const Features: React.FC = () => {
  return (
    <Section className="bg-slate-50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-primary-600 font-bold tracking-widest uppercase text-sm">Why Choose Us</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mt-2">
          We Don't Just Teach, We Mentor
        </h2>
        <p className="text-slate-600 mt-4 text-lg">
          Our methodology focuses on holistic development, ensuring students excel in academics while building confidence.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-primary-100 transition-all duration-500 hover:-translate-y-1 group"
          >
            <div className="bg-primary-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-700 transition-colors">
              {feature.title}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Features;