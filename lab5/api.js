const BASE_URL = "http://localhost:5050/api";
const RESOURCE_URL = `${BASE_URL}/devices`;

const baseRequest = async ({ urlPath = "", method = "GET", body = null }) => {
  try {
    const reqParams = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (body) {
      reqParams.body = JSON.stringify(body);
    }

    return await fetch(`${RESOURCE_URL}${urlPath}`, reqParams);
  } catch (error) {
    console.error("HTTP ERROR: ", error);
  }
};

export const getAllDevices = async (search = "") => {
  const urlPath = search ? `?search=${encodeURIComponent(search)}` : "";
  const rawResponse = await baseRequest({ urlPath, method: "GET" });
  return await rawResponse.json();
};

export const postDevice = (body) => baseRequest({ method: "POST", body });

export const updateDevice = (id, body) =>
  baseRequest({ urlPath: `/${id}`, method: "PATCH", body });

export const deleteDevice = (id) =>
  baseRequest({ urlPath: `/${id}`, method: "DELETE" });

