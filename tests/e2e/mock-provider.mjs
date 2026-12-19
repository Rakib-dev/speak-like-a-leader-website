// Local stand-in for Resend and MailerLite used only by the tests.
// It records each request; GET /_log returns them, DELETE /_log clears them.
// A request whose body contains "simulate-failure" gets an error, to test the failure message.
import http from "node:http";

const port = Number(process.argv[2] ?? 3201);
let log = [];

http
  .createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      if (req.url === "/_log") {
        if (req.method === "DELETE") log = [];
        res.writeHead(200, { "content-type": "application/json" });
        return res.end(JSON.stringify(log));
      }
      const entry = { path: req.url, auth: req.headers.authorization, body: JSON.parse(body || "{}") };
      log.push(entry);
      if (body.includes("simulate-failure")) {
        res.writeHead(500);
        return res.end('{"message":"simulated failure"}');
      }
      res.writeHead(200, { "content-type": "application/json" });
      res.end('{"id":"test"}');
    });
  })
  .listen(port);
