
import React from 'react';
import { BuildingStorefrontIcon, HeartIcon, ShieldCheckIcon } from './Icons';

export const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center py-32" style={{ backgroundImage: "url('https://picsum.photos/1600/800?random=31')" }}>
        <div className="absolute inset-0 bg-slate-800 bg-opacity-60"></div>
        <div className="relative container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold">About New Era Construction Inc.</h1>
          <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto">Building trust and quality in the Great Falls community for over 20 years.</p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center -mx-4">
            <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story: Rooted in Montana</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                New Era Construction Inc. was founded over two decades ago with a simple mission: to provide the Great Falls community with a reliable, high-quality, and honest general contractor. As a locally owned and operated business, our roots run deep in Montana soil. We're not just building and repairing homes; we're building long-lasting relationships with our neighbors.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our founder, a long-time resident of Great Falls, saw a need for a construction company that prioritized craftsmanship and customer satisfaction above all else. Today, that commitment remains the cornerstone of our business. We are fully licensed and insured in the state of Montana, giving our clients the confidence and peace of mind they deserve.
              </p>
            </div>
            <div className="w-full lg:w-1/2 px-4">
              <img src="https://picsum.photos/800/600?random=32" alt="Scenic view of the Montana landscape" className="rounded-lg shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Our Mission & Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="bg-amber-500 text-white rounded-full p-5 mb-4">
                <ShieldCheckIcon className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Uncompromising Quality</h3>
              <p className="text-gray-600">
                We believe in doing the job right the first time. From materials selection to final inspection, our attention to detail ensures a superior, long-lasting result for every project.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-amber-500 text-white rounded-full p-5 mb-4">
                <HeartIcon className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Customer Satisfaction</h3>
              <p className="text-gray-600">
                Our clients are our top priority. We maintain open communication, provide competitive and transparent pricing, and strive to exceed expectations on every job. Your satisfaction is our success.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-amber-500 text-white rounded-full p-5 mb-4">
                <BuildingStorefrontIcon className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Local Commitment</h3>
              <p className="text-gray-600">
                As members of the Great Falls community, we are dedicated to enhancing our local area. We take pride in our work and in contributing to the beauty and integrity of our neighborhoods.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
