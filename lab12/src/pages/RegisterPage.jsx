import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { registerUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import PrimaryButton from "../components/PrimaryButton";
import FormErrorMessage, { FieldError } from "../components/FormErrorMessage";
import "./AuthPages.css";

const USERNAME_REGEX = /^[A-Za-z0-9_.-]+$/;

const registerSchema = Yup.object({
  username: Yup.string()
    .trim()
    .min(3, "Username must be at least 3 characters long")
    .max(30, "Username cannot exceed 30 characters")
    .matches(
      USERNAME_REGEX,
      "Username may contain only letters, digits, dots, hyphens, and underscores"
    )
    .required("Username is a required field"),

  email: Yup.string()
    .trim()
    .email("Email address format is invalid (e.g. name@example.com)")
    .max(60, "Email cannot exceed 60 characters")
    .required("Email is a required field"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters long")
    .max(64, "Password cannot exceed 64 characters")
    .required("Password is a required field"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please retype your password"),
});

const RegisterPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");

  return (
    <main className="auth-main">
      <section className="auth-card">
        <h2 className="auth-title">Register the new account</h2>
        <p className="auth-subtitle">
          Create an account to browse IoT hardware and place orders.
        </p>

        {apiError && (
          <div className="auth-api-error" role="alert">
            {apiError}
          </div>
        )}

        <Formik
          initialValues={{
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={registerSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setApiError("");
            try {
              const response = await registerUser({
                username: values.username.trim(),
                email: values.email.trim(),
                password: values.password,
              });
              login(response.user?.email || values.email.trim());
              navigate("/", { replace: true });
            } catch (err) {
              setApiError(
                err.message || "Unable to register account. Please try again."
              );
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
                <label htmlFor="username">Username *</label>
                <Field
                  id="username"
                  name="username"
                  type="text"
                  placeholder="artem_iot"
                  autoComplete="username"
                  className={`form-control-select ${
                    touched.username && errors.username ? "input-invalid" : ""
                  }`}
                />
                <FieldError error={errors.username} touched={touched.username} />
              </div>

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
                  placeholder="Minimum 6 characters"
                  autoComplete="new-password"
                  className={`form-control-select ${
                    touched.password && errors.password ? "input-invalid" : ""
                  }`}
                />
                <FieldError error={errors.password} touched={touched.password} />
              </div>

              <div className="control-group">
                <label htmlFor="confirmPassword">Retype Password *</label>
                <Field
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  className={`form-control-select ${
                    touched.confirmPassword && errors.confirmPassword
                      ? "input-invalid"
                      : ""
                  }`}
                />
                <FieldError
                  error={errors.confirmPassword}
                  touched={touched.confirmPassword}
                />
              </div>

              <div className="auth-submit-wrap">
                <PrimaryButton
                  type="submit"
                  className="btn-primary auth-submit-btn"
                >
                  {isSubmitting ? "Creating account..." : "Sign Me Up"}
                </PrimaryButton>
              </div>
            </Form>
          )}
        </Formik>

        <div className="auth-switch">
          <span>Already a member?</span>
          <Link to="/login" className="auth-switch-link">
            Sign in
          </Link>
        </div>
      </section>
    </main>
  );
};

export default RegisterPage;
