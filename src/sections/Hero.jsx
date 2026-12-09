
const Hero = () => {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#17231E]">

      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        
        <img
  src="/images/nepal-everest.jpg"
  alt="Mount Everest, Nepal"
  className="absolute inset-0 h-full w-full object-cover object-center"
/>

      </div>

      {/* Image overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0e1d18]/50 via-[#0e1d18]/25 to-[#0e1d18]/70" />

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between px-[6%] py-7">

        <a href="#home" className="text-3xl font-bold text-[#F5EFE3]">
          नेपाल<span className="text-[#DC143C]">.</span>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {["DISCOVER", "HERITAGE", "CULTURE", "GALLERY"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[10px] tracking-[2px] text-white/80 transition-colors duration-300 hover:text-[#D6B779]"
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#discover"
          className="text-[10px] tracking-[2px] text-[#F5EFE3] transition-colors hover:text-[#D6B779]"
        >
          EXPLORE
        </a>
      </header>

      {/* Hero content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-24 text-center">

        <p className="mb-8 flex items-center gap-3 text-[10px] tracking-[3px] text-[#D6B779]">
          DISCOVER THE LAND OF THE HIMALAYAS
        </p>

        <h1 className="text-5xl font-medium leading-[1.6] text-[#F5EFE3] sm:text-7xl lg:text-8xl">
          <span className="font-deva">हिमालको काखमा</span>
          <br />
          <span className="font-deva text-[#D6B779]">स्वागत छ।</span>
        </h1>

        <p className="mt-7 max-w-lg text-sm leading-8 text-white/75">
          From the world's highest peaks to ancient cities,
          discover a land where nature, culture and traditions
          live together.
        </p>

       


<a
  href="#discover"
  className="group inline-flex items-center gap-3
    rounded-full border border-[#D6B779]/50
    bg-[#F5EFE3] px-7 py-3
    text-[#17231E]
    transition-all duration-500
    hover:-translate-y-1
    hover:bg-[#D6B779]
    hover:shadow-xl hover:shadow-black/20"
>
  <img
    src="/images/namaste.png"
    alt=""
    className="h-11 w-7 object-contain"
  />

  <span className="font-deva text-base font-semibold">
    नमस्ते
  </span>
</a>


      </div>
    </section>
  );
};

export default Hero;

