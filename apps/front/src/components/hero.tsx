const Hero = () => {
  return (
    <div className="relative bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden text-white pt-24 md:pt-32">
      {/* Dynamic blurred mesh gradient blobs */}
      <div className="absolute top-1/4 left-10 w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-sky-500/10 rounded-full blur-3xl animate-pulse -z-10" />
      <div className="absolute bottom-1/3 right-10 w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-indigo-500/10 rounded-full blur-3xl -z-10" />

      <div className="container justify-center mx-auto flex flex-col md:flex-row items-center flex-wrap px-4 relative z-10 pb-8 md:pb-16">
        {/* Left Column (Content) */}
        <div className="flex flex-col w-full justify-center items-start md:w-1/2 text-left">
          {/* Accent Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-sky-300 mb-6 shadow-xl backdrop-blur-md">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse" />
            Fresh Tech Insights & Creative Tutorials
          </div>

          <h2 className="my-2 text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            <span className="block text-gray-400 text-lg md:text-xl font-semibold tracking-wider uppercase mb-1">Welcome To</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-400 font-black">
              Mehdi Abidi Blog
            </span>
          </h2>

          <p className="leading-relaxed text-gray-300/90 text-lg mt-4 max-w-lg">
            Join a community that thrives on learning, creating, and growing together. Explore in-depth tutorials, expert reviews, and developer stories.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 items-center w-full">
            <a
              href="#posts"
              className="px-6 py-3 bg-gradient-to-r from-sky-500 via-sky-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-sky-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Explore Articles
            </a>
            <a
              href="#about"
              className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white font-medium rounded-xl transition-all duration-300"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right Column (Image Glass Card) */}
        <div className="w-full flex justify-center text-center py-7 md:w-1/2 relative mt-8 md:mt-0">
          <div className="relative group p-2.5 bg-white/5 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-md w-full max-w-md md:max-w-lg transition-all duration-500 hover:scale-[1.02] hover:border-white/20">
            {/* Ambient card background glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/25 to-indigo-500/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10 blur-2xl animate-pulse" />
            <img
              src="/hero.png"
              alt="hero section"
              className="w-full h-auto object-cover rounded-xl shadow-inner transition-transform duration-500"
            />
          </div>
        </div>
      </div>
      <div className="relative -mt-10 lg:-mt-24">
        <svg
          viewBox="0 0 1428 174"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
            <g
              transform="translate(-2.000000, 44.000000)"
              fill="#FFFFFF"
              fillRule="nonzero"
            >
              <path
                d="M0,0 C90.7283404,0.927527913 147.912752,27.187927 291.910178,59.9119003 C387.908462,81.7278826 543.605069,89.334785 759,82.7326078 C469.336065,156.254352 216.336065,153.6679 0,74.9732496"
                opacity="0.100000001"
              ></path>
              <path
                d="M100,104.708498 C277.413333,72.2345949 426.147877,52.5246657 546.203633,45.5787101 C666.259389,38.6327546 810.524845,41.7979068 979,55.0741668 C931.069965,56.122511 810.303266,74.8455141 616.699903,111.243176 C423.096539,147.640838 250.863238,145.462612 100,104.708498 Z"
                opacity="0.100000001"
              ></path>
              <path
                d="M1046,51.6521276 C1130.83045,29.328812 1279.08318,17.607883 1439,40.1656806 L1439,120 C1271.17211,77.9435312 1140.17211,55.1609071 1046,51.6521276 Z"
                id="Path-4"
                opacity="0.200000003"
              ></path>
            </g>
            <g
              transform="translate(-4.000000, 76.000000)"
              fill="#FFFFFF"
              fillRule="nonzero"
            >
              <path d="M0.457,34.035 C57.086,53.198 98.208,65.809 123.822,71.865 C181.454,85.495 234.295,90.29 272.033,93.459 C311.355,96.759 396.635,95.801 461.025,91.663 C486.76,90.01 518.727,86.372 556.926,80.752 C595.747,74.596 622.372,70.008 636.799,66.991 C663.913,61.324 712.501,49.503 727.605,46.128 C780.47,34.317 818.839,22.532 856.324,15.904 C922.689,4.169 955.676,2.522 1011.185,0.432 C1060.705,1.477 1097.39,3.129 1121.236,5.387 C1161.703,9.219 1208.621,17.821 1235.4,22.304 C1285.855,30.748 1354.351,47.432 1440.886,72.354 L1441.191,104.352 L1.121,104.031 L0.457,34.035 Z"></path>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
