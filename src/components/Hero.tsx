import { useEffect, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, ChevronDown, Download, Pencil, ScanLine, X } from "lucide-react";
import * as Popover from "@radix-ui/react-popover";
import * as Slider from "@radix-ui/react-slider";
import { experience, profile } from "../data/portfolio";
import { SocialLinks } from "./Shared";
import "./HeroNotebook.css";

// An original, portfolio-specific take on Clevision's Henry / Portfolio Hero from 21st.dev.
// No Henry demo assets, personal details, or account-gated source are bundled.
const portrait = "/images/sai-saketh-grey.webp";

function CareerStamps() {
  return (
    <div className="notebook-career" aria-label="Career notes">
      {experience.map((job) => (
        <Popover.Root key={job.number}>
          <Popover.Trigger className="notebook-stamp">
            {job.company === "Vivma Software Inc." ? "Vivma Software" : job.company}
            <ChevronDown aria-hidden="true" size={13} />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content className="notebook-popover" sideOffset={9} collisionPadding={14} aria-label={job.company + " career note"}>
              <Popover.Close className="notebook-popover-close" aria-label="Close career note"><X size={17} aria-hidden="true" /></Popover.Close>
              <p className="eyebrow">{job.dates}</p>
              <h2>{job.company}</h2>
              <p className="notebook-popover-role">{job.role}</p>
              <p>{job.summary}</p>
              <p className="notebook-popover-detail">{job.points[0]}</p>
              <Popover.Close asChild>
                <a className="text-link" href="#experience">See work history <ArrowUpRight size={14} aria-hidden="true" /></a>
              </Popover.Close>
              <Popover.Arrow className="notebook-popover-arrow" />
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      ))}
    </div>
  );
}

function PortraitStudy() {
  const [blend, setBlend] = useState(44);
  return (
    <figure className="notebook-figure">
      <div className="notebook-figure-label">
        <span><Pencil size={14} aria-hidden="true" /> Portrait study</span>
        <span>FIG. 01</span>
      </div>
      <div className="notebook-portrait" style={{ "--blend": blend + "%" } as CSSProperties}>
        <svg className="notebook-filter-definitions" width="0" height="0" aria-hidden="true">
          <defs>
            <filter id="notebook-pencil" colorInterpolationFilters="sRGB">
              <feColorMatrix type="saturate" values="0" result="gray" />
              <feComponentTransfer in="gray" result="inverted">
                <feFuncR type="linear" slope="-1" intercept="1" />
                <feFuncG type="linear" slope="-1" intercept="1" />
                <feFuncB type="linear" slope="-1" intercept="1" />
              </feComponentTransfer>
              <feGaussianBlur in="inverted" stdDeviation="2.3" result="soft" />
              <feBlend in="gray" in2="soft" mode="color-dodge" result="pencil" />
              <feComponentTransfer in="pencil">
                <feFuncR type="gamma" amplitude="1" exponent="8" offset="0" />
                <feFuncG type="gamma" amplitude="1" exponent="8" offset="0" />
                <feFuncB type="gamma" amplitude="1" exponent="8" offset="0" />
              </feComponentTransfer>
            </filter>
          </defs>
        </svg>
        <img src={portrait} width={640} height={640} fetchPriority="high" alt="AI-enhanced professional portrait of Sai Saketh Nagavalli" />
        <img src={portrait} width={640} height={640} className="notebook-sketch" alt="" aria-hidden="true" />
        <span className="notebook-portrait-guide" aria-hidden="true" />
      </div>
      <figcaption className="notebook-caption">
        <div className="notebook-slider-labels" aria-hidden="true"><span>Sketch</span><span>Portrait</span></div>
        <Slider.Root className="notebook-slider" value={[blend]} onValueChange={([next]) => setBlend(next)} min={0} max={100} step={1}>
          <Slider.Track className="notebook-slider-track"><Slider.Range className="notebook-slider-range" /></Slider.Track>
          <Slider.Thumb className="notebook-slider-thumb" aria-label="Reveal portrait" aria-valuetext={blend + " percent portrait"} />
        </Slider.Root>
        <p><ScanLine size={13} aria-hidden="true" /> Drag or use the arrow keys to reveal the portrait.</p>
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  const [greetingPinned, setGreetingPinned] = useState(false);
  useEffect(() => {
    function readScroll() { setGreetingPinned(window.scrollY > 180); }
    window.addEventListener("scroll", readScroll, { passive: true });
    readScroll();
    return () => window.removeEventListener("scroll", readScroll);
  }, []);
  return (
    <section id="home" className="notebook-hero" tabIndex={-1} aria-labelledby="hero-title">
      <div className="container">
        <div className="notebook-rule">
          <span className={greetingPinned ? "notebook-greeting notebook-greeting-quiet" : "notebook-greeting"}>Hello, I’m Sai.</span>
          <span>DELRAY BEACH, FL</span>
        </div>
        <div className="notebook-grid">
          <div className="notebook-copy">
            <p className="eyebrow">{profile.name}</p>
            <h1 id="hero-title">Applied <mark>AI</mark> &amp;<br /> data science<span className="notebook-dot">.</span></h1>
            <p className="notebook-lead">{profile.intro}</p>
            <p className="eyebrow notebook-stamp-label">Career notes</p>
            <CareerStamps />
            <div className="hero-buttons notebook-actions">
              <a className="button primary" href="#projects">View Projects <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="button secondary" href={profile.resume} download>Download Resume <Download size={16} aria-hidden="true" /></a>
            </div>
            <div className="hero-links notebook-links">
              <SocialLinks />
              <a href="#contact">Contact <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <PortraitStudy />
        </div>
        <div className="notebook-bottom">
          <a href="#about"><ArrowDown size={14} aria-hidden="true" /> Explore the work</a>
          <p>RETRIEVAL / FORECASTING / EVALUATION</p>
        </div>
      </div>
    </section>
  );
}
