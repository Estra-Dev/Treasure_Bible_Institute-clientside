import api from "../../api/axios";

export const syncedUser = async (token, user) => {
  const response = await api.post("/user/sync", user, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const getCurrentUser = async (token) => {
  const response = await api.get(`/user/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
