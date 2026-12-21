import React, { useState, useEffect, Suspense } from "react";
import { Link } from "react-router-dom";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import {
  isCaseStudyUnlocked,
  markCaseStudyUnlocked,
  verifyCaseStudyPassword,
} from "./protectedConfig";

const LockIcon = () => (
  <svg
    className="protected_lock_icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

/**
 * Reusable frontend password gate for sensitive / NDA case studies.
 * Wrap any case study route element in AllRouter.js to protect all entry points
 * (homepage portfolio cards, previous/next project links, and direct URLs).
 */
const ProtectedCaseStudy = ({
  children,
  projectTitle = "",
  scope = "shared",
  passwordHash,
  prevTo,
  nextTo,
}) => {
  const [unlocked, setUnlocked] = useState(() => isCaseStudyUnlocked(scope));
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [unlocked]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (checking) return;

    setChecking(true);
    setError("");

    const valid = await verifyCaseStudyPassword(password, passwordHash);
    setChecking(false);

    if (valid) {
      markCaseStudyUnlocked(scope);
      setUnlocked(true);
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  if (unlocked) {
    return (
      <Suspense
        fallback={
          <div className="shane_tm_all_wrap protected_loading">
            <Header />
            <main className="protected_gate_main">
              <p>Loading case study…</p>
            </main>
            <Footer />
          </div>
        }
      >
        {children}
      </Suspense>
    );
  }

  return (
    <div className="shane_tm_all_wrap protected_case_study_page">
      <Header />

      <main className="protected_gate_main">
        <div className="container">
          {(prevTo || nextTo) && (
            <div className="navigation-wrapper protected_top_nav">
              {prevTo ? (
                <Link to={prevTo} className="back_button">
                  ← PREVIOUS PROJECT
                </Link>
              ) : (
                <span />
              )}
              {nextTo ? (
                <Link to={nextTo} className="back_button">
                  NEXT PROJECT →
                </Link>
              ) : (
                <span />
              )}
            </div>
          )}

          <div className="protected_gate_card">
            <div className="protected_gate_icon_wrap">
              <LockIcon />
            </div>

            {projectTitle && (
              <span className="protected_gate_eyebrow">{projectTitle}</span>
            )}
            <h1 className="protected_gate_title">Protected Case Study</h1>
            <p className="protected_gate_description">
              This project contains confidential client work and requires a
              password to view.
            </p>

            <form
              className="protected_gate_form"
              onSubmit={handleSubmit}
              noValidate
            >
              <label htmlFor="case-study-password" className="protected_label">
                Password
              </label>
              <div className="protected_input_wrap">
                <input
                  id="case-study-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  autoFocus
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "password-error" : "password-hint"}
                />
                <button
                  type="button"
                  className="protected_toggle_btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {error && (
                <p
                  id="password-error"
                  className="protected_error"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="protected_submit_btn"
                disabled={checking || !password.trim()}
              >
                {checking ? "Checking…" : "Unlock case study"}
              </button>
            </form>

            <div id="password-hint" className="protected_hint_box">
              <p>
                <strong>Need the password?</strong> You can find it in my{" "}
                <strong>CV document</strong>, or{" "}
                <Link to="/#contact">contact me</Link> if you’re interested in
                accessing this case study.
              </p>
            </div>

            <div className="protected_gate_footer">
              <Link to="/#portfolio" className="back_button">
                ← BACK TO PORTFOLIO
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProtectedCaseStudy;
