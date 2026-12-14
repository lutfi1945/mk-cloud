
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ServerTable from "../components/ServerTable";
import api from "../services/api";

function Servers() {
  const [servers, setServers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchServers = async () => {
      try {
        const response = await api.get("/tasks");
        setServers(response.data);
      } catch (err) {
        console.error(err);
        setError("Gagal mengambil data dari backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchServers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus data ini?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      setServers((prev) => prev.filter((server) => server.id !== id));
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus data.");
    }
  };

  return (
    <MainLayout>
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Data Server</h2>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/servers/add")}
          >
            + Tambah Data
          </button>
        </div>

        {loading && <p>Memuat data...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <ServerTable
            servers={servers}
            onEdit={(id) => navigate(`/servers/edit/${id}`)}
            onDelete={handleDelete}
          />
        )}
      </div>
    </MainLayout>
  );
}

export default Servers;
