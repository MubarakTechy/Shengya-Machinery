"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import star from "../image/star.png"; // your star image
import factory from "../image/long.jpg"; // industrial/factory image

const Testimonials = () => {
  const reviews = [
    {
      name: "Adewale O.",
      role: "Block Factory Owner",
      feedback:
        "Shengya’s machines are reliable and efficient. My production capacity doubled within months.",
    },
    {
      name: "Ngozi C.",
      role: "Construction Entrepreneur",
      feedback:
        "The installation and training were smooth. The team provided excellent after-sales support.",
    },
    {
      name: "Ibrahim L.",
      role: "Real Estate Developer",
      feedback:
        "Durable and easy-to-maintain machines. Perfect for Nigeria’s construction demands.",
    },
    {
      name: "Fatima K.",
      role: "Startup Investor",
      feedback:
        "Affordable and effective for new businesses. I quickly saw returns on my investment.",
    },
    {
      name: "Chinedu P.",
      role: "Industrial Supplier",
      feedback:
        "30 years of experience really shows in their product quality. Strong recommendation.",
    },
    {
      name: "Aisha R.",
      role: "Block Production Manager",
      feedback:
        "Our output is consistent and reliable. Shengya is the best choice for block production.",
    },
  ];

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 md:px-12 lg:px-16">
      {/* Top Section */}
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8 mb-10">
        {/* Left Content */}
        <div className="text-center lg:text-left max-w-xl lg:max-w-2xl space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug text-[#00563D]">
            Trusted by Nigeria’s{" "}
            <span className="text-[#333333]">Construction Leaders</span>
          </h2>
          <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
            For over 30 years, Shengya Machinery has powered block molding
            businesses with durable machines, professional support, and proven
            results. See what our clients have to say.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end w-full lg:w-auto">
          <div className="relative w-[220px] sm:w-[260px] md:w-[300px] lg:w-[340px]">
            <Image
              src={factory}
              alt="Shengya Factory"
              className="w-[50vw]  rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>

      {/* Swiper Testimonials */}
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-10"
      >
        {reviews.map((review, i) => (
          <SwiperSlide key={i}>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-lg transition h-full">
              {/* Feedback */}
              <p className="text-gray-700 italic mb-4 leading-relaxed">
                "{review.feedback}"
              </p>

              {/* Star Rating */}
              <div className="flex justify-center mb-3">
                {Array(5)
                  .fill(0)
                  .map((_, index) => (
                    <Image
                      key={index}
                      src={star}
                      alt="star"
                      className="w-5 h-5 mr-1"
                    />
                  ))}
              </div>

              {/* Name & Role */}
              <h4 className="font-semibold text-[#00563D]">{review.name}</h4>
              <p className="text-gray-500 text-sm">{review.role}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* YouTube Video Section */}
      <div className="mt-12 flex justify-center">
        <iframe
          width="100%"
          style={{ maxWidth: 800 }}
          height="450"
          src="https://www.youtube.com/embed/U6mUPuiKV5Q"
          title="Shengya Machinery Client Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-xl shadow-lg"
        ></iframe>
      </div>
    </section>
  );
};

export default Testimonials;
