const { read_file, write_file } = require("../fs/file-manager");
const { v4 } = require("uuid");
const multer = require("multer");
const path = require("path");
const { time } = require("console");
const { title } = require("process");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../image"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

const uploadImage = upload.single("image");

const getAllFastfood = async (req, res) => {
  const fastfood = read_file("fastfood.json");
  res.render("index", { fastfood });
};

const addFastFood = async (req, res) => {
  uploadImage(req, res, (err) => {
    if (err) return res.status(500).send("Rasm yuklashda xato!");

    const { title, price, desc } = req.body;
    const image = req.file ? req.file.filename : "default.jpg";

    const fastFood = read_file("fastfood.json");

    fastFood.push({
      id: v4(),
      title,
      price,
      desc,
      image,
    });

    write_file("fastfood.json", fastFood);

    res.status(301).redirect("http://localhost:4001/get_all_fastfood");
  });
};

const getOneFastfood = async (req, res) => {
  const { id } = req.params;
  const fastfood = read_file("fastfood.json");

  const foundedFastFood = fastfood.find((item) => item.id === id);

  if (!foundedFastFood) {
    return res.status(404).render("notfound");
  }

  res.render("details", { foundedFastFood });
};

const updateFastfood = async (req, res) => {
  const { id } = req.params;
  const fastfood = read_file("fastfood.json");
  
  const foundedFastFood = fastfood.find((item) => item.id === id);
  
  if (!foundedFastFood) {
    return res.status(404).render("notfound");
  }
  const { title, price, desc } = req.body;

  fastfood.forEach((item) => {
    if(item.id === id) {
      item.title = title ? title: item.title,
      item.price = price ? price: item.price,
        item.desc = desc ? desc: item.desc
    }
  })

  write_file("fastfood.json", fastfood)
  res.status(301).redirect("http://localhost:4001/get_all_fastfood");
};

const deleteFastfood = async (req, res) => {
  const { id } = req.params;
  const fastfood = read_file("fastfood.json");

  const foundedFastFood = fastfood.find((item) => item.id === id);

  if (!foundedFastFood) {
    return res.status(404).render("notfound");
  }

  fastfood.forEach((item, idx) => {
    if(item.id === id) {
      fastfood.splice(idx, 1)
    }
  })

  write_file("fastfood.json", fastfood)

  res.status(301).redirect("http://localhost:4001/get_all_fastfood");
};

module.exports = {
  getAllFastfood,
  addFastFood,
  getOneFastfood,
  updateFastfood,
  deleteFastfood
};
