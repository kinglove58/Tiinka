import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowRight, FiMessageCircle, FiX } from "react-icons/fi";

const DISMISS_KEY = "tinka-care-finder-dismissed-at";
const DISMISS_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

const recentlyDismissed = () => {
  const dismissedAt = Number(window.localStorage.getItem(DISMISS_KEY));
  return Number.isFinite(dismissedAt) && Date.now() - dismissedAt < DISMISS_WINDOW_MS;
};

const CareFinderExitPrompt = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
        setIsOpen(false);
      }
      if (event.key !== "Tab") return;
      const controls = dialogRef.current?.querySelectorAll("button, a[href]");
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (pathname === "/care-finder" || recentlyDismissed()) return undefined;

    let canShow = false;
    const enablePrompt = () => {
      canShow = true;
    };
    const showPrompt = () => {
      if (canShow && !recentlyDismissed()) setIsOpen(true);
    };
    const handleMouseLeave = (event) => {
      if (window.innerWidth >= 768 && event.clientY <= 0) showPrompt();
    };
    const handleScroll = () => {
      if (window.innerWidth >= 768 || pathname !== "/") return;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight > 0 && window.scrollY / scrollableHeight >= 0.6) showPrompt();
    };

    const delay = window.setTimeout(enablePrompt, 5000);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.clearTimeout(delay);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#06192f]/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="care-finder-exit-heading" aria-describedby="care-finder-exit-description">
      <div ref={dialogRef} className="relative my-auto max-h-[calc(100dvh-32px)] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-[0_24px_80px_rgba(6,25,47,0.25)]">
        <button type="button" onClick={dismiss} className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-[#06192f] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005ab0]" aria-label="Close care finder">
          <FiX size={25} aria-hidden="true" />
        </button>
        <img src="/images/care-finder/care-path.svg" width="800" height="240" alt="" aria-hidden="true" className="h-36 w-full object-cover sm:h-44" />
        <div className="px-6 pb-5 pt-6 sm:px-8 sm:pb-6 sm:pt-7">
          <p className="inline-flex rounded-full bg-[#e5f2ff] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.07em] text-[#005ab0] sm:text-xs">A little clarity starts here</p>
          <h2 id="care-finder-exit-heading" className="mt-5 text-[28px] font-extrabold leading-tight tracking-tight text-[#06192f] sm:text-4xl">Not sure where to start?</h2>
          <p className="mt-2 text-xl font-bold leading-snug text-[#06192f] sm:text-2xl">Let&apos;s find your next step.</p>
          <p id="care-finder-exit-description" className="mt-4 text-base leading-7 text-slate-600">Explore what you&apos;re feeling and discover care options that may fit your needs.</p>
          <p className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-600">
            <FiMessageCircle className="mt-0.5 shrink-0 text-[#005ab0]" size={24} aria-hidden="true" />
            <span>One question at a time. Go at your own pace.</span>
          </p>
          <Link to="/care-finder" onClick={dismiss} className="mt-6 flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#005ab0] px-5 py-4 text-lg font-bold text-white shadow-[0_8px_20px_rgba(0,90,176,0.15)] transition hover:bg-[#00427f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005ab0]">
            Find my care path <FiArrowRight size={23} aria-hidden="true" />
          </Link>
          <button type="button" onClick={dismiss} className="mt-2 min-h-12 w-full rounded-lg text-base font-semibold text-slate-600 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#005ab0]">Maybe later</button>
          <p className="mt-4 border-t border-[#d5e5f4] pt-4 text-center text-xs leading-5 text-slate-500">A guide to care options. Not a diagnosis or emergency service.</p>
        </div>
      </div>
    </div>
  );
};

export default CareFinderExitPrompt;