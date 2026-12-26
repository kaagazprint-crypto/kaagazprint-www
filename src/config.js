// Where ordering happens: the KaagazPrint web app (upload, sign in, pay, track). Override with VITE_APP_URL.
export const APP_URL = (import.meta.env.VITE_APP_URL || "https://app.kaagazprint.com").replace(/\/+$/, "");

export const PRINT_URL = `${APP_URL}/print`;
export const LOGIN_URL = `${APP_URL}/login`;
export const ORDERS_URL = `${APP_URL}/account/orders`;

export const PHONE_DISPLAY = "+91 95419 79547";
export const PHONE_TEL = "tel:+919541979547";
export const WHATSAPP_URL = "https://wa.me/919541979547";
export const EMAIL = "info@kaagazprint.com";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Upasana+Stationery+%26+Photostat+Rohtak";
