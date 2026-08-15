import { Fragment, useRef, type CSSProperties } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import LiveProjectButton from './shared/LiveProjectButton';
import { projects, type Project } from '../data/projects';

/** Height of the compact heading bar that pins once the full-size heading scrolls off. */
const BAR_H = 'clamp(4rem, 5.5vw, 5rem)';

/** Breathing room between the pinned bar and the top card. */
const HEAD_GAP = 14;

/** Where cards come to rest: just below the pinned bar. */
const STACK_TOP = `calc(${BAR_H} + ${HEAD_GAP}px)`;

/** How much of each earlier card stays visible above the one covering it. */
const PEEK = 22;

/**
 * Extra scroll inserted after each card. Wrapper height is capped by the
 * sticky-hold math below, so this is the only lever that lengthens the
 * stack -- it gives each card a beat on screen instead of one card
 * immediately chasing the next.
 */
const HOLD = '22vh';

export default function ProjectsSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooths the scale so the stack settles instead of snapping with raw scroll.
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 30, restDelta: 0.001 });

  // The compact bar label only appears once the full-size heading has left.
  const { scrollYProgress: headingOut } = useScroll({
    target: headingRef,
    offset: ['start start', 'end start'],
  });
  const barOpacity = useTransform(headingOut, [0.55, 0.95], [0, 1]);

  const total = projects.length;

  /**
   * A sticky element only stays pinned while its own height fits between its
   * stick point and the bottom of the viewport. The deepest card sticks at
   * STACK_TOP + (total-1)*PEEK, so every wrapper is sized against that worst
   * case -- otherwise the earlier cards unstick and slide up under the bar.
   */
  const wrapperHeight = `calc(100vh - ${STACK_TOP} - ${(total - 1) * PEEK}px)`;

  return (
    <section id="projects" className="relative bg-[#0C0C0C] px-5 sm:px-8 md:px-10">
      <div ref={headingRef} className="pt-16 pb-10 sm:pt-20 sm:pb-12">
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </div>

      <div
        className="sticky top-0 z-20 flex items-center justify-center bg-[#0C0C0C]"
        style={{ height: BAR_H }}
      >
        <motion.span
          aria-hidden
          style={{ opacity: barOpacity, fontSize: 'clamp(1.35rem, 2.6vw, 2.25rem)' }}
          className="hero-heading font-black uppercase leading-none tracking-tight"
        >
          Project
        </motion.span>
      </div>

      <div ref={containerRef} className="relative">
        {projects.map((project, index) => (
          <Fragment key={project.number}>
            <ProjectCard
              project={project}
              index={index}
              total={total}
              progress={progress}
              wrapperHeight={wrapperHeight}
            />
            {/*
              Spacer, not a margin on the card wrapper: a sticky element's
              margin box counts against its stick range, so a marginBottom
              here would force the earlier cards to unstick and slide up
              under the bar at the bottom of the section.
            */}
            {index < total - 1 && <div style={{ height: HOLD }} />}
          </Fragment>
        ))}
        {/* Keeps the finished stack pinned for one more beat before the page ends. */}
        <div style={{ height: HOLD }} />
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
  progress,
  wrapperHeight,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  wrapperHeight: string;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  const wrapperStyle: CSSProperties = {
    top: `calc(${STACK_TOP} + ${index * PEEK}px)`,
    height: wrapperHeight,
  };

  return (
    <div className="sticky z-10 flex items-start justify-center pb-6" style={wrapperStyle}>
      <motion.div
        style={{ scale, transformOrigin: 'top center', willChange: 'transform' }}
        className="flex h-full w-full flex-col overflow-hidden rounded-[32px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-6 md:p-8"
      >
        <div className="mb-6 flex flex-shrink-0 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-5 sm:gap-7">
            <span
              className="flex-shrink-0 font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4.25rem)' }}
            >
              {project.number}
            </span>
            <div className="flex min-w-0 flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA] opacity-70 sm:text-xs">
                {project.category}
              </span>
              <span className="truncate text-xl font-medium uppercase leading-tight text-[#D7E2EA] sm:text-3xl md:text-4xl">
                {project.name}
              </span>
              <span className="truncate text-[10px] text-[#D7E2EA] opacity-50 sm:text-sm">{project.stack}</span>
            </div>
          </div>
          <LiveProjectButton href={project.liveUrl} size="sm" className="flex-shrink-0" />
        </div>

        <div className="flex min-h-0 flex-1 gap-3 sm:gap-4">
          <div className="flex w-[38%] flex-col gap-3 sm:gap-4">
            <img
              src={project.images.col1Top}
              alt={`${project.name} screenshot 1`}
              className="min-h-0 w-full flex-[2] rounded-[22px] object-cover object-top"
            />
            <img
              src={project.images.col1Bottom}
              alt={`${project.name} screenshot 2`}
              className="min-h-0 w-full flex-[3] rounded-[22px] object-cover object-top"
            />
          </div>
          <img
            src={project.images.col2}
            alt={`${project.name} screenshot 3`}
            className="h-full w-[62%] rounded-[22px] object-cover object-top"
          />
        </div>
      </motion.div>
    </div>
  );
}
