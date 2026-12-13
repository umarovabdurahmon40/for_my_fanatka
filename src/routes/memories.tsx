import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useInView } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDown, Expand, X } from "lucide-react";
import { Continue, Reveal, Star } from "../components/letter/Details";
import { content, pageHead } from "../data/content";
import { media } from "../data/media";
export const Route = createFileRoute("/memories")({
  head: () => pageHead("Where it all began", "The little moments and memories that mean so much."),
  component: Memories,
});
function MemoryComposition({ index }: { index: number }) {
  const text = content.memories[index];
  const photo = media.photographs[index];
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const [open, setOpen] = useState(false);
  if (!text || !photo) return null;
  return (
    <section ref={ref} className={`memory-composition ${index === 1 ? "memory-alternate" : ""}`}>
      <motion.figure
        style={{ y: reduced ? 0 : y }}
        className="memory-figure"
        initial={reduced ? false : { clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: inView || reduced ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button className="photo-button" aria-label={`View photograph ${index + 1}`}>
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
              <span className="expand-photo">
                <Expand size={16} /> View photograph
              </span>
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="lightbox-overlay" />
            <Dialog.Content className="lightbox-content" aria-describedby={undefined}>
              <Dialog.Title className="sr-only">{photo.alt}</Dialog.Title>
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
              <Dialog.Close className="lightbox-close" aria-label="Close photograph">
                <X size={22} />
              </Dialog.Close>
              <p className="lightbox-caption">{text.caption}</p>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <figcaption>
          <span>0{index + 1}</span>
          {text.caption}
        </figcaption>
      </motion.figure>
      <div className="memory-text">
        <Reveal>
          <p className="eyebrow">{text.label}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <h2>{text.title}</h2>
        </Reveal>
        <Reveal delay={0.22}>
          <div className="small-divider" />
          <p className="memory-paragraph">{text.paragraph}</p>
          <Star className="memory-star" />
        </Reveal>
      </div>
    </section>
  );
}
function Memories() {
  return (
    <div className="memories-page page-enter">
      <Reveal className="memories-heading">
        <p className="eyebrow">02 / OUR LITTLE STORY</p>
        <h1>
          Where it all <em>began.</em>
        </h1>
        <p>Some things stay with you. These are a few of mine.</p>
        <a className="scroll-hint" href="#beginning" aria-label="Scroll to the beginning">
          <ArrowDown size={17} />
        </a>
      </Reveal>
      <div id="beginning">
        <MemoryComposition index={0} />
      </div>
      <div className="memories-interlude">
        <span />
        <Star />
        <span />
      </div>
      <MemoryComposition index={1} />
      <Reveal className="memories-end">
        <p>And there’s one more thing I wanted to say.</p>
        <Continue to="/note" />
      </Reveal>
    </div>
  );
}
