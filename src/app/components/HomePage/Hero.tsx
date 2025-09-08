"use client";

export default function Hero() {
  return (
    <div className="relative min-h-[60vh] md:min-h-[70vh] lg:min-h-screen w-full overflow-hidden text-white pt-16 md:pt-20">
      {/* Background Image */}
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://occ-0-2086-2164.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABQmWhjoY9ncFfAmHAhDUMkhDqpGApgUJPeOTsLFQ6BjU3mmN3Xyh1vhKFO44pSURakJTcWzcATPEmAaq1k2O9KmqGYD8w4gn0Wwq.webp?r=51c')",
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>

      {/* Content */}
      <div className="relative z-20 px-4 sm:px-8 md:px-12 md:mt-10 lg:px-20 lg:mt-24 flex flex-col items-start justify-center h-full max-w-5xl mx-auto xl:max-w-6xl 2xl:px-0 2xl:max-w-7xl">
        <img
          src="https://occ-0-2086-2164.1.nflxso.net/dnm/api/v6/LmEnxtiAuzezXBjYXPuDgfZ4zZQ/AAAABTYPsUQiFISkrzXhiwSw6nMqTmlrhOXSnG7ucwUOT4mhNP8YXTfDyDbZAnu7YbhAW3YpyCTAxVJ-wacYVYwJr5H0xYN2TN7c7tLA6XUVrfIN.webp?r=7da"
          alt=""
          className="w-[140px] md:max-w-md lg:w-[250px] xl:max-w-xl mt-8 2xl:w-[400px] 2xl:max-w-2xl"
        />
        <p className="mt-4 text-base sm:text-lg md:text-2xl font-medium max-w-xl">
          Who is behind this and why?
        </p>

        {/* Buttons */}
        <div className="mt-6 flex gap-3 sm:gap-4 flex-wrap">
          <button className="bg-white text-black text-base sm:text-xl md:text-2xl font-bold py-2 sm:py-3 px-6 sm:px-8 rounded hover:bg-gray-200 transition cursor-pointer flex items-center gap-2">
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                role="img"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                data-icon="PlayStandard"
                aria-hidden="true"
              >
                <path
                  d="M5 2.69127C5 1.93067 5.81547 1.44851 6.48192 1.81506L23.4069 11.1238C24.0977 11.5037 24.0977 12.4963 23.4069 12.8762L6.48192 22.1849C5.81546 22.5515 5 22.0693 5 21.3087V2.69127Z"
                  fill="currentColor"
                ></path>
              </svg>
            </span>
            Play
          </button>
          <button className="bg-gray-700 bg-opacity-70 text-base sm:text-xl md:text-2xl text-white font-bold py-2 sm:py-2 px-5 sm:px-6 rounded hover:bg-opacity-90 transition flex items-center gap-2 cursor-pointer">
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                role="img"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                data-icon="CircleIStandard"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12ZM13 10V18H11V10H13ZM12 8.5C12.8284 8.5 13.5 7.82843 13.5 7C13.5 6.17157 12.8284 5.5 12 5.5C11.1716 5.5 10.5 6.17157 10.5 7C10.5 7.82843 11.1716 8.5 12 8.5Z"
                  fill="currentColor"
                ></path>
              </svg>
            </span>
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}