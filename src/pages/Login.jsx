import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
} from "react-icons/fa";

import "./Login.css";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ ...initialForm });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  const switchMode = (mode) => {
    setIsLogin(mode);
    setShowPassword(false);
    setErrors({});
    setSuccess("");
    setForm({ ...initialForm });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!isLogin && form.name.trim().length < 3) {
      newErrors.name = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (form.password.length < 8) {
      newErrors.password =
        "Password must contain at least 8 characters.";
    }

    if (!isLogin && form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSuccess(
      isLogin
        ? "Login form submitted successfully! This is a demo."
        : "Registration form submitted successfully! This is a demo."
    );

    setForm((prev) => ({
      ...prev,
      password: "",
      confirmPassword: "",
    }));
  };

  return (
    <>
      <div className="page-header">
        <h1>
          {isLogin ? "Welcome Back" : "Join Our Beauty Family"}
        </h1>

        <p>Your beauty journey begins with Rosé Beauty Studio</p>
      </div>

      <section className="section login-section">
        <div className="container">
          <div className="auth-wrap">
            <div className="auth-card">

              {/* Authentication Tabs */}

              <div className="auth-tabs">
                <button
                  type="button"
                  className={isLogin ? "active" : ""}
                  aria-pressed={isLogin}
                  onClick={() => switchMode(true)}
                >
                  Login
                </button>

                <button
                  type="button"
                  className={!isLogin ? "active" : ""}
                  aria-pressed={!isLogin}
                  onClick={() => switchMode(false)}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="auth-title">
                {isLogin
                  ? "Login to Your Account"
                  : "Create an Account"}
              </h2>

              <p className="auth-subtitle">
                {isLogin
                  ? "Sign in to manage your beauty appointments."
                  : "Discover personalized beauty experiences."}
              </p>

              <form className="auth-form" onSubmit={handleSubmit} noValidate>

                {/* Full Name */}

                {!isLogin && (
                  <div className="form-group">
                    <label htmlFor="name">
                      <FaUser /> Full Name
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      className={errors.name ? "input-error" : ""}
                    />

                    {errors.name && (
                      <small className="error-message">
                        {errors.name}
                      </small>
                    )}
                  </div>
                )}

                {/* Email Address */}

                <div className="form-group">
                  <label htmlFor="email">
                    <FaEnvelope /> Email Address
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? "input-error" : ""}
                  />

                  {errors.email && (
                    <small className="error-message">
                      {errors.email}
                    </small>
                  )}
                </div>

                {/* Password */}

                <div className="form-group">
                  <label htmlFor="password">
                    <FaLock /> Password
                  </label>

                  <div className="password-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      placeholder="Enter your password"
                      autoComplete={
                        isLogin ? "current-password" : "new-password"
                      }
                      value={form.password}
                      onChange={handleChange}
                      className={errors.password ? "input-error" : ""}
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      onClick={() =>
                        setShowPassword((prev) => !prev)
                      }
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  {errors.password && (
                    <small className="error-message">
                      {errors.password}
                    </small>
                  )}
                </div>

                {/* Confirm Password */}

                {!isLogin && (
                  <div className="form-group">
                    <label htmlFor="confirmPassword">
                      <FaLock /> Confirm Password
                    </label>

                    <input
                      type={showPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      placeholder="Confirm your password"
                      autoComplete="new-password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      className={
                        errors.confirmPassword ? "input-error" : ""
                      }
                    />

                    {errors.confirmPassword && (
                      <small className="error-message">
                        {errors.confirmPassword}
                      </small>
                    )}
                  </div>
                )}

                {/* Success Message */}

                {success && (
                  <div className="auth-success" role="status">
                    <FaCheckCircle />
                    <span>{success}</span>
                  </div>
                )}

                {/* Submit Button */}

                <button
                  type="submit"
                  className="btn btn-primary auth-submit"
                >
                  {isLogin ? "Login" : "Create Account"}
                </button>

                {/* Switch Authentication Mode */}

                <p className="auth-switch">
                  {isLogin
                    ? "Don't have an account?"
                    : "Already have an account?"}

                  {" "}

                  <button
                    type="button"
                    className="auth-switch-btn"
                    onClick={() => switchMode(!isLogin)}
                  >
                    {isLogin ? "Sign Up" : "Login"}
                  </button>
                </p>

                <p className="auth-note">
                  Frontend demo only. No account data is stored.
                </p>

              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}