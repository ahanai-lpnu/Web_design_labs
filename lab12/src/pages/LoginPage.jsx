import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import PrimaryButton from "../components/PrimaryButton";
import FormErrorMessage, { FieldError } from "../components/FormErrorMessage";
import "./AuthPages.css";

const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Email address format is invalid (e.g. name@example.com)")
    .max(60, "Email cannot exceed 60 characters")
    .required("Email is a required field"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters long")
    .max(64, "Password cannot exceed 64 characters")
    .required("Password is a required field"),
});

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [apiError, setApiError] = useState("");

  const redirectTo = location.state?.from?.pathname || "/";

  return (
    <main className="auth-main">
      <section className="auth-card">
        <h2 className="auth-title">Submit the form to sign in</h2>
        <p className="auth-subtitle">
          Sign in to access the IoT Hardware Store catalog and cart.
        </p>

        {apiError && (
          <div className="auth-api-error" role="alert">
            {apiError}
          </div>
        )}

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={loginSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setApiError("");
            try {
              const response = await loginUser({
                email: values.email.trim(),
                password: values.password,
              });
              login(response.user?.email || values.email.trim());
              navigate(redirectTo, { replace: true });
            } catch (err) {
              setApiError(err.message || "Unable to sign in. Please try again.");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ errors, touched, submitCount, isSubmitting }) => (
            <Form className="auth-form" noValidate>
              <FormErrorMessage
                errors={errors}
                touched={touched}
                submitCount={submitCount}
              />

              <div className="control-group">
                <label htmlFor="email">Email *</label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  className={`form-control-select ${
                    touched.email && errors.email ? "input-invalid" : ""
                  }`}
                />
                <FieldError error={errors.email} touched={touched.email} />
              </div>

              <div className="control-group">
                <label htmlFor="password">Password *</label>
                <Field
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className={`form-control-select ${
                    touched.password && errors.password ? "input-invalid" : ""
                  }`}
                />
                <FieldError error={errors.password} touched={touched.password} />
              </div>

              <div className="auth-submit-wrap">
                <PrimaryButton
                  type="submit"
                  className="btn-primary auth-submit-btn"
                >
                  {isSubmitting ? "Signing in..." : "Login Me"}
                </PrimaryButton>
              </div>
            </Form>
          )}
        </Formik>

        <div className="auth-switch">
          <span>Not a member?</span>
          <Link to="/register" className="auth-switch-link">
            Sign up
          </Link>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
