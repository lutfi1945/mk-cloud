const prisma = require("../prisma");

// ==========================================
// GET SEMUA TASK
// ==========================================
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany();

    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

// ==========================================
// GET TASK BERDASARKAN ID
// ==========================================
exports.getTaskById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "ID task tidak valid"
      });
    }

    const task = await prisma.task.findUnique({
      where: { id }
    });

    if (!task) {
      return res.status(404).json({
        message: "Task tidak ditemukan"
      });
    }

    res.json(task);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

// ==========================================
// POST TASK BARU
// ==========================================
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Title wajib diisi"
      });
    }

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description || null
      }
    });

    res.status(201).json(task);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

// ==========================================
// UPDATE TASK
// ==========================================
exports.updateTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "ID task tidak valid"
      });
    }

    const { title, description, completed } = req.body;

    const task = await prisma.task.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(completed !== undefined && { completed })
      }
    });

    res.json(task);

  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Task tidak ditemukan"
      });
    }

    res.status(500).json({
      error: error.message
    });
  }
};

// ==========================================
// DELETE TASK
// ==========================================
exports.deleteTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "ID task tidak valid"
      });
    }

    await prisma.task.delete({
      where: { id }
    });

    res.json({
      message: "Task berhasil dihapus"
    });

  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Task tidak ditemukan"
      });
    }

    res.status(500).json({
      error: error.message
    });
  }
};
