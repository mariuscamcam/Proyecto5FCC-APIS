var express = require('express');
var cors = require('cors');
var multer = require('multer');
require('dotenv').config();

var app = express();

// Enable CORS
app.use(cors());

// Public folder
app.use('/public', express.static(process.cwd() + '/public'));

// Home page
app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Multer setup for file upload
const upload = multer({ dest: 'uploads/' });

// ------------------------------------------------------
// FILE METADATA MICROSERVICE
// ------------------------------------------------------
app.post('/api/fileanalyse', upload.single('upfile'), function (req, res) {

  // If no file was sent
  if (!req.file) {
    return res.json({ error: 'No file uploaded' });
  }

  // Return file metadata
  res.json({
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size
  });
});

// ------------------------------------------------------
// SERVER
// ------------------------------------------------------
const port = process.env.PORT || 5000;
app.listen(port, '0.0.0.0', function () {
  console.log('Your app is listening on port ' + port);
});
