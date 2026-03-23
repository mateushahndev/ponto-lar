const express = require('express');
const router = express.Router();

// Expanded product list (50 items)
let products = [
  { id: 1, name: "Geladeira FrostFree", description: "Geladeira da marca FrioMax, 400L", price: 2500, imgUrl: "geladeira-frostfree" },
  { id: 2, name: "Fogão 4 bocas", description: "Fogão da marca CozinhaFácil, inox", price: 1200, imgUrl: "fogao-4-bocas" },
  { id: 3, name: "Micro-ondas Digital", description: "Micro-ondas da marca QuenteJá, 30L", price: 800, imgUrl: "micro-ondas-digital" },
  { id: 4, name: "Máquina de Lavar Roupas", description: "Lavadora da marca LavaBem, 12kg", price: 2200, imgUrl: "maquina-de-lavar-roupas" },
  { id: 5, name: "Secadora de Roupas", description: "Secadora da marca SecoTop, 10kg", price: 2100, imgUrl: "secadora-de-roupas" },
  { id: 6, name: "Aspirador de Pó", description: "Aspirador da marca LimpaTudo, 1800W", price: 600, imgUrl: "aspirador-de-po" },
  { id: 7, name: "Liquidificador Turbo", description: "Liquidificador da marca BateFácil, 900W", price: 350, imgUrl: "liquidificador-turbo" },
  { id: 8, name: "Batedeira Planetária", description: "Batedeira da marca MisturaJá, 600W", price: 500, imgUrl: "batedeira-planetaria" },
  { id: 9, name: "Cafeteira Elétrica", description: "Cafeteira da marca CaféBom, 1.5L", price: 400, imgUrl: "cafeteira-eletrica" },
  { id: 10, name: "Panela Elétrica", description: "Panela da marca CozinhaPrática, 5L", price: 450, imgUrl: "panela-eletrica" },
  { id: 11, name: "Sanduicheira Grill", description: "Sanduicheira da marca Crocante, antiaderente", price: 200, imgUrl: "sanduicheira-grill" },
  { id: 12, name: "Ventilador de Mesa", description: "Ventilador da marca VentoMax, 40cm", price: 250, imgUrl: "ventilador-de-mesa" },
  { id: 13, name: "Ar Condicionado Split", description: "Ar da marca ClimaTop, 12000 BTUs", price: 2800, imgUrl: "ar-condicionado-split" },
  { id: 14, name: "Purificador de Água", description: "Purificador da marca ÁguaPura, gelada e natural", price: 900, imgUrl: "purificador-de-agua" },
  { id: 15, name: "Fritadeira Sem Óleo", description: "Airfryer da marca CrocanteJá, 4L", price: 700, imgUrl: "fritadeira-sem-oleo" },
  { id: 16, name: "Torradeira Elétrica", description: "Torradeira da marca PãoQuente, 2 fatias", price: 250, imgUrl: "torradeira-eletrica" },
  { id: 17, name: "Chaleira Elétrica", description: "Chaleira da marca CháBom, 1.7L", price: 300, imgUrl: "chaleira-eletrica" },
  { id: 18, name: "Exaustor de Cozinha", description: "Exaustor da marca CozinhaLimpa, inox", price: 1100, imgUrl: "exaustor-de-cozinha" },
  { id: 19, name: "Forno Elétrico", description: "Forno da marca AssaTudo, 45L", price: 950, imgUrl: "forno-eletrico" },
  { id: 20, name: "Mixer Portátil", description: "Mixer da marca MisturaFácil, 400W", price: 280, imgUrl: "mixer-portatil" },
  { id: 21, name: "Geladeira Compacta", description: "Geladeira da marca FrioLight, 120L", price: 1200, imgUrl: "geladeira-compacta" },
  { id: 22, name: "Fogão 6 bocas", description: "Fogão da marca CozinhaMaster, inox", price: 1800, imgUrl: "fogao-6-bocas" },
  { id: 23, name: "Micro-ondas Grill", description: "Micro-ondas da marca QuenteTop, 35L", price: 950, imgUrl: "micro-ondas-grill" },
  { id: 24, name: "Máquina Lava-Louças", description: "Lava-louças da marca PratoLimpo, 14 serviços", price: 2500, imgUrl: "maquina-lava-loucas" },
  { id: 25, name: "Aspirador Robô", description: "Robô da marca LimpaSmart, Wi-Fi", price: 1600, imgUrl: "aspirador-robo" },
  { id: 26, name: "Liquidificador Profissional", description: "Liquidificador da marca BateTop, 1200W", price: 600, imgUrl: "liquidificador-profissional" },
  { id: 27, name: "Batedeira Compacta", description: "Batedeira da marca MisturaLight, 400W", price: 350, imgUrl: "batedeira-compacta" },
  { id: 28, name: "Cafeteira Expresso", description: "Cafeteira da marca CaféTop, cápsulas", price: 1200, imgUrl: "cafeteira-expresso" },
  { id: 29, name: "Panela de Pressão Elétrica", description: "Panela da marca CozinhaRápida, 6L", price: 800, imgUrl: "panela-de-pressao-eletrica" },
  { id: 30, name: "Sanduicheira Dupla", description: "Sanduicheira da marca CrocanteMax, 4 fatias", price: 300, imgUrl: "sanduicheira-dupla" },
  { id: 31, name: "Ventilador de Coluna", description: "Ventilador da marca VentoPower, 50cm", price: 400, imgUrl: "ventilador-de-coluna" },
  { id: 32, name: "Ar Condicionado Portátil", description: "Ar da marca ClimaFlex, 9000 BTUs", price: 2200, imgUrl: "ar-condicionado-portatil" },
  { id: 33, name: "Purificador Compacto", description: "Purificador da marca ÁguaLight, 1L", price: 500, imgUrl: "purificador-compacto" },
  { id: 34, name: "Fritadeira Digital", description: "Airfryer da marca CrocanteDigital, 5L", price: 850, imgUrl: "fritadeira-digital" },
  { id: 35, name: "Torradeira Inox", description: "Torradeira da marca PãoTop, 4 fatias", price: 400, imgUrl: "torradeira-inox" },
  { id: 36, name: "Chaleira Inox", description: "Chaleira da marca CháTop, 2L", price: 350, imgUrl: "chaleira-inox" },
  { id: 37, name: "Exaustor Slim", description: "Exaustor da marca CozinhaSlim, inox", price: 950, imgUrl: "exaustor-slim" },
  { id: 38, name: "Forno de Embutir", description: "Forno da marca AssaMaster, 60L", price: 1800, imgUrl: "forno-de-embutir" },
  { id: 39, name: "Mixer Profissional", description: "Mixer da marca MisturaPro, 600W", price: 450, imgUrl: "mixer-profissional" },
  { id: 40, name: "Geladeira Side by Side", description: "Geladeira da marca FrioLux, 500L", price: 4800, imgUrl: "geladeira-side-by-side" },
  { id: 41, name: "Fogão Industrial", description: "Fogão da marca CozinhaChef, 8 bocas", price: 3500, imgUrl: "fogao-industrial" },
  { id: 42, name: "Micro-ondas Compacto", description: "Micro-ondas da marca QuenteLight, 20L", price: 600, imgUrl: "micro-ondas-compacto" },
  { id: 43, name: "Máquina Lava-Secadora", description: "Lava e seca da marca LavaSeca, 10kg", price: 3200, imgUrl: "maquina-lava-secadora" },
  { id: 44, name: "Aspirador Vertical", description: "Aspirador da marca LimpaVertical, sem fio", price: 1200, imgUrl: "aspirador-vertical" },
  { id: 45, name: "Liquidificador Inox", description: "Liquidificador da marca BateLux, 1000W", price: 700, imgUrl: "liquidificador-inox" },
  { id: 46, name: "Batedeira Retro", description: "Batedeira da marca MisturaRetro, 500W", price: 550, imgUrl: "batedeira-retro" },
  { id: 47, name: "Cafeteira Italiana", description: "Cafeteira da marca CaféItália, alumínio", price: 300, imgUrl: "cafeteira-italiana" },
  { id: 48, name: "Panela Multifuncional", description: "Panela da marca CozinhaMulti, 7 funções", price: 950, imgUrl: "panela-multifuncional" },
  { id: 49, name: "Sanduicheira Compacta", description: "Sanduicheira da marca CrocanteLight, 2 fatias", price: 180, imgUrl: "sanduicheira-compacta" },
  { id: 50, name: "Ventilador Turbo", description: "Ventilador da marca VentoTurbo, 60cm", price: 600, imgUrl: "ventilador-turbo" }
];


// Routes remain the same
router.get('/', (req, res) => res.json(products));

// GET product by ID
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  product ? res.json(product) : res.status(404).json({ message: "Product not found" });
});

// POST new product
router.post('/', (req, res) => {
  const newProduct = { id: products.length + 1, ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT update product
router.put('/:id', (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);
  if (index !== -1) {
    products[index] = { id: parseInt(req.params.id), ...req.body };
    res.json(products[index]);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// DELETE product
router.delete('/:id', (req, res) => {
  products = products.filter(p => p.id != req.params.id);
  res.json({ message: "Product deleted" });
});

module.exports = router;
