
function ServerTable({ servers, onEdit, onDelete }) {
  return (
    <div className="card shadow mt-4">
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">Daftar Data Task</h5>
      </div>

      <div className="card-body table-responsive">
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Judul</th>
              <th>Deskripsi</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {servers.map((server) => (
              <tr key={server.id}>
                <td>{server.id}</td>
                <td>{server.title}</td>
                <td>{server.description || "-"}</td>
                <td>
                  <span
                    className={`badge ${
                      server.completed
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {server.completed ? "Selesai" : "Belum Selesai"}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => onEdit(server.id)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(server.id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}

            {servers.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center">
                  Belum ada data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ServerTable;
