const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, "db/images.json");
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
app.use("/uploads", express.static(uploadDir));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

const readDb = () => JSON.parse(fs.readFileSync(dbPath, "utf8"));
const writeDb = (data) =>
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

const removeFile = (img) => {
  if (!img || !img.startsWith("/uploads")) return;
  const filePath = path.join(uploadDir, path.basename(img));
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
};

app.get("/photos", (req, res) => {
  res.json(readDb());
});

app.post("/photos", upload.single("image"), (req, res) => {
  const images = readDb();
  const newImage = {
    id: String(Date.now()),
    order: images.length + 1,
    img: `/uploads/${req.file.filename}`,
    title: req.body.title || req.file.originalname,
    description: req.body.description || "Uploaded Image",
    author: req.body.author || "@you",
  };

  images.push(newImage);
  writeDb(images);
  res.json(newImage);
});

app.patch("/photos/:id", upload.single("image"), (req, res) => {
  const images = readDb();
  const index = images.findIndex((i) => String(i.id) === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Not found" });

  const current = images[index];
  const updated = { ...current, ...req.body };

  if (req.file) {
    removeFile(current.img);
    updated.img = `/uploads/${req.file.filename}`;
  }

  images[index] = updated;
  writeDb(images);
  res.json(updated);
});

app.delete("/photos/:id", (req, res) => {
  const images = readDb();
  const target = images.find((i) => String(i.id) === req.params.id);
  if (!target) return res.status(404).json({ message: "Not found" });

  removeFile(target.img);
  writeDb(images.filter((i) => String(i.id) !== req.params.id));
  res.json({ message: "Deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
