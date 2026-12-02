import { useState } from "react";
import AuthLayout from "../components/AuthLayout.jsx";
import PasswordField from "../components/PasswordField.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useNavigate } from "react-router-dom";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Register({ onSwitchToLogin }) {
  const navigate=useNavigate()
  const { handleRegister, error, clearError } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      errors.name = "Name is required.";
    }

    if (!trimmedEmail) {
      errors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!password) {
      errors.password = "Password is required.";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await handleRegister({
        name: name.trim(),
        email: email.trim(),
        password,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start organizing your team knowledge in seconds."
      footerPrompt="Already have an account?"
      footerActionLabel="Sign in"
    onFooterAction={() => {
  clearError();
  navigate("/login");
}}
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby="auth-heading"
        className="flex flex-col gap-3"
      >
        {error && (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-2 text-[13px] text-[#FCA5A5]"
          >
            {error}
          </div>
        )}

        {/* Name */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="register-name"
            className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]"
          >
            Name
          </label>
          <input
            id="register-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) {
                setFieldErrors((prev) => ({ ...prev, name: "" }));
              }
              if (error) clearError();
            }}
            autoComplete="name"
            placeholder="Alex Morgan"
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "register-name-error" : undefined}
            className="kh-auth-input w-full px-3.5 py-2"
          />
          {fieldErrors.name && (
            <p id="register-name-error" className="text-[12px] text-[#F87171]">
              {fieldErrors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="register-email"
            className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]"
          >
            Email
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: "" }));
              }
              if (error) clearError();
            }}
            autoComplete="email"
            spellCheck="false"
            autoCapitalize="none"
            placeholder="you@example.com"
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "register-email-error" : undefined}
            className="kh-auth-input w-full px-3.5 py-2"
          />
          {fieldErrors.email && (
            <p id="register-email-error" className="text-[12px] text-[#F87171]">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <PasswordField
          id="register-password"
          name="password"
          label="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: "" }));
            }
            if (error) clearError();
          }}
          autoComplete="new-password"
          error={fieldErrors.password}
          disabled={isSubmitting}
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="kh-btn-primary mt-1 w-full px-4 py-2.5 text-[14px] flex items-center justify-center gap-2 cursor-pointer"
        >
          {isSubmitting && (
            <span
              aria-hidden="true"
              className="w-4 h-4 border-2 border-[#111111]/30 border-t-[#111111] rounded-full animate-spin"
            />
          )}
          <span>{isSubmitting ? "Creating Account..." : "Create Account"}</span>
        </button>
      </form>
    </AuthLayout>
  );
}

export default Register;
