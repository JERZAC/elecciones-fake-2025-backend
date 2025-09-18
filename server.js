const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { PythonShell } = require("python-shell");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const storage = multer.memoryStorage();
const upload = multer({ storage });

app.get("/", (req, res) => res.send("Backend OCR funcionando!"));

app.post("/api/ocr", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No se subió ningún archivo" });

  let options = {
    mode: "text",
    pythonPath: "python3",
    pythonOptions: ["-u"],
    scriptPath: "./ocr_scripts",
    args: [req.file.buffer.toString("base64")]
  };

  PythonShell.run("ocr_main.py", options, function (err, results) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ results });
  });
});

app.listen(PORT, () => console.log(`Servidor backend escuchando en http://localhost:${PORT}`));
