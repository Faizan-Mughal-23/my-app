import { number } from "motion";
import React from "react";

type Props = {
  name?: string;
};
const GridsImgs = [
  "./img/home/dubai.webp",
  "./img/home/palm.webp",
  "./img/home/moretrip.webp",
  "./img/home/plan.svg",
];
const Packages = ({ name }: Props) => (
  <div>
    <div>
      <p className="text-[28px] sm:text-[36px] md:text-[44px] font-semibold container mx-auto mt-10 max-w-7xl ">
        All Inclusive tour packages
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 container mx-auto mt-10 mb-20 max-w-7xl">
        <div className="border rounded-lg overflow-hidden cursor-pointer w-full max-w-7xl ">
          <img
            src={GridsImgs[0]}
            alt=""
            className="h-[220px] sm:h-[260px] md:h-[295px]  w-full object-cover"
          />

          <div className="p-4 sm:p-5 space-y-2">
            <p className="text-green-600 font-semibold text-xs sm:text-sm flex items-center gap-2">
              5.0 Rate <span className="text-green-480">●●●●●</span> · 5 Days –
              4 Nights
            </p>

            <h3 className="text-xl sm:text-2xl font-semibold">
              Dubai Thrill Adventure
            </h3>

            <p className="text-sm sm:text-base">
              IMG Worlds Ki Dubai Desert Safari
            </p>

            <p className="bg-green-800 w-16 text-center rounded-md text-white text-sm">
              15% off
            </p>

            <p className="text-xl sm:text-2xl font-semibold mt-3">
              USD 1,199 <span className="text-sm font-medium">/Per Person</span>
            </p>

            <p className="max-w-[200px] -mt-1 text-xs sm:text-sm">
              Mar 10 - Mar 14 (4 nights) <span>Found 1 hour ago</span>
            </p>

            <p className="text-xs sm:text-sm">
              2D Arrival | Dhow Cruise /3D IMG World
            </p>
          </div>
        </div>

        <div className="border rounded-lg overflow-hidden w-full max-w-7xl">
          <img
            src={GridsImgs[1]}
            alt=""
            className="h-[220px] sm:h-[260px] md:h-[295px] w-full object-cover"
          />

          <div className="p-4 sm:p-5 space-y-2">
            <p className="text-green-600 font-semibold text-xs sm:text-sm flex items-center gap-2">
              5.0 Rate <span className="text-green-480">●●●●●</span> · 5 Days –
              4 Nights
            </p>

            <h3 className="text-xl sm:text-2xl font-semibold">
              Palm Jumeirah Discovery
            </h3>

            <p className="text-sm sm:text-base">
              Atlantis The Palm JBR Monorail
            </p>

            <p className="bg-green-800 w-16 text-center rounded-md text-white text-sm">
              12% off
            </p>

            <p className="text-xl sm:text-2xl font-semibold mt-3">
              USD 999 <span className="text-sm font-medium">/Per Person</span>
            </p>

            <p className="max-w-[200px] -mt-1 text-xs sm:text-sm">
              Feb 05 - Feb 08 (3 nights) <span>Found 1 hour ago</span>
            </p>

            <p className="text-xs sm:text-sm">
              2D Arrival | Dhow Cruise /3D IMG World
            </p>
          </div>
        </div>

        <div className="border rounded-lg p-6 overflow-hidden w-full relative max-w-7xl ">
          <p className="text-2xl sm:text-3xl font-semibold mt-5">
            See more packages
          </p>

          <p className="mt-2 text-sm sm:text-base">
            1,480+ handpicked getaways waiting
          </p>

          <div className="mt-5">
            <a
              href="#"
              className="border px-4 py-2 text-gray-600 rounded-2xl text-sm sm:text-base absolute"
            >
              See more packages
            </a>
          </div>

          <div className="mt-10 w-full overflow-hidden">
            <img
              src={GridsImgs[2]}
              alt=""
              className="w-full h-[220px] sm:h-[300px] md:h-[350px] object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Packages;
