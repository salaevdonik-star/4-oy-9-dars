const express = require("express")
const cors = require("cors")
require("dotenv").config()
const bodyParser = require("body-parser")
const fastfoodRouter = require("./router/fastfood.routes")

const app = express()
const PORT = process.env.PORT || 3000
app.use(cors({origin: "*"}))
app.use(bodyParser.urlencoded({extended: true}))
app.set("view engine", "ejs")
app.use('/image', express.static('image'));
app.use(express.static("public"))


// router
app.use(fastfoodRouter)

app.listen(PORT, () => {
  console.log("http://localhost:4001/get_all_fastfood");
})