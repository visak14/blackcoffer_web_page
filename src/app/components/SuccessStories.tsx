"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Story {
  date: string;
  title: string;
}

const stories: Story[] = [
  {
    date: "2024 March 17",
    title:
      "Efficient Supply Chain Assessment: Overcoming Technical Hurdles for Web Application Development",
  },
  {
    date: "2024 March 17",
    title:
      "Streamlined Integration: Interactive Brokers API with Python for Desktop Trading Application",
  },
  {
    date: "2024 April 05",
    title: "AI-Powered Analytics Dashboard for Retail Performance Insights",
  },
  {
    date: "2024 April 05",
    title: "AI-Powered Analytics Dashboard for Retail Performance Insights",
  },
];

export default function SuccessStories() {
  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? stories.length - 2 : prev - 2));
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 2 >= stories.length ? 0 : prev + 2));
  };

  return (
    <section className="bg-black text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold">Success Stories</h2>
          <a
            href="#"
            className="text-sm flex items-center gap-1 text-blue-500 hover:underline"
          >
            Read all stories <span>→</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {stories.slice(index, index + 2).map((story, i) => (
            <div key={i} className="space-y-2">
              <p className="text-sm text-gray-400">{story.date}</p>
              <h3 className="font-semibold leading-snug">{story.title}</h3>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={handlePrev}
            className="p-2 bg-gray-800 rounded hover:bg-gray-700"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="p-2 bg-gray-800 rounded hover:bg-gray-700"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
