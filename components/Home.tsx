
import React from 'react';
import { CheckCircleIcon, StarIcon, PhoneIcon } from './Icons';
import type { Page } from '../types';

interface HomeProps {
  setActivePage: (page: Page) => void;
}

const services = [
  { name: 'Roofing', description: 'Durable and beautiful roofing solutions for homes and businesses.', imageUrl: 'https://picsum.photos/600/400?random=11', alt: 'Residential roofing project' },
  { name: 'Siding', description: 'Enhance curb appeal and protection with our premium siding options.', imageUrl: 'https://picsum.photos/600/400?random=12', alt: 'Modern home with new siding' },
  { name: 'Painting', description: 'Professional interior and exterior painting with meticulous attention to detail.', imageUrl: 'https://picsum.photos/600/400?random=13', alt: 'Exterior of a newly painted house' },
  { name: 'Insurance Claims', description: 'Expert assistance in navigating the insurance claim process for storm damage.', imageUrl: 'https://picsum.photos/600/400?random=14', alt: 'Clipboard with insurance claim form' },
];

const testimonials = [
    { quote: "Their attention to detail is second to none. Our new roof looks fantastic and was completed right on schedule.", name: "John D.", location: "Great Falls, MT" },
    { quote: "New Era Construction provided high quality work from start to finish. They helped us with our insurance claim and made a stressful situation easy.", name: "Sarah L.", location: "Cascade, MT" },
    { quote: "A truly reliable and professional team. They listened to our needs and delivered a result that exceeded our expectations. Highly recommended!", name: "Mike R.", location: "Great Falls, MT" },
];

export const Home: React.FC<HomeProps> = ({ setActivePage }) => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] bg-cover bg-center text-white" style={{ backgroundImage: "url('https://picsum.photos/1600/900?random=1')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">Quality Construction for Great Falls, MT</h1>
          <p className="text-lg md:text-xl max-w-3xl mb-8">Your trusted local experts in roofing, siding, and painting with over 20 years of experience.</p>
          <a href="tel:+14062318799" className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 shadow-lg flex items-center">
            <PhoneIcon className="h-5 w-5 mr-3"/>
            Get a Free Estimate Today
          </a>
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-slate-800 text-white px-8 py-4 rounded-lg shadow-2xl flex items-center space-x-4">
            <CheckCircleIcon className="h-8 w-8 text-green-400" />
            <span className="font-bold text-lg">20+ Years Trusted Experience</span>
        </div>
      </section>

      {/* Services Highlight Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Core Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">We provide comprehensive solutions for all your exterior construction needs, ensuring quality and durability.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.name} className="group flex flex-col items-center">
                <div className="w-full h-48 rounded-lg overflow-hidden shadow-lg mb-4">
                    <img src={service.imageUrl} alt={service.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
           <button onClick={() => setActivePage('Services')} className="mt-12 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300">
            View All Services
           </button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-12">Our reputation is built on reliability and high-quality results.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {testimonials.map((testimonial, index) => (
                      <div key={index} className="bg-white p-8 rounded-lg shadow-md text-left">
                          <div className="flex text-amber-400 mb-4">
                              {[...Array(5)].map((_, i) => <StarIcon key={i} className="h-5 w-5"/>)}
                          </div>
                          <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>
                          <p className="font-bold text-gray-800">{testimonial.name}</p>
                          <p className="text-sm text-gray-500">{testimonial.location}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

       {/* About Us Preview */}
       <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center -mx-4">
            <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
                <img src="https://picsum.photos/800/600?random=15" alt="Construction team planning a project in Montana" className="rounded-lg shadow-2xl"/>
            </div>
            <div className="w-full lg:w-1/2 px-4">
                <h2 className="text-3xl font-bold mb-4">Locally Owned & Operated in Great Falls</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">For over two decades, New Era Construction Inc. has been a cornerstone of the Great Falls community. We are more than just contractors; we are your neighbors. Our mission is to deliver unparalleled workmanship and customer satisfaction on every project, big or small. Being licensed and insured in Montana means you can trust us to handle your home or business with the utmost professionalism and care.</p>
                <button onClick={() => setActivePage('About')} className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300">
                    Learn More About Us
                </button>
            </div>
          </div>
        </div>
       </section>
    </>
  );
};
