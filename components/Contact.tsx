import React, { useState } from 'react';
import Section from './ui/Section';
import { Phone, MapPin, Mail, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', class: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: '', phone: '', class: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <Section id="enquiry" className="bg-white" dark>
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <span className="text-accent-400 font-bold tracking-widest uppercase text-sm">Get in Touch</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-2 mb-6">
            Join the Sanskar Family
          </h2>
          <p className="text-blue-200 text-lg mb-10 leading-relaxed">
            Ready to give your child the best education in Hajipur? Contact us today to schedule a visit or inquire about admissions.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-lg">
                <MapPin className="text-accent-400 w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Location</h4>
                <p className="text-blue-200 mt-1">Hajipur – Mahnar Road, Hajipur, Bihar</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-lg">
                <Phone className="text-accent-400 w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Phone Numbers</h4>
                <div className="flex flex-col gap-1 mt-1">
                  <a href="tel:+916203333230" className="text-blue-200 hover:text-white transition-colors">+91 6203333230</a>
                  <a href="tel:+917991179374" className="text-blue-200 hover:text-white transition-colors">+91 7991179374</a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {/* Map Container */}
              <div className="w-full h-64 bg-slate-100 rounded-2xl overflow-hidden shadow-lg border border-slate-200 relative group">
                <iframe
                  title="Sanskar Classes Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.386068832626!2d85.29161153091032!3d25.66135245689715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDM5JzQwLjkiTiA4NcKwMTcnMjkuOCJF!5e0!3m2!1sen!2sin!4v1709845321657!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="group-hover:opacity-100 transition-opacity"
                ></iframe>
              </div>

              {/* Get Directions Button */}
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=25.66135245689715,85.29161153091032"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white border-2 border-accent-500 text-accent-600 hover:bg-accent-50 hover:text-accent-700 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
              >
                <MapPin size={20} />
                Get Directions
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <h3 className="text-2xl font-bold text-primary-900 mb-6">Enquiry Form</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                required
                value={formState.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-300 transform focus:scale-[1.01] text-slate-900"
                placeholder="Student Name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formState.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-300 transform focus:scale-[1.01] text-slate-900"
                  placeholder="Mobile No."
                />
              </div>
              <div>
                <label htmlFor="class" className="block text-sm font-medium text-slate-700 mb-1">Class</label>
                <select
                  name="class"
                  value={formState.class}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-300 transform focus:scale-[1.01] text-slate-900 bg-white"
                >
                  <option value="">Select Class</option>
                  {[...Array(10)].map((_, i) => (
                    <option key={i} value={i + 1}>Class {i + 1}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message (Optional)</label>
              <textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-300 transform focus:scale-[1.01] text-slate-900 resize-none"
                placeholder="Any specific query?"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              {submitted ? "Message Sent!" : <><Send size={18} /> Send Inquiry</>}
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
};

export default Contact;