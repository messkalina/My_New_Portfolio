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
  { label: "Phase", value: "Design, from concept to approved wireframes" },
  {
    label: "My part",
    value:
      "One of two UX/UI designers, working with a Product Manager and Head of Product",
  },
  {
    label: "Worked with",
    value: "Product, clinical and technical stakeholders",
  },
  { label: "Timeline", value: "Jun to Sep 2024" },
];

const NeptuneFeature = () => {
  const [lightbox, setLightbox] = useState({ open: false, src: "", alt: "" });

  useCaseStudyMeta({
    title:
      "Orbit Health Neptune: Parkinson’s screening at a glance | Kalina Iwaszko",
    description:
      "UX/UI designer on Orbit Health’s Neptune clinical screening feature, helping neurologists spot advanced Parkinson’s therapy candidates using the 5-2-1 rule.",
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
          <span className="story_eyebrow">ORBIT HEALTH, NEPTUNE</span>
          <h1 className="story_title">Parkinson’s screening at a glance</h1>
          <p className="story_summary">
            Neurologists have minutes per appointment, and checking whether a
            patient might need advanced therapy meant digging through months of
            data. As one of two designers, I helped design a screening feature
            that shows each patient’s 5-2-1 score in the patient list, with a
            one-click control to opt patients into symptom evaluation. It was
            approved for implementation.
          </p>

          <StorySnapshot
            items={SNAPSHOT_ITEMS}
            outcome="Approved by product and clinical stakeholders and ready for implementation. Design phase only; not yet tested with doctors."
          />

          <div className="story_anchor_row">
            <a href="#outcome" className="story_jump_link">
              Jump to outcome
            </a>
          </div>
        </div>

        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <StoryFigure
            src="/img/portfolio/case-study/neptune_hero.png"
            alt="Neptune 5-2-1 Assessment dashboard showing the sortable patient list, opt-in status dropdown, and 90-day detailed calendar."
            caption="The 5-2-1 Assessment tab puts each patient’s likelihood score in the patient list, with opt-in controls and a 90-day breakdown one click away."
            variant="wide"
            onOpenLightbox={openLightbox}
            lazy={false}
          />
        </div>
      </header>

      {/* The problem */}
      <section className="story_section" id="problem">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <h2 className="story_h2">The problem</h2>
          <div className="story_body">
            <p>
              Doctors know the “5-2-1 rule” (5+ medication doses a day, 2+ hours
              of “OFF” time, and/or 1+ hour of dyskinesia) as a sign that a
              patient may need advanced therapy. Checking it meant scrolling
              through months of smartwatch and diary data in a short
              appointment, so candidates could be flagged late.
            </p>
          </div>

          <StoryFigure
            src="/img/portfolio/case-study/doctor_screen_sm.jpg"
            alt="Neurologist reviewing Neptune’s detailed multi-week motor state distribution graph on a desktop monitor."
            caption="Before 5-2-1 screening, neurologists had to inspect multi-week motor-state charts during short consultations."
            variant="wide"
            onOpenLightbox={openLightbox}
          />
        </div>
      </section>

      {/* What I did */}
      <section className="story_section" id="what-i-did">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <h2 className="story_h2">What I did</h2>

          <div className="story_step">
            <h3 className="story_h3">
              Turned a clinical rule into a design brief.
            </h3>
            <div className="story_body">
              <p>
                I translated a requirements document and a scientific paper into
                logic the interface could show—covering incomplete smartwatch
                data, minimum daily wear time, and extended periods with no
                recordings.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/neptune_logic.png"
              alt="Diagram connecting feature requirements and a scientific paper on the 5-2-1 criteria to six UX/UI requirements."
              caption="Mapping clinical feature rules and a scientific paper into concrete UX/UI requirements."
              variant="wide"
              onOpenLightbox={openLightbox}
            />
          </div>

          <div className="story_step">
            <h3 className="story_h3">Put the answer in the patient list.</h3>
            <div className="story_body">
              <p>
                Each patient gets a 5-2-1 likelihood score calculated from their
                last 30 valid days within 90 calendar days, and the list can be
                sorted by it.
              </p>
            </div>
          </div>

          <div className="story_step">
            <h3 className="story_h3">Showed how far to trust the number.</h3>
            <div className="story_body">
              <p>
                Valid-data days appear next to the score, and days with missing
                data or fewer than four hours recorded are excluded and flagged
                instead of guessed.
              </p>
            </div>
          </div>

          <div className="story_step">
            <h3 className="story_h3">Kept detail one click away.</h3>
            <div className="story_body">
              <p>
                A 90-day calendar shows which days met the criteria and flags
                seven consecutive days without data, alongside tooltips
                explaining the rule.
              </p>
            </div>
          </div>

          <div className="story_step">
            <h3 className="story_h3">Left the decision with the doctor.</h3>
            <div className="story_body">
              <p>
                Physicians can switch a patient between Under Assessment, Not
                Qualified, and Not for Assessment—opting patients in or out of
                the 5-2-1 watch list in one click to trigger or pause symptom
                evaluation.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/Neptune_all_screens.png"
              alt="Three Neptune screens: the sortable 5-2-1 patient list, the patient profile opt-in selector, and the 90-day assessment calendar with data alerts."
              caption="(1) Sortable 5-2-1 patient list, (2) one-click assessment opt-in in the patient profile, and (3) 90-day daily criteria view with data-gap alerts."
              variant="wide"
              onOpenLightbox={openLightbox}
            />
          </div>

          <div className="story_step">
            <h3 className="story_h3">How we got there</h3>
            <div className="story_body">
              <p>
                Another designer and I explored concepts together, from a paper
                sketch to a logic table to an early concept, and refined them in
                review rounds with product and clinical teams.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/Neptune_Ideation.png"
              alt="Design progression showing an initial pencil sketch, a feature logic table, and an early patient overview concept."
              caption="From initial sketch and feature logic table to early concept before aligning on the final dashboard layout."
              variant="wide"
              onOpenLightbox={openLightbox}
            />
          </div>
        </div>
      </section>

      {/* Where it ended */}
      <section className="story_section" id="outcome">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <h2 className="story_h2">Where it ended</h2>
          <div className="story_body">
            <p>
              The design was approved by product and clinical stakeholders and
              ready for implementation ahead of the trial rollout. Because this
              project covered the design phase, it had not yet been tested with
              doctors.
            </p>
          </div>

          <p className="story_targets_note">
            What I’d test next: whether neurologists read the score correctly at
            a glance, and whether showing valid-data days builds trust in the
            number.
          </p>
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
