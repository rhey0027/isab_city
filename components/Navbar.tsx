"use client";

import { useState } from "react";
import { Search, Menu, X, Mail, MapPin, Phone, Newspaper, Users, Landmark, Image } from 'lucide-react';
import { FaFacebook, FaTwitter } from "react-icons/fa";

// Define the content for the website
export const websiteContent = {
  header: {
    logoText: 'Isabela City, Basilan',
    navLinks: [
      { name: 'Home', href: '#home' },
      { name: 'About Us', href: '#about' },
      { name: 'Services', href: '#services' },
      { name: 'News & Events', href: '#news' },
      { name: 'Contact', href: '#contact' },
    ],
  },
  slider: [
    {
      title: 'Isabela City Celebrates Founding Anniversary',
      description: 'Join us as we commemorate a year of progress and community. Special events and festivities await.',
      image: 'https://placehold.co/1920x1080/007BFF/FFFFFF?text=Founding+Anniversary',
    },
    {
      title: 'New Public Services Portal Launched',
      description: 'Access government services and forms online for a more convenient experience.',
      image: 'https://placehold.co/1920x1080/00BFA5/FFFFFF?text=New+Services+Portal',
    },
    {
      title: 'City-Wide Clean-Up Drive',
      description: 'Volunteer with your community to help keep our city clean and beautiful.',
      image: 'https://placehold.co/1920x1080/192A56/FFFFFF?text=Clean-Up+Drive',
    },
  ],
  services: [
    { title: 'Business Permits', icon: <Landmark size={48} />, description: 'Application and renewal of business permits.' },
    { title: 'Tax Payments', icon: <Newspaper size={48} />, description: 'Payment of real property and business taxes.' },
    { title: 'Public Health', icon: <Users size={48} />, description: 'Information on health services and programs.' },
    { title: 'City Directory', icon: <Mail size={48} />, description: 'Contact information for city departments.' },
  ],
  news: [
    { title: 'Isabela City Hosts Regional Summit', date: 'Oct 26, 2025', image: 'https://placehold.co/400x250/F8F9FA/495057?text=Summit', excerpt: 'Leaders from across the region gathered to discuss...' },
    { title: 'Road Infrastructure Project Completed', date: 'Oct 20, 2025', image: 'https://placehold.co/400x250/F8F9FA/495057?text=Roads', excerpt: 'The new road network will improve connectivity and...' },
    { title: 'Cultural Festival Showcases Local Talents', date: 'Oct 15, 2025', image: 'https://placehold.co/400x250/F8F9FA/495057?text=Festival', excerpt: 'The annual festival celebrated the rich heritage of...' },
  ],
  about: {
    title: 'About Isabela City, Basilan',
    description: 'Isabela City is a component city in the province of Basilan, Philippines. It is known for its vibrant culture and strategic location as a key economic hub. The local government is committed to serving its constituents with transparency, efficiency, and dedication to building a progressive and peaceful community for all.',
    image: 'https://placehold.co/800x600/F8F9FA/495057?text=Isabela+City+Hall',
  },
  directory: [
    { department: 'Office of the Mayor', contact: 'mayorsoffice@isabela.gov.ph', phone: '(062) 123-4567' },
    { department: 'City Planning & Development', contact: 'cpdo@isabela.gov.ph', phone: '(062) 123-4568' },
    { department: 'City Health Office', contact: 'cho@isabela.gov.ph', phone: '(062) 123-4569' },
  ],
  gallery: [
    'https://placehold.co/600x400/007BFF/FFFFFF?text=Image+1',
    'https://placehold.co/600x400/00BFA5/FFFFFF?text=Image+2',
    'https://placehold.co/600x400/192A56/FFFFFF?text=Image+3',
    'https://placehold.co/600x400/007BFF/FFFFFF?text=Image+4',
    'https://placehold.co/600x400/00BFA5/FFFFFF?text=Image+5',
    'https://placehold.co/600x400/192A56/FFFFFF?text=Image+6',
  ],
  footer: {
    address: 'City Hall, Isabela City, Basilan',
    phone: '(062) 123-4567',
    email: 'info@isabela.gov.ph',
    social: [
      { name: 'Facebook', icon: <FaFacebook />, link: '#' },
      { name: 'Twitter', icon: <FaTwitter />, link: '#' },
    ],
    links: ['Terms of Service', 'Privacy Policy', 'Accessibility'],
    copyright: '© 2025 Isabela City Government. All Rights Reserved.',
  },
};
// Component for the navigation bar
export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full bg-white shadow-md font-['Poppins']">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo and Site Title */}
        <div className="flex items-center space-x-2">
          {/* Using a placeholder for the logo */}
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">IC</div>
          <a href="#home" className="text-xl font-bold text-secondary">
            {websiteContent.header.logoText}
          </a>
        </div>
        
        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          {websiteContent.header.navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={(e) => handleScroll(e, link.href.substring(1))}
               className="text-text hover:text-primary transition-colors duration-300">
              {link.name}
            </a>
          ))}
          <Search className="text-secondary cursor-pointer hover:text-primary transition-colors duration-300" />
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <Search className="text-secondary cursor-pointer hover:text-primary transition-colors duration-300" />
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-secondary">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg pb-4">
          <div className="flex flex-col space-y-2 p-4">
            {websiteContent.header.navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={(e) => handleScroll(e, link.href.substring(1))}
                 className="text-text hover:text-primary transition-colors duration-300 p-2 rounded-md">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
