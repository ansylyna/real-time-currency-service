require("dotenv").config();
const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();
app.use(cors());
app.use("/api", routes);

const PORT = 5000;
app.get("/test", (req, res) => {
  res.send("Backend OK");
});
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));


