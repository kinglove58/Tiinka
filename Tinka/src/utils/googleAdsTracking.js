import { trackGa4BookingStarted } from "./googleAnalyticsTracking.js";

export const GOOGLE_ADS_ID = "AW-17341962831";
export const CONTACT_CONVERSION_ID = `${GOOGLE_ADS_ID}/-VdbClO_3O4aEM-0pc1A`;
export const BOOKING_STARTED_CONVERSION_ID = `${GOOGLE_ADS_ID}/osU9CLKh6IodEM-0pc1A`;
let bookingNavigationInProgress = false;

const trackGoogleAdsConversion = (sendTo) => {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return false;
  }

  window.gtag("event", "conversion", {
    send_to: sendTo,
  });

  return true;
};

export const trackContactConversion = () =>
  trackGoogleAdsConversion(CONTACT_CONVERSION_ID);

// A click to enter Tebra is a booking start, never a completed appointment.
// Use Google's click callback (with a timeout) so navigation does not cancel the ping.
export const trackBookingStartedConversion = (url = "/booking", navigateTo) => {
  if (typeof window === "undefined") return;
  // Client-side navigation keeps the page alive, so tracking need not delay it.
  // A blocked analytics script must never prevent a patient from booking.
  if (typeof navigateTo === "function") {
    try {
      trackGa4BookingStarted();
      window.gtag?.("event", "conversion", {
        send_to: BOOKING_STARTED_CONVERSION_ID,
        value: 1.0,
        currency: "USD",
      });
    } catch {
      // Navigation is independent of analytics availability.
    } finally {
      navigateTo(url);
    }
    return;
  }
  if (bookingNavigationInProgress) return;
  bookingNavigationInProgress = true;

  let navigated = false;
  const navigate = () => {
    if (navigated) return;
    navigated = true;
    window.location.assign(url);
  };

  if (typeof window.gtag !== "function") {
    navigate();
    return;
  }

  trackGa4BookingStarted();
  window.gtag("event", "conversion", {
    send_to: BOOKING_STARTED_CONVERSION_ID,
    value: 1.0,
    currency: "USD",
    event_callback: navigate,
    event_timeout: 1000,
  });
  window.setTimeout(navigate, 1000);
};
