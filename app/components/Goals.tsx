import React from "react";
import {
  FaBed,
  FaUtensils,
  FaBus,
  FaUserFriends,
  FaGamepad,
  FaPlane,
} from "react-icons/fa";

export default function TravelFeaturesSection() {
  return (
    <section className="w-full bg-[#121344] text-white py-20 px-6 md:px-20 mt-15">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold leading-snug">
          Endless and hassle free <br /> trips your joy our goal
        </h2>

        <div className="flex sm:flex-row flex-col gap-3 justify-center items-center mt-8">
          <a
            href="#"
            className="text-white bg-[#3538CD] border-2 border-[#3538CD] px-3.5 py-2 rounded-full text-sm font-semibold transition-all ease-in-out duration-300 leading-[120%] transform hover:scale-95 sm:w-auto w-full text-center"
          >
            Book a Packages
          </a>
          <a
            href="#"
            className="text-white bg-transparent border-2 border-white px-3.5 py-2 rounded-full text-sm font-semibold transition-all ease-in-out duration-300 leading-[120%] transform hover:scale-95 sm:w-auto w-full text-center"
          >
            Discover Destination
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-16">
          <div className="space-y-3">
            <FaBed className="text-4xl mx-auto text-[#3538CD]" />
            <h3 className="text-lg font-semibold">Accommodation</h3>
            <p className="text-sm text-gray-300">
              Handpicked hotels for comfort and style.
            </p>
          </div>

          <div className="space-y-3">
            <FaUtensils className="text-4xl mx-auto text-[#3538CD]" />
            <h3 className="text-lg font-semibold">All Meals Covered</h3>
            <p className="text-sm text-gray-300">
              Breakfast, lunch, and dinner included.
            </p>
          </div>

          <div className="space-y-3">
            <FaBus className="text-4xl mx-auto text-[#3538CD]" />
            <h3 className="text-lg font-semibold">On-tour Transport</h3>
            <p className="text-sm text-gray-300">
              Rail, sea, and road travel arranged.
            </p>
          </div>

          <div className="space-y-3">
            <FaUserFriends className="text-4xl mx-auto text-[#3538CD]" />
            <h3 className="text-lg font-semibold">Tour managers</h3>
            <p className="text-sm text-gray-300">
              Skilled guides for a smooth journey.
            </p>
          </div>

          <div className="space-y-3">
            <FaGamepad className="text-4xl mx-auto text-[#3538CD]" />
            <h3 className="text-lg font-semibold">Best Value Packages</h3>
            <p className="text-sm text-gray-300">
              More experiences for every rupee.
            </p>
          </div>

          <div className="space-y-3">
            <FaPlane className="text-4xl mx-auto text-[#3538CD]" />
            <h3 className="text-lg font-semibold">Flights Included</h3>
            <p className="text-sm text-gray-300">
              Airfare from key cities or join locally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
