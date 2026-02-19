import React from 'react';
import Section from './ui/Section';
import { Check } from 'lucide-react';

const Courses: React.FC = () => {
  const courses = [
    {
      title: "Foundation",
      classes: "Class 1st to 5th",
      description: "Building a strong base in Mathematics, Science, and Languages.",
      features: ["Basic Concept Clarity", "Handwriting Improvement", "Regular Homework Checks", "Fun Learning Methods"],
      color: "border-blue-200 bg-blue-50/50"
    },
    {
      title: "Pre-Board",
      classes: "Class 6th to 8th",
      description: "Transitioning to advanced concepts and preparing for higher secondary rigor.",
      features: ["Subject-wise Specialization", "Weekly Unit Tests", "Science Practical Knowledge", "Maths Foundation"],
      color: "border-indigo-200 bg-indigo-50/50"
    },
    {
      title: "Board Target",
      classes: "Class 9th & 10th",
      description: "Rigorous preparation for Board Exams with focus on scoring high percentages.",
      features: ["CBSE & Bihar Board Focus", "Previous Year Papers", "Model Test Series", "Exam Strategy Workshops"],
      color: "border-accent-200 bg-accent-50/50",
      featured: true
    }
  ];

  return (
    <Section id="courses" className="bg-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <span className="text-accent-600 font-bold tracking-widest uppercase text-sm">Our Courses</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mt-2">
            Structured Learning Programs
          </h2>
          <p className="text-slate-600 mt-4 text-lg">
            We offer specialized coaching for <strong>CBSE</strong> and <strong>Bihar Board</strong> students, ensuring a curriculum that meets the specific needs of each board.
          </p>
        </div>

        <div className="flex gap-4">
          <span className="px-4 py-2 bg-slate-100 rounded-lg text-slate-700 font-semibold text-sm">CBSE Board</span>
          <span className="px-4 py-2 bg-slate-100 rounded-lg text-slate-700 font-semibold text-sm">Bihar Board</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {courses.map((course, idx) => (
          <div
            key={idx}
            className={`relative p-8 rounded-3xl border-2 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${course.color} ${course.featured ? 'shadow-xl ring-4 ring-accent-100 border-accent-400' : 'hover:shadow-lg border-transparent'}`}
          >
            {course.featured && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Most Popular
              </div>
            )}
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-slate-900">{course.classes}</h3>
              <p className="text-primary-700 font-medium mt-1">{course.title}</p>
            </div>

            <p className="text-slate-600 text-center mb-8 text-sm leading-relaxed">
              {course.description}
            </p>

            <ul className="space-y-4">
              {course.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                  <div className="mt-0.5 bg-white rounded-full p-1 shadow-sm">
                    <Check size={12} className="text-primary-600" />
                  </div>
                  {feat}
                </li>
              ))}
            </ul>

            <button
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full mt-8 py-3 rounded-xl border border-primary-900/10 hover:bg-primary-900 hover:text-white transition-colors font-semibold text-primary-900"
            >
              Enquire Now
            </button>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Courses;