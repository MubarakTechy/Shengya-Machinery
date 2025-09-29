"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import bgImage from "../../src/image/company.avif"; // replace with your background image

const Hero = () => {
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const btnsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

    tl.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1 }
    )
      .fromTo(
        textRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1 },
        "-=0.5"
      )
      .fromTo(
        btnsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.2 },
        "-=0.4"
      );
  }, []);

  return (
    <section className="relative h-[90vh] flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src={bgImage}
          alt="Shengya Machinery Factory"
          fill
          className="object-cover brightness-50"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-6">
        <h1
          ref={headingRef}
          className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
        >
          Reliable Block Moulding Machines for Nigeria Construction Future
        </h1>
        <p
          ref={textRef}
          className="text-lg md:text-xl mb-8 text-gray-200"
        >
          With over 30 years of innovation, Shengya Machinery provides durable
          and efficient concrete block moulding machines. Designed to support
          small and large businesses with trusted after-sales service.
        </p>
        <div
          ref={btnsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="/product" className="bg-[#00563D] hover:bg-[#004830] px-8 py-3 rounded-lg font-semibold transition duration-300">
            View Products
          </a>
          <a href="/contact" className="bg-white text-[#00563D] hover:bg-gray-200 px-8 py-3 rounded-lg font-semibold transition duration-300">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
