import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useLayoutEffect,
  useRef,
} from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import {
  FaAngleDown,
  FaAngleUp,
  FaArrowRight,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { RiCloseFill } from "react-icons/ri";
import { GiHamburgerMenu } from "react-icons/gi";
import TinkaLogo from "/images/logo/Tinka-HS-LOGO-22.webp";
import BookingLink from "./BookingLink";
import serviceData from "../pages/services/serviceData";
import GoogleReviewBadge from "./GoogleReviewBadge";

const shortNames = {
  "Attention Deficit Hyperactivity Disorder": "ADHD",
  "Obsessive Compulsive Disorder": "OCD",
  "Post Traumatic Stress Disorder": "PTSD",
  "Autism Spectrum Disorder": "Autism Support",
};

const shortenName = (name) => shortNames[name] || name;

const NavItem = () => {
  const headerRef = useRef(null);
  const utilityRef = useRef(null);
  const [utilityHidden, setUtilityHidden] = useState(false);

  useEffect(() => {
    let anchorY = Math.max(0, window.scrollY);
    let frameId = 0;
    const updateScroll = () => {
      const y = Math.max(0, window.scrollY);
      const delta = y - anchorY;
      if (y <= 24) {
        setUtilityHidden(false);
        anchorY = y;
      } else if (Math.abs(delta) >= 10) {
        // Do not slide a focused contact link out of keyboard users' reach.
        const utilityHasFocus = utilityRef.current?.contains(document.activeElement);
        setUtilityHidden(delta > 0 && !utilityHasFocus);
        anchorY = y;
      }
      frameId = 0;
    };
    const onScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frameId);
    };
  }, []);
  useLayoutEffect(() => {
    if (!headerRef.current) return;
    const updateHeight = () => {
      document.documentElement.style.setProperty(
        "--site-header-height",
        `${headerRef.current.offsetHeight}px`,
      );
      headerRef.current.style.setProperty(
        "--utility-height",
        `${utilityRef.current?.offsetHeight || 0}px`,
      );
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(headerRef.current);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--site-header-height");
    };
  }, []);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showAllLocations, setShowAllLocations] = useState(false);

  const servicesToShow = useMemo(() => serviceData, []);

  const closeMenus = useCallback(() => {
    setIsServicesOpen(false);
    if (window.innerWidth < 1024) {
      setShowMenu(false);
    }
  }, []);

  const handleServiceMouseEnter = useCallback(() => {
    if (window.innerWidth >= 1024) setIsServicesOpen(true);
  }, []);

  const handleServiceMouseLeave = useCallback(() => {
    if (window.innerWidth >= 1024) setIsServicesOpen(false);
  }, []);

  const handleServiceClick = useCallback(() => {
    setIsServicesOpen((value) => !value);
  }, []);

  const toggleMenu = useCallback(() => {
    setShowMenu((value) => !value);
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed right-0 top-0 z-50 w-full text-gray-800 transition-transform duration-300 ease-out motion-reduce:transition-none"
      style={{
        transform: utilityHidden ? "translateY(calc(-1 * var(--utility-height, 0px)))" : "translateY(0)",
        "--site-visible-header-height": utilityHidden ? "80px" : "var(--site-header-height, 240px)",
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeMenus();
          setShowMenu(false);
        }
      }}
    >
      <div ref={utilityRef} data-home-utility inert={utilityHidden ? "" : undefined}>
        <div className="bg-[#005ab0] text-white">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 px-4 py-1 sm:px-8 lg:px-12">
            <p className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-green-400" aria-hidden="true" />
              Now accepting new patients
            </p>
            <div className="flex shrink-0 items-center" aria-label="Social media">
              {[
                ["Facebook", "https://www.facebook.com/tinkahealthservices", FaFacebookF],
                ["Instagram", "https://www.instagram.com/tinkahealthservices/", FaInstagram],
                ["X", "https://x.com/Tinkahealthserv", FaXTwitter],
                ["YouTube", "https://www.youtube.com/@TinkaHealthServices", FaYoutube],
              ].map(([label, href, Icon]) => (
                <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer"
                  className="flex h-9 w-8 items-center justify-center rounded-md hover:bg-white/15 focus-visible:outline focus-visible:outline-2 sm:w-10">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-b border-[#d7e7f5] bg-white text-[#06192f]">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 px-4 py-3 sm:grid-cols-2 sm:gap-y-4 sm:px-8 lg:grid-cols-[1fr_1.2fr_1.2fr_auto] lg:gap-y-0 lg:px-12 lg:py-5">
            {[
              { city: "Herndon, VA", street: "585 Grove St, Suite 145", area: "Herndon, VA 20170", phone: "571-349-8285", tel: "+15713498285", to: "/psychiatric-provider-herndon-va" },
              { city: "Washington, DC", street: "4315 50th Street NW, Suite 100", area: "Washington, DC 20016", phone: "202-933-4300", tel: "+12029334300", to: "/dc-psychiatrist" },
              { city: "Columbia, MD", street: "5457 Twin Knolls Road, Suite 300", area: "Columbia, MD 21045", phone: "443-295-6600", tel: "+14432956600", to: "/maryland-psychiatrist" },
            ].map((location, index) => (
              <div key={location.city}
                className={`min-w-0 ${index > 0 ? (showAllLocations ? "mt-3 border-t border-[#d7e7f5] pt-3 sm:mt-0 sm:border-t-0 sm:pt-0" : "hidden sm:block") : ""} ${index > 0 ? "lg:border-l lg:border-[#d7e7f5] lg:pl-5" : ""} lg:pr-5`}>
                <Link to={location.to} className="group flex items-start gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#005ab0]">
                  <FaMapMarkerAlt className="mt-1 h-5 w-5 shrink-0 text-[#005ab0]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-base font-bold group-hover:text-[#005ab0]">{location.city}</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-600 xl:text-sm">{location.street}<br />{location.area}</span>
                  </div>
                </Link>
                <a href={`tel:${location.tel}`} className="ml-8 mt-1 inline-flex min-h-8 items-center gap-2 rounded-sm text-sm font-bold text-[#005ab0] underline decoration-[#9fc8ee] underline-offset-4 hover:decoration-[#005ab0] focus-visible:outline focus-visible:outline-2">
                  <FaPhoneAlt className="h-3 w-3" aria-hidden="true" />{location.phone}
                </a>
              </div>
            ))}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 sm:mt-0 sm:flex-nowrap lg:border-l lg:border-[#d7e7f5] lg:pl-5">
              <GoogleReviewBadge theme="light" className="shrink-0 !rounded-none !border-0 !bg-transparent !px-0 !shadow-none" />
              <button type="button" onClick={() => setShowAllLocations((isOpen) => !isOpen)} aria-expanded={showAllLocations}
                className="min-h-12 w-full rounded-lg border border-[#9fc8ee] bg-[#eef6fd] px-4 py-3 text-base font-semibold text-[#005ab0] hover:bg-[#e0effc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:hidden">
                {showAllLocations ? "Hide locations" : "View all locations"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="relative h-20 bg-[#f1f2f6] px-4 hover:bg-white md:px-8 xl:px-16">
        <div className="flex h-full items-center justify-between">
          <Link to="/" onClick={closeMenus}>
            <img
              width={32}
              height={40}
              src={TinkaLogo}
              alt="Tinka Health Services Logo"
              className="h-auto max-h-10 w-auto max-w-[220px] sm:max-w-[280px]"
            />
          </Link>

          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center lg:hidden"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={showMenu}
            aria-controls="primary-navigation"
          >
            {showMenu ? (
              <RiCloseFill size={25} />
            ) : (
              <GiHamburgerMenu size={25} />
            )}
          </button>

          <nav
            id="primary-navigation"
            style={{
              maxHeight: "calc(100dvh - var(--site-visible-header-height, 240px))",
            }}
            className={`${
              showMenu
                ? "absolute left-0 top-20 flex max-h-[calc(100dvh-128px)] w-full overflow-y-auto bg-white px-6 py-6 shadow-md"
                : "hidden"
            } lg:h-full lg:flex lg:flex-row`}
          >
            <ul
              className={`${
                showMenu ? "w-full flex-col" : ""
              } flex items-center gap-5 lg:h-full`}
            >
              <NavItemLink to="/about" onClick={closeMenus}>
                About Us
              </NavItemLink>

              <li
                className="w-full cursor-pointer font-semibold text-gray-800 transition duration-300 hover:text-blue-800"
                onMouseEnter={handleServiceMouseEnter}
                onMouseLeave={handleServiceMouseLeave}
              >
                <button
                  type="button"
                  onClick={handleServiceClick}
                  aria-expanded={isServicesOpen}
                  className="flex min-h-11 w-full items-center justify-between lg:h-20 lg:gap-1"
                >
                  Services {isServicesOpen ? <FaAngleUp /> : <FaAngleDown />}
                </button>
                {isServicesOpen && (
                  <MegaMenu>
                    {servicesToShow.map((service) => (
                      <MegaMenuLink
                        key={service.id}
                        to={service.path || `/services/${service.id}`}
                        title={service.name}
                        onClick={closeMenus}
                      >
                        {shortenName(service.name)}
                      </MegaMenuLink>
                    ))}
                    <MegaMenuFooter>
                      <Link
                        to="/services"
                        className="flex items-center font-bold text-blue-600 transition duration-300 hover:text-blue-800"
                        onClick={closeMenus}
                      >
                        View All Services →
                      </Link>
                      <BookingLink
                        onClick={closeMenus}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition duration-300 hover:bg-blue-700"
                      >
                        <FaArrowRight className="text-sm" />
                        Book Appointment
                      </BookingLink>
                    </MegaMenuFooter>
                  </MegaMenu>
                )}
              </li>

              <NavItemLink to="/meet-our-provider" onClick={closeMenus}>
                Meet the Doctor
              </NavItemLink>

              <NavItemLink to="/blogs" onClick={closeMenus}>
                Blogs
              </NavItemLink>
              <NavItemLink to="/referral" onClick={closeMenus}>
                Refer Patient
              </NavItemLink>

              <li>
                <a
                  href="https://portal.kareo.com/pp-webapp/app/new/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenus}
                  className="whitespace-nowrap font-semibold hover:text-blue-800"
                >
                  Patient Portal
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

const MegaMenu = ({ children }) => (
  <div className="bg-white py-2 lg:absolute lg:right-0 lg:top-20 lg:w-full lg:border-t lg:border-gray-500 lg:px-16 lg:py-4 lg:shadow-md">
    <ul
      className="relative grid lg:max-h-[calc(100dvh-var(--site-visible-header-height,240px)-32px)] grid-cols-1 gap-1 overflow-y-auto rounded-xl p-4 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-2 lg:p-6 xl:grid-cols-6"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.95)), url('/images/img_mental_health/hero/teletherapy.webp')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {children}
    </ul>
  </div>
);

const MegaMenuLink = ({ to, title, onClick, children }) => (
  <li
    className="relative z-10 w-full text-gray-800 transition duration-300 hover:text-blue-800"
    onClick={onClick}
  >
    <Link
      to={to}
      className="flex min-h-11 w-full items-center py-2 text-sm font-semibold lg:text-base"
      title={title}
    >
      {children}
    </Link>
  </li>
);

const MegaMenuFooter = ({ children, withPanel = false }) => (
  <li
    className={`relative z-10 mt-3 w-full border-t border-gray-400 pt-3 ${
      withPanel ? "lg:col-span-4 xl:col-span-5" : "lg:col-span-4 xl:col-span-6"
    }`}
  >
    <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:gap-4">
      {children}
    </div>
  </li>
);

const NavItemLink = ({ to, onClick, children }) => (
  <li
    className="w-full whitespace-nowrap font-semibold text-gray-800 transition duration-300 hover:text-blue-800"
    onClick={onClick}
  >
    <Link to={to} className="flex h-10 items-center lg:h-20">
      {children}
    </Link>
  </li>
);

MegaMenu.propTypes = { children: PropTypes.node };
MegaMenuLink.propTypes = {
  to: PropTypes.string.isRequired,
  title: PropTypes.string,
  onClick: PropTypes.func,
  children: PropTypes.node,
};
MegaMenuFooter.propTypes = {
  children: PropTypes.node,
  withPanel: PropTypes.bool,
};
NavItemLink.propTypes = {
  to: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  children: PropTypes.node,
};

export default memo(NavItem);
