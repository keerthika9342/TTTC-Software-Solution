"use client";

import { FaLocationArrow } from "react-icons/fa6";

import { projects } from "@/data";
import { PinContainer } from "./ui/Pin";

const RecentWork = () => {
  return (
    <div className="py-10" id="Internship">
      <h1
        style={{
          color: "goldenrod", // Goldenrod color
          fontSize: "2rem", // Default font size
          fontWeight: "bold",
          textAlign: "center", // Center align the text
          // '@media (min-width: 768px)':
          //   fontSize: '3rem', // Font size for medium screens
          // },
          // '@media (min-width: 1024px)': {
          //   fontSize: '4rem', // Font size for large screens
          // },
        }}
      >
        Our Internship
      </h1>
      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {projects.map((item) => (
          <div
            className="lg:min-h-[32.5rem] h-[25rem] flex items-center justify-center sm:w-96 w-[80vw]"
            key={item.id}
          >
            <PinContainer title="">
              <div className="relative flex items-center justify-center sm:w-96 w-[80vw] overflow-hidden h-[20vh] lg:h-[30vh] mb-10">
                <div className="absolute inset-0 bg-[#13162D]">
                  <img
                    src="/bg.png"
                    alt="bgimg"
                    className="w-full h-full object-cover opacity-40"
                  />
                </div>

                <img
                  src={item.img}
                  alt="cover"
                  className="absolute inset-0 w-full h-full object-cover z-10"
                />
              </div>

              <h1 className="font-bold lg:text-2xl md:text-xl text-base ">
                {item.title}
              </h1>

              <p
                className="lg:text-xl lg:font-normal font-light text-sm "
                style={{
                  color: "goldenrod",
                  margin: "1vh 0",
                }}
              >
                {item.des}
              </p>

             
            </PinContainer>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentWork;
