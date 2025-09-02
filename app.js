const express = require("express");
const app = express();
const port = process.env.port || 3001;
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));
var methodOverride = require("method-override");
app.use(methodOverride("_method"));
const allRoutes = require("./routes/allRoutes")
const addUserRoutes = require("./routes/addUser")


// Auto refresh
const path = require("path");
const livereload = require("livereload");
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, "public"));

const connectLivereload = require("connect-livereload");
app.use(connectLivereload());

liveReloadServer.server.once("connection", () => {
  setTimeout(() => {
    liveReloadServer.refresh("/");
  }, 100);
});



// MongoDB Connection

//form atlas 
const uri = "mongodb+srv://Node_Test1:1CLwpsVbnHUBfzPn@cluster0.vaigw7o.mongodb.net/all-data?retryWrites=true&w=majority&appName=Cluster0";

//from compass
const uri_1 = "mongodb://localhost:27017/admin";

mongoose.connect(uri_1, {
  useNewUrlParser: true,
  useUnifiedTopology: true}
)
  .then(() => {
    app.listen(port, () => {
      console.log(`✅ Connected to MongoDB`);
      console.log(`🚀 Server running at http://localhost:${port}/`);
    });
  })
  .catch((err) => {
    console.log('❌ MongoDB connection error:', err);
  });


app.use(allRoutes)
app.use(addUserRoutes)  

//Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
//pass mongo (1CLwpsVbnHUBfzPn) Username (Node_Test1)
// npm run watch
//MVC(Model , View , Controller)