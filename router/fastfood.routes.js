const { Router } = require("express")
const { getAllFastfood, addFastFood, getOneFastfood, updateFastfood, deleteFastfood } = require("../controller/fastfood.controller")

const fastfoodRouter = Router()

fastfoodRouter.get("/get_all_fastfood", getAllFastfood)
fastfoodRouter.post("/add_fastFood", addFastFood)
fastfoodRouter.get("/get_one_fastfood/:id", getOneFastfood)
fastfoodRouter.post("/update_fastfood/:id", updateFastfood)
fastfoodRouter.post("/delete_fastfood/:id", deleteFastfood)

module.exports = fastfoodRouter
