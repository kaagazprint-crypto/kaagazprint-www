import { FiLock, FiCheck, FiFileText, FiUploadCloud, FiPrinter, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import logo from "../../assets/logo.png";

// A phone showing the real ordering screens of app.kaagazprint.com, one per step.
// Pure markup: no screenshots to go stale, crisp at any size.

const BRAND = "#D81B8A";

/* ---------- small building blocks ---------- */

function DocThumb({ color = false, className = "" }) {
  // A miniature printed page: heading, text lines and (for colour) a chart block.
  return (
    <div className={`relative shrink-0 rounded-[3px] bg-white shadow-sm ${className}`}>
      <div className="absolute inset-x-[14%] top-[12%] h-[7%] rounded-sm bg-gray-800" />
      <div className="absolute inset-x-[14%] top-[26%] flex flex-col gap-[6%] h-[30%]">
        <div className="h-[2px] w-full bg-gray-300" />
        <div className="h-[2px] w-[90%] bg-gray-300" />
        <div className="h-[2px] w-full bg-gray-300" />
        <div className="h-[2px] w-[70%] bg-gray-300" />
      </div>
      <div
        className="absolute inset-x-[14%] bottom-[12%] h-[24%] rounded-sm"
        style={{ background: color ? `linear-gradient(135deg, ${BRAND}, #7C3AED 60%, #0EA5E9)` : "#9CA3AF" }}
      />
    </div>
  );
}

function Chip({ children, on }) {
  return (
    <span
      className={`inline-flex h-6 items-center rounded-full border px-2.5 text-[10px] font-semibold ${
        on ? "border-[#D81B8A] bg-[#D81B8A]/15 text-white" : "border-white/15 text-gray-400"
      }`}
    >
      {children}
    </span>
  );
}

function PrimaryButton({ children }) {
  return (
    <div className="mt-auto flex h-10 items-center justify-center rounded-full bg-[#D81B8A] text-[12px] font-semibold text-white shadow-lg shadow-[#D81B8A]/30">
      {children}
    </div>
  );
}

function Stepper({ active }) {
  const labels = ["Files", "Options", "Pay", "Track"];
  return (
    <div className="mb-3 flex items-center gap-1">
      {labels.map((l, i) => (
        <div key={l} className="flex flex-1 flex-col items-center gap-1">
          <div className={`h-1 w-full rounded-full ${i <= active ? "bg-[#D81B8A]" : "bg-white/10"}`} />
          <span className={`text-[8px] font-semibold ${i === active ? "text-white" : "text-gray-500"}`}>{l}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- the four screens ---------- */

function UploadScreen() {
  return (
    <>
      <Stepper active={0} />
      <p className="text-[15px] font-semibold text-white">Upload &amp; print</p>
      <p className="mt-0.5 text-[10px] text-gray-400">PDF, Word or images</p>
      <div className="mt-3 flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-white/20 py-3 text-gray-300">
        <FiUploadCloud className="text-lg text-[#D81B8A]" />
        <span className="text-[10px] font-medium">Tap to add files</span>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        {[
          { name: "Project-report.pdf", meta: "42 pages · 3.1 MB", color: true },
          { name: "Assignment-unit3.docx", meta: "12 pages · 480 KB", color: false },
        ].map((f) => (
          <div key={f.name} className="flex items-center gap-2.5 rounded-xl bg-white/5 p-2">
            <DocThumb color={f.color} className="h-11 w-8" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-white">{f.name}</p>
              <p className="text-[9px] text-gray-400">{f.meta}</p>
              <div className="mt-1 h-1 rounded-full bg-white/10">
                <div className="h-1 w-full rounded-full bg-emerald-400" />
              </div>
            </div>
            <FiCheck className="text-sm text-emerald-400" />
          </div>
        ))}
      </div>
      <PrimaryButton>Print options</PrimaryButton>
    </>
  );
}

function OptionsScreen() {
  return (
    <>
      <Stepper active={1} />
      <div className="flex items-center gap-3 rounded-xl bg-white/5 p-2.5">
        <DocThumb color className="h-16 w-12" />
        <div>
          <p className="text-[11px] font-semibold text-white">Project-report.pdf</p>
          <p className="text-[9px] text-gray-400">42 pages · 2 copies</p>
        </div>
      </div>
      <p className="mb-1.5 mt-3 text-[9px] font-semibold uppercase tracking-wide text-gray-500">Colour</p>
      <div className="flex gap-1.5"><Chip>B &amp; W</Chip><Chip on>Colour</Chip></div>
      <p className="mb-1.5 mt-2.5 text-[9px] font-semibold uppercase tracking-wide text-gray-500">Sides</p>
      <div className="flex gap-1.5"><Chip>Single</Chip><Chip on>Double-sided</Chip></div>
      <p className="mb-1.5 mt-2.5 text-[9px] font-semibold uppercase tracking-wide text-gray-500">Paper &amp; binding</p>
      <div className="flex flex-wrap gap-1.5"><Chip on>A4 · 80 GSM</Chip><Chip on>Spiral</Chip></div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
        <span className="text-[10px] text-gray-400">Price</span>
        <span className="text-[15px] font-bold text-white">₹186</span>
      </div>
      <PrimaryButton>Continue</PrimaryButton>
    </>
  );
}

function PayScreen() {
  return (
    <>
      <Stepper active={2} />
      <p className="text-[15px] font-semibold text-white">Review &amp; pay</p>
      <div className="mt-3 flex flex-col gap-1.5 rounded-xl bg-white/5 p-3 text-[10px]">
        <div className="flex justify-between text-gray-300"><span>Printing (2 files)</span><span>₹186</span></div>
        <div className="flex justify-between text-gray-300"><span>Pick-up at shop</span><span>Free</span></div>
        <div className="my-1 h-px bg-white/10" />
        <div className="flex justify-between text-[12px] font-bold text-white"><span>Total</span><span>₹186</span></div>
      </div>
      <div className="mt-3 flex items-start gap-2 rounded-xl bg-white/5 p-2.5">
        <FiMapPin className="mt-0.5 text-[#D81B8A]" />
        <div>
          <p className="text-[10px] font-semibold text-white">Pick up from shop</p>
          <p className="text-[9px] text-gray-400">Upasana Stationery &amp; Photostat</p>
        </div>
      </div>
      <p className="mb-1.5 mt-3 text-[9px] font-semibold uppercase tracking-wide text-gray-500">Pay with</p>
      <div className="flex gap-1.5"><Chip on>UPI</Chip><Chip>Card</Chip><Chip>Net banking</Chip></div>
      <PrimaryButton>Pay ₹186</PrimaryButton>
    </>
  );
}

function TrackScreen() {
  const stages = [
    { label: "Order placed", time: "4:02 pm", done: true },
    { label: "Confirmed", time: "4:05 pm", done: true },
    { label: "Printing", time: "Now", active: true },
    { label: "Ready for pick-up", time: "by 5:30 pm" },
  ];
  return (
    <>
      <Stepper active={3} />
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold text-white">Order #KP-1042</p>
        <span className="rounded-full bg-[#D81B8A]/15 px-2 py-0.5 text-[9px] font-semibold text-[#F472B6]">Printing</span>
      </div>
      <div className="relative mt-3 flex flex-col items-center justify-center rounded-xl bg-white/5 py-4">
        <FiPrinter className="text-3xl text-gray-300" />
        <div className="kp-paper absolute top-[52%] h-8 w-7"><DocThumb color className="h-full w-full" /></div>
      </div>
      <ol className="mt-3 flex flex-col">
        {stages.map((s, i) => (
          <li key={s.label} className="flex gap-2.5">
            <div className="flex flex-col items-center">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[8px] ${
                  s.done ? "bg-emerald-400 text-black" : s.active ? "bg-[#D81B8A] text-white ring-4 ring-[#D81B8A]/25" : "border border-white/20"
                }`}
              >
                {s.done && <FiCheck />}
              </span>
              {i < stages.length - 1 && <span className={`w-px flex-1 ${s.done ? "bg-emerald-400/60" : "bg-white/15"}`} style={{ minHeight: 14 }} />}
            </div>
            <div className="flex flex-1 justify-between pb-2">
              <span className={`text-[10px] font-semibold ${s.done || s.active ? "text-white" : "text-gray-500"}`}>{s.label}</span>
              <span className="text-[9px] text-gray-500">{s.time}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-auto flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-[10px] text-emerald-300">
        <FaWhatsapp className="text-sm" /> Updates on WhatsApp
      </div>
    </>
  );
}

export const PHONE_SCREENS = [UploadScreen, OptionsScreen, PayScreen, TrackScreen];

/* ---------- the phone ---------- */

export default function PhoneDemo({ active = 0 }) {
  return (
    <div className="relative mx-auto w-[280px] select-none" aria-hidden="true">
      {/* glow behind the phone */}
      <div className="absolute -inset-8 rounded-full bg-[#D81B8A]/20 blur-3xl" />

      {/* side buttons */}
      <div className="absolute -left-[3px] top-28 h-8 w-[3px] rounded-l bg-zinc-700" />
      <div className="absolute -left-[3px] top-40 h-12 w-[3px] rounded-l bg-zinc-700" />
      <div className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r bg-zinc-700" />

      {/* body */}
      <div className="relative rounded-[3rem] bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-700 p-[3px] shadow-2xl shadow-black/60">
        <div className="rounded-[2.85rem] bg-black p-[10px]">
          {/* screen */}
          <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[2.3rem] bg-[#0A0A0F]">
            {/* status bar with dynamic island */}
            <div className="relative flex h-10 shrink-0 items-center justify-between px-6 pt-1 text-[11px] font-semibold text-white">
              <span>9:41</span>
              <div className="absolute left-1/2 top-2 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
              <div className="flex items-center gap-1">
                <span className="flex items-end gap-[2px]">
                  {[4, 6, 8, 10].map((h) => <span key={h} className="w-[3px] rounded-sm bg-white" style={{ height: h }} />)}
                </span>
                <span className="ml-1 flex h-[10px] w-[20px] items-center rounded-[3px] border border-white/70 p-[1px]">
                  <span className="h-full w-[75%] rounded-[1px] bg-white" />
                </span>
              </div>
            </div>

            {/* browser address bar */}
            <div className="mx-3 flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white/10 text-[11px] text-gray-200">
              <FiLock className="text-[10px] text-gray-400" />
              app.kaagazprint.com
            </div>

            {/* app header */}
            <div className="flex shrink-0 items-center gap-2 px-4 pb-2 pt-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white p-[2px]">
                <img src={logo} alt="" className="h-full w-full object-contain" />
              </span>
              <span className="text-[12px] font-bold text-white">Kaagaz<span className="text-[#D81B8A]">Print</span></span>
              <FiFileText className="ml-auto text-gray-400" />
            </div>

            {/* screens, cross-fading */}
            <div className="relative flex-1">
              {PHONE_SCREENS.map((Screen, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 flex flex-col px-4 pb-5 pt-1 transition-all duration-500 ease-out ${
                    i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  <Screen />
                </div>
              ))}
            </div>

            {/* home indicator */}
            <div className="absolute bottom-1.5 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
