import React from "react";
import Container from "~/components/Container";
const bali2 = "/img/home/bali2.webp";
const paris = "/img/home/paris.webp";
const maldives = "/img/home/maldives.webp";
const dubai = "/img/home/dubai.webp";
type Props = {
  name?: string;
};
const bannerImages = ["/img/home/crystal.webp"];

const collections: { img?: string; title?: string; description?: string }[] = [
  {
    img: bali2,
    title: "Bali",
    description: "Iconic beaches and temple trials",
  },
  {
    img: paris,
    title: "Paris",
    description: "Romantic and timeless landmarks",
  },
  {
    img: maldives,
    title: "Maldives",
    description: "Overwater villas and crystal lagoons",
  },
  {
    img: dubai,
    title: "Dubai",
    description: "Skyscraper and desert Adventure",
  },
];

const Collection = ({ name }: Props) => (
  <div>
    <Container>
      <h1 className="text-5xl font-semibold">Handpicked collection for you</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {collections.map((collection, i) => {
          return (
            <div key={i} className="group">
              <img className="rounded-xl" src={collection.img} alt="" />
              <span className="text-green-500 ">4.0 Rate ●●●●●</span>
              <h1 className="text-4xl font-medium mt-2">{collection.title}</h1>
              <p className="text-md font-light">{collection.description}</p>
              <div className="relative w-full">
                <p className="mt-4 font-semibold text-[#1A1A1A] text-lg leading-tight">
                  Starting per <br /> person $1,139
                </p>

                <button
                  className="
      absolute right-0 top-1/2 -translate-y-1/2 
      w-12 h-12 rounded-full border border-[#1A1A1A] 
      flex items-center justify-center 
      opacity-0 group-hover:opacity-100 
      transition-opacity duration-300 
      cursor-pointer
    "
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1A1A1A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div
        className="rounded-xl py-6 mt-20 flex justify-around bg-cover bg-center flex-col md:flex-row "
        style={{
          backgroundImage: `linear-gradient(to bottom, #0009, #0009), url(${bannerImages[0]})`,
        }}
      >
        <div>
          <h1 className="text-2xl max-w-5xl  font-semibold text-white md:text-3xl md:max-w-3xl">
            Salty Breeze, Crystal Waves and Endless Horizons, Unwind with a
            Beach Escape in the Maldives!
          </h1>
          <p className="text-sm mt-2 max-w-3xl  text-white md:text-md">
            Easy monthly plans with selected partner bank credit cards
          </p>
        </div>
        <div className="flex flex-col align-center text-center justify-center mt-3  md:mt-3">
          <a
            href="/"
            className="px-5 py-2.5 bg-[#3538CD] text-white rounded-full text-center   w-[110px] h-[40px]  text-sm  md:w-[105px] md:h-10 md:text-sm md:text-center "
          >
            Book Now
          </a>
        </div>
      </div>
    </Container>
  </div>
);

export default Collection;
