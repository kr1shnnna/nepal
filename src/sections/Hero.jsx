import Navbar from "../components/Navbar";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col overflow-hidden bg-[#17231E] text-[#F5EFE3]"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(214,183,121,0.13),transparent_48%)]"
        aria-hidden="true"
      />

      <Navbar />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="mb-6 text-[10px] tracking-[0.3em] text-[#D6B779]">
          A COUNTRY OF MANY STORIES
        </p>

        <h1 className="font-deva text-4xl font-medium leading-[1.55] text-[#F5EFE3] sm:text-6xl lg:text-7xl">
          नेपाललाई नजिकबाट चिनौं।
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-8 text-white/65">
          Explore the landscapes, living traditions, ancient heritage
          and everyday stories that make Nepal extraordinary.
        </p>
      </div>
    </section>
  );
};

export default Hero;

