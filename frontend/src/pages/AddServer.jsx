
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ServerForm from "../components/ServerForm";
import api from "../services/api";

function AddServer() {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await api.post("/tasks", {
  title: formData.title,
  description: formData.description,
  completed: formData.completed,
});

      alert("Data berhasil ditambahkan!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Gagal menambahkan data. Periksa koneksi backend.");
    }
  };

  return (
    <MainLayout>
      <h2 className="mb-4">Tambah Data Task</h2>

      <ServerForm
        onSubmit={handleSubmit}
        onCancel={() => navigate("/")}
      />
    </MainLayout>
  );
}

export default AddServer;
