import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const techLogos = [
    { name: 'Angular', color: 'text-red-600' },
    { name: 'React', color: 'text-blue-500' },
    { name: 'Vue', color: 'text-green-500' },
    { name: 'Node.js', color: 'text-green-600' },
    { name: 'MySQL', color: 'text-blue-600' },
    { name: 'MongoDB', color: 'text-green-700' },
    { name: 'Nginx', color: 'text-green-600' },
    { name: 'Redis', color: 'text-red-600' },
    { name: 'TypeScript', color: 'text-blue-600' },
    { name: 'JavaScript', color: 'text-yellow-500' }
  ];

  return (
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-gradient">AI-powered</span>
            <br />
            <span className="text-gray-900">web and mobile</span>
            <br />
            <span className="text-gradient">in 12 weeks</span>
          </h1>

          {/* Powered by */}
          <div className="flex items-center justify-center space-x-2 mb-8">
            <span className="text-gray-600 font-medium">Powered by</span>
            <div className="flex items-center space-x-1">
              <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">n</span>
              </div>
              <span className="font-bold text-gray-900">n8n</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="btn-primary flex items-center justify-center space-x-2">
              <span>Start Discovery</span>
            </button>
            <button className="btn-secondary flex items-center justify-center space-x-2">
              <ArrowRight className="w-5 h-5" />
              <span>Portfolio Showcase</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-16">
            <a href="#" className="text-gray-400 hover:text-gray-600">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">t</span>
              </div>
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-600">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">in</span>
              </div>
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-600">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">W</span>
              </div>
            </a>
          </div>

          {/* Tech Stack */}
          <div className="text-center">
            <p className="text-gray-600 mb-6">We work with the best technologies</p>
            <div className="flex flex-wrap justify-center gap-4">
              {techLogos.map((tech, index) => (
                <div key={index} className={`tech-badge bg-white border ${tech.color}`}>
                  #{tech.name.toLowerCase()}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;