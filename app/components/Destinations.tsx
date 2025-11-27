import { div } from "motion/react-client";
import React from "react";
const france = "/img/home/france.webp";
const bali = "/img/home/bali.webp";
const tokyo = "/img/home/tokyo.webp";
type Props = {
  name?: string;
};

const Destinations = ({ name }: Props) => (
  <div class="max-w-7xl mx-auto px-2">
    <div class="grid grid-cols-1 md:grid-cols-6 grid-rows-1 md:grid-rows-7 gap-2">
      <div class="md:col-span-6 md:row-span-4 relative rounded-3xl overflow-hidden">
        <img src={france} class="w-full h-[350px] md:h-full object-cover" />

        <div class="absolute inset-0 bg-gradient-to-r from-black to-black/55 p-8 md:p-14 flex flex-col justify-center">
          <div class="text-green-400 font-semibold text-sm flex items-center gap-2">
            <span>4.0 Rate</span>
            <span class="text-green-400">●●●●●</span>
            <span class="text-gray-300">on 20 Nov • 5 Days – 7 Nights</span>
          </div>

          <h1 class="text-white text-4xl md:text-5xl font-semibold mt-4">
            France, Switzerland & Italy
          </h1>
          <p class="text-gray-200 mt-2 text-lg">
            Paris • Lucerne • Venice • Florence • Rome
          </p>

          <div class="mt-6 space-y-3 text-gray-200 text-sm">
            <div class="flex items-center gap-3">
              <p>Joining price from USD 32,499</p>
            </div>

            <div class="flex items-center gap-3">
              <p>
                Book your own flights and meet us in Paris — depart from Rome
                after the trip.
              </p>
            </div>
          </div>

          <button class="mt-6 bg-blue-600 transition text-white px-6 py-3 rounded-full w-fit text-sm hover:scale-95">
            Join the Tour
          </button>

          <p class="text-gray-300 text-xs mt-3">*T&C Apply</p>
        </div>
      </div>

      <div class="md:col-span-2 md:row-span-3 md:row-start-5 relative rounded-3xl overflow-hidden">
        <img src={bali} class="w-full h-[250px] md:h-full object-cover" />
        <div class="absolute inset-0 bg-linear-to-r from-black to-black/70 p-6 flex flex-col justify-end">
          <p class="text-white text-sm opacity-90">1,12,485 guests travelled</p>
          <h2 class="text-white text-3xl font-semibold">Bali, Indonesia</h2>
          <p class="text-white text-sm mt-1 opacity-90">
            78 tours • 190 departures
          </p>
          <button class="mt-4 bg-white hover:scale-95 text-gray-900 px-5 py-2 rounded-full text-sm w-fit">
            Visit Bali
          </button>
        </div>
      </div>

      <div class="md:col-span-2 md:row-span-3 md:col-start-3 md:row-start-5 relative rounded-3xl overflow-hidden">
        <img src={tokyo} class="w-full h-[250px] md:h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-black to-black/70 p-6 flex flex-col justify-end">
          <p class="text-white text-sm opacity-90">73,451 guests travelled</p>
          <h2 class="text-white text-3xl font-semibold">Tokyo, Japan</h2>
          <p class="text-white text-sm mt-1 opacity-90">
            49 tours • 121 departures
          </p>
          <button class="mt-4 bg-white hover:scale-95 text-gray-900 px-5 py-2 rounded-full text-sm w-fit">
            Visit Tokyo
          </button>
        </div>
      </div>

      <div class="md:col-span-2 md:row-span-3 md:col-start-5 md:row-start-5 flex flex-col items-center justify-center rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 class="text-3xl font-semibold text-gray-900 text-center leading-tight">
          See moreDestination
        </h1>
        <p class="text-gray-500 text-center mt-2">
          Your pick from 1.5k+ destinations.
        </p>
        <button class="mt-5 px-6 py-3 border border-gray-300 rounded-full text-gray-700 font-medium hover:bg-gray-100 transition">
          See more destinations
        </button>
      </div>
    </div>
  </div>
);

export default Destinations;
