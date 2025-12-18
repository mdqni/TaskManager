const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

const DATA_PATH = path.join(__dirname, "data.json");


function readData() {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}


app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/hello", (req, res) => {
  res.json({ message: "Hello from server!" });
});

app.get("/time", (req, res) => {
  res.json({ time: new Date().toISOString() });
});

app.get("/status", (req, res) => {
  res.status(200).json({ status: "OK" });
});

app.get("/tasks", (req, res) => {
  const data = readData();
  res.json(data.objects);
});

app.post("/tasks", (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const data = readData();

  const newObject = {
    id: Date.now(),
    title,
    description: description || "",
  };

  data.objects.push(newObject);
  writeData(data);

  res.status(201).json(newObject);
});

app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, description } = req.body;

  const data = readData();
  const object = data.objects.find(o => o.id === id);

  if (!object) {
    return res.status(404).json({ error: "Object not found" });
  }

  if (title) {
    object.title = title;
  }
  if (description){
    object.description = description;
  }

  writeData(data);
  res.json(object);
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const data = readData();
  const index = data.objects.findIndex(o => o.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Object not found" });
  }

  data.objects.splice(index, 1);
  writeData(data);

  res.json({ success: true });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
