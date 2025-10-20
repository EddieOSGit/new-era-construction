
import React from 'react';
import { PhoneIcon, MapPinIcon, ClockIcon } from './Icons';

export const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">Get in Touch</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">Ready to start your next project? Contact us today for a free, no-obligation estimate.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="bg-white p-8 sm:p-12 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-amber-100 text-amber-600 rounded-full p-3">
                  <PhoneIcon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-800">Phone</h3>
                  <p className="text-gray-600">The best way to reach us is by phone. Call us for a prompt response.</p>
                  <a href="tel:+14062318799" className="text-xl font-bold text-amber-600 hover:text-amber-700 mt-1 inline-block">(406) 231-8799</a>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-amber-100 text-amber-600 rounded-full p-3">
                  <MapPinIcon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-800">Address</h3>
                  <p className="text-gray-600">2220 7th Ave N<br />Great Falls, MT 59401</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-amber-100 text-amber-600 rounded-full p-3">
                  <ClockIcon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-800">Business Hours</h3>
                  <p className="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM</p>
                  <p className="text-gray-600">Saturday & Sunday: By Appointment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-96 md:h-full w-full rounded-lg shadow-lg overflow-hidden">
            <iframe
              title="New Era Construction Inc. Location"
              src="https://maps.google.com/maps?q=2220%207th%20Ave%20N,%20Great%20Falls,%20MT%2059401&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};
