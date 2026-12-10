const navigationItems = [
  { label: "DISCOVER", href: "#discover" },
  { label: "HERITAGE", href: "#heritage" },
  { label: "CULTURE", href: "#culture" },
  { label: "GALLERY", href: "#gallery" },
];









const FlagFill = ({ children, baseColor = "text-[#F5EFE3]" }) => {
  return (
    <span
      className={`relative inline-grid align-baseline whitespace-nowrap ${baseColor}`}
    >
      {/* Original text */}
      <span className="[grid-area:1/1] inline-block whitespace-nowrap">
        {children}
      </span>

      {/* Flag gradient overlay */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none
          [grid-area:1/1]
          inline-block
          whitespace-nowrap
          bg-gradient-to-r
          from-[#DC143C] to-[#003893]
          bg-clip-text
          text-transparent
          [clip-path:inset(-0.2em_100%_-0.2em_0)]
          transition-[clip-path]
          duration-700
          ease-in-out
          group-hover:[clip-path:inset(-0.2em_0_-0.2em_0)]
        "
      >
        {children}
      </span>
    </span>
  );
};






const Navbar = () => {
  return (
    <header className="relative z-30 flex items-center justify-between px-[6%] py-7">
     




<a
  href="#home"
  data-cursor="brand"
  className="group inline-flex items-baseline
    font-deva text-3xl font-bold"
>
  <FlagFill>Nepal</FlagFill>
  <FlagFill baseColor="text-[#DC143C]">.</FlagFill>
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

