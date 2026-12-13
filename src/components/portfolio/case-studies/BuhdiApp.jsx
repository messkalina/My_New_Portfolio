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
  { label: "Phase", value: "MVP to App Store launch" },
  {
    label: "My part",
    value:
      "Lead UX/UI designer, plus the brand: logo, colours and the Master Buhdi character",
  },
  {
    label: "Worked with",
    value: "The founder, who built the app and managed the project",
  },
  { label: "Timeline", value: "Dec 2024 to Mar 2025" },
];

const TEST_FINDINGS = [
  {
    from: "Onboarding felt long, unclear, and asked for payment too early",
    to: "Cut from 11 screens to 6, removed quiz, moved paywall to end",
  },
  {
    from: "Bottom-to-top Quest path confused two first-round testers",
    to: "Added milestone flags and trail markers to guide upward",
  },
  {
    from: "Waiting for the AI task breakdown felt like the app froze",
    to: "Added skeleton loaders and playful progress captions",
  },
  {
    from: "Voice input errors and unclear rewards after self-reflection",
    to: "Improved error handling and added Activity Points",
  },
];

const DesignTrendCaseStudy = () => {
  const [lightbox, setLightbox] = useState({ open: false, src: "", alt: "" });

  useCaseStudyMeta({
    title: "Buhdi: gamifying a to-do list for ADHD | Kalina Iwaszko",
    description:
      "Lead UX/UI designer on Buhdi, an AI task app for adults with ADHD. I created the brand, Quest feature, and onboarding, and ran two rounds of usability testing.",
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
      <header className="story_hero" id="designtrend-home">
        <StoryTopNav
          prevTo="/case-study/motion06"
          nextTo="/case-study/lebi-ai"
        />
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <span className="story_eyebrow">BUHDI, MINDFUL ADHD SUPPORT</span>
          <h1 className="story_title">Gamifying a to-do list for ADHD</h1>
          <p className="story_summary">
            Buhdi is an AI task app for adults with ADHD. I joined during the
            MVP, when only the chatbot existed. As lead UX/UI designer, I created
            the brand, the gamified Quest feature and the onboarding, and tested
            them in two rounds with people with ADHD.
          </p>

          <StorySnapshot
            items={SNAPSHOT_ITEMS}
            outcome="Launched on the App Store in 2025. Onboarding cut from 11 screens to 6 after testing. 161 new users between February and early May 2025."
          />

          <div className="story_anchor_row">
            <a href="#outcome" className="story_jump_link">
              Jump to outcome
            </a>
          </div>
        </div>

        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <StoryVideo
            src="/img/portfolio/case-study/Buhdi_App_Slider_sm.mp4"
            ariaLabel="Looping preview of Buhdi’s Quest Mode mountain climb"
            autoPlay
            loop
            variant="wide"
            caption="Each goal becomes a climb. The next step is the only flag."
          />
        </div>
      </header>

      {/* The problem */}
      <section className="story_section" id="problem">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <h2 className="story_h2">The problem</h2>
          <div className="story_body">
            <p>
              People with ADHD get bored quickly and find it hard to start
              tasks, so a plain to-do list wouldn’t hold them. Buhdi had a
              chatbot but nothing to make a task feel doable, and a new user
              had to see the app’s value before being asked to pay.
            </p>
          </div>

          <StoryFigure
            src="/img/portfolio/case-study/Todoist_comparison.png"
            alt="Comparison between a standard Todoist text list and Buhdi’s visual mountain Quest screen."
            caption="Standard to-do apps stack tasks in long text lists. Buhdi turns one goal into a visual climb with a clear next step."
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
            <h3 className="story_h3">Created the brand and the coach.</h3>
            <div className="story_body">
              <p>
                I designed Buhdi’s logo, colours and Master Buhdi, a calm,
                meditating cat who guides users through the app.
              </p>
            </div>
            {/* Asset slot: brand-board.png — export brand board with corrected #FEECE6 and #ED8553 values */}
          </div>

          <div className="story_step">
            <h3 className="story_h3">
              Turned the to-do list into a mountain climb.
            </h3>
            <div className="story_body">
              <p>
                A goal becomes visual milestones along a mountain path, and the
                next step is a flag. This suits people who respond better to
                visuals.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/Buhdi_Main_Flowcm.png"
              alt="Buhdi app flow connecting the Home tab, Quest mountain path, AI coach chat, emotional aids, and task list view."
              caption="The Quest mountain path highlights the next milestone while connecting to the coach, emotional aids, and task list."
              variant="wide"
              onOpenLightbox={openLightbox}
            />
          </div>

          <div className="story_step">
            <h3 className="story_h3">Made every small step feel like a win.</h3>
            <div className="story_body">
              <p>
                Points and stats arrive immediately. Reflections and breaks earn
                points too, so resting isn’t failing.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/Gamifying_to_do_list.png"
              alt="Buhdi screens showing psychological aids, self-reflection prompts, and immediate Activity Points."
              caption="Psychological aids, self-reflection and Activity Points reward pauses instead of punishing them."
              variant="wide"
              onOpenLightbox={openLightbox}
            />
          </div>

          <div className="story_step">
            <h3 className="story_h3">
              Showed the value before asking for a sign-up.
            </h3>
            <div className="story_body">
              <p>
                Onboarding ends with a preview of the user’s own first Quest, so
                they see the task breakdown working before the free trial.
              </p>
            </div>

            <StoryVideo
              src="/img/portfolio/case-study/Buhdi_onboarding_after.mp4"
              ariaLabel="Redesigned Buhdi onboarding ending in a Quest preview before the free trial prompt"
              autoPlay={false}
              loop={false}
              variant="phone"
              caption="Onboarding finishes with a preview of the user’s first Quest right before the free-trial prompt."
            />
          </div>

          <div className="story_step">
            <h3 className="story_h3">Designed for time blindness.</h3>
            <div className="story_body">
              <p>
                A visual countdown shows time passing, not just numbers.
              </p>
            </div>

            <StoryFigure
              src="/img/portfolio/case-study/Buhdi_timer.png"
              alt="Buhdi visual task timer showing a circular progress ring alongside the countdown."
              caption="A visual timer shows time passing, for people who lose track of it."
              variant="phone"
              onOpenLightbox={openLightbox}
            />
          </div>
        </div>
      </section>

      {/* What testing changed */}
      <section className="story_section" id="testing">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <h2 className="story_h2">What testing changed</h2>
          <div className="story_body">
            <p>
              I ran two rounds of moderated tests with adults with ADHD. The
              first, in February 2025, had five participants in their mid-30s
              to early 40s. The second, a few weeks later, had five participants
              and checked the changes. The first round showed where the design
              lost people:
            </p>
          </div>

          <ul className="story_list">
            <li>
              <strong>Onboarding was too long and unclear.</strong> Two testers
              couldn’t explain what the app does, and most wanted to pick more
              than one answer in the quiz. I cut onboarding from 11 screens to
              6, removed the quiz, made the value clearer and moved the paywall
              to the end.
            </li>
            <li>
              <strong>The paywall didn’t build trust.</strong> One tester
              wanted social proof and clearer trial terms, so I added a card
              with the founder’s research figures.
            </li>
            <li>
              <strong>The Quest direction confused people.</strong> Climbing
              bottom to top wasn’t obvious to two testers, so I added flags and
              trail markers.
            </li>
            <li>
              <strong>Waiting for the AI felt like a freeze.</strong> I added
              skeleton loaders and playful captions.
            </li>
            <li>
              <strong>Voice input kept failing.</strong> Several testers made
              errors, so I improved error handling.
            </li>
            <li>
              <strong>Points weren’t clear.</strong> One tester didn’t feel
              rewarded after reflections, so I added Activity Points.
            </li>
          </ul>

          <StoryFigure
            src="/img/portfolio/case-study/Buhdi_Onboarding_Flowcm.png"
            alt="Before and after comparison of Buhdi onboarding screens, reduced from 11 screens to 6 with the paywall moved to the end."
            caption="Onboarding before and after testing: 11 screens became 6, the quiz went, and the paywall moved to the end."
            variant="wide"
            onOpenLightbox={openLightbox}
          />

          <div className="story_findings_card">
            <h3 className="story_card_title">
              What testers showed me, and what I changed
            </h3>
            <ul className="story_findings_list">
              {TEST_FINDINGS.map((row) => (
                <li key={row.from} className="story_findings_row">
                  <span className="story_finding_from">{row.from}</span>
                  <span className="story_finding_arrow" aria-hidden="true">
                    →
                  </span>
                  <span className="story_finding_to">{row.to}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="story_body">
            <p>
              Gamification didn’t work for everyone. One tester disliked point
              systems but liked streaks. Another disliked gamification overall,
              yet named the timer and the chatbot as his favourites.
            </p>
          </div>

          <blockquote className="story_quotes">
            <p>“The onboarding was quick and clear. I didn’t get lost or bored.”</p>
            <p>“The design feels simple and friendly.”</p>
            <cite>— testers’ closing comments</cite>
          </blockquote>
        </div>
      </section>

      {/* Where it ended */}
      <section className="story_section" id="outcome">
        <div className="story_column" data-aos="fade-up" data-aos-duration="900">
          <h2 className="story_h2">Where it ended</h2>

          <div className="story_traction_strip">
            <div className="story_traction_metrics">
              <span>
                <strong>161</strong> new users
              </span>
              <span>
                <strong>5</strong> paid conversions within 7 days
              </span>
              <span>
                <strong>11 → 6</strong> onboarding screens
              </span>
            </div>
            <p className="story_traction_source">
              Source: RevenueCat export, Feb to early May 2025
            </p>
          </div>

          <div className="story_body">
            <p>
              Buhdi launched on the App Store in 2025. Between February and
              early May 2025 it gained 161 new users, and 5 of them started a
              paid subscription within a week of installing. On 6 May 2025, one
              subscription was active and two free trials were running. Product
              analytics such as onboarding completion weren’t set up yet, so I
              validated the design through two rounds of moderated testing
              instead.
            </p>
          </div>

          <p className="story_targets_note">
            Targets I set for after launch, not results: 80% onboarding
            completion, 60% of new users creating a first Quest, 25% still
            active after 14 days.
          </p>
          <p className="story_targets_note">
            What I’d explore next: gentler options for people who dislike
            points, such as streaks.
          </p>
        </div>
      </section>

      <StoryFooterNav nextTo="/case-study/lebi-ai" />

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

export default DesignTrendCaseStudy;
