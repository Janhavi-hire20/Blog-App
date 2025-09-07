const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/testapp2");

const userSchema = mongoose.Schema({

    bname: String,
    blog: String,
    image: String,
    postimg: {

        type: String,
        default: "default.png"
    }

})

module.exports = mongoose.model("blogging", userSchema);