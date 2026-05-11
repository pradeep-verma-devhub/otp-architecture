require("dotenv").config();

const connection = require("./src/config/db")
const app = require('./src/app');
const PORT = process.env.PORT || 3000;

connection;
app.listen(PORT, () => {
    console.log(`Server is running on port https://localhost:${PORT}`);
});