
import { useState, useEffect } from "react";

function ServerForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    completed: false,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        description: initialData.description || "",
        completed: initialData.completed ?? false,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="card shadow">
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">
          {initialData ? "Edit Data Task" : "Tambah Data Task"}
        </h5>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Judul Task</label>
            <input
              type="text"
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Deskripsi</label>
            <textarea
              name="description"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-check mb-3">
            <input
              type="checkbox"
              name="completed"
              className="form-check-input"
              id="completed"
              checked={formData.completed}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="completed">
              Task sudah selesai
            </label>
          </div>

          <button type="submit" className="btn btn-primary me-2">
            Simpan
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Batal
          </button>
        </form>
      </div>
    </div>
  );
}

export default ServerForm;
