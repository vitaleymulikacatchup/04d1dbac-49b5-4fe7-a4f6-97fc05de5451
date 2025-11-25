import React from 'react';
import { X, Github, Linkedin, MessageCircle } from 'lucide-react';

const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-900">Menu</h2>
            <button onClick={onClose} className="p-2">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {/* Menu Links */}
            <div>
              <nav className="space-y-4">
                <a href="#" className="block text-gray-700 hover:text-gray-900 font-medium">Case Studies</a>
                <a href="#" className="block text-gray-700 hover:text-gray-900 font-medium">Blog</a>
                <a href="#" className="block text-gray-700 hover:text-gray-900 font-medium">Contacts</a>
                <a href="#" className="block text-gray-700 hover:text-gray-900 font-medium">About Us</a>
                <a href="#" className="block text-gray-700 hover:text-gray-900 font-medium">FAQ</a>
              </nav>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Services</h3>
              <nav className="space-y-4">
                <a href="#" className="block text-gray-700 hover:text-gray-900">Web Development</a>
                <a href="#" className="block text-gray-700 hover:text-gray-900">Mobile Development</a>
                <a href="#" className="block text-gray-700 hover:text-gray-900">Support and Maintenance</a>
              </nav>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-12">
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-2">Feel free to drop us a note:</p>
              <p className="font-medium text-gray-900">contact@sargas.io</p>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gray-600">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Footer */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex justify-between text-sm text-gray-500">
              <a href="#" className="hover:text-gray-700">Privacy Policy</a>
              <a href="#" className="hover:text-gray-700">Terms of Use</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;