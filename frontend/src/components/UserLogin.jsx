import React, { useState } from "react";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiExternalLink,
  FiUser,
  FiKey,
  FiX,
} from "react-icons/fi";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";
import "../styles/Payment.css";

const USERS_KEY = "fitguideUsers";

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
};

const findUser = (identifier) => {
  const id = identifier.trim().toLowerCase();
  return getUsers().find((u) => u.email === id || u.phone === id);
};

function UserLogin({ onSwitchToSignup }) {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ login: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotStep, setForgotStep] = useState("email");
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotOtp, setForgotOtp] = useState("");
  const [forgotToken, setForgotToken] = useState("");
  const [forgotPassword, setForgotPassword] = useState("");
  const [forgotConfirm, setForgotConfirm] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");
  const [forgotError, setForgotError] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);

  const openForgotPassword = () => {
    setForgotOpen(true);
    setForgotStep("email");
    setForgotEmail(loginData.login.includes("@") ? loginData.login.trim() : "");
    setForgotOtp("");
    setForgotToken("");
    setForgotPassword("");
    setForgotConfirm("");
    setForgotMessage("");
    setForgotError("");
  };

  const closeForgotPassword = () => {
    if (!forgotLoading) setForgotOpen(false);
  };

  const sendResetOtp = async (e) => {
    e.preventDefault();
    setForgotLoading(true);
    setForgotError("");
    setForgotMessage("");
    try {
      const result = await api.forgotPassword(forgotEmail);
      setForgotToken(result.resetToken);
      setForgotStep("otp");
      setForgotMessage(`OTP sent to ${result.maskedEmail || forgotEmail}.`);
    } catch (error) {
      setForgotError(error.message);
    } finally {
      setForgotLoading(false);
    }
  };

  const verifyResetOtp = async (e) => {
    e.preventDefault();
    setForgotLoading(true);
    setForgotError("");
    try {
      await api.verifyResetOtp(forgotEmail, forgotOtp, forgotToken);
      setForgotStep("password");
      setForgotMessage("OTP verified. Create your new password.");
    } catch (error) {
      setForgotError(error.message);
    } finally {
      setForgotLoading(false);
    }
  };

  const submitNewPassword = async (e) => {
    e.preventDefault();
    setForgotError("");
    if (forgotPassword.length < 6) {
      setForgotError("Password must be at least 6 characters.");
      return;
    }
    if (forgotPassword !== forgotConfirm) {
      setForgotError("Passwords do not match.");
      return;
    }

    setForgotLoading(true);
    try {
      await api.resetPassword(forgotEmail, forgotToken, forgotPassword);
      try {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
        const updatedUsers = users.map((user) =>
          user.email?.toLowerCase() === forgotEmail.trim().toLowerCase()
            ? { ...user, password: forgotPassword }
            : user
        );
        localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
      } catch {
        // The backend password reset is still complete if local storage is unavailable.
      }
      setForgotMessage("Password reset successfully. You can sign in now.");
      setForgotStep("done");
    } catch (error) {
      setForgotError(error.message);
    } finally {
      setForgotLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setLoginError("");
    setLoginData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError("");

    // 1. Try logging in via MySQL Database backend
    try {
      const res = await api.login(loginData.login, loginData.password);
      if (res?.user) {
        localStorage.setItem("fitguideCurrentUser", JSON.stringify(res.user));
        if (res.user.fitnessProfile?.goal || res.user.goal) {
          const rawGoal = res.user.fitnessProfile?.goal || res.user.goal;
          const mappedGoal =
            rawGoal === "muscle-building"
              ? "bulking"
              : rawGoal === "fat-loss"
              ? "weightLoss"
              : rawGoal;
          localStorage.setItem("fitguide-goal", mappedGoal);
        }
        if (res.user.fitnessProfile?.diet || res.user.diet) {
          localStorage.setItem("fitguide-diet", res.user.fitnessProfile?.diet || res.user.diet);
        }
        setLoginError("");
        navigate("/dashboard");
        return;
      }
    } catch (err) {
      if (err.message.includes("Incorrect password")) {
        setLoginError(err.message);
        setIsLoading(false);
        return;
      }
      if (err.message.includes("No account found")) {
        const localMatch = findUser(loginData.login);
        if (localMatch && localMatch.password === loginData.password) {
          try {
            const regRes = await api.register({
              name: localMatch.name,
              email: localMatch.email,
              phone: localMatch.phone,
              password: localMatch.password,
              plan: localMatch.plan || "Monthly - 1 Month",
              amount: localMatch.amount || 1499,
              paymentMethod: localMatch.paymentMethod || "UPI",
            });
            if (regRes?.user) {
              localStorage.setItem("fitguideCurrentUser", JSON.stringify(regRes.user));
              setLoginError("");
              setIsLoading(false);
              navigate("/dashboard");
              return;
            }
          } catch {
            // fall through to local login
          }
        } else {
          setLoginError(err.message);
          setIsLoading(false);
          return;
        }
      }
      console.warn("Backend not available, trying local storage:", err.message);
    }

    // 2. Fallback to localStorage
    const user = findUser(loginData.login);

    if (!user) {
      setLoginError(
        "No account found with this email or mobile number. Please sign up first."
      );
      setIsLoading(false);
      return;
    }

    if (user.password !== loginData.password) {
      setLoginError("Incorrect password. Please try again.");
      setIsLoading(false);
      return;
    }

    localStorage.setItem("fitguideCurrentUser", JSON.stringify(user));
    if (user.fitnessProfile?.goal || user.goal) {
      const rawGoal = user.fitnessProfile?.goal || user.goal;
      const mappedGoal =
        rawGoal === "muscle-building"
          ? "bulking"
          : rawGoal === "fat-loss"
          ? "weightLoss"
          : rawGoal;
      localStorage.setItem("fitguide-goal", mappedGoal);
    }
    if (user.fitnessProfile?.diet || user.diet) {
      localStorage.setItem("fitguide-diet", user.fitnessProfile?.diet || user.diet);
    }
    setLoginError("");
    setIsLoading(false);
    navigate("/dashboard");
  };

  return (
    <div className="gym-page">
      <div className="gym-container login-mode">
        <Link to="/" className="public-link">
          <FiExternalLink />
          Public Site
        </Link>

        <h1 className="gym-heading">JOIN UNISEX GYM</h1>

        <div className="auth-card">
          {/* Auth Tabs */}
          <div className="auth-tabs">
            <button
              type="button"
              className="tab active-tab"
            >
              <FiExternalLink />
              Sign In (Login)
            </button>

            <button
              type="button"
              className="tab"
              onClick={() => {
                if (onSwitchToSignup) {
                  onSwitchToSignup();
                } else {
                  navigate("/login?mode=signup");
                }
              }}
            >
              <FiUser />
              Create Account (Sign Up)
            </button>
          </div>

          <div className="login-view">
            <h2>MEMBER LOGIN</h2>
            <p className="login-description">
              Only paid members can enter the portal. Use the account you
              created via Join Now.
            </p>

            <form className="login-form" onSubmit={handleLoginSubmit}>
              <label htmlFor="login-email">
                EMAIL ADDRESS OR MOBILE NUMBER
              </label>
              <div className="input-box">
                <FiMail />
                <input
                  id="login-email"
                  type="text"
                  name="login"
                  placeholder="e.g. arjun.kapoor@example.com"
                  autoComplete="username"
                  value={loginData.login}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="login-password-heading">
                <label htmlFor="login-password">PASSWORD</label>
                <button
                  type="button"
                  className="forgot-password"
                  onClick={openForgotPassword}
                >
                  Forgot Password?
                </button>
              </div>

              <div className="input-box">
                <FiLock />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={loginData.password}
                  onChange={handleInputChange}
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me on this browser</span>
              </label>

              {/* Login Error Notification */}
              {loginError && (
                <p className="form-warning" role="alert">
                  {loginError}
                  {loginError.includes("sign up") && (
                    <button
                      type="button"
                      onClick={() => {
                        if (onSwitchToSignup) {
                          onSwitchToSignup();
                        } else {
                          navigate("/login?mode=signup");
                        }
                      }}
                    >
                      Go to Sign Up
                    </button>
                  )}
                </p>
              )}

              <button
                type="submit"
                className="continue-btn"
                disabled={isLoading}
              >
                {isLoading ? "Signing In..." : "Sign In to Member Dashboard"}
                <FiArrowRight />
              </button>
            </form>

            <p className="login-text">
              Don&apos;t have a FITGUIDE account yet?
              <button
                type="button"
                onClick={() => {
                  if (onSwitchToSignup) {
                    onSwitchToSignup();
                  } else {
                    navigate("/login?mode=signup");
                  }
                }}
              >
                Create Account &amp; Join Now
              </button>
            </p>
          </div>
        </div>
      </div>
      {forgotOpen && (
        <div className="forgot-modal-backdrop" role="presentation">
          <div className="forgot-modal" role="dialog" aria-modal="true" aria-labelledby="forgot-title">
            <button type="button" className="forgot-modal-close" onClick={closeForgotPassword} aria-label="Close">
              <FiX />
            </button>
            <div className="forgot-modal-icon"><FiKey /></div>
            <h2 id="forgot-title">Reset Password</h2>

            {forgotStep === "email" && (
              <form onSubmit={sendResetOtp}>
                <p>Enter the Gmail address registered with your member account.</p>
                <label htmlFor="forgot-email">Registered Gmail</label>
                <input
                  id="forgot-email"
                  className="forgot-modal-input"
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  required
                />
                <button className="forgot-modal-submit" type="submit" disabled={forgotLoading}>
                  {forgotLoading ? "Sending..." : "Send OTP"}
                </button>
              </form>
            )}

            {forgotStep === "otp" && (
              <form onSubmit={verifyResetOtp}>
                <p>{forgotMessage}</p>
                <label htmlFor="forgot-otp">6-digit OTP</label>
                <input
                  id="forgot-otp"
                  className="forgot-modal-input otp-input"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength="6"
                  value={forgotOtp}
                  onChange={(e) => setForgotOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="000000"
                  required
                />
                <button className="forgot-modal-submit" type="submit" disabled={forgotLoading}>
                  {forgotLoading ? "Verifying..." : "Verify OTP"}
                </button>
                <button type="button" className="forgot-modal-link" onClick={sendResetOtp} disabled={forgotLoading}>
                  Resend OTP
                </button>
              </form>
            )}

            {forgotStep === "password" && (
              <form onSubmit={submitNewPassword}>
                <p>{forgotMessage}</p>
                <label htmlFor="forgot-new-password">New password</label>
                <input
                  id="forgot-new-password"
                  className="forgot-modal-input"
                  type="password"
                  value={forgotPassword}
                  onChange={(e) => setForgotPassword(e.target.value)}
                  minLength="6"
                  required
                />
                <label htmlFor="forgot-confirm-password">Confirm password</label>
                <input
                  id="forgot-confirm-password"
                  className="forgot-modal-input"
                  type="password"
                  value={forgotConfirm}
                  onChange={(e) => setForgotConfirm(e.target.value)}
                  minLength="6"
                  required
                />
                <button className="forgot-modal-submit" type="submit" disabled={forgotLoading}>
                  {forgotLoading ? "Saving..." : "Reset Password"}
                </button>
              </form>
            )}

            {forgotStep === "done" && (
              <div>
                <p className="forgot-success">{forgotMessage}</p>
                <button className="forgot-modal-submit" type="button" onClick={closeForgotPassword}>
                  Back to Login
                </button>
              </div>
            )}

            {forgotError && <p className="forgot-modal-error" role="alert">{forgotError}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default UserLogin;
