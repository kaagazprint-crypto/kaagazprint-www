import { FaWhatsapp } from "react-icons/fa";
import { IoMdMail, IoMdCall } from "react-icons/io";
import Logo from "../../assets/logo.png";
import footer from "../../assets/payment/printing-2.svg";
import { Link } from "react-router-dom";
import { EMAIL, LOGIN_URL, MAPS_URL, ORDERS_URL, PHONE_DISPLAY, PHONE_TEL, PRINT_URL, WHATSAPP_URL, APP_URL } from "../../config";

const linkClass = "text-gray-400 hover:text-white transition-colors";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="bg-base-200 text-gray-400 border-t border-white/10">
      <footer className="footer p-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <aside className="leading-snug">
          <span className="rounded-lg bg-white p-1.5">
            <img src={Logo} alt="" className="w-11 h-11 object-contain" />
          </span>
          <p className="mt-2 font-semibold text-white">KaagazPrint</p>
          <p>Make Prints Easy</p>
          <nav className="mt-3 flex gap-2 text-xl">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:bg-white/10 hover:text-white"><FaWhatsapp /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:bg-white/10 hover:text-white"><IoMdMail /></a>
            <a href={PHONE_TEL} aria-label="Call" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:bg-white/10 hover:text-white"><IoMdCall /></a>
          </nav>
        </aside>
        <nav>
          <h6 className="footer-title text-white opacity-100">Print</h6>
          <a href={PRINT_URL} className={linkClass}>Upload &amp; print</a>
          <a href={ORDERS_URL} className={linkClass}>Track an order</a>
          <a href={LOGIN_URL} className={linkClass}>Sign in</a>
          <a href={`${APP_URL}/faq`} className={linkClass}>FAQ</a>
        </nav>
        <nav>
          <h6 className="footer-title text-white opacity-100">Contact</h6>
          <a href={PHONE_TEL} className={linkClass}>{PHONE_DISPLAY}</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={linkClass}>WhatsApp us</a>
          <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className={linkClass}>Pick-up point</a>
        </nav>
        <nav>
          <h6 className="footer-title text-white opacity-100">Legal</h6>
          <Link to="/terms" className={linkClass}>Terms &amp; conditions</Link>
          <a href={`${APP_URL}/privacy`} className={linkClass}>Privacy policy</a>
          <a href={`${APP_URL}/refund`} className={linkClass}>Refund &amp; cancellation</a>
          <a href={`${APP_URL}/shipping`} className={linkClass}>Shipping &amp; delivery</a>
        </nav>
      </footer>
      <div className="flex flex-col md:justify-around md:flex-row items-center gap-6 px-6 pb-8">
        <div className="flex flex-col items-center">
          <img src={footer} className="w-64 md:w-80" alt="" />
          <p className="text-white text-2xl md:text-3xl font-bold">Deliver On Time.</p>
        </div>
        <div className="flex items-center justify-center flex-col">
          <iframe
            title="KaagazPrint pick-up point on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6986.01585229205!2d76.57098154355772!3d28.89811255208279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d85bae20eea97%3A0x7d48228e0886ba26!2sUpasana%20Stationery%20%26%20Photostat!5e0!3m2!1sen!2sin!4v1713256499785!5m2!1sen!2sin"
            width="300"
            height="170"
            style={{ border: 0, borderRadius: "12px", maxWidth: "100%" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="my-4"
          ></iframe>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="font-semibold text-gray-300 hover:text-white">Pick-up point</a>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 flex flex-col sm:flex-row gap-3 justify-between items-center text-sm">
        <p>© {year} KaagazPrint. All rights reserved.</p>
        <ul className="flex flex-wrap items-center gap-2" aria-label="Payment methods">
          {["UPI", "Cards", "Net banking", "Secured by Razorpay"].map((m) => (
            <li key={m} className="rounded-md border border-white/15 px-2.5 py-1 text-xs font-semibold text-gray-300">{m}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Footer;
