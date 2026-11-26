import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import CookieConsent from "react-cookie-consent";
import NavItem from "./components/NavItem";
import Footer from "./components/Footer";
import ScrollUp from "./components/ScrollUp";
import ScrollToTop from "./components/ScrollToTop ";
import StructuredData from "./components/StructuredData";
import CanonicalLink from "./components/CanonicalLink";
import CareFinderExitPrompt from "./components/CareFinderExitPrompt";

const SITE_URL = "https://tinkahealthservices.com";

const MANAGED_HEAD_SELECTORS = [
  'meta[name="description"]',
  'meta[name="keywords"]',
  'meta[name="robots"]',
  'meta[name="twitter:card"]',
  'meta[name="twitter:title"]',
  'meta[name="twitter:description"]',
  'meta[name="twitter:image"]',
  'meta[property="og:type"]',
  'meta[property="og:site_name"]',
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:url"]',
  'meta[property="og:image"]',
];

const getCanonicalHref = (pathname) => {
  if (!pathname || pathname === "/") return SITE_URL;
  return `${SITE_URL}${pathname.replace(/\/+$/, "")}`;
};

const removeDuplicateManagedHeadTags = () => {
  MANAGED_HEAD_SELECTORS.forEach((selector) => {
    const tags = Array.from(document.head.querySelectorAll(selector));
    if (tags.length <= 1) return;

    const preferredTag =
      [...tags]
        .reverse()
        .find((tag) => tag.hasAttribute("data-react-helmet")) ||
      tags[tags.length - 1];

    tags.forEach((tag) => {
      if (tag !== preferredTag) {
        tag.remove();
      }
    });
  });
};

const RouteHeadManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    let frameId;
    const scheduleCleanup = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      frameId = window.requestAnimationFrame(removeDuplicateManagedHeadTags);
    };

    scheduleCleanup();

    const observer = new MutationObserver(scheduleCleanup);
    observer.observe(document.head, { childList: true });

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      observer.disconnect();
    };
  }, [pathname]);

  return <CanonicalLink href={getCanonicalHref(pathname)} />;
};

function App() {
  return (
    <>
      {/* Global Structured Data */}
      <StructuredData />
      <RouteHeadManager />

      <div className="flex flex-col min-h-screen bg-gray-200">
        <ScrollToTop />
        <NavItem />
        <div
          className="flex-grow"
          style={{ paddingTop: "calc(var(--site-header-height, 240px) - 80px)" }}
        >
          <Outlet />
        </div>
        <Footer />
        <ScrollUp />
      </div>
      <CareFinderExitPrompt />

      <CookieConsent
        location="bottom"
        buttonText="Accept all"
        declineButtonText="Reject optional"
        enableDeclineButton
        cookieName="CookieConsent"
        disableStyles
        disableButtonStyles
        containerClasses="cookie-banner"
        contentClasses="cookie-banner__content"
        buttonWrapperClasses="cookie-banner__actions"
        buttonClasses="cookie-banner__button cookie-banner__button--accept"
        declineButtonClasses="cookie-banner__button cookie-banner__button--reject"
        ariaAcceptLabel="Accept all cookies"
        ariaDeclineLabel="Reject optional cookies"
        onDecline={() => {}}
      >
        <div className="cookie-banner__message">
          <span className="cookie-banner__icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3 4 6v6c0 4.5 8 9 8 9s8-4.5 8-9V6l-8-3Z" />
            </svg>
          </span>
          <div>
            <h2 className="cookie-banner__title">Your privacy matters</h2>
            <p className="cookie-banner__description">
              We use cookies to improve your experience. You can accept or reject optional cookies.
            </p>
            <Link className="cookie-banner__policy" to="/policy">Privacy policy</Link>
          </div>
        </div>
      </CookieConsent>
    </>
  );
}

export default App;
