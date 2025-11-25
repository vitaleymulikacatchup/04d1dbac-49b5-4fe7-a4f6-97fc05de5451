import React from 'react';

const Services = () => {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore our services
          </h2>
        </div>

        <div className="space-y-24">
          {/* Web Development */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Web Development
              </h3>
              <p className="text-gray-600 mb-6">
                Custom web applications built with modern technologies and best practices.
              </p>
              <div className="flex space-x-4">
                <span className="tech-badge bg-blue-100 text-blue-800">React</span>
                <span className="tech-badge bg-green-100 text-green-800">Node.js</span>
                <span className="tech-badge bg-purple-100 text-purple-800">Next.js</span>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 card-shadow">
                <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-2xl">🌐</span>
                    </div>
                    <p className="text-blue-700 font-medium">Web Development</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Development */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                MOBILE DEVELOPMENT
              </h3>
              <p className="text-gray-600 mb-6">
                Native and cross-platform mobile applications for iOS and Android.
              </p>
              <div className="flex space-x-4">
                <span className="tech-badge bg-blue-100 text-blue-800">React Native</span>
                <span className="tech-badge bg-gray-100 text-gray-800">Flutter</span>
                <span className="tech-badge bg-green-100 text-green-800">Swift</span>
              </div>
            </div>
            <div className="lg:order-1 relative">
              <div className="bg-white rounded-2xl p-8 card-shadow">
                <div className="w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                  <div className="w-32 h-56 bg-blue-600 rounded-2xl flex items-center justify-center transform rotate-12">
                    <div className="w-28 h-52 bg-white rounded-xl flex items-center justify-center">
                      <span className="text-blue-600 text-2xl">📱</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 text-center mt-16 card-shadow">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Get the same high-quality service for a smaller task
          </h3>
          <button className="btn-primary">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;