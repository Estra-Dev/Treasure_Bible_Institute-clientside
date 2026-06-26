import { Navigate } from "react-router-dom";
import api from "../../api/axios";

export const registerStudent = async (token, data) => {
  try {
    const response = await api.post("/students/register", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(response);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getMyProfile = async (token) => {
  try {
    const response = await api.get("/students/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const updateProfile = async (profileData, token) => {
  const response = await api.put(`/students/profile`, profileData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
