import React from 'react'
import career2 from '../assets/career2.png';
import career from '../assets/career.png';
import  Home1  from './Home1'
export const Careers = () => {



  return (
    <>
      <section className="w-full bg-[#f5f5f5] py-20 overflow-hidden">

        <div className="max-w-[1200px] mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-16">

          {/* Left Content */}
          <div className="max-w-[550px]">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Be a part of our team.
            </h1>

            <p className="mt-10 text-2xl text-gray-700 leading-relaxed">
              We are so glad you want to join us in exploring a world of
              endless opportunities at Rapido. Let’s find a spot for you.
            </p>

            <button className="mt-12 bg-[#FFCA20] px-10 py-4 rounded-full font-semibold">
              View Jobs
            </button>
          </div>


          <div className="relative w-[600px] h-[650px] hidden lg:block">


            <div className="absolute right-[-120px] top-[-80px] w-[650px] h-[650px] bg-[#f5efd7] rounded-[45%]"></div>


            <img
              src={career2}
              alt=""
              className="absolute top-20 left-10 w-[230px] h-[310px] rounded-[80px] object-cover"
            />


            <div className="absolute top-20 left-[255px] w-[160px] h-[60px] bg-white rounded-[30px]"></div>


            <div className="absolute bottom-10 left-[180px] w-[60px] h-[240px] bg-[#FFCA20] rounded-full"></div>


            <img
              src={career}
              alt=""
              className="absolute right-0 bottom-0 w-[360px] h-[520px] rounded-[100px] object-cover"
            />
          </div>

        </div>
      </section>


      <section className="w-full bg-[#f5f5f5] py-16">
        <div className="max-w-[1200px] mx-auto px-4">

          <h1 className="text-4xl md:text-5xl font-bold">
            Why work with us
          </h1>

          <div className="w-[70px] h-1 bg-[#FFCA20] mt-4 mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">


            <div>
              <img
                src={career}
                alt=""
                className="w-[120px] h-[120px] object-contain"
              />

              <p className="mt-8 text-2xl text-gray-700 leading-relaxed">
                We pride ourselves on rewarding great work with great compensation.
              </p>
            </div>


            <div>
              <img
                src={career2}
                alt=""
                className="w-[120px] h-[120px] object-contain"
              />

              <p className="mt-8 text-2xl text-gray-700 leading-relaxed">
                Flexible hours and vacation. Night owls welcome.
              </p>
            </div>


            <div>
              <img
                src={career2}
                alt=""
                className="w-[120px] h-[120px] object-contain"
              />

              <p className="mt-8 text-2xl text-gray-700 leading-relaxed">
                Meet new cultures and enjoy our crew from all over the world.
              </p>
            </div>

          </div>
        </div>
      </section>


      <Home1 />
    </>
  )
}
