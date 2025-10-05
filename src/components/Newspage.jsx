import React from "react";

import myImage from "../assets/image2.webp";
import myImage1 from '../assets/image3.webp';
import myImage2 from '../assets/image4.webp';


const NewsPage = () => {
  return (
    <div className="max-w-7xl mx-auto p-6 bg-white">
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left - Featured Post */}
        <div className="md:col-span-2">
          <div className="relative">
            <img
            src={myImage}
            alt="Main news"
            className="rounded-lg w-full h-[380px] object-cover"
            />
             <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4 rounded-b-lg">
              <h2 className="text-2xl font-semibold leading-snug">
                I just upgraded to the iPhone 17 from the iPhone 12 — and these
                are the 5 big things I noticed
              </h2>
              <p className="text-sm mt-2 text-gray-300">
                After holding on to my last iPhone for years, I’ve made the
                switch to an iPhone 17. And it's really eye-opening to see how
                phones have evolved since my last upgrade.
              </p>
            </div>
          </div>
        </div>

        {/* Right - Latest News List */}
        <div className="border-t-4 border-indigo-600">
          <h3 className="text-lg font-bold text-gray-800 mt-3 mb-3 uppercase tracking-wide">
            Latest News
          </h3>
          <div className="space-y-3 text-gray-800">
            <div className="border-b pb-2">
              <p className="font-semibold hover:text-indigo-600 cursor-pointer">
                I test smart rings — 5 battery maintenance tips to avoid
                catastrophe
              </p>
            </div>
            <div className="border-b pb-2">
              <p className="font-semibold hover:text-indigo-600 cursor-pointer">
                NYT Connections today hints and answers — Sunday, October 5
              </p>
            </div>
            <div className="border-b pb-2">
              <p className="font-semibold hover:text-indigo-600 cursor-pointer">
                13 best Apple deals for Prime Big Deal Days — save on iPads,
                MacBooks, and AirPods
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">
                iOS 26 brings a new app to your iPhone — here’s how to try it.
                Your weekend binge list: 11 best new shows and movies to stream.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Small News Cards */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="rounded-md overflow-hidden border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <img
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=800"
            alt="Tech News"
            className="w-full h-56 object-cover"
          />
          <div className="p-4">
            <h4 className="font-bold text-gray-900 mb-2">
              The Future of Smartphones: What to Expect in 2026
            </h4>
            <p className="text-gray-600 text-sm">
              A look at the upcoming innovations that will redefine mobile
              technology.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="rounded-md overflow-hidden border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <img
            src={myImage1}
            alt="AI News"
            className="w-full h-56 object-cover"
          />
          <div className="p-4">
            <h4 className="font-bold text-gray-900 mb-2">
              How AI Is Changing the Way We Work
            </h4>
            <p className="text-gray-600 text-sm">
              From automation to creativity, AI is reshaping our work habits in
              surprising ways.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="rounded-md overflow-hidden border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <img
            src={myImage2}
            alt="Gadget News"
            className="w-full h-56 object-cover"
          />
          <div className="p-4">
            <h4 className="font-bold text-gray-900 mb-2">
              Top 10 Smart Home Gadgets for 2025
            </h4>
            <p className="text-gray-600 text-sm">
              Make your home smarter and your life easier with these new
              gadgets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
