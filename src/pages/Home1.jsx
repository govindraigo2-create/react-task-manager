import React, { useState } from 'react'
import office1 from "../assets/career3.png";
import office2 from "../assets/career4.png";
import office3 from "../assets/career5.png";
import office4 from "../assets/career6.png";

 const Home1 = () => {
  const images = [
    office1,
    office2,
    office3,
    office4,
  ];


  const [index, setIndex] = useState(0)

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length)
  }

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const visibleImages = [
    images[index],
    images[(index + 1) % images.length],
    images[(index + 2) % images.length],
  ]

  return (
    <section className="w-full py-20 bg-white">
      <div className="relative max-w-[1400px] mx-auto px-16">

        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow text-2xl z-10"
        >
          ‹
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visibleImages.map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              className="w-full h-[300px] object-cover"
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow text-2xl z-10"
        >
          ›
        </button>

        <div className="flex justify-center gap-3 mt-8">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full ${i === index ? "bg-[#FFCA20]" : "bg-black"
                }`}
            ></button>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Home1