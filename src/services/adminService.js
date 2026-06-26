import api from "../../api/axios";

export const getStudents = async (token, search = "") => {
  try {
    const response = await api.get(`/admin/students?search=${search}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const markPaid = async (id, token) => {
  const response = await api.put(
    `/admin/students/${id}/pay`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};

export const approveStudent = async (id, token) => {
  try {
    const response = await api.put(
      `/admin/students/${id}/approve`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getStudentById = async (id, token) => {
  const response = await api.get(`/admin/students/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const getStat = async (token) => {
  const response = await api.get("/admin/stats", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const updateStudents = async (id, studentData, token) => {
  const response = await api.put(`/admin/students/${id}`, studentData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const deleteStudent = async (id, token) => {
  const response = await api.delete(`/admin/students/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
