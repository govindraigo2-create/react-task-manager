import React from 'react'
import about1 from '../assets/about2.png';
import about from '../assets/about1.png';
import back from '../assets/imagelala.jpg'
const AboutUs = () => {
  return (
    <>
      <div className='bg-white w-full h-35'></div>
      <div className='w-full max-w-[1150px] m-auto flex flex-row justify-center '>

        <div className='flex flex-col w-full max-w-[575px] '>
          <span className='text-5xl font-serif mt-15'>India’s Beloved</span>


          <span className='text-5xl font-bold mt-3 '>Bike Taxi Service</span>

          <span className='text-2xl font-semibold mt-7 '>We are not an option, we are a choice</span>

          <span className='text-xl font-light '>We're #1 choice of 10 Million people because we're the solution of India's intra-city commuting problems. With assured safety, we also provide economically priced rides.</span>


          <span className='text-2xl font-semibold mt-7 '>What makes us different?</span>


          <span className='text-xl font-light '>Our bike taxis can dodge the traffic during peak hours and get you to the destination in a jiffy! So when you think travel, think Rapido.</span>


        </div>
        <div className='flex mt-20  justify-center items-center w-full max-w-[575px]'>
          <img src={about} alt="" className='rounded-2xl ml-9'/>          
        </div>
      </div>
 <section className="relative w-full bg-white py-24 overflow-hidden">
      
      <div className="absolute left-[-170px] top-[-40px] w-[380px] h-[520px] bg-[#fff8dd] rounded-full"></div>

      <div className="relative w-full max-w-[1200px] mx-auto px-4 flex flex-col lg:flex-row justify-between gap-16">
        
        <div className="max-w-[570px]">
          <h1 className="text-3xl md:text-4xl font-bold">
            Champions of our success story
          </h1>

          <div className="w-[65px] h-1 bg-[#FFCA20] mt-5 mb-8"></div>

          <p className="text-xl md:text-2xl leading-relaxed text-gray-700">
            Rapido has come a long way ever since its inception in 2015.
            With a lot of hardwork and perseverance we have made a
            place for ourselves in the market. As a brand and as a service,
            it is our constant endeavour to redefine ourselves.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 lg:gap-20 items-start pt-6">
          
          <div className="text-center">
            <div className="relative mx-auto w-[90px] h-[90px]">
              <div className="absolute left-0 top-0 w-[55px] h-[55px] bg-[#FFCA20] rounded-tl-3xl"></div>
              <img
                src={about}
                className="absolute right-0 bottom-0 w-[70px] h-[70px] object-cover rounded-xl"
              />
            </div>
            <h2 className="mt-5 font-bold text-lg">Rishikesh S R</h2>
            <p className="text-lg">Founder</p>
          </div>

          <div className="text-center">
            <div className="relative mx-auto w-[90px] h-[90px]">
              <div className="absolute left-0 top-0 w-[55px] h-[55px] bg-[#FFCA20] rounded-tl-3xl"></div>
              <img
               src={about}
                alt="Founder"
                className="absolute right-0 bottom-0 w-[70px] h-[70px] object-cover rounded-xl"
              />
            </div>
            <h2 className="mt-5 font-bold text-lg">Pavan Guntupalli</h2>
            <p className="text-lg">Founder</p>
          </div>

          <div className="text-center">
            <div className="relative mx-auto w-[90px] h-[90px]">
              <div className="absolute left-0 top-0 w-[55px] h-[55px] bg-[#FFCA20] rounded-tl-3xl"></div>
              <img
                src={about}
                alt="Founder"
                className="absolute right-0 bottom-0 w-[70px] h-[70px] object-cover rounded-xl"
              />
            </div>
            <h2 className="mt-5 font-bold text-lg">Aravind Sanka</h2>
            <p className="text-lg">Founder</p>
          </div>

        </div>
      </div>
    </section>

    <div className="relative w-full h-[650px] overflow-hidden">

  {/* Background Image */}
  <img
    src={back}
    alt="Career"
    className="w-full h-full object-cover"
  />

  {/* Yellow Overlay */}
  <div className="absolute inset-0 bg-yellow-400/60"></div>

  {/* Content */}
  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">

    <h1 className="text-white text-4xl md:text-7xl font-light">
      Jobs @ Rapido
    </h1>

    <p className="text-white text-lg md:text-3xl mt-6 max-w-[900px]">
      Join us in exploring a world of endless opportunities.
      Let’s find a spot for you.
    </p>

    <button className="mt-10 bg-black text-white px-12 py-5 rounded-full text-xl font-semibold hover:scale-105 transition">
      Work with us
    </button>

  </div>

</div>
    </>
  )
}

export default AboutUs