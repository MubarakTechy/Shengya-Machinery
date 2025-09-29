"use client";
import React from "react";
import Image from "next/image";

// Example product images
import product1 from "../../image/block.png";
import product2 from "../../image/long2.png";
import product3 from "../../image/long3.png";
import product4 from "../../image/mark.jpg";
import product5 from "../../image/QT5-20 BLOCK.png"; // replace with real image
import product6 from "../../image/lonh10.png"; // replace with real image
import Footer from "../../Componet/Footer";
import Navbar from "../../Componet/Navbar";

const products = [
  {
    title: "Concrete Block Moulding Machine QT5-20",
    image: product1,
    description: "Efficient and durable, designed for high output block production.",
  },
  {
    title: "Automatic Block Making Machine QT8-15",
    image: product2,
    description: "Fully automatic machine for consistent block quality and speed.",
  },
  {
    title: "Manual Block Moulding Machine QT4-15",
    image: product3,
    description: "Compact, reliable, and ideal for small-scale operations.",
  },
  {
    title: "Concrete Brick Machine QT10-15",
    image: product4,
    description: "High-performance machine for bricks and pavers production.",
  },
  {
    title: "Hydraulic Block Machine QT12-15",
    image: product5,
    description: "Powerful hydraulic system for large-scale block production.",
  },
  {
    title: "Portable Block Machine QT6-15",
    image: product6,
    description: "Lightweight, mobile, and easy to operate for small projects.",
  },
];

const ProductPage = () => {
  return (
    <> <Navbar/>   
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[#00563D] mb-4">
          Our Products
        </h1>
        <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
          Explore our range of high-quality block moulding machines designed for efficiency and durability. Trusted by businesses across Nigeria.
        </p>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition duration-300 flex flex-col"
            >
              <div className="relative w-full h-64">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold text-[#00563D] mb-2">
                  {product.title}
                </h3>
                <p className="text-gray-600 text-sm flex-1">{product.description}</p>
                <button className="mt-4 bg-[#00563D] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#004830] transition duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <Footer/>
    </>
  );
};

export default ProductPage;
