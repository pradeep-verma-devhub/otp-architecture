const express = require('express');
const app = express();
const userroutes = require("./routes/user.routes")

app.get('/', userroutes);

module.exports = app;