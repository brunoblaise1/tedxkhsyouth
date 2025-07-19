"use client";

import { useRef } from "react";

export function EventTheme() {

  return (
    <section className="text-center">
      {/* <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-ted-red to-transparent opacity-30"></div> */}

      <div className="container mx-auto px-8 lg:px-16 relative z-40">
        <div
          className={`max-w-6xl mx-auto transition-all duration-1000 `}
        >
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Event Theme: <span className="text-ted-red">Past . Present . Future</span>
            </h2>
            <div className="w-20 h-1 bg-ted-red mx-auto"></div>
          </div>

          <div>
            {/* <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-ted-red/30 rounded-xl"></div>
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/images/hero-background.png"
                  alt="TEDx Kigali High School"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            </div> */}

            <div className="p-6 md:p-8">
              <p className="text-gray-200 leading-relaxed mb-6">
                A TEDx event is a local gathering where live TED-like talks and performances are shared with the
                community. TEDx events are fully planned and coordinated independently, on a community-by-community
                basis. The content and design of each TEDx event is unique and developed by each organizing team, but
                all events share common features.
              </p>

              <p className="text-base text-gray-200 leading-relaxed mb-6">
              The theme offers a timeless lens through which we can examine personal growth and social and culture changes, highlighting the interconnectedness of time and the impact of our decision on our present and future selves. 

The statement “ I am the product of yesterday’s choices, today’s actions, and tomorrow’s dreams. “  puts it all in one phrase. How do we ensure that we are making the right , educated choices and actions to  protect both our present and future?

To stand on the shoulders of the giants literally means to study from others who came before you and build upon their knowledge. What if what we are facing now  has already been experienced by someone, somewhere? With the rapid advancement of technology everything is accessible. The question is:  how do we use what have in our hands? 

 This theme isn’t just a tale -- it’s a canvas for our shared journey.


              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
