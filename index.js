const express = require("express");
const app = express();
const userModel = require("./models/user");
const path = require("path");
const upload = require("./config/multerconfig");
const user = require("./models/user");
const { emit } = require("process");
app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get("/", async (req, res) => {
    let blogs = await userModel.find();

    res.render("index.ejs", { blogs });
})

app.get("/upload", async (req, res) => {

    res.render("upload.ejs");
})

app.post("/blog/upload", upload.single("image"), async (req, res) => {

    console.log(req.file.filename);
    // let post = await userModel.findOne({ email: req.body.email });
    res.render("view", { post: req.file.filename });

})

app.get("/create", (req, res) => {

    res.render("create");
})
app.post("/create", async (req, res) => {

    let { bname, image, blog } = req.body;
    let createBlog = await userModel.create({
        bname,
        image,
        blog

    })

    res.redirect("/");
})

app.get("/edit/:id", async (req, res) => {

    let blog = await userModel.findOne({ _id: req.params.id });
    res.render("edit", { blog });
})

app.post("/update/:id", async (req, res) => {

    let { bname, blog, image } = req.body;
    let blog1 = await userModel.findOneAndUpdate({ _id: req.params.id }, { bname, blog, image }, { new: true });
    res.redirect("/");
})
app.get("/delete/:id", async (req, res) => {

    let blog = await userModel.findOneAndDelete({ _id: req.params.id });
    res.redirect("/");
})

app.get("/post/:id", async (req, res) => {
    let blog = await userModel.findOne({ _id: req.params.id });
    res.render("read.ejs", { blog });

})

app.listen("3000");