import React from 'react'

export const ContactUs = () => {
  return (
    <>
      <div className="bg-white w-full h-35"></div>

      <div className="w-full max-w-[1250px] mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Left Form */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-10">
            You can find us here
          </h1>

          <p className="text-2xl text-gray-700 mb-12">
            Find help for your queries here:
          </p>

          <form className="flex flex-col gap-8">
            <div>
              <label className="text-xl">Name <span className="text-yellow-500">*</span></label>
              <input
                type="text"
                placeholder="Enter your name"
                className="mt-4 w-full border border-gray-300 rounded p-5 outline-none"
              />
            </div>

            <div>
              <label className="text-xl">Email Address <span className="text-yellow-500">*</span></label>
              <input
                type="email"
                placeholder="Enter your email"
                className="mt-4 w-full border border-gray-300 rounded p-5 outline-none"
              />
            </div>

            <div>
              <label className="text-xl">Mobile Number <span className="text-yellow-500">*</span></label>
              <input
                type="text"
                placeholder="Enter your mobile number"
                className="mt-4 w-full border border-gray-300 rounded p-5 outline-none"
              />
            </div>

            <div>
              <label className="text-xl">You are a <span className="text-yellow-500">*</span></label>
              <select className="mt-4 w-full border border-gray-300 rounded p-5 outline-none">
                <option>-select-</option>
                <option>Customer</option>
                <option>Captain</option>
                <option>Business Partner</option>
              </select>
            </div>

            <div>
              <label className="text-xl">Comment <span className="text-yellow-500">*</span></label>
              <textarea
                placeholder="Enter your comment"
                className="mt-4 w-full h-[260px] border border-gray-300 rounded p-5 outline-none resize-none"
              ></textarea>
            </div>

            <button className="bg-[#FFCA20] p-5 rounded text-xl font-bold">
              Submit
            </button>
          </form>
        </div>

        {/* Right Address */}
        <div className="pt-10 lg:pt-60">
          <div className="w-[250px] h-[250px] bg-[radial-gradient(#f6dc7a_3px,transparent_3px)] [background-size:18px_18px] mb-10 mx-auto"></div>

          <div className="flex flex-col gap-16 text-xl leading-9">
            <div>
              <h2 className="font-bold mb-4">Registered Office Address:</h2>
              <p>
                Roppen Transportation Services Pvt Ltd, 3rd Floor, Sai Prithvi
                Arcade, Megha Hills, Sri Rama Colony, Madhapur, Hyderabad -
                500081.
              </p>
              <p className="mt-5">CIN:U52210TG2015PTC097115</p>
            </div>

            <div>
              <h2 className="font-bold mb-4">City Office:</h2>
              <p>
                Roppen Transportation Services Pvt Ltd, #148, 1st Floor, SLV
                Nilaya, 5th Main 80ft road, HSR Layout 7th Sector, Bangalore
                560102.
              </p>
            </div>

            <div>
              <h2 className="font-bold mb-4">Corporate Office:</h2>
              <p>
                Mantri Commercio - Spatium Tower A, Sy No 51/2, 51/3, 51/4, Of
                Devarabeesanahalli Village And Hjem 39/5 Of Kariyammana
                Agrahara Village Varthur Hobli, Bangalore East Taluk, Bangalore.
              </p>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
