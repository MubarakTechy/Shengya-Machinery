"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../../Componet/Navbar";
import Footer from "../../Componet/Footer";

import factory from "../../image/long2.png";
import machine from "../../image/QT5-20 BLOCK.png";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const AboutPage = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const textRefs = useRef([]);
  const imageRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: headingRef.current, start: "top 80%" } });

      textRefs.current.forEach((el, i) => {
        gsap.fromTo(el, { x: i % 2 === 0 ? -50 : 50, opacity: 0 }, { x: 0, opacity: 1, duration: 1, delay: 0.2 * i, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 80%" } });
      });

      imageRefs.current.forEach((el, i) => {
        gsap.fromTo(el, { y: 50, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1, delay: 0.3 * i, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 80%" } });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
    <Navbar />
    <section ref={sectionRef} className="bg-gray-50 py-16 px-4 sm:px-6 md:px-12 lg:px-16">
      {/* Heading */}
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h1 ref={headingRef} className="text-4xl md:text-5xl font-bold text-[#00563D]">About Shengya Machinery</h1>
        <p className="mt-4 text-gray-700 text-lg">
          Over 30 years of innovation in concrete block moulding technology. Reliable, durable solutions for Nigeria’s construction industry.
        </p>
      </div>

      {/* Section 1: Text Left, Image Right */}
      <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
        <div ref={el => textRefs.current[0] = el} className="lg:w-1/2 space-y-4">
          <h2 className="text-2xl font-semibold text-[#00563D]">Innovation & Expertise</h2>
          <p className="text-gray-700 leading-relaxed">
            Shengya Machinery Co., Ltd specializes in designing, manufacturing, and selling concrete block moulding machines. Our advanced equipment and professional technology ensure superior performance.
          </p>
          <p className="text-gray-700 leading-relaxed">
            With 30 years of practical experience, we lead the market in developing block moulding machines tailored for Nigeria’s unique needs.
          </p>
        </div>
        <div ref={el => imageRefs.current[0] = el} className="lg:w-1/2 relative w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-lg">
          <Image src={factory} alt="Shengya Factory" fill className="object-cover" />
        </div>
      </div>

      {/* Section 2: Image Left, Text Right */}
      <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
        <div ref={el => imageRefs.current[1] = el} className="lg:w-1/2 relative w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-lg">
          <Image src={machine} alt="Block Machine" fill className="object-cover" />
        </div>
        <div ref={el => textRefs.current[1] = el} className="lg:w-1/2 space-y-4">
          <h2 className="text-2xl font-semibold text-[#00563D]">Customer-Oriented Solutions</h2>
          <p className="text-gray-700 leading-relaxed">
            We develop products to match various investment needs. Shengya supports Nigerian block molding businesses with high-quality, durable machines.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Staying at the forefront of technology, we adapt global innovations to local conditions, delivering solutions that work efficiently and reliably.
          </p>
        </div>
      </div>

      {/* Section 3: Key Metrics / Achievements */}
      <div className="py-12 bg-white rounded-xl shadow-md max-w-5xl mx-auto text-center mb-16">
        <h3 className="text-2xl font-bold text-[#00563D] mb-6">Our Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-gray-700">
          <div className="font-bold text-3xl text-[#00563D]">35+</div>
          <div className="font-bold text-3xl text-[#00563D]">1500</div>
          <div className="font-bold text-3xl text-[#00563D]">98%</div>
          <div className="font-bold text-3xl text-[#00563D]">150</div>
          <div className="text-sm">Years Experience</div>
          <div className="text-sm">Machines Delivered</div>
          <div className="text-sm">Client Satisfaction</div>
          <div className="text-sm">Technical Experts</div>
        </div>
      </div>

      {/* Call-to-Action */}
      <div className="text-center mt-12">
        <h3 className="text-2xl font-bold text-[#00563D] mb-4">Partner with Shengya Machinery</h3>
        <p className="text-gray-700 mb-6">
          Whether starting a new block business or upgrading existing machinery, Shengya provides trusted solutions, technical support, and after-sales service.
        </p>
        {/* <button className="bg-[#00563D] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#004830] transition duration-300">
          Learn More
        </button> */}
      </div>
    </section>
    <Footer />
</>
  );
};

export default AboutPage;
