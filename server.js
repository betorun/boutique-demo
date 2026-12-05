// Petite boutique de démonstration : un serveur Node.js sans dépendance.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const produits = [
  { nom: "Pagne wax", ville: "Kinshasa", stock: 12 },
  { nom: "Sac en raphia", ville: "Lubumbashi", stock: 5 },
  { nom: "Sandales en cuir", ville: "Goma", stock: 8 },
];
const page = fs.readFileSync(path.join(__dirname, "public", "index.html"));

http.createServer((req, res) => {
  if (req.url === "/api/produits") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify(produits));
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(page);
}).listen(process.env.PORT || 8080, () => console.log("Boutique prête sur le port", process.env.PORT || 8080));
