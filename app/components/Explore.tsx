import React from "react";
import Container from "~/components/Container";
const tower = "/img/home/tower.webp";

type Props = {
  name?: string;
};

const Explore = ({ name }: Props) => {
  return (
    <Container>
      <section className="w-full bg-white py-12 md:py-20 flex justify-center">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 p-4 md:p-8">
          <div className="relative rounded-3xl overflow-hidden shadow-xl h-80 md:h-[500px] order-2 lg:order-1">
            <div>
              <img
                src={tower}
                alt="Tower"
                className="absolute inset-0 w-full h-full object-cover bg-center"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black via-black/75 to-transparent"></div>

              <div className="absolute text-white bottom-6 md:bottom-12 left-6 md:left-12 text-center">
                <h2 className="text-xl md:text-3xl font-bold">
                  Manali, Himachal Pradesh
                </h2>

                <p className="text-xs md:text-sm mt-1 opacity-90 max-w-md">
                  Snow-capped peaks, pine forests, and serene valleys — the
                  perfect blend of adventure and relaxation. ,{" "}
                </p>

                <div className="mt-3 space-y-1 text-xs md:text-sm opacity-90">
                  <p>🏨 3 stars - 8.6/10 Excellent (4)</p>
                  <p>✈️ Ahmedabad (AMD) - Bhubaneswar (BBI)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center px-2 md:px-6 order-1 lg:order-2">
            <p className="flex gap-3 text-[#027A48] font-semibold text-xs md:text-sm mb-2">
              4.5 Rate 1,12,485 guests travelled
            </p>

            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Explore the World,
              <br className="hidden md:block" />
              To match your style!
            </h1>

            <p className="text-gray-600 mt-4 text-sm md:text-base max-w-lg">
              Our bespoke holiday planning team takes care of everything — from
              hotels, flights, and visas to sightseeing, transfers, or a
              complete package.
            </p>

            <p className="text-gray-500 mt-5 text-xs md:text-sm">
              Share your travel dreams, and we'll turn them into a perfect
              itinerary.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="/"
                className="flex px-6 py-2 bg-[#3538CD] text-white rounded-full font-semibold shadow-md transition-all ease-in-out duration-300 transform hover:scale-95"
              >
                Enquire Now
              </a>

              <svg
                width="19"
                height="18"
                viewBox="0 0 19 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex"
              >
                {" "}
                <g clip-path="url(#clip0_1132_708)">
                  {" "}
                  <path
                    d="M9.40686 18C8.24375 18 7.29749 17.0537 7.29749 15.8906C7.29749 14.7275 8.24375 13.7812 9.40686 13.7812C10.57 13.7812 11.5162 14.7275 11.5162 15.8906C11.5162 17.0537 10.57 18 9.40686 18ZM9.40686 15.1875C9.01916 15.1875 8.70374 15.5029 8.70374 15.8906C8.70374 16.2783 9.01916 16.5938 9.40686 16.5938C9.79456 16.5938 10.11 16.2783 10.11 15.8906C10.11 15.5029 9.79456 15.1875 9.40686 15.1875Z"
                    fill="#2E2E38"
                  ></path>{" "}
                  <path
                    d="M46.9745 7.26145C16.8507 6.48225 16.2985 5.84416 15.5679 5.596C15.4377 4.13455 14.8256 2.79756 13.8112 1.78313C12.6613 0.63327 11.0972 0 9.40686 0C7.71655 0 6.15238 0.63327 5.00252 1.78316C3.98809 2.79759 3.37605 4.13459 3.24587 5.59603C2.51522 5.8442 1.96305 6.48229 1.83927 7.26149C0.966583 7.75378 0.40686 8.68373 0.40686 9.70312C0.40686 10.7225 0.966583 11.6525 1.83927 12.1448C1.99905 13.1506 2.8724 13.9219 3.92249 13.9219C5.08559 13.9219 6.03186 12.9756 6.03186 11.8125V7.59375C6.03186 6.68876 5.45885 5.91522 4.65669 5.61639C4.92191 3.17974 6.87508 1.40625 9.40686 1.40625C11.9386 1.40625 13.8918 3.17974 14.157 5.61639C13.3549 5.91522 12.7819 6.68876 12.7819 7.59375V11.8125C12.7819 12.7291 13.3697 13.5107 14.1881 13.8009V14.625C14.1881 15.0127 13.8727 15.3281 13.485 15.3281C13.0966 15.3281 12.7819 15.6429 12.7819 16.0312C12.7819 16.4196 13.0966 16.7344 13.485 16.7344C14.6481 16.7344 15.5944 15.7881 15.5944 14.625V13.8008C16.3118 13.5464 16.8522 12.9145 16.9745 12.1448C17.8471 11.6525 18.4069 10.7225 18.4069 9.70312C18.4069 8.68373 17.8471 7.75378 16.9745 7.26145ZM4.62561 11.8125C4.62561 12.2002 4.31019 12.5156 3.92249 12.5156C3.53478 12.5156 3.21936 12.2002 3.21936 11.8125V11.6834C3.21936 11.3859 3.03208 11.1206 2.75175 11.0209C2.1903 10.8213 1.81311 10.2918 1.81311 9.70312C1.81311 9.11447 2.1903 8.58491 2.75175 8.38536C3.03208 8.2857 3.21936 8.02037 3.21936 7.72284V7.59375C3.21936 7.20605 3.53478 6.89062 3.92249 6.89062C4.31019 6.89062 4.62561 7.20605 4.62561 7.59375V11.8125ZM16.062 11.0209C15.7816 11.1206 15.5944 11.3859 15.5944 11.6834V11.8125C15.5944 12.2002 15.2789 12.5156 14.8912 12.5156C14.5035 12.5156 14.1881 12.2002 14.1881 11.8125V7.59375C14.1881 7.20605 14.5035 6.89062 14.8912 6.89062C15.2789 6.89062 15.5944 7.20605 15.5944 7.59375V7.72284C15.5944 8.02037 15.7816 8.2857 16.062 8.38536C16.6234 8.58491 17.0006 9.11447 17.0006 9.70312C17.0006 10.2918 16.6234 10.8213 16.062 11.0209Z"
                    fill="#2E2E38"
                  ></path>
                </g>{" "}
              </svg>

              <p className="text-[#3538CD] font-semibold text-sm">
                +1 98765 43210 / +1 87654 32109
              </p>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default Explore;
