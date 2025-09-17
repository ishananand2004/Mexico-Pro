
import React from 'react';

const features = [
    { title: "Virtual Try-On", desc: "Showcase garments with accurate representation on lifelike models without costly photoshoots." },
    { title: "Model Swaps", desc: "Swap the human model or background while keeping the outfit and pose intact." },
    { title: "Custom Models", desc: "Train AI with your chosen model photos for unmatched consistency." },
    { title: "Short Videos", desc: "Generate quick rotation or movement clips to bring your products to life." }
  ];
  
  export default function Features() {
    return (
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">What You Can Do</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {features.map((item, i) => (
            <div key={i} className="bg-white shadow-md rounded-2xl w-full md:w-1/2 lg:w-1/4 p-6">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  