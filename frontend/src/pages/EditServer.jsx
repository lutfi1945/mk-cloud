
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ServerForm from "../components/ServerForm";
import api from "../services/api";

function EditServer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await api.get(`/tasks/${id}`);
        setInitialData(response.data);
      } catch (error) {
        console.error(error);
        alert("Gagal mengambil data task.");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    try {
      await api.put(`/tasks/${id}`, {
  title: formData.title,
  description: formData.description,
  completed: formData.completed,
});

      alert("Data berhasil diperbarui!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Gagal memperbarui data.");
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <p>Memuat data...</p>
      </MainLayout>
    );
  }

  if (!initialData) {
    return null;
  }

  return (
    <MainLayout>
      <h2 className="mb-4">Edit Data Task</h2>

      <ServerForm
        initialData={initialData}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/")}
      />
    </MainLayout>
  );
}

export default EditServer;
