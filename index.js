const express = require("express");
const app = express();
const port = 8000;
const users = require("./MOCK_DATA.json");
const fs = require("fs");
const { json } = require("stream/consumers");

app.use(express.urlencoded({ extended: false }));
app.get("/api/users", (req, res) => {
  return res.send(users);
});

app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.send(user);
  })
  .patch((req, res) => {
    const id = Number(req.params.id);
    const body = req.body;
    const user = users.find((user) => user.id === id);
    Object.assign(user, body);
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
      if (err) {
        return res.status(500).json({ status: "user updated failed" });
      }
      return res
        .status(200)
        .json({ status: "user data updated successfully...", user });
    });
  })
  .delete((req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex((u) => u.id === id);
    if (index == -1) {
      res.status(404).json({ status: "user not found" });
    }
    users.splice(index, 1);
    for (let i = 0; i < users.length; i++) {
      users[i].id = i + 1;
    }
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
      if (err) {
        res.status(500).json({ status: "error while deleting user" });
      }
      return res.status(200).json({ status: "user deleted successfully" });
    });
  });

app.post("/api/users", (req, res) => {
  const body = req.body;
  console.log("body Data", body);
  users.push({ id: users.length + 1, ...body });
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    return res.status(201).json({ status: "success", id: users.length });
  });
});
app.listen(port, () => {
  console.log(`server running on the port ${port}`);
});

// use http for creating server

// const myServer = http.createServer((req, res) => {
//     const log = `${Date.now()}: ${req.url}- request received\n`
//     const mypath = url.parse(req.url, true);
//     console.log("pattName",mypath);
//     fs.appendFile('data.txt',log, (error, data)=>{
//         switch(mypath.pathname){
//             case '/':
//                 res.end("hello from server");
//             break;
//             case '/about':
//                 const userName = mypath.query.myname;
//                 res.end(`hello ${userName}`);
//             break;
//             default:
//                 res.end("404 not found!");
//         }
//     })
// });

// myServer.listen(8000, () => {
//   console.log("server started at port 8000");
// });
