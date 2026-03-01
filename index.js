// index.js
// where your node app starts

// init project
require('dotenv').config();
var express = require('express');
const fs = require("fs");
const https = require("https");
const path = require("path");
var cors = require("cors");
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

app.get('/api/whoami', function (req, res) {

  const ip = req.ip;
  const preferredLanguage = req.headers['accept-language'];
  const software = req.headers['user-agent'];

  res.json({ipaddress: ip, language: preferredLanguage, software: software})
});

const options = {
  key: fs.readFileSync(path.join(__dirname, "ssl", "key.pem")),
  cert: fs.readFileSync(path.join(__dirname, "ssl", "cert.pem")),
};

const PORT = 3443;

https.createServer(options, app).listen(PORT, () => {
  console.log(`Node HTTPS server listening on port ${PORT}...`);
});

