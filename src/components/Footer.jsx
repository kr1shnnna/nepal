
import {
  FaGithub,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

// Same flag-fill effect used in Navbar
const FlagFill = ({ children, baseColor = "#17231E" }) => {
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
          linear-gradient(
            90deg,
            #E52B50 0%,
            #4D8FE8 100%
          ),
          linear-gradient(${baseColor}, ${baseColor})
        `,
      }}
    >
      {children}
    </span>
  );
};

const navigationItems = [
  { label: "DISCOVER", href: "#discover" },
  { label: "HERITAGE", href: "#heritage" },
  { label: "CULTURE", href: "#culture" },
  { label: "GALLERY", href: "#gallery" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/kr1shnnna",
    Icon: FaGithub,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/kr1shnnna",
    Icon: FaInstagram,
  },
  {
    label: "X",
    href: "https://x.com/kr1shnna",
    Icon: FaXTwitter,
  },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#EDE3D2] px-[6%] pt-11 pb-6 text-[#17231E]">

      <div className="mx-auto max-w-[1600px]">

        {/* Main footer layout */}
        <div className="
          grid grid-cols-1
          items-center
          gap-10
          sm:grid-cols-3
          sm:gap-5
        ">




<div className="order-1 flex flex-col items-center gap-3 sm:items-start">

            <a
              href="#home"
              aria-label="Nepal home"
              className="
                group inline-flex items-baseline gap-0
                font-manrope text-3xl font-bold
                tracking-tight leading-none
              "
            >
              <FlagFill>Nepal</FlagFill>
              <FlagFill baseColor="#DC143C">.</FlagFill>
            </a>

            <p className="font-manrope text-[9px] tracking-[0.2em] text-[#68756A]">
              THE LAND OF HIMALAYAS
            </p>

          </div>

          


          <nav
  aria-label="Footer navigation"
  className="order-2 flex flex-col items-center gap-3"
>

            <p className="mb-1 font-manrope text-[9px] tracking-[0.22em] text-[#68756A]">
              EXPLORE NEPAL
            </p>

            {navigationItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="
                  group font-manrope
                  text-[10px] tracking-[0.18em]
                  text-[#17231E]/75
                  transition-colors duration-300
                  hover:text-[#17231E]
                "
              >
                <FlagFill>{item.label}</FlagFill>
              </a>
            ))}
          </nav>


          <div className="order-3 flex flex-col items-center gap-5 sm:items-end">

            <p className="font-manrope text-[9px] tracking-[0.22em] text-[#68756A]">
              FIND US ELSEWHERE
            </p>

            <div className="flex items-center gap-5">

              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="
                    group flex h-9 w-9
                    items-center justify-center
                    rounded-full
                    border border-[#17231E]/20
                    text-[#17231E]
                    transition-all duration-300
                    hover:border-[#E52B50]
                    hover:bg-[#17231E]
                    hover:text-[#FFF8EA]
                  "
                >
                  <Icon size={16} />
                </a>
              ))}

            </div>
          </div>
         

        </div>


        {/* Bottom strip */}
        <div className="
          mt-10 flex flex-col
          items-center justify-between
          gap-3 border-t border-[#17231E]/15
          pt-5 sm:flex-row
        ">

          <p className="font-manrope text-[9px] tracking-[0.12em] text-[#68756A]">
            © {new Date().getFullYear()} NEPAL. ALL RIGHTS RESERVED.
          </p>

          <p className="font-manrope text-[9px] tracking-[0.16em] text-[#68756A]">
            MADE WITH ❤️ FOR NEPAL  
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;


