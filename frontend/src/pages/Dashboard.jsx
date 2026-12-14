
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
import ServerTable from "../components/ServerTable";
import api from "../services/api";

function Dashboard() {
  const [servers, setServers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchServers = async () => {
    try {
      const response = await api.get("/tasks");
      setServers(response.data);
      setError("");
    } catch (err) {
      setError("Gagal mengambil data dari backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin ingin menghapus data ini?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${id}`);
      fetchServers();
    } catch (err) {
      alert("Gagal menghapus data.");
      console.error(err);
    }
  };

  const total = servers.length;

  const running = servers.filter(
    (server) => server.completed === false
  ).length;

  const stopped = servers.filter(
    (server) => server.completed === true
  ).length;

  return (
    <MainLayout>
      <div className="container-fluid">
        <h2 className="mb-4">Dashboard Monitoring</h2>

        <div className="row">
          <DashboardCard
            title="Total Server"
            value={total}
            color="primary"
          />

          <DashboardCard
            title="Running"
            value={running}
            color="success"
          />

          <DashboardCard
            title="Stopped"
            value={stopped}
            color="danger"
          />

          <DashboardCard
            title="Maintenance"
            value="0"
            color="warning"
          />
        </div>

        <div className="d-flex justify-content-between align-items-center mt-4">
          <h4>Data Server</h4>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/servers/add")}
          >
            + Tambah Data
          </button>
        </div>

        {loading && <p>Memuat data...</p>}

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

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

export default Dashboard;
