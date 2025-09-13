import { NODE_ENV } from "./server-constants";


export const pageview = () => {
  if (NODE_ENV !==  "production") {
    return;
  }
  window.fbq("track", "PageView");
};

// https://developers.facebook.com/docs/facebook-pixel/advanced/
export const event = (name, options = {}, eventID) => {
  if (NODE_ENV !==  "production") {
    return;
  }
  if (window !== undefined && window !== null && window.fbq !== undefined && window.fbq !== null) {
    window.fbq("track", name, options, eventID);
  }
};

export const customEvent = (name, options = {}, eventID) => {
  if (NODE_ENV !==  "production") {
    return;
  }
  if (window !== undefined && window !== null && window.fbq !== undefined && window.fbq !== null) {
    window.fbq("trackCustom", name, options, eventID);
  }
}