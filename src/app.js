const http = require("http");
const url = require("url");
const fs = require("fs");

const app = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  if (pathname === "/calc") {
    const { operation, a, b } = query;
    const numA = Number(a);
    const numB = Number(b);

    let result;
    switch (operation) {
      case "add":
        result = numA + numB;
        break;
      case "sub":
        result = numA - numB;
        break;
      case "mul":
        result = numA * numB;
        break;
      case "div":
        result = numA / numB;
        break;
      default:
        res.statusCode = 400;
        res.end("Operation unknown");
        return;
    }

    res.statusCode = 200;
    res.end(String(result));
    return;
  }

  if (pathname === "/fs") {
    const { operation, filename, text } = query;

    if (operation === "create") {
      fs.writeFile(filename, text || "", (err) => {
        if (err) {
          res.statusCode = 400;
          res.end("File not found");
          return;
        }
        res.statusCode = 201;
        res.end(`${filename} was created`);
      });
      return;
    }

    if (operation === "read") {
      fs.readFile(filename, "utf-8", (err, data) => {
        if (err) {
          res.statusCode = 400;
          res.end("File not found");
          return;
        }
        res.statusCode = 201;
        res.end(data);
      });
      return;
    }

    res.statusCode = 400;
    res.end("Operation unknown");
    return;
  }

  res.statusCode = 400;
  res.end("Operation unknown");
});

module.exports = app;
