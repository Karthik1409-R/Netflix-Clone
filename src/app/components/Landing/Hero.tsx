import React from 'react'

export default function Hero() {
  return (
    <div
      className="relative w-full h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          'url(https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg)',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black opacity-75 z-10"></div>

      {/* Hero content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="p-8 flex justify-center items-center flex-col">
          <h1 className="text-white text-[28px] font-bold text-center  leading-10 mb-2 mt-10 md:w-[432px] lg:text-[40px] lg:w-[508px] lg:mt-[140px] xl:text-[56px] xl:w-[630px] xl:leading-16 xl:mb-4 2xl:mt-10">
            Unlimited movies, TV shows and more
          </h1>
          <p className="text-white text-center mb-4 md:w-[432px] lg:w-[508px] xl:text-[20px] xl:mb-8 xl:font-semibold">
            Starts at ₹149. Cancel at any time.
          </p>
          <h3 className="text-white text-center md:w-[472px] lg:w-[508px] xl:w-[588px]">
            Ready to watch? Enter your email to create or restart your membership.
          </h3>

          <form className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 md:w-[432px] lg:w-[508px] lg:mx-0 xl:w-[588px]">
            <input
              type="email"
              required
              placeholder="Email address"
              className="px-4 py-3 w-full mx-auto sm:flex-1 border border-gray-300 rounded-md text-white placeholder-gray-500 backdrop-blur-sm md:py-4 lg:w-[319px] xl:w-[366.75px]"
            />
            <button
              type="submit"
              className="px-6 py-3 cursor-pointer bg-red-600 hover:bg-red-700 text-white font-bold rounded-md transition-colors duration-200 whitespace-nowrap flex items-center gap-2 md:py-4"
            >
              Get Started
              <span className="w-6 h-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-full h-full"
                >
                  <path
                    fill="#fff"
                    fillRule="evenodd"
                    d="m7.25 17l7.5-5l-7.5-5a.901.901 0 1 1 1-1.5l8.502 5.668a1 1 0 0 1 0 1.664L8.25 18.5a.901.901 0 1 1-1-1.5"
                    strokeWidth="0.5"
                    stroke="#fff"
                  />
                </svg>
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
