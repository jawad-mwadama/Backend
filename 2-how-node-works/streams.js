const fs = require("fs");
const server = require("http").createServer();

server.on("request", (req, res) => {
  // Solution 1
  //   fs.readFile("test-file.txt", (err, data) => {
  //     // if file does not exist log error
  //     if (err) console.log("err");
  //     res.end(data);
  //   });
  // Solution 2: Streams
  const readable = fs.createReadStream("test-file.txt");
  readable.on("data", (chunk) => {
    res.write(chunk);
  });
  //   when stream is finished
  readable.on("end", () => {
    res.end();
  });
});

server.listen("8000", "127.0.0.1", () => {
  console.log("Listening....");
});
