"use client";
import Footer from "../../Componet/Footer";
import Navbar from "../../Componet/Navbar";
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "What products does Shengya Machinery offer?",
    answer:
      "We specialize in concrete block moulding machines, including fully automatic and semi-automatic models, tailored for different investment needs in Nigeria and beyond."
  },
  {
    question: "How long has Shengya Machinery been in business?",
    answer:
      "Shengya Machinery has over 30 years of experience in designing, manufacturing, and selling block moulding machines, providing reliable and durable solutions."
  },
  {
    question: "Do you provide after-sales support?",
    answer:
      "Yes. We provide technical support, maintenance guidance, and spare parts to ensure your machines operate efficiently."
  },
  {
    question: "Can Shengya machines be customized?",
    answer:
      "Absolutely. We develop different products to match various investment needs, ensuring machines fit your specific business requirements."
  },
  {
    question: "Where are your machines used?",
    answer:
      "Our machines are widely used in Nigeria and other countries, supporting block manufacturing businesses with high-quality, durable equipment."
  }
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
    <Navbar />
    <section className="bg-gray-50 py-16 px-4 sm:px-6 md:px-12 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-[#00563D] text-center mb-4">Frequently Asked Questions</h1>
        <p className="text-center text-gray-700 mb-12">
          Find answers to the most common questions about Shengya Machinery products and services.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 cursor-pointer" onClick={() => toggleFAQ(index)}>
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-[#00563D]">{faq.question}</h2>
                {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
              </div>
              {openIndex === index && (
                <p className="mt-4 text-gray-700 leading-relaxed">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
    <Footer/>
    </>
  );
};

export default FAQPage;
