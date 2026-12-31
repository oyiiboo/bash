const http = require("http");
const fs = require("fs");
const path = require("path");

// Only these files are public
const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/song.mp3": ["song.mp3", "audio/mpeg"],
};
for (let i = 1; i <= 6; i++) files[`/photo${i}.jpg`] = [`photo${i}.jpg`, "image/jpeg"];

http.createServer((req, res) => {
  const entry = files[req.url.split("?")[0]];
  if (!entry) { res.writeHead(404); return res.end("Not found"); }
  fs.readFile(path.join(__dirname, entry[0]), (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": entry[1] });
    res.end(data);
  });
}).listen(process.env.PORT || 3000, "0.0.0.0");
