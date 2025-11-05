require('dotenv').config()

// console.log("chai or code");

const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req, res) => {
//   res.json({ message: 'This is some data from the Twitter API.' });

res.send('This is the Twitter endpoint!');
});

app.get('/facebook', (req, res) => {
  res.send('This is the Facebook endpoint!');
});


app.get('/login', (req, res) => {
  res.send('This is the Login endpoint! <h1>Login Page</h1><form><input type="text" placeholder="Username"><input type="password" placeholder="Password"><button type="submit">Login</button></form>');
});

app.get('/youtube', (req, res) => {
  res.send('This is the YouTube endpoint!');
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
