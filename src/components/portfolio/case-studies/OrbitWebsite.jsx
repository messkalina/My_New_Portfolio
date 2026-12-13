import React, { useState, useEffect } from "react";
import Header from "../../header/Header";
import Footer from "../../footer/Footer";
import {
  useCaseStudyMeta,
  StoryTopNav,
  StoryFooterNav,
  StorySnapshot,
  StoryVideo,
  StoryFigure,
  StoryLightbox,
} from "./StoryShared";

const SNAPSHOT_ITEMS = [
  { label: "Phase", value: "Discovery to clickable prototype" },
  {
    label: "My part",
    value: "Sole UX/UI designer, and I also managed the project",
  },
  {
    label: "Worked with",
    value:
      "Five stakeholders across commercial, clinical, compliance, and patient services",
  },
  { label: "Timeline", value: "Apr to Sep 2024" },
];

const STAKEHOLDER_ROLES = [
  "Commercial",
  "Clinical affairs and compliance",
  "Doctor-app clinical trial",
  "Patient services",
  "Founder’s office",
];

const MyStoryCaseStudy = () => {
  const [lightbox, setLightbox] = useState({ open: false, src: "", alt: "" });

  useCaseStudyMeta({
    title:
      "Orbit Health website redesign: two user journeys in one website | Kalina Iwaszko",
    description:
      "Sole UX/UI designer on Orbit Health’s website. I interviewed stakeholders, mapped patient and doctor journeys, and designed a two-path website and prototype.",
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
          prevTo="/case-study/neptune-feature"
          nextTo="/case-study/motion03"
        />
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <span className="story_eyebrow">ORBIT HEALTH WEBSITE REDESIGN</span>
          <h1 className="story_title">Two user journeys in one website</h1>
          <p className="story_summary">
            Orbit Health had two apps, one for patients and one for doctors, but
            its website sent every visitor to the same place, and nobody had
            defined how either group actually got access. As the sole designer, I
            ran interviews and a workshop, mapped both journeys, and designed a
            two-path website and prototype.
          </p>

          <StorySnapshot
            items={SNAPSHOT_ITEMS}
            outcome="Positive CEO feedback on the new structure. Orbit downsized before it was built, and its live site now follows the same patient and professional split."
          />

          <div className="story_anchor_row">
            <a href="#outcome" className="story_jump_link">
              Jump to outcome
            </a>
          </div>
        </div>

        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <StoryVideo
            src="/img/portfolio/case-study/Orbit_Hero_Animcm.mp4"
            ariaLabel="Prototype clip of the Orbit Health website redesign"
            autoPlay
            loop
            variant="wide"
          />
        </div>
      </header>

      {/* The problem */}
      <section className="story_section" id="problem">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <h2 className="story_h2">The problem</h2>
          <div className="story_body">
            <p>
              Most visitors left the homepage quickly. Most traffic came from
              Google searches to Orbit’s Parkinson’s articles, not from the
              homepage. The bigger issue was behind the site: the apps were
              still in clinical trials, there was no agreed way for patients or
              doctors to get access, and there was no content to explain it.
            </p>
          </div>

          <StoryFigure
            src="/img/portfolio/case-study/Orbit_Old_Flows_cm.png"
            alt="Old Orbit Health user flow showing the homepage leading directly to an app download."
            caption="The old site sent patients straight to an app download, but the app can’t be used without a verified account."
            variant="wide"
            onOpenLightbox={openLightbox}
          />

          <div className="story_card">
            <h3 className="story_card_title">What the old analytics showed</h3>
            <p>
              Most traffic came from Google searches to Orbit’s Parkinson’s
              articles.
            </p>
            <p>Visitors who landed on the homepage mostly left quickly.</p>
          </div>
        </div>
      </section>

      {/* What I did */}
      <section className="story_section" id="what-i-did">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <h2 className="story_h2">What I did</h2>

          <div className="story_step">
            <h3 className="story_h3">Started with the people who knew most.</h3>
            <div className="story_body">
              <p>
                I interviewed five stakeholders and used analytics from the old
                site as a baseline. This is where I found that visitors arrived
                through articles and left from the homepage.
              </p>
            </div>
            <div className="story_chip_block">
              <ul
                className="story_chip_list"
                aria-label="Stakeholder roles interviewed"
              >
                {STAKEHOLDER_ROLES.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
              <p className="story_caption">
                Five interviews, five partial views. Nobody could describe the
                whole path from visitor to user.
              </p>
            </div>
          </div>

          <div className="story_step">
            <h3 className="story_h3">
              Mapped the journeys nobody had written down.
            </h3>
            <div className="story_body">
              <p>
                I facilitated a Miro workshop with the stakeholders. Doctors
                needed a demo, a contract with health insurers, and an
                onboarding call before they could prescribe or be reimbursed.
                Patients needed a screening call with a Parkinson’s nurse, a
                prescription from a doctor who had signed that contract, a
                smartwatch, and their own onboarding call. If a doctor wouldn’t
                sign, patients could still join a Bring Your Own Device program.
                Seeing this on one page showed why a “download the app” button
                was never enough.
              </p>
            </div>
          </div>

          <div className="story_step">
            <h3 className="story_h3">
              Designed one form that sorts people into the right journey.
            </h3>
            <div className="story_body">
              <p>
                The prototype asks who you are first. Patients enter their
                insurer and learn immediately whether they’re covered or can use
                the Bring Your Own Device program instead. Doctors choose their
                role and country, and those outside Germany can still be offered
                free access as testers. The coverage logic was based on the
                insurers Orbit was negotiating with, because contracts weren’t
                signed yet.
              </p>
            </div>
          </div>

          <div className="story_step">
            <h3 className="story_h3">Split the site into two paths.</h3>
            <div className="story_body">
              <p>
                The homepage lets visitors choose “patient” or “healthcare
                professional”. Each path has its own questions, and the app
                download moved to the access page, so patients can’t download an
                app they can’t use yet.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/Orbit_New_Flows_cm.png"
              alt="Redesigned user flow of the Orbit Health website with separate paths for people with Parkinson’s and healthcare professionals."
              caption="The redesigned flow gives patients and healthcare professionals separate paths, each ending in an enrollment form."
              variant="wide"
              onOpenLightbox={openLightbox}
            />

            <StoryVideo
              src="/img/portfolio/case-study/HCP_Flow.mp4"
              ariaLabel="Click-through of the Orbit Health prototype"
              autoPlay={false}
              loop={false}
              variant="wide"
              caption="Click-through of the prototype."
            />
          </div>

          <div className="story_step">
            <h3 className="story_h3">Wrote the content myself.</h3>
            <div className="story_body">
              <p>
                There was no copy to start from, so I wrote it, including a
                step-by-step guide to insurance coverage, and reviewed it with
                stakeholders in regular meetings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where it ended */}
      <section className="story_section" id="outcome">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <h2 className="story_h2">Where it ended</h2>
          <div className="story_body">
            <p>
              The CEO’s feedback was that the new structure was clearer and the
              right direction. The company downsized before the site was built
              as designed. Orbit’s current site uses the same split between
              patient and professional paths.
            </p>
          </div>

          <StoryFigure
            src="/img/portfolio/case-study/websites_comparison_before_after_cm.png"
            alt="Comparison of old Orbit Health pages and redesigned pages side by side."
            caption="Old pages (red) and redesigned pages (green), side by side."
            variant="wide"
            onOpenLightbox={openLightbox}
          />

          <p className="story_targets_note">
            Success targets I set, not results: +15% demo requests and
            eligibility enquiries within three months, lower homepage bounce
            rate, and longer time on product pages.
          </p>
        </div>
      </section>

      <StoryFooterNav nextTo="/case-study/motion03" />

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

export default MyStoryCaseStudy;
