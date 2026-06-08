import React from 'react'
import logo from '../assets/rapido1.svg'
import { useLocation } from "react-router-dom";
export const BookRide = () => {

const location = useLocation();

const pickup = location.state?.pickup;
const drop = location.state?.drop;

    return (
        <>
            <div className='bg-white w-full h-35'></div>

            <div className='flex flex-col gap-3 mx-auto w-full max-w-[1000px] px-4'>

                <h1 className='border-2 border-[#ff] bg-[#c8c0c0f1] p-5 rounded-2xl'>
                    {pickup}
                </h1>

                <h1 className='border-2 border-[#ff] bg-[#c8c0c0f1] p-5 rounded-2xl'>
                  {drop}
                </h1>
            </div>

            <div className='flex flex-col gap-3 mt-8 mx-auto w-full max-w-[1000px] px-4'>
                <span className='text-xl font-semibold font-serif'> Select service </span>
                <div >

                    <div className='flex justify-between items-center text-2xl font-semibold'>
                        <span className='flex flex-row  justify-center items-center gap-2'>
                            <img src="https://rapido-app-assets.storage.googleapis.com/6bc1104c1a4bf17b2215befb1d1019ed_1695101366550.png" alt="" className='w-10' />
                            Bike
                        </span>
                        <span>₹ 41 - ₹ 68</span>
                    </div>


                    <br />
                    <div className='flex justify-between items-center text-2xl font-semibold'>
                        <span className='flex flex-row  justify-center items-center gap-2'>
                            <img src="https://rapido-app-assets.storage.googleapis.com/3568473cce7dbe239121e7696c74782c_1718013272489.png" alt="" className='w-10' />
                            Cab Premium
                        </span>
                        <span>₹ 141 - ₹ 172</span>
                    </div>

                    <br />
                    <div className='flex justify-between items-center text-2xl font-semibold'>
                        <span className='flex flex-row  justify-center items-center gap-2'>
                            <img src="https://rapido-app-assets.storage.googleapis.com/f97c4d1a839c65ead35ffd9e8ff74efe_1695101363049.png" alt="" className='w-10' />
                            Cab Economy
                        </span>
                        <span>₹ 124 - ₹ 151</span>
                    </div>
                    <br />

                    <div className='flex justify-between items-center text-2xl font-semibold'>
                        <span className='flex flex-row  justify-center items-center gap-2'>
                            <img src="https://rapido-app-assets.storage.googleapis.com/e7882fb403448c87d3e73d7817c5a364_1695101368341.png" alt="" className='w-10' />
                            Auto
                        </span>
                        <span>₹ 81 - ₹ 98</span>
                    </div>

                </div>

<button className='p-5 rounded-2xl text-xl font-semibold hover:cursor-pointer bg-amber-400'>Continue Booking</button>
            </div>
        </>
    )
}