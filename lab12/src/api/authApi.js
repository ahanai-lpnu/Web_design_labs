import axios from "axios";

const AUTH_BASE_URL = `http://${window.location.hostname}:5000`;

const mockDelay = (payload, ms = 300) =>
  new Promise((resolve) => setTimeout(() => resolve(payload), ms));

export const loginUser = async ({ email, password }) => {
  try {
    const response = await axios.post(
      `${AUTH_BASE_URL}/login`,
      { email, password },
      { timeout: 1500 }
    );
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data?.message || "Login failed");
    }
    return mockDelay({
      success: true,
      message: "Login successful (mocked)",
      user: { email: email.trim() },
    });
  }
};

export const registerUser = async ({ username, email, password }) => {
  try {
    const response = await axios.post(
      `${AUTH_BASE_URL}/register`,
      { username, email, password },
      { timeout: 1500 }
    );
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data?.message || "Registration failed");
    }
    return mockDelay({
      success: true,
      message: "Registration successful (mocked)",
      user: { username: username.trim(), email: email.trim() },
    });
  }
};
