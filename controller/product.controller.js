const { readData, writeData } = require("../api/file-system");

// GET all
exports.getAll = (req, res) => {
  const products = readData();
  res.render("index", { products });
};

// GET one
exports.getOne = (req, res) => {
  const products = readData();
  const product = products.find(p => p.id == req.params.id);

  if (!product) return res.send("Mahsulot topilmadi");
  res.render("details", { product });
};

// POST
exports.create = (req, res) => {
  const products = readData();
  const newProduct = {
    id: Date.now(),
    name: req.body.name,
    price: req.body.price,
    image: req.body.image
  };

  products.push(newProduct);
  writeData(products);
  res.redirect("/products");
};

// UPDATE
exports.update = (req, res) => {
  const products = readData();
  const index = products.findIndex(p => p.id == req.params.id);

  products[index] = { ...products[index], ...req.body };
  writeData(products);
  res.redirect("/products");
};

// DELETE
exports.remove = (req, res) => {
  const products = readData().filter(p => p.id != req.params.id);
  writeData(products);
  res.redirect("/products");
};
