import React from "react";

export default function WhatMakesUsDifferent() {
  const features = [
    { img: "/images/30.png", label: "Consistency" },
    { img: "/images/31.png", label: "Improvement" },
    { img: "/images/32.png", label: "Branching" },
    { img: "/images/34.png", label: "Expertise" },
    { img: "/images/35.png", label: "Security" },
    { img: "/images/36.png", label: "Transparency" },
  ];

  return (
    <section className="bg-black text-white py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          What Makes Us Different
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 text-center">
        {features.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="bg-zinc-900 border border-zinc-700 rounded-sm shadow p-4 mb-3 flex items-center justify-center w-16 h-16">
              <img
                src={item.img}
                alt={item.label}
                className="w-8 h-8 object-contain"
              />
            </div>
            <p className="text-sm text-gray-300">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
