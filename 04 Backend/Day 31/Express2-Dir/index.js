const express = require("express");
const app = express();

// console.dir(app);

let port = 8080; //3000

app.listen(port, () => {
  console.log(`app is listening on ${port}`);
});

//3. handeling requests
// app.use((req, res) => {
//   console.log("request recived");

//   // 4.Sending response

//   //   res.send("this is a basic response");
//   //   res.send({
//   //     fruit: "apple",
//   //     color: "red",
//   //   });

//   let code = "<h1>Fruits</h1> <ul><li>Apple</li><li>Banana</li></ul>";
//   res.send(code);
// });

//5 . Routing

app.get("/", (req, res) => {
  res.send("hello, im root");
});
// app.get("/search", (req, res) => {
//   res.send("you Contacted SEARCH path");
// });
app.get("/help", (req, res) => {
  res.send("you Contacted HELP path");
});
app.get("/contact", (req, res) => {
  res.send("you Contacted CONTACT path");
});

// app.get("/{*splat}", (req, res) => {
//   res.send("this path does not exist");
// });

app.post("/", (req, res) => {
  res.send("you send POST request to root path");
});

app.get("/:username/:id", (req, res) => {
  console.log(req.params);

  let { username, id } = req.params;

  res.send(
    `Hii, Future Wifeeeeeeee welcome to the page of ${username} and id is ${id}`,
  );
});

// 8. query strings
app.get("/search", (req, res) => {
  console.log(req.query);

  let { q } = req.query;
  if (!q) {
    res.send("<h1>Nothing Searched</h1>");
  }

  res.send(`<h1>Search result for query : ${q} </h1>`);
});
