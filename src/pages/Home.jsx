import React, { useState } from 'react'
import { RxCross2 } from "react-icons/rx";
import { IoLocationOutline } from "react-icons/io5";
import { FaDotCircle } from "react-icons/fa";
import { useSearchParams } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom'

export const Home = ({ senData, sendData }) => {

  const [cross, setCross] = useState(false);

  const [crosss, setCrosss] = useState(false);

  const [data, setData] = useState("");

  const [dataa, setDataa] = useState("");

  const [pickupError, setPickupError] = useState(false);

  const [dropError, setDropError] = useState(false);

  const navigate = useNavigate();

  const HandleClick1 = () => {
    setData("");
    setCross(false);
  }

  const HandleClick2 = () => {
    setDataa("");
    setCrosss(false);
  }

  const BookRide = () => {
    if (data.trim() === "") {
      setPickupError(true);
    }
    if (dataa.trim() === "") {
      setDropError(true);
    }
    else {
      navigate("/bookride", {
        state: {
          pickup: data,
          drop: dataa
        }
      });
    }

  }

  return (
    <>
      <div className='bg-white w-full h-35'></div>

      <div className='w-full max-w-[1200px] mx-auto px-4 flex flex-col min-[1000px]:flex-row justify-between  gap-10'>


        {/* Left Section */}
        <div className='flex flex-col'>
          <h1 className='text-4xl min-[950px]:text-6xl font-bold'>
            India’s #1
          </h1>

          <h1 className='text-4xl min-[950px]:text-6xl font-bold mt-8'>
            Ride-hailing App
          </h1>

          <p className='mt-6 text-gray-600 text-lg'>
            Quick, Affordable rides at your doorstep
          </p>

          <div className="relative mt-8">
            <IoLocationOutline
              size={25}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              onChange={(e) => {
                setData(e.target.value);
                setCross(true)
                setPickupError(false);
              }}
              type="text"
              value={data}
              placeholder="Enter Pickup Location"
              className="border border-gray-300 rounded-lg p-4 pl-12 pr-12 w-[500px] outline-none"
            />

            {(cross == true) ? (<button >
              <RxCross2
                onClick={() => HandleClick1()}
                size={20}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
              />
            </button>) : null}
          </div>
          {pickupError && (
            <p className="text-red-500 mt-1">
              Please enter pickup location
            </p>
          )}

          <div className='relative mt-8'>
            <FaDotCircle
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />

            <input
              onChange={(e) => {
                setDataa(e.target.value);
                setCrosss(true)
                setDropError(false);
              }}
              value={dataa}
              type="text" id='inp'
              placeholder='Enter Drop Location'
              className='border border-gray-300 rounded-lg p-4 w-[500px] pl-12 outline-none'
            />
            {dataa ? <button>
              <RxCross2
                onClick={() => HandleClick2()}
                size={20}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
              />
            </button> : null}

          </div>
          {dropError && (
            <p className="text-red-500 mt-1">
              Please enter Drop location
            </p>
          )}

          <button
            onClick={() => BookRide()}
            className='mt-10 bg-yellow-300  text-white p-7 text-4xl font-bold rounded-lg  w-[500px]'>
            Book Ride
          </button>


        </div>

        {/* Right Section */}
        <div>
          <img
            src="https://content-cus.rapido.bike/image/banner_image_new.png"
            alt="Rapido Banner"
            className="w-full max-w-[700px] min-[1000px]:mt-15 h-auto"
          />
        </div>

      </div>


      <div className='mt-30'></div>

      <div className='w-full max-w-[1140px] mx-auto px-4'>

        <h1 className='text-3xl md:text-5xl font-bold'>
          Our Service
        </h1>

        <div className="w-[150px] mt-3 h-1.5 bg-[#FFCA20] mb-8"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <img
            src="https://content-cus.rapido.bike/image/serviceimage.svg"
            alt="Bike Service"
            className="w-full"
          />

          <img
            src="https://content-cus.rapido.bike/image/auto_service.png"
            alt="Auto Service"
            className="w-full"
          />

          <img
            src="https://content-cus.rapido.bike/image/cab_service.png"
            alt="Cab Service"
            className="w-full"
          />

          <img
            src="https://content-cus.rapido.bike/image/parcel_service.png"
            alt="Parcel Service"
            className="w-full"
          />

          <img
            src="https://content-cus.rapido.bike/image/travel_service.png"
            alt="Travel Service"
            className="w-full"
          />

          <img
            src="https://content-cus.rapido.bike/image/metro_service.png"
            alt="Metro Service"
            className="w-full"
          />

        </div>

      </div>



      <div className='mt-30'></div>

      <div className='w-full max-w-[1140px] mx-auto px-4'>

        <h1 className='text-3xl md:text-5xl font-bold'>
          What we offer
        </h1>

        <div className="w-[120px] mt-3 h-1.5 bg-[#FFCA20] mb-15"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className='p-6 rounded-xl shadow-md'>
            <img
              src="https://content-cus.rapido.bike/image/image.png"
              alt="Quick Pickup"
              className="w-full"
            />

            <h1 className='font-bold text-xl mt-5'>
              Quick Pickup
            </h1>

            <p className='mt-3 text-gray-600'>
              Pickups within minutes that help you save time on every ride.
              A Rapido is always nearby when you need to get moving.
            </p>
          </div>

          <div className='p-6 rounded-xl shadow-md'>
            <img
              src="https://content-cus.rapido.bike/image/bestfare_offer.png"
              alt="Best Fares"
              className="w-full"
            />

            <h1 className='font-bold text-xl mt-5'>
              Best Fares
            </h1>

            <p className='mt-3 text-gray-600'>
              Affordable prices designed for everyday rides.
              Travel more, spend less without compromising on comfort.
            </p>
          </div>

          <div className='p-6 rounded-xl shadow-md'>
            <img
              src="https://content-cus.rapido.bike/image/nevertofar_offer.png"
              alt="Never Too Far"
              className="w-full"
            />

            <h1 className='font-bold text-xl mt-5'>
              Never Too Far
            </h1>

            <p className='mt-3 text-gray-600'>
              Present across 400+ cities and counting.
              Wherever you go, find a Rapido ride close by.
            </p>
          </div>

        </div>
      </div>


    </>
  )
}