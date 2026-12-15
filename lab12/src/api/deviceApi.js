import axios from "axios";

const API_BASE_URL = `http://${window.location.hostname}:5000/api/devices`;

export const fetchDevices = async (filters = {}) => {
  const params = {};

  if (filters.search && filters.search.trim() !== "") {
    params.search = filters.search.trim();
  }
  if (filters.type && filters.type !== "ALL") {
    params.type = filters.type;
  }
  if (filters.voltage && filters.voltage !== "ALL") {
    params.voltage = filters.voltage;
  }
  if (filters.sort && filters.sort !== "default") {
    params.sort = filters.sort;
  }

  const response = await axios.get(API_BASE_URL, { params });
  return response.data;
};

export const fetchDeviceById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  return response.data;
};

export const fetchDevicesPage = async (limit, offset) => {
  const response = await axios.get(API_BASE_URL, {
    params: { limit, offset }
  });
  return {
    items: response.data,
    total: Number(response.headers["x-total-count"]) || 0
  };
};