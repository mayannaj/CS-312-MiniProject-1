import express from "express";
const app = express();
const port = 3000;

// setup server
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// initialize post array
let posts = [];

// show posts
app.get("/", (req, res) => {
  res.render("index", { posts: posts });
});

// creating a new post
app.post("/add", (req, res) => {
  const newPost = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
    author: req.body.author,
    time: new Date().toLocaleString()
  };
  posts.push(newPost);
  res.redirect("/");
});

// renders homepage, getting id for a post that exists to edit
app.get("/edit/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    if (!post) return res.status(404).send("No results");
    res.render("edit", { post: post });
});

// handling with editing, update values
app.post("/edit/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    if (!post) return res.status(404).send("No results");

    post.title = req.body.title;
    post.content = req.body.content;
    post.author = req.body.author;
    post.time = new Date().toLocaleString();

    res.redirect("/");
});

// deleting a post
app.post("/delete/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(p => p.id !== postId);
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Server running on port ${port}.`);
});