import Link from "next/link";
import React from "react";

const Main = () => {
  return (
    <>
      <div>
        <div class="h-px bg-[#969696] w-full max-w-7xl mx-auto mt-7 mb-2"></div>

        <div className="md:flex md:flex-row md:justify-around   lg:gap-30  mt-7">
          <div className="md:ml-11 ml-6 lg:ml-23">
            <h1 className="text-[#0034AD] font-serif ">Design</h1>
            <h1 className="text-[#0034AD] pt-5 pb-5 font-serif md:text-4xl lg:text-5xl">
              Yoga studio <br className="hidden md:block lg:hidden" /> rebrand
              that is just a chage
            </h1>
            <button className="border font-source-serif -tracking-tight">
              Explore
            </button>
          </div>
          <div>
              <img src="Image-2.png" alt="" className="hidden lg:block" />
            <img
              src="Image-2.png"
              alt=""
              className="hidden md:block lg:hidden ml-19"
            />
            <img
              src="Image-3.png"
              alt=""
              className="block md:hidden ml-6 pt-26"
            />
          </div>
        </div>

        <div class="h-px bg-[#969696] w-full max-w-7xl mx-auto mt-7 mb-2"></div>

        <div className="md:flex md:flex-row md:justify-around  lg:gap-30  mt-7">
          <div className="md:ml-11 ml-6 lg:ml-0">
            <h1 className="text-[#0034AD] font-serif ">Design</h1>
            <h1 className="text-[#0034AD] pt-5 pb-5 font-serif md:text-4xl lg:text-5xl">
              Abstract paintings{" "}
            </h1>
            <button className="border font-source-serif -tracking-tight">
              Explore
            </button>
          </div>
          <div>
            <img src="Image-5.png" alt="" className="hidden lg:block ml-11" />
            <img
              src="Image-5.png"
              alt=""
              className="hidden md:block lg:hidden"
            />
            <img
              src="Image-6.png"
              alt=""
              className="block md:hidden ml-6 pt-26"
            />
          </div>
        </div>

        <div class="h-px bg-[#969696] w-full max-w-7xl mx-auto mt-7 mb-2"></div>

        <div className="md:flex md:flex-row md:justify-around  lg:gap-30  mt-7">
          <div className="md:ml-11 ml-6 lg:ml-0">
            <h1 className="text-[#0034AD] font-serif ">Design</h1>
            <h1 className="text-[#0034AD] pt-5 pb-5 font-serif md:text-4xl lg:text-5xl">
              Magazine study
            </h1>
            <button className="border font-source-serif -tracking-tight">
              Explore
            </button>
          </div>
          <div>
            <img src="Book-1.png" alt="" className="hidden lg:block ml-22" />
            <img
              src="Book-1.png"
              alt=""
              className="hidden md:block lg:hidden ml-13"
            />
            <img
              src="Book-2.png"
              alt=""
              className="block md:hidden ml-6 pt-26"
            />
          </div>
        </div>

        <div class="h-px bg-[#969696] w-full max-w-7xl mx-auto mt-7 mb-2"></div>

        <div className="md:flex md:flex-row md:justify-around  lg:gap-30  mt-7">
          <div className="md:ml-11 ml-6 lg:ml-0">
            <h1 className="text-[#0034AD] font-serif ">Design</h1>
            <h1 className="text-[#0034AD] pt-5 pb-5 font-serif md:text-4xl lg:text-5xl">
              {" "}
              Echoes of <br className="hidden md:block lg:hidden" /> Italy
            </h1>
            <button className="border font-source-serif -tracking-tight">
              Explore
            </button>
          </div>
          <div>
            <img src="Palace-1.png" alt="" className="hidden lg:block ml-24" />
            <img
              src="Palace-1.png"
              alt=""
              className="hidden md:block lg:hidden ml-26"
            />
            <img
              src="Palace-2.png"
              alt=""
              className="block md:hidden ml-6 pt-26"
            />
          </div>
        </div>

        <div class="h-px bg-[#969696] w-full max-w-7xl mx-auto mt-7 mb-2"></div>

        <div className="md:flex md:flex-row md:justify-around  lg:gap-30  mt-7">
          <div className="md:ml-11 ml-6 lg:ml-0">
            <h1 className="text-[#0034AD] font-serif ">Design</h1>
            <h1 className="text-[#0034AD] pt-5 pb-5 font-serif md:text-4xl lg:text-5xl">
              Castro Capital <br className="hidden md:block lg:hidden" />{" "}
              branding
            </h1>
            <button className="border font-source-serif -tracking-tight">
              Explore
            </button>
          </div>
          <div>
            <img
              src="Rectangle-1.png"
              alt=""
              className="hidden lg:block mr-10"
            />
            <img
              src="Rectangle-1.png"
              alt=""
              className="hidden md:block lg:hidden"
            />
            <img
              src="Rectangle-2.png"
              alt=""
              className="block md:hidden ml-6 pt-26"
            />
          </div>
        </div>
      </div>

      <div>
        <h1 className="font-serif lg:text-5xl md:text-4xl text-3xl md:pt-28 font-light md:ml-12 lg:pt-0  mt-20 ml-6 pb-14">
          I'm dedicated to crafting <br className="block md:hidden" />{" "}
          meaningful <br className="hidden md:block lg:hidden" />{" "}
          <br className="hidden lg:block" /> visual{" "}
          <br className="block md:hidden" />
          experiences through a <br className="block md:hidden" />{" "}
          <br className="hidden lg:block" />{" "}
          <br className="hidden md:block lg:hidden" /> multidisciplinary design
          approach.
        </h1>
        <button className="border font-source-serif ml-6 md:ml-13 ">
          Discover my skills and passions
        </button>
      </div>
      <div class="h-px bg-[#969696] w-full max-w-7xl mx-auto mt-20 mb-2"></div>
    </>
  );
};

export default Main;
