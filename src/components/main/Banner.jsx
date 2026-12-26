import { FiUploadCloud } from "react-icons/fi";
import print3 from "../../assets/home-printer-based-toner.jpg";
import Typewriter from "typewriter-effect";
import { ORDERS_URL, PRINT_URL } from "../../config";

const Banner = () => {
  return (
    <div className="kp-section border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-10 px-6 pt-28 pb-16 md:px-20 md:pt-36 md:pb-24">
      <div className="flex flex-col w-full md:w-1/2">
        <span className="kp-pill self-start">
          <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true"></span>
          Digital Printing Services
        </span>
        <div className="text-4xl md:text-7xl mt-7 font-semibold text-white">
          <h1>Print Documents</h1>
          <div className="text-brand">
            <Typewriter options={{ strings: ["Anytime", "Anywhere"], autoStart: true, loop: true }} />
          </div>
        </div>
        <p className="mt-6 text-base md:text-lg text-gray-400 max-w-md">
          Upload your files, choose how you want them printed, and collect them from our shop or get them delivered.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={PRINT_URL} className="kp-btn-primary">
            <FiUploadCloud aria-hidden="true" /> Upload &amp; Start Printing
          </a>
          <a href={ORDERS_URL} className="kp-btn-ghost">Track my order</a>
        </div>
        <p className="mt-4 text-sm text-gray-500">No account needed to start. You sign in with your mobile number when you place the order.</p>
      </div>
      <div className="w-full md:w-1/2 flex items-center justify-center">
        <img
          src={print3}
          className="w-full max-w-md rounded-2xl border border-white/10 shadow-2xl object-cover"
          alt="Printer printing a document"
        />
      </div>
    </div>
  );
};

export default Banner;
