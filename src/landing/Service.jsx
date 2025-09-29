"use client";
import React from "react";

const Service = () => {
  return (
    <section className="py-20 bg-[#FFF5EF]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
        {/* Section Header */}
        <h2 className="text-3xl md:text-5xl font-bold text-[#00563D] mb-6">
          Our Services
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          Shengya Machinery provides a complete range of services to support
          block moulding businesses in Nigeria and worldwide. With over 30 years
          of expertise, we help clients achieve efficiency, reliability, and
          long-term growth.
        </p>

        {/* Service Details */}
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white shadow-md rounded-xl p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-[#00563D] mb-4">
              Equipment Supply
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li>✔ High-performance concrete block moulding machines</li>
              <li>✔ Models suitable for small and large businesses</li>
              <li>✔ Durable, energy-efficient designs</li>
            </ul>
          </div>

          <div className="bg-white shadow-md rounded-xl p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-[#00563D] mb-4">
              Custom Solutions
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li>✔ Machines tailored to client requirements</li>
              <li>✔ Scalable options for growing businesses</li>
              <li>✔ Industry-specific design adjustments</li>
            </ul>
          </div>

          <div className="bg-white shadow-md rounded-xl p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-[#00563D] mb-4">
              Logistics & Delivery
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li>✔ Secure international shipping</li>
              <li>✔ Fast and reliable delivery to Nigeria</li>
              <li>✔ On-time setup and installation support</li>
            </ul>
          </div>

          <div className="bg-white shadow-md rounded-xl p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-[#00563D] mb-4">
              After-Sales Support
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li>✔ Ongoing technical assistance</li>
              <li>✔ Availability of spare parts</li>
              <li>✔ Long-term maintenance support</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a href="/contact" className="bg-[#00563D] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#004830] transition duration-300">
            Contact Us Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default Service;
