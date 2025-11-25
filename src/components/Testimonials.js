import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Testimonials
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="bg-white rounded-xl p-6 card-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold">JD</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">John Doe</h4>
                <p className="text-gray-600 text-sm">CEO, TechCorp</p>
              </div>
            </div>
            <div className="flex space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-gray-700">
              "Sargas delivered an exceptional web application that exceeded our expectations. 
              Their attention to detail and technical expertise is outstanding."
            </p>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white rounded-xl p-6 card-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold">SM</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Sarah Miller</h4>
                <p className="text-gray-600 text-sm">CTO, StartupXYZ</p>
              </div>
            </div>
            <div className="flex space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-gray-700">
              "Working with Sargas was a game-changer for our mobile app development. 
              They delivered on time and within budget."
            </p>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white rounded-xl p-6 card-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold">MJ</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Mike Johnson</h4>
                <p className="text-gray-600 text-sm">Founder, InnovateLab</p>
              </div>
            </div>
            <div className="flex space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-gray-700">
              "The AI-powered solutions from Sargas transformed our business processes. 
              Highly recommended for any tech project."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;