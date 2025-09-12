import React from "react";
import { Link } from "react-router-dom";

const footer = () => {
  return (
    <footer className="relative bg-gradient-to-r from-yellow-100 via-yellow-50 to-yellow-100 border-t border-yellow-200 overflow-hidden">
      {/* Background Romduol Flower - watermark */}
      <img
        src="https://t.pimg.jp/101/558/493/5/101558493.jpg" // រូបផ្ការំដួល PNG
        alt="Romduol Flower"
        className="absolute bottom-0 right-0 w-40 md:w-56 opacity-15 pointer-events-none"
      />
      <img
        src="https://i.ibb.co/6NT1cZC/romduol.png"
        alt="Romduol Flower"
        className="absolute top-0 left-0 w-28 md:w-40 opacity-10 pointer-events-none"
      />

      <div className="max-w-screen-xl mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-700">
          {/* Brand Khmer */}
          <div>
            <h2 className="text-3xl font-extrabold text-yellow-800 mb-4 font-serif">
              ☕ កាហ្វេខ្មែរ
            </h2>
            <p className="text-sm leading-relaxed">
              កន្លែងរីករាយសម្រាប់ជួបជុំ ទទួលទានកាហ្វេ និងចែករំលែក
              បទពិសោធន៍ជាមួយមិត្តភក្តិ និងគ្រួសារ។
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-yellow-700 mb-4">
              ទំព័រចម្បង
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-yellow-600 transition">
                  ទំព័រដើម
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-yellow-600 transition">
                  មឺនុយ
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-yellow-600 transition">
                  អំពីយើង
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-yellow-600 transition">
                  ទំនាក់ទំនង
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-lg font-semibold text-yellow-700 mb-4">
              ទំនាក់ទំនង
            </h3>
            <p className="text-sm">📍 ផ្លូវ ២៧១, ភ្នំពេញ</p>
            <p className="text-sm">📞 012 345 678</p>
            <p className="text-sm">✉️ cafe.khmer@example.com</p>
          </div>
        </div>

        {/* Bottom line */}
        <div className="border-t border-yellow-200 mt-10 pt-6 text-center">
          <p className="text-sm text-yellow-700">
            © 2025 កាហ្វេខ្មែរ — រក្សាសិទ្ធិគ្រប់យ៉ាង 🌸 ផ្ការំដួល
          </p>
        </div>
      </div>
    </footer>
  );
};

export default footer;
