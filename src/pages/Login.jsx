import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon, Field, Notice } from "../components/authParts.jsx";
import { validateEmail, validateNewPassword } from "../utils/validators.js";
import "./Login.css";

/* =========================================================
   User login page: Sign In + Sign Up on one page.
   Frontend only for now: nothing is saved and there is no real
   password check. Connect the backend inside submit() later.
   ========================================================= */

const empty = { name: "", email: "", password: "", confirmPassword: "" };

export default function Login() {
  const [view, setView] = useState("signin");
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const navigate = useNavigate();

  function goTo(next) {
    setView(next);
    setValues(empty);
    setErrors({});
    setNotice(null);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function submit(e) {
    e.preventDefault();
    const errs = {};
    validateEmail(values.email, errs);
    if (view === "signup") {
      if (!values.name.trim()) errs.name = "Name is required.";
      validateNewPassword(values.password, values.confirmPassword, "password", "confirmPassword", errs);
    } else if (!values.password) {
      errs.password = "Password is required.";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (view === "signup") {
      goTo("signin");
      setNotice({ type: "info", text: "Demo only: account was not saved. User backend is not connected yet." });
      return;
    }
    // Demo sign-in: remember it for this browser tab only
    try {
      sessionStorage.setItem("userLoggedIn", "1");
    } catch {
      /* storage blocked: the page still opens */
    }
    navigate("/home");
  }

  return (
    <div className="auth-page">
      <aside className="brand-panel">
        <div className="brand-inner">
          <div className="brand-logo">
            <span className="brand-logo-mark">
              <Icon name="user" size={22} />
            </span>
            <span className="brand-logo-text">Shop</span>
          </div>
          <h1>Shop from trusted sellers.</h1>
          <p className="brand-description">Browse approved products, search by category and find what you need.</p>
        </div>
        <span className="blob blob-1" aria-hidden="true" />
        <span className="blob blob-2" aria-hidden="true" />
      </aside>

      <main className="form-panel">
        <div className="auth-card">
          <header className="form-header">
            <h2>{view === "signin" ? "Welcome back" : "Create your account"}</h2>
            <p>
              {view === "signin"
                ? "Sign in to your account."
                : "Fill in your details to get started."}
            </p>
          </header>

          <Notice notice={notice} />

          <form key={view} className="auth-form" onSubmit={submit} noValidate>
            {view === "signup" && (
              <Field
                id="name"
                label="Full name"
                icon="user"
                value={values.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="Your full name"
                autoComplete="name"
              />
            )}
            <Field
              id="email"
              label="Email address"
              icon="mail"
              type="email"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <Field
              id="password"
              label="Password"
              icon="lock"
              type="password"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              placeholder={view === "signup" ? "At least 8 characters" : "Enter your password"}
              autoComplete={view === "signup" ? "new-password" : "current-password"}
            />
            {view === "signup" && (
              <Field
                id="confirmPassword"
                label="Confirm password"
                icon="lock"
                type="password"
                value={values.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                placeholder="Re-enter password"
                autoComplete="new-password"
              />
            )}
            <button type="submit" className="primary-button">
              {view === "signin" ? "Sign In" : "Sign Up"}
            </button>
            {(
              <p className="switch-text">
                {view === "signin" ? "Don't have an account? " : "Already have an account? "}
                <button
                  type="button"
                  className="link-button"
                  onClick={() => goTo(view === "signin" ? "signup" : "signin")}
                >
                  {view === "signin" ? "Sign Up" : "Sign In"}
                </button>
              </p>
            )}
          </form>

          <p className="demo-note">Demo screen: backend is not connected yet, so any valid email and password opens the page.</p>
        </div>
      </main>
    </div>
  );
}
