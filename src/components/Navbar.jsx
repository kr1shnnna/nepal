const navigationItems = [
  { label: "DISCOVER", href: "#discover" },
  { label: "HERITAGE", href: "#heritage" },
  { label: "CULTURE", href: "#culture" },
  { label: "GALLERY", href: "#gallery" },
];







const FlagFill = ({ children, baseColor = "#F5EFE3" }) => {
  return (
    <span
      className="
        inline-block whitespace-nowrap
        bg-clip-text text-transparent
        [-webkit-background-clip:text]
        [-webkit-text-fill-color:transparent]
        [background-size:0%_100%,100%_100%]
        [background-position:left_center]
        [background-repeat:no-repeat]
        transition-[background-size]
        duration-700 ease-in-out
        group-hover:[background-size:100%_100%,100%_100%]
      "
      style={{
        backgroundImage: `
          linear-gradient(90deg, #DC143C 0%, #003893 100%),
          linear-gradient(${baseColor}, ${baseColor})
        `,
      }}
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
  className="
    group inline-flex items-baseline gap-0
    font-manrope text-3xl font-bold
    tracking-tight leading-none
      drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]
  "
>
  <FlagFill>Nepal</FlagFill>

  <FlagFill baseColor="#DC143C">.</FlagFill>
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

