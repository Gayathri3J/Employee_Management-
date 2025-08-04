const express = require('express');
const router = express.Router();

let employees = [
  { id: 1, name: "Alice", designation: "Manager", location: "Delhi", salary: 50000, image:'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg' },
  { id: 2, name: "Bob", designation: "Developer", location: "Mumbai", salary: 40000,image:'https://thumbs.dreamstime.com/b/young-indian-man-happy-outdoors-looking-camera-39595562.jpg' },
  { id: 3, name: "Nandana", designation: "Developer", location: "Bangalore", salary: 45000,image:'https://media.licdn.com/dms/image/v2/D5603AQEAGyJBsmfDgQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1718244604245?e=1756944000&v=beta&t=OdYbVe5c7v_E17RUThcx_JkSGGLyV_XMAs_LXSnTvgQ' },
  { id: 4, name: "Liya Tony", designation: "HR", location: "Chennai", salary: 55000,image:'https://media.licdn.com/dms/image/v2/D5603AQEFZWM6uw0p_w/profile-displayphoto-shrink_800_800/B56ZTLcNV.HEAc-/0/1738579958959?e=1756944000&v=beta&t=fvulEfygcre8GGbymVU-L1zjw4FytlnDERL3qhqftCg' },
  { id: 5, name: "Gayathri J", designation: "Developer", location: "Pune", salary: 62000,image:'https://media.licdn.com/dms/image/v2/D5603AQHLyBPwbGV77Q/profile-displayphoto-shrink_800_800/B56ZTHJGzQHwBI-/0/1738507843146?e=1756944000&v=beta&t=kuxUAHG9e6owz-Re5hpgOOomoOurZgDL5tPcEp43lYM' },
];

const nav = [
  { name: "Home", link: "/basic/" },
  { name: "Add Employee", link: "/basic/add" }
];

const imageIcon = "https://static.vecteezy.com/system/resources/thumbnails/008/442/036/small_2x/an-inclusive-workplace-employees-protection-filled-outline-icon-illustration-color-editable-eps-10-free-vector.jpg";

// Home
router.get('/', (req, res) => {
  res.render('home', { employees, nav, imageIcon });
});

// Add
router.get('/add', (req, res) => {
  res.render('add', { nav, imageIcon });
});

router.post('/add', (req, res) => {
  const newId = employees.length ? employees[employees.length - 1].id + 1 : 1;
  const { name, designation, location, salary } = req.body;
  employees.push({ id: newId, name, designation, location, salary,image: req.body.image });
  res.redirect('/basic/');
});

// Edit
router.get('/edit/:id', (req, res) => {
  const employee = employees.find(e => e.id == req.params.id);
  res.render('edit', { employee, nav, imageIcon });
});

router.post('/edit/:id', (req, res) => {
  const index = employees.findIndex(e => e.id == req.params.id);
  if (index !== -1) {
    const { name, designation, location, salary } = req.body;
    employees[index] = { id: Number(req.params.id), name, designation, location, salary,image: req.body.image };
  }
  res.redirect('/basic/');
});

// Delete
router.get('/delete/:id', (req, res) => {
  employees = employees.filter(e => e.id != req.params.id);
  res.redirect('/basic/');
});

module.exports = router;
