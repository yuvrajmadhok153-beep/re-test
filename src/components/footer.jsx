import React from "react";

const Footer = () => {
  return (
    <footer className=" bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a] text-white py-16">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-2xl font-bold">
              Yuvraj<span className="text-purple">Dev</span>
            </h2>
            <p className="text-gray-400 mt-3">
              Building modern web experiences with clean UI and powerful backend systems.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-purple mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-purple cursor-pointer">Home</li>
              <li className="hover:text-purple cursor-pointer">About</li>
              <li className="hover:text-purple cursor-pointer">Projects</li>
              <li className="hover:text-purple cursor-pointer">Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-purple mb-4">Contact</h3>
            <p className="text-gray-400">📍 Ambala Cantt, Haryana</p>
            <p className="text-gray-400 mt-2">📧 yuvraj@example.com</p>
            <p className="text-gray-400 mt-2">📞 +91 81683xxxxx</p>
          </div>

        </div>

        <div className="border-t border-dark-400 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} All rights reserved.
          </p>

          <div className="flex gap-4 mt-4 md:mt-0">

            <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-dark-300 text-gray-300 hover:bg-white hover:text-black transition">
              GH
            </a>

            <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-dark-300 text-blue-400 hover:bg-blue-400 hover:text-white transition">
              IN
            </a>

            <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-dark-300 text-pink-500 hover:bg-pink-500 hover:text-white transition">
              IG
            </a>

            <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-dark-300 text-green-500 hover:bg-green-500 hover:text-white transition">
              WA
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;