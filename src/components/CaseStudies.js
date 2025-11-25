import React from 'react';

const CaseStudies = () => {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Case Studies
          </h2>
        </div>

        {/* Featured Case Study */}
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl overflow-hidden card-shadow">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-12 text-white">
              <h3 className="text-3xl font-bold mb-4">Dios</h3>
              <p className="text-blue-100 mb-6 leading-relaxed">
                A comprehensive digital platform that revolutionized how users interact with modern technology. 
                Built with cutting-edge tools and optimized for performance.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="text-2xl font-bold mb-1">$2,500</div>
                  <div className="text-blue-200 text-sm">Project Value</div>
                </div>
                <div>
                  <div className="text-2xl font-bold mb-1">12w</div>
                  <div className="text-blue-200 text-sm">Timeline</div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">React</span>
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">Node.js</span>
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">MongoDB</span>
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">AWS</span>
              </div>
              
              <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                View Case Study
              </button>
            </div>
            
            <div className="bg-white/10 p-8 lg:p-12 flex items-center justify-center">
              <div className="bg-white rounded-lg p-6 w-full max-w-sm">
                <div className="space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">D</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <div className="h-8 bg-blue-500 rounded w-20 flex items-center justify-center">
                      <span className="text-white text-xs font-medium">Action</span>
                    </div>
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;