import React from 'react';

const Team = () => {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sargas Team
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Meet our talented team of developers, designers, and strategists who bring your ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Team Member 1 */}
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">AS</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Alex Smith</h3>
            <p className="text-gray-600 mb-4">Lead Developer</p>
            <p className="text-gray-500 text-sm">
              Full-stack developer with 8+ years of experience in React, Node.js, and cloud technologies.
            </p>
          </div>

          {/* Team Member 2 */}
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">EJ</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Emma Johnson</h3>
            <p className="text-gray-600 mb-4">UI/UX Designer</p>
            <p className="text-gray-500 text-sm">
              Creative designer specializing in user experience and modern interface design.
            </p>
          </div>

          {/* Team Member 3 */}
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">DB</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">David Brown</h3>
            <p className="text-gray-600 mb-4">Mobile Developer</p>
            <p className="text-gray-500 text-sm">
              Mobile app specialist with expertise in React Native and native iOS/Android development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;