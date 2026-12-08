const express = require("express");

const app = express();

// console.dir(app);

let port = 8080; // 3000
app.listen(port, () => {
  console.log(`app is listening on ${port}`);
});

// app.use((req, res) => {
//   // console.log(req);
//   console.log("request Received!!!");

// // 4. sending a response

//   // res.send("this is a basic response"); --> String

//   // res.send ( {
//   //   name : "Apple",
//   //   color : 'RED'
//   // })   --> Object

//   let code = "<h1> This is BUBUUUUUUU </h1> <h2> She is kind </h2>";

//   res.send(`${code} <h3>Fruits <ul><li>Apple</li> <li>Banana</li> </ul> </h3>` );  // --> HTMl Tags
// });

//5. Routing
app.get("/", (req, res) => {
  res.send("hello from root using nodemon");
});

// app.get("/search", (req, res) => {
//   res.send("you Contacted search path");
// });

// app.get("/contact", (req, res) => {
//   res.send("you Contacted contact path");
// });

// app.get("/{*splat}", (req, res) => {
//   res.send("Chutiya path nit tak");
// });

// post
// app.post("/", (req, res) => {
//   res.send("You bitch, post something that doesnt need anyone rn");
// });

//07. Path parameters

app.get("/:username/:id", (req, res) => {
  console.log(req.params)
  let { username, id } = req.params;
  res.send(`Welcome to the page of @${username} and this id is ${id}`);
});

