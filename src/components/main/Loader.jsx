import { useRef } from 'react'
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import ScrollTrigger from 'gsap/ScrollTrigger'
gsap.registerPlugin(useGSAP, ScrollTrigger);


import pic1 from "../../assets/Loader/pic1.jpg"
import pic2 from "../../assets/Loader/pic2.jpg"
import pic3 from "../../assets/Loader/pic3.jpg"
import pic4 from "../../assets/Loader/pic4.jpg"

const Loader = () => {
    const box = useRef(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();
        const wallWidth = () => box.current.querySelector(".rotate-div").offsetWidth;

        // Full intro: the section pins for a little over one screen of scrolling while the photo wall
        // tilts, the columns slide past each other and the name fades in. Tied to the scrollbar (scrub),
        // so scrolling back up plays it in reverse.
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const tl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                    trigger: ".part-1",
                    start: "top top",
                    end: "+=120%",
                    scrub: 0.8,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            tl.to(".rotate-div", { rotate: -15, scale: 0.8 }, "a")
              // Columns move with transforms (not margins) so the browser does not redo layout every frame.
              // Distances are shares of the wall width, so the slide looks the same on phones (wider wall).
              .to("#row-div-2", { y: () => -0.08 * wallWidth() }, "a")
              .to("#row-div-3", { y: () => -0.12 * wallWidth() }, "a")
              .to("#row-div-4", { y: () => -0.16 * wallWidth() }, "a")
              .to("#row-div-5", { y: () => -0.15 * wallWidth() }, "a")
              .to(".overlay-div", { backgroundColor: "rgba(0,0,0,0.72)" }, "a")
              .to(".scrolling", { width: "100%" }, "a")
              // The name is visible from the first frame; on scroll it grows a little as the wall falls back.
              .fromTo(".brand-block", { scale: 1 }, { scale: 1.12 }, "a")
              .to(".scroll-down", { opacity: 0, duration: 0.2 }, 0.8);
        });

        // Reduced motion: no pinning or movement, just the dimmed wall with the name on it.
        mm.add("(prefers-reduced-motion: reduce)", () => {
            gsap.set(".overlay-div", { backgroundColor: "rgba(0,0,0,0.7)" });
            gsap.set(".scroll-down", { opacity: 0 });
        });

        return () => mm.revert();
    }, { scope: box })
return (
  <div id="main" className="relative" ref={box}>
    <div className="part-1 ">
      <div className="content-part-1">
        <div className="rotate-div">
          <div id="row-div-1" className="row-div">
            <div className="img-div">
              <img src={pic1} alt="" />
            </div>
            <div className="img-div">
              <img src={pic2} alt="" />
            </div>
            <div className="img-div">
              <img src={pic3} alt="" />
            </div>
            <div className="img-div">
              <img src={pic4} alt="" />
            </div>
          </div>
          <div id="row-div-2" className="row-div">
            <div className="img-div">
              <img src={pic1} alt="" />
            </div>
            <div className="img-div">
              <img src={pic2} alt="" />
            </div>
            <div className="img-div">
              <img src={pic3} alt="" />
            </div>
            <div className="img-div">
              <img src={pic4} alt="" />
            </div>
          </div>
          <div id="row-div-3" className="row-div">
            <div className="img-div">
              <img src={pic1} alt="" />
            </div>
            <div className="img-div">
              <img src={pic2} alt="" />
            </div>
            <div className="img-div">
              <img src={pic3} alt="" />
            </div>
            <div className="img-div">
              <img src={pic4} alt="" />
            </div>
          </div>
          <div id="row-div-4" className="row-div">
            <div className="img-div">
              <img src={pic1} alt="" />
            </div>
            <div className="img-div">
              <img src={pic2} alt="" />
            </div>
            <div className="img-div">
              <img src={pic3} alt="" />
            </div>
            <div className="img-div">
              <img src={pic4} alt="" />
            </div>
          </div>
          <div id="row-div-5" className="row-div">
            <div className="img-div">
              <img src={pic1} alt="" />
            </div>
            <div className="img-div">
              <img src={pic2} alt="" />
            </div>
            <div className="img-div">
              <img src={pic3} alt="" />
            </div>
            <div className="img-div">
              <img src={pic4} alt="" />
            </div>
          </div>
        </div>
        <div className="overlay-div ">
          <div className="brand-block">
            <h1 className="text-5xl md:text-7xl font-semibold leading-tight">
              Kaagaz<span className="text-[#D81B8A]">Print</span>
            </h1>
            <p className="text-base md:text-2xl font-medium text-gray-200">Print documents anytime, anywhere</p>
          </div>
          <div className="scroll-down">
            <h3 className=" md:text-xl text-sm">SCROLL DOWN</h3>
            <div className="scroll-p sm:w-[6vw] w-[17vw]">
              <div className="scrolling"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}


export default Loader
