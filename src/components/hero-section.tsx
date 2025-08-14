"use client"

import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-4 sm:px-6">
      {/* <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.1),transparent_70%)]" />
      </div> */}

      <div className="mx-auto w-full">
        <div>  
          <h1 className="font-bold text-wrap leading-tight !text-[110px] sm:!text-[110px] md:!text-[128px] md:w-[640px]">
            We share <span className="text-[#e24943]">ideas</span> worth
          </h1>
          <h1 className="leading-tight !text-[80px] sm:!text-[80px] md:!text-[128px]">
            spreading
          </h1>

          {/* <motion.div
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, delay: 0.6, ease: "easeOut" },
              },
            }}
            className="bg-black/40 backdrop-blur-sm border rounded-xl p-6 md:p-8 max-w-2xl mx-auto"
          >
            <p className="text-gray-300 mb-6 leading-relaxed">
              Imagine a day filled with brilliant speakers, thought-provoking conversations, and fresh connections. By
              organizing a TEDx event, you can create a unique gathering in your community that will unleash new ideas,
              inspire and inform.
            </p>
            <div className="flex justify-center">
              <Button size="lg" className="bg-ted-red hover:bg-ted-red/90 text-white rounded-full px-8">
                Register Now
              </Button>
            </div>
          </motion.div> */}
        </div>

        <Link 
          href="https://heyzine.com/flip-book/53e1993e81.html" 
          className="relative block !mt-6 sm:!mt-10 text-[#e24943] font-bold mb-6"
        >
          Know more!
        </Link>
      </div>

      {/* <div className="absolute bottom-10 left-0 right-0 flex justify-center animate-bounce">
        <div className="w-10 h-10 border-2 border-ted-red rounded-full flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-ted-red"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div> */}
    </section>
  )
}
