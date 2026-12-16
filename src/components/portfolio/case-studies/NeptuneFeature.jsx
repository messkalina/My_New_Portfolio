import React, { useState, useEffect } from "react";
import Header from "../../header/Header";
import Footer from "../../footer/Footer";
import {
  useCaseStudyMeta,
  StoryTopNav,
  StoryFooterNav,
  StorySnapshot,
  StoryFigure,
  StoryLightbox,
} from "./StoryShared";

const SNAPSHOT_ITEMS = [
  {
    label: "Company",
    value: "Orbit Health GmbH",
    href: "https://orbit.health/",
    linkLabel: "orbit.health",
  },
  { label: "Scope", value: "Concept exploration to approved design" },
  {
    label: "My part",
    value:
      "One of two UX/UI designers. I designed the concepts and the 90-day calendar view",
  },
  { label: "Timeline", value: "Jun to Sep 2024" },
];

const HERO_TAGS = ["medical app", "desktop platform", "healthcare"];

const NeptuneFeature = () => {
  const [lightbox, setLightbox] = useState({ open: false, src: "", alt: "" });

  useCaseStudyMeta({
    title:
      "Orbit Health Neptune: Parkinson’s screening at a glance | Kalina Iwaszko",
    description:
      "One of two UX/UI designers on Orbit Health’s Neptune 5-2-1 screening feature. I turned a medical screening rule and a long requirements document into interface concepts and a 90-day detail view.",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const openLightbox = (src, alt) => setLightbox({ open: true, src, alt });
  const closeLightbox = () => setLightbox({ open: false, src: "", alt: "" });

  return (
    <div className="shane_tm_all_wrap case_study_page case_study_story">
      <Header />

      {/* Header */}
      <header className="story_hero" id="home">
        <StoryTopNav
          prevTo="/case-study/lebi-ai"
          nextTo="/case-study/orbit-website"
        />
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <span className="story_eyebrow">NEPTUNE CLINICIANS PLATFORM</span>
          <ul className="story_hero_tags" aria-label="Project tags">
            {HERO_TAGS.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <h1 className="story_title">Parkinson’s screening at a glance</h1>
          <p className="story_summary">
            Neurologists have minutes per appointment, so patients who might
            need advanced Parkinson’s treatment were easy to miss. I turned a
            medical screening rule and a long requirements document into
            interface concepts and a 90-day detail view. The senior designer
            made the final call, and the design was approved for implementation.
          </p>

          <StorySnapshot items={SNAPSHOT_ITEMS} />
        </div>

        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <StoryFigure
            src="/img/portfolio/case-study/neptune_hero.png"
            alt="Neptune 5-2-1 Assessment dashboard showing the patient list, assessment status control, and 90-day detail view."
            caption="Approved and scheduled for implementation. Design phase only; it hadn’t been tested with doctors yet."
            variant="full"
            onOpenLightbox={openLightbox}
            lazy={false}
          />

          <div className="story_anchor_row">
            <a href="#outcome" className="story_jump_link">
              Jump to outcome
            </a>
          </div>
        </div>
      </header>

      {/* The brief */}
      <section className="story_section" id="brief">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <span className="story_eyebrow">CONTEXT</span>
          <h2 className="story_h2">The brief</h2>
          <div className="story_body">
            <p>
              The 5-2-1 rule flags patients who may need advanced treatment: 5+
              medication doses a day, plus 2+ hours of “OFF” time or 1+ hour of
              troublesome dyskinesia. The brief defined how to calculate it,
              which data counts, and what to do when data is missing. My job was
              to turn that into something a doctor can read in seconds.
            </p>
          </div>

          <StoryFigure
            src="/img/portfolio/case-study/doctor_screen_sm.jpg"
            alt="Neurologist reviewing Neptune’s detailed multi-week motor state distribution graph on a desktop monitor."
            caption="Before 5-2-1 screening, neurologists had to inspect multi-week motor-state charts during short appointments."
            variant="wide"
            onOpenLightbox={openLightbox}
          />
        </div>
      </section>

      {/* What I did */}
      <section className="story_section" id="what-i-did">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <span className="story_eyebrow">PROCESS</span>
          <h2 className="story_h2">What I did</h2>

          <div className="story_step">
            <h3 className="story_h3">Analysed the requirements.</h3>
            <div className="story_body">
              <p>
                I broke a long brief into rules, edge cases and patient states,
                so each one had a clear design answer.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/neptune_logic.png"
              alt="Diagram connecting feature requirements and a scientific paper on the 5-2-1 criteria to UX/UI requirements."
              caption="From a requirements document to an interface."
              variant="wide"
              onOpenLightbox={openLightbox}
            />
          </div>

          <div className="story_step">
            <h3 className="story_h3">Explored three concepts.</h3>
            <div className="story_body">
              <p>
                They ranged from a table of yes/no criteria to one likelihood
                score per patient in a new tab of the Patient Overview.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/Neptune_Ideation.png"
              alt="Three design explorations moving from an initial sketch and criteria table to an early patient overview concept with a worked example popover."
              caption="Three concepts, from a table of criteria to one score per patient."
              variant="wide"
              onOpenLightbox={openLightbox}
            />
          </div>

          <div className="story_step">
            <h3 className="story_h3">Designed the detail view.</h3>
            <div className="story_body">
              <p>
                A 90-day calendar shows which days met the criteria, so a doctor
                can check the number behind the score.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/Neptune_all_screens.png"
              alt="Neptune screens showing the 5-2-1 patient list, patient profile assessment toggle, and 90-day calendar detail view."
              caption="The detail view I designed: which of the last 90 days met the criteria."
              variant="wide"
              onOpenLightbox={openLightbox}
            />
          </div>
        </div>
      </section>

      {/* Where it ended */}
      <section className="story_section" id="outcome">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <span className="story_eyebrow">OUTCOME</span>
          <h2 className="story_h2">Where it ended</h2>
          <div className="story_body">
            <p>
              The senior designer made the final design decisions and took parts
              of my designs into the final version. The design was approved and
              scheduled for implementation. It hadn’t been tested with doctors
              yet.
            </p>
          </div>
        </div>
      </section>

      <StoryFooterNav nextTo="/case-study/orbit-website" />

      <StoryLightbox
        open={lightbox.open}
        src={lightbox.src}
        alt={lightbox.alt}
        onClose={closeLightbox}
      />

      <Footer />
    </div>
  );
};

export default NeptuneFeature;
