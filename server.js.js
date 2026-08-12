const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080; // Red Hat Sandbox uses port 8080 by default

app.use(express.static(path.join(__dirname, 'public')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`SecureOps server running on port ${PORT}`);
});