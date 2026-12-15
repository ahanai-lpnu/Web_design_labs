import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { clearCart } from "../redux/actions";
import { useAuth } from "../context/AuthContext";
import PrimaryButton from "../components/PrimaryButton";
import FormErrorMessage, { FieldError } from "../components/FormErrorMessage";
import "./CheckoutPage.css";

const NAME_REGEX = /^[A-Za-zА-Яа-яІіЇїЄєҐґ'-]+$/;
const PHONE_REGEX = /^(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{2,4})?[\s.-]?\d{3}[\s.-]?\d{2,4}(?:[\s.-]?\d{2})?$/;
const ADDRESS_REGEX = /^[A-Za-zА-Яа-яІіЇїЄєҐґ0-9\s,.\-\/#]+$/;

const checkoutSchema = Yup.object({
  firstName: Yup.string()
    .trim()
    .min(2, "First name must be at least 2 characters long")
    .max(30, "First name cannot exceed 30 characters")
    .matches(NAME_REGEX, "First name must contain only letters (no digits or special characters)")
    .required("First name is a required field"),

  lastName: Yup.string()
    .trim()
    .min(2, "Last name must be at least 2 characters long")
    .max(30, "Last name cannot exceed 30 characters")
    .matches(NAME_REGEX, "Last name must contain only letters (no digits or special characters)")
    .required("Last name is a required field"),

  email: Yup.string()
    .trim()
    .email("Email address format is invalid (e.g. name@example.com)")
    .max(60, "Email cannot exceed 60 characters")
    .required("Email is a required field"),

  phone: Yup.string()
    .trim()
    .matches(
      PHONE_REGEX,
      "Phone number must contain 10 to 13 digits and may start with +"
    )
    .required("Phone number is a required field"),

  postalCode: Yup.string()
    .trim()
    .matches(/^\d{5}$/, "Postal code must be a 5-digit number (10000–99999)")
    .required("Postal code is a required field"),

  address: Yup.string()
    .trim()
    .min(5, "Shipping address must be at least 5 characters long")
    .max(100, "Shipping address cannot exceed 100 characters")
    .matches(ADDRESS_REGEX, "Address contains forbidden special characters")
    .required("Shipping address is a required field"),
});

const CheckoutPage = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userEmail } = useAuth();

  const totalAmount = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <main className="container-center checkout-empty">
        <h2 className="checkout-title">Checkout</h2>
        <p className="checkout-empty-text">
          Your cart is empty. Add devices before proceeding to checkout.
        </p>
        <PrimaryButton
          className="btn-primary"
          onClick={() => navigate("/catalog")}
        >
          Back to Catalog
        </PrimaryButton>
      </main>
    );
  }

  return (
    <main className="checkout-main">
      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-layout">
        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: userEmail || "",
            phone: "",
            postalCode: "",
            address: "",
          }}
          validationSchema={checkoutSchema}
          onSubmit={(values) => {
            const orderData = {
              orderId: `IOT-${Date.now().toString().slice(-6)}`,
              customer: {
                ...values,
                postalCode: Number(values.postalCode),
              },
              items,
              totalAmount,
            };

            dispatch(clearCart());
            navigate("/success", { state: { order: orderData } });
          }}
        >
          {({ errors, touched, submitCount }) => (
            <Form className="checkout-form" noValidate>
              <FormErrorMessage
                errors={errors}
                touched={touched}
                submitCount={submitCount}
              />

              <div className="checkout-row">
                <div className="control-group">
                  <label htmlFor="firstName">First Name *</label>
                  <Field
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="Artem"
                    className={`form-control-select ${
                      touched.firstName && errors.firstName ? "input-invalid" : ""
                    }`}
                  />
                  <FieldError error={errors.firstName} touched={touched.firstName} />
                </div>

                <div className="control-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <Field
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Hanai"
                    className={`form-control-select ${
                      touched.lastName && errors.lastName ? "input-invalid" : ""
                    }`}
                  />
                  <FieldError error={errors.lastName} touched={touched.lastName} />
                </div>
              </div>

              <div className="checkout-row">
                <div className="control-group">
                  <label htmlFor="email">Email *</label>
                  <Field
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    className={`form-control-select ${
                      touched.email && errors.email ? "input-invalid" : ""
                    }`}
                  />
                  <FieldError error={errors.email} touched={touched.email} />
                </div>

                <div className="control-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <Field
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+380991234567"
                    className={`form-control-select ${
                      touched.phone && errors.phone ? "input-invalid" : ""
                    }`}
                  />
                  <FieldError error={errors.phone} touched={touched.phone} />
                </div>
              </div>

              <div className="checkout-row">
                <div className="control-group">
                  <label htmlFor="postalCode">Postal Code *</label>
                  <Field
                    id="postalCode"
                    name="postalCode"
                    type="text"
                    placeholder="79000"
                    className={`form-control-select ${
                      touched.postalCode && errors.postalCode ? "input-invalid" : ""
                    }`}
                  />
                  <FieldError error={errors.postalCode} touched={touched.postalCode} />
                </div>

                <div className="control-group">
                  <label htmlFor="address">Shipping Address *</label>
                  <Field
                    id="address"
                    name="address"
                    type="text"
                    placeholder="Lviv, Stepana Bandery St, 12"
                    className={`form-control-select ${
                      touched.address && errors.address ? "input-invalid" : ""
                    }`}
                  />
                  <FieldError error={errors.address} touched={touched.address} />
                </div>
              </div>

              <div className="checkout-actions">
                <PrimaryButton
                  className="btn-clear"
                  onClick={() => navigate("/cart")}
                >
                  Go Back
                </PrimaryButton>
                <PrimaryButton type="submit" className="btn-primary">
                  Continue
                </PrimaryButton>
              </div>
            </Form>
          )}
        </Formik>

        <aside className="checkout-summary">
          <h3>Order Summary</h3>
          <ul className="checkout-summary-list">
            {items.map((item) => (
              <li key={item.cartKey} className="checkout-summary-item">
                <span>
                  {item.title} ({item.packageType}) × {item.quantity}
                </span>
                <span>${(Number(item.price) * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="checkout-summary-total">
            <span>Total:</span>
            <span className="card-price">${totalAmount.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default CheckoutPage;