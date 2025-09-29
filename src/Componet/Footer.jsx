import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import Image from 'next/image';
import max from '../../src/image/shey2.avif';

const Footer = () => {
  return (
    <footer className="bg-[#00563D] text-[#FFF5EF] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Shengya Machinery Co., Ltd</h2>
          <Image
            src={max}
            alt="Logo"
            width={600}
            height={400}
            className="h-10 lg:h-12 w-auto mb-4"
          />        
          <p className="text-sm leading-relaxed">
            Specializing in design, manufacturing, and sales of concrete block moulding machines with over 30 years of industry experience.
          </p>
          <div className="flex mt-4 space-x-4">
            <a href="#" target="_blank" className="hover:text-gray-300"><FaFacebookF /></a>
            <a href="#" target="_blank" className="hover:text-gray-300"><FaTwitter /></a>
            <a href="#" target="_blank" className="hover:text-gray-300"><FaLinkedinIn /></a>
            <a href="#" target="_blank" className="hover:text-gray-300"><FaInstagram /></a>
            <a
              href="https://wa.me/2348159088888"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/product" className="hover:underline">Products</a></li>
            <li><a href="/Faq" className="hover:underline">FaQ</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Contact Info</h2>
          <ul className="space-y-2 text-sm">
            <li>No. 9th Wihu Industrial Avenue Beside Enyo filling Station Ojodu Berger-Lagos</li>
            <li>📞 08159088888</li>
            <li>✉️ info@shengyamachinery.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-8 border-t border-[#FFF5EF]/20 pt-6 text-center text-xs">
        © {new Date().getFullYear()} Shengya Machinery Co., Ltd. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
