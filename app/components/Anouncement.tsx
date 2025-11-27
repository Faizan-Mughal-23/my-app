import { div } from "motion/react-client";
import React from "react";

type Props = {
  name?: string;
};

const Anouncement = ({ name }: Props) => (
  <section className=" bg-[#3538CD] text-white px-4 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
    <div className="container mx-auto py-4 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 max-w-7xl">
      <p className="text-center md:text-left text-sm md:text-xl max-w-9xl  ">
        Exclusive savings when you sign in — over 100,000 hotels, 10%+ off.
      </p>
      <a
        href="#"
        className="text-black bg-white px-4 py-2.5 rounded-full text-sm font-semibold transition-all ease-in-out duration-300 leading-[120%] transform hover:scale-95 sm:w-auto w-full text-center"
      >
        Book a trip Package
      </a>
    </div>
  </section>
);

export default Anouncement;
