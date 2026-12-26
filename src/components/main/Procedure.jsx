import { useEffect, useRef, useState } from "react";
import PhoneDemo from "../sub/PhoneDemo";
import { PRINT_URL } from "../../config";

const steps = [
  { title: "Upload your documents", text: "PDF, Word or images, straight from your phone or laptop." },
  { title: "Choose how to print", text: "Pages, copies, colour, sides, paper and binding. The price updates as you go." },
  { title: "Sign in and pay", text: "Sign in with your mobile number, then pay by UPI, card or net banking." },
  { title: "Collect or get it delivered", text: "Track your order live and get updates on WhatsApp." },
];

const STEP_MS = 3800;

export default function Procedure() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const section = useRef(null);

  // Only cycle while the section is on screen, and never for visitors who asked for reduced motion.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (section.current) io.observe(section.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || !visible || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, paused, visible]);

  return (
    <div ref={section} className="kp-section flex items-center justify-center overflow-hidden">
      <div className="w-full container px-6 py-16 md:px-10 flex flex-col md:flex-row items-center justify-evenly gap-14">
        <div className="flex flex-col max-w-lg w-full">
          <h2 className="text-3xl text-white font-semibold">Get Your Prints in 4 Simple Steps</h2>
          <p className="mt-3 text-gray-400">No app to install. Everything happens in your browser.</p>
          <ol className="mt-6 flex flex-col gap-2" onMouseLeave={() => setPaused(false)}>
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => { setActive(i); setPaused(true); }}
                    onFocus={() => { setActive(i); setPaused(true); }}
                    onBlur={() => setPaused(false)}
                    aria-current={on ? "step" : undefined}
                    className={`relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-colors ${
                      on ? "border-brand/50 bg-brand/10" : "border-white/10 bg-transparent hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${on ? "bg-brand text-white" : "bg-white/10 text-gray-300"}`}>{i + 1}</span>
                      <span>
                        <span className={`block font-semibold ${on ? "text-white" : "text-gray-300"}`}>{s.title}</span>
                        <span className="mt-1 block text-sm text-gray-400">{s.text}</span>
                      </span>
                    </div>
                    {/* progress bar for the step that is playing */}
                    {on && !paused && visible && (
                      <span key={active} className="kp-step-progress absolute bottom-0 left-0 h-0.5 bg-brand" style={{ animationDuration: `${STEP_MS}ms` }} />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          <a href={PRINT_URL} className="kp-btn-primary mt-8 self-start">Start Printing</a>
        </div>
        <div className="shrink-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <PhoneDemo active={active} />
        </div>
      </div>
    </div>
  );
}
