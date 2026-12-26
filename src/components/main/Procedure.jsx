import Phoneimg from "../sub/Phoneimg";
import { FaSearch } from "react-icons/fa";
import { PRINT_URL } from "../../config";

const steps = [
  "Upload your documents: PDF, Word or images.",
  "Choose pages, copies, colour and paper.",
  "Sign in with your mobile number and pay online (UPI or card).",
  "Collect from our shop or get it delivered.",
];

export default function Procedure() {
  return (
    <div className="kp-section flex items-center justify-center">
      <div className="w-full container px-6 py-14 md:px-10 flex flex-col md:flex-row items-center justify-evenly gap-10">
        <div className="flex flex-col max-w-lg">
          <h2 className="text-3xl text-white font-semibold">Get Your Prints in 4 Simple Steps</h2>
          <p className="mt-3 text-gray-400">No app to install. Everything happens in your browser.</p>
          <ol className="mt-6 flex flex-col gap-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                <span className="pt-1 font-medium text-gray-200">{s}</span>
              </li>
            ))}
          </ol>
          <a href={PRINT_URL} className="kp-btn-primary mt-8 self-start">Start Printing</a>
        </div>
        <div className="mt-7">
          <div className="mockup-phone border-white/20">
            <div className="display h-[610px] w-[290px] max-w-[80vw]">
              <div className="artboard relative artboard-demo phone-1 object-cover w-full h-full mt-9 pr-7">
                <div className="mockup-browser border bg-slate-400"></div>
                <div className="mockup-browser absolute top-5 left-1 bg-base-300 border w-full">
                  <div className="mockup-browser border-r-8 w-[90%]">
                    <div className="input h-8 flex gap-2 items-center text-sm"><FaSearch />app.kaagazprint.com</div>
                  </div>
                </div>
                <Phoneimg />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
