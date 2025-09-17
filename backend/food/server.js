const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const connectDb = require("./config/dbConnections");
const dotenv = require("dotenv").config();
const uploadRoute = require("./routes/upload.js");
const cors = require("cors");
const app = express();   // 👈 initialize app first
const port = 5000;

connectDb();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // for form data
app.use(cors({
    origin: 'http://localhost:3000', 
}));
// Routes
app.use("/api", uploadRoute);
app.use("/api/donations", require("./routes/registeration"));
app.use("/api/users", require("./routes/user"));
// Middleware
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
