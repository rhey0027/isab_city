"use client";


import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { websiteContent } from '@/components/Navbar';
import { MapPin, Phone, Image, Mail } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

// Define the color palette from the design plan
const colors = {
  primary: '#007BFF',
  secondary: '#192A56',
  accent: '#00BFA5',
  background: '#F8F9FA',
  text: '#495057',
};


// Component for the hero slider
const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = websiteContent.slider;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000); // Auto-advance every 5 seconds
    return () => clearInterval(timer);
  }, [currentSlide]);

  return (
    <div className="relative w-full h-screen overflow-hidden" id="home">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-8 text-center">
            <div className="max-w-2xl text-white">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-['Poppins'] font-bold mb-4">
                {slide.title}
              </h1>
              <p className="text-lg sm:text-xl font-['Inter'] mb-6">
                {slide.description}
              </p>
              <button className="px-6 py-3 bg-accent text-white font-bold rounded-full hover:bg-opacity-90 transition-colors duration-300 shadow-lg">
                Learn More
              </button>
            </div>
          </div>
        </div>
      ))}
      
      {/* Slider Controls */}
      <div className="absolute inset-y-0 left-0 flex items-center">
        <button onClick={prevSlide} className="p-2 bg-black bg-opacity-50 text-white rounded-r-full hover:bg-opacity-75 transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center">
        <button onClick={nextSlide} className="p-2 bg-black bg-opacity-50 text-white rounded-l-full hover:bg-opacity-75 transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      
      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              index === currentSlide ? 'bg-white' : 'bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// Component for a section with a title and content
const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id={id} ref={ref} className={`py-16 md:py-24 container mx-auto px-4 transition-opacity duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}>
      <h2 className="text-3xl md:text-4xl font-['Poppins'] font-bold text-secondary text-center mb-12">
        {title}
      </h2>
      {children}
    </section>
  );
};

// Main application component
export default function App() {
  return (
    <div className="bg-background text-text">
      <Navbar />
      <main className="pt-20"> {/* Add padding to prevent content from being hidden behind the fixed navbar */}
        
        {/* Hero Slider Section */}
        <HeroSlider />
        
        {/* Quick Links & Services Section */}
        <Section id="services" title="Quick Links & Services">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {websiteContent.services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-center mb-4 text-primary">
                  {service.icon}
                </div>
                <h3 className="text-xl font-['Poppins'] font-semibold text-secondary mb-2">
                  {service.title}
                </h3>
                <p className="text-sm font-['Inter']">{service.description}</p>
              </div>
            ))}
          </div>
        </Section>
        
        {/* Latest News & Events Section */}
        <Section id="news" title="Latest News & Events">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {websiteContent.news.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <span className="text-xs text-gray-500 font-['Inter']">{item.date}</span>
                  <h3 className="text-lg font-['Poppins'] font-semibold text-secondary my-2">{item.title}</h3>
                  <p className="text-sm text-text font-['Inter'] mb-4">{item.excerpt}</p>
                  <a href="#" className="text-primary hover:underline transition-colors duration-300">Read More</a>
                </div>
              </div>
            ))}
          </div>
        </Section>
        
        {/* About Us Section */}
        <Section id="about" title="About Us">
          <div className="flex flex-col lg:flex-row items-center lg:space-x-8">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <img src={websiteContent.about.image} alt="Isabela City Hall" className="rounded-2xl shadow-lg w-full" />
            </div>
            <div className="lg:w-1/2 font-['Inter'] text-lg text-text leading-relaxed">
              <p>{websiteContent.about.description}</p>
            </div>
          </div>
        </Section>
        
        {/* Official Directory Section */}
        <Section id="contact" title="Official Directory">
          <div className="max-w-3xl mx-auto space-y-4">
            {websiteContent.directory.map((entry, index) => (
              <div key={index} className="bg-white p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-xl font-['Poppins'] font-semibold text-secondary">{entry.department}</h4>
                <p className="text-text mt-2"><span className="font-semibold">Email:</span> {entry.contact}</p>
                <p className="text-text"><span className="font-semibold">Phone:</span> {entry.phone}</p>
              </div>
            ))}
          </div>
        </Section>
        
        {/* Photo Gallery Section */}
        <Section id="gallery" title="Photo Gallery">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {websiteContent.gallery.map((image, index) => (
              <div key={index} className="rounded-2xl overflow-hidden shadow-md group">
                <img src={image} alt={`Gallery Image ${index + 1}`} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
          </div>
        </Section>

      </main>
      
      {/* Footer Section */}
      <footer className="bg-secondary text-white py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-['Poppins'] font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 font-['Inter'] text-sm">
              <li className="flex items-center justify-center md:justify-start space-x-2"><MapPin size={16} /><span>{websiteContent.footer.address}</span></li>
              <li className="flex items-center justify-center md:justify-start space-x-2"><Phone size={16} /><span>{websiteContent.footer.phone}</span></li>
              <li className="flex items-center justify-center md:justify-start space-x-2"><Mail size={16} /><span>{websiteContent.footer.email}</span></li>
            </ul>
          </div>
          
          {/* Social Media & Links */}
          <div>
            <h4 className="text-xl font-['Poppins'] font-bold mb-4">Connect</h4>
            <div className="flex justify-center md:justify-start space-x-4 mb-4">
              {websiteContent.footer.social.map((link, index) => (
                <a key={index} href={link.link} className="text-white hover:text-accent transition-colors duration-300">
                  {link.icon}
                </a>
              ))}
            </div>
            <h4 className="text-xl font-['Poppins'] font-bold mb-4">Important Links</h4>
            <ul className="space-y-1 font-['Inter'] text-sm">
              {websiteContent.footer.links.map((link, index) => (
                <li key={index}><a href="#" className="hover:underline">{link}</a></li>
              ))}
            </ul>
          </div>
          
          {/* Copyright */}
          <div className="flex flex-col items-center md:items-start text-sm font-['Inter']">
            <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold mb-4">IC</div>
            <p className="mt-auto">{websiteContent.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
