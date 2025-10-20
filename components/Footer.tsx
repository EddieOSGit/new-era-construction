
import React from 'react';
import { PhoneIcon, MapPinIcon, ClockIcon, HammerIcon } from './Icons';
import type { Page } from '../types';

interface FooterProps {
    setActivePage: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  return (
    <footer className="bg-slate-800 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          
          <div className="lg:col-span-1">
             <div 
                className="flex items-center cursor-pointer mb-4"
                onClick={() => setActivePage('Home')}
              >
                <HammerIcon className="h-8 w-8 text-amber-400 mr-2" />
                <div className="flex flex-col">
                  <span className="text-white text-xl font-bold tracking-tight">New Era Construction</span>
                  <span className="text-gray-300 text-xs font-light">Great Falls, MT</span>
                </div>
            </div>
            <p className="text-sm">Your trusted, locally owned contractor for over 20 years. Licensed and insured for your peace of mind.</p>
          </div>

          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPinIcon className="h-5 w-5 mr-3 mt-1 text-amber-400 flex-shrink-0" />
                <span>2220 7th Ave N,<br />Great Falls, MT 59401</span>
              </li>
              <li className="flex items-center">
                <PhoneIcon className="h-5 w-5 mr-3 text-amber-400 flex-shrink-0" />
                <a href="tel:+14062318799" className="hover:text-amber-300">(406) 231-8799</a>
              </li>
              <li className="flex items-start">
                <ClockIcon className="h-5 w-5 mr-3 mt-1 text-amber-400 flex-shrink-0" />
                <div>
                    <p>Mon - Fri: 8:00 AM - 5:00 PM</p>
                    <p>Sat - Sun: By Appointment</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
             <ul className="space-y-2">
                <li><button onClick={() => setActivePage('Home')} className="hover:text-amber-300">Home</button></li>
                <li><button onClick={() => setActivePage('Services')} className="hover:text-amber-300">Services</button></li>
                <li><button onClick={() => setActivePage('About')} className="hover:text-amber-300">About Us</button></li>
                <li><button onClick={() => setActivePage('Gallery')} className="hover:text-amber-300">Gallery</button></li>
                <li><button onClick={() => setActivePage('Contact')} className="hover:text-amber-300">Contact</button></li>
            </ul>
          </div>
          
          <div className="md:col-span-3 lg:col-span-1">
             <h3 className="text-lg font-semibold text-white mb-4">Service Area</h3>
             <p className="text-sm">Proudly serving Great Falls, Montana and the surrounding communities with high-quality construction and roofing services.</p>
             <div className="mt-4 h-32 rounded-lg overflow-hidden">
                <iframe 
                    title="Service Area Map"
                    src="https://maps.google.com/maps?q=Great%20Falls,%20MT&t=&z=9&ie=UTF8&iwloc=&output=embed"
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={false} 
                    loading="lazy"
                    className="filter grayscale-[80%] contrast-120"
                ></iframe>
            </div>
          </div>

        </div>
        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} New Era Construction Inc. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
