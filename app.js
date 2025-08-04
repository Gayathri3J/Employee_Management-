const express = require('express');
const app = express();
const path = require('path');
const employeeroute = require('./routes/employeeRoute');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use('/basic', employeeroute);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000/basic");
});
