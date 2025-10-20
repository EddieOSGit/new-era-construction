
import React from 'react';
import { CheckCircleIcon } from './Icons';

const servicesData = [
  {
    title: 'Residential & Commercial Roofing',
    description: 'We provide expert roofing installation, repair, and replacement for both residential and commercial properties. Using only high-quality materials, we ensure your roof is durable, weather-resistant, and aesthetically pleasing.',
    benefits: ['Enhanced Property Value', 'Superior Weather Protection', 'Long-lasting Materials', 'Professional Installation'],
    imageUrl: 'https://picsum.photos/800/600?random=21',
    alt: 'Team of roofers working on a commercial building',
    align: 'left'
  },
  {
    title: 'Siding Installation & Repair',
    description: 'Boost your property\'s curb appeal and protect it from the elements with our professional siding services. We offer a wide range of materials and styles, including vinyl, fiber cement, and wood, to match your vision and budget.',
    benefits: ['Improved Curb Appeal', 'Increased Energy Efficiency', 'Low Maintenance Options', 'Durable and Protective'],
    imageUrl: 'https://picsum.photos/800/600?random=22',
    alt: 'Beautifully installed new siding on a suburban home',
    align: 'right'
  },
  {
    title: 'Interior & Exterior Painting',
    description: 'A fresh coat of paint can transform your space. Our meticulous painters handle everything from preparation to the final coat, delivering a flawless finish for both interior and exterior projects with precision and care.',
    benefits: ['Flawless, Professional Finish', 'Surface Protection', 'Color Consultation', 'Meticulous Prep & Cleanup'],
    imageUrl: 'https://picsum.photos/800/600?random=23',
    alt: 'Painter carefully painting the exterior trim of a house',
    align: 'left'
  },
   {
    title: 'Insurance Claim Assistance',
    description: 'Dealing with storm damage is stressful enough. We specialize in assisting homeowners with their insurance claims. We\'ll document the damage, meet with adjusters, and ensure your claim is handled fairly and efficiently to restore your property.',
    benefits: ['Expert Damage Assessment', 'Seamless Claim Process', 'Maximize Your Claim', 'Stress-Free Restoration'],
    imageUrl: 'https://picsum.photos/800/600?random=24',
    alt: 'A house with visible storm damage to its roof',
    align: 'right'
  },
  {
    title: 'Custom Homebuilding',
    description: 'Bring your dream home to life with our custom homebuilding services. From concept to completion, we work closely with you to build a high-quality home that reflects your lifestyle and preferences, with attention to every detail.',
    benefits: ['Tailored to Your Vision', 'High-Quality Craftsmanship', 'Transparent Process', 'Built to Last'],
    imageUrl: 'https://picsum.photos/800/600?random=25',
    alt: 'Frame of a new custom home under construction with a mountain background',
    align: 'left'
  }
];

export const Services: React.FC = () => {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">Our Services</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">Delivering excellence in every project, from foundation to finish.</p>
        </div>
        
        <div className="space-y-16">
          {servicesData.map((service, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-center gap-8 lg:gap-16 ${service.align === 'right' ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-1/2">
                <img src={service.imageUrl} alt={service.alt} className="rounded-lg shadow-2xl w-full h-auto object-cover aspect-video" />
              </div>
              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center">
                      <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
