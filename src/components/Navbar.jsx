const navigationItems = [
  { label: "DISCOVER", href: "#discover" },
  { label: "HERITAGE", href: "#heritage" },
  { label: "CULTURE", href: "#culture" },
  { label: "GALLERY", href: "#gallery" },
];




const FlagFill = ({ children, baseColor = "text-[#F5EFE3]" }) => {
  return (
    <span
      className={`inline-block
        bg-[linear-gradient(90deg,#DC143C_0%,#003893_100%)]
        [background-size:0%_100%]
        [background-position:left]
        [background-repeat:no-repeat]
        bg-clip-text
        ${baseColor}
        transition-[background-size,color]
        duration-700 ease-out
        group-hover:[background-size:100%_100%]
        group-hover:text-transparent`}
    >
      {children}
    </span>
  );
};


const Navbar = () => {
  return (
    <header className="relative z-30 flex items-center justify-between px-[6%] py-7">
     

<a
  href="#home"
  aria-label="Nepal home"
  data-cursor="brand"
  className="group inline-flex items-baseline gap-0
    text-3xl font-bold font-deva"
>
  <FlagFill>नेपाल</FlagFill>

  <FlagFill baseColor="text-[#DC143C]">
    .
  </FlagFill>
</a>




      <nav
        aria-label="Main navigation"
        className="hidden items-center gap-8 md:flex lg:gap-10"
      >
        {navigationItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            data-cursor="nav"
            className="group inline-flex cursor-none text-[10px] tracking-[0.2em] text-white/75 transition-colors duration-300"
          >
            <FlagFill>{item.label}</FlagFill>
          </a>
        ))}
      </nav>

      <a
        href="#discover"
        data-cursor="nav"
        className="group inline-flex cursor-none text-[10px] tracking-[0.2em] text-[#F5EFE3]/85"
      >
        <FlagFill>EXPLORE</FlagFill>
      </a>
    </header>
  );
};

export default Navbar;

