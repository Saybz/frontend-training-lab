/**
 * ============================================================
 * FICHIER : exercice-002.js
 * ============================================================
 *
 * DESCRIPTION :
 * Gestion des opérations liées au stock de produits.
 *
 * RESPONSABILITÉS :
 * - Rechercher un produit par ID.
 * - Faire le total de la valeur des produits dans le stock.
 * - Modifier la quantité d'un produit par ID.
 * - Ajouter un produit.
 *
 * CONTRAT :
 * - Les données reçues doivent respecter la structure attendue.
 * - Les id doivent être des des string.
 * - Les name doivent être des des string.
 * - Les prince doivent être des des number finis supérieur ou égal à 0
 * - Les quantity doivent être des des number finis supérieur ou égal à 0
 * - Les tableaux reçus ne doivent jamais être mutés.
 * - Les objets retournés sont de nouvelles références.
 *
 * GESTION DES ERREURS :
 * - Les paramètres invalides déclenchent une erreur.
 * - Un produit inexistant retourne null.
 *
 * ============================================================
 */
function findProduct(products, id) {
  if (!Array.isArray(products))
    throw new Error("Products n'est pas un tableau");
  if (!isValidProducts(products))
    throw new Error("Le tableau de produit n'est pas valide");
  if (typeof id !== "string" || id.trim() === "")
    throw new Error("Id doit être un string");

  for (const product of products) {
    if (product.id === id) {
      return { ...product };
    }
  }
  return undefined;
}

function getTotalValue(products) {
  if (!Array.isArray(products))
    throw new Error("Products n'est pas un tableau");

  if (!isValidProducts(products))
    throw new Error("Le tableau de produit n'est pas valide");

  let totalValue = 0;

  for (const product of products) {
    totalValue += product.price * product.quantity;
  }

  return totalValue;
}

function updateQuantity(products, id, newQuantity) {
  if (!Array.isArray(products))
    throw new Error("Products n'est pas un tableau");
  if (!isValidProducts(products))
    throw new Error("Le tableau de produit n'est pas valide");
  if (typeof id !== "string" || id.trim() === "")
    throw new Error("Id doit être un string");
  if (newQuantity == null)
    throw new Error("nouvelle quantité n'est pas renseignée");
  if (
    !Number.isFinite(newQuantity) ||
    typeof newQuantity !== "number" ||
    newQuantity < 0
  )
    throw new Error(
      "quantité doit être un nombre valide fini, supérieur ou égal à 0",
    );

  const newProducts = [];

  let exist = false;

  for (const product of products) {
    if (product.id === id) {
      newProducts.push({
        ...product,
        quantity: newQuantity,
      });
      exist = true;
    } else {
      newProducts.push({ ...product });
    }
  }

  if (!exist) throw new Error("Ce produit n'est pas dans les stocks");
  return newProducts;
}

function addProduct(products, product) {
  if (!Array.isArray(products))
    throw new Error("Products n'est pas un tableau");

  if (!isValidProducts(products))
    throw new Error("Le tableau de produit n'est pas valide");

  if (!isValidProduct(product)) throw new Error("Le produit n'est pas valide");

  const newProducts = [];

  for (const p of products) {
    if (p.id !== product.id) {
      newProducts.push({ ...p });
    } else {
      throw new Error("Ce produit existe déjà dans les stocks");
    }
  }
  newProducts.push({ ...product });
  return newProducts;
}

function isValidProduct(product) {
  return (
    typeof product === "object" &&
    product !== null &&
    !Array.isArray(product) &&
    typeof product.id === "string" &&
    product.id.trim() !== "" &&
    typeof product.name === "string" &&
    product.name.trim() !== "" &&
    typeof product.price === "number" &&
    Number.isFinite(product.price) &&
    product.price >= 0 &&
    typeof product.quantity === "number" &&
    Number.isFinite(product.quantity) &&
    product.quantity >= 0
  );
}

function isValidProducts(products) {
  for (const p of products) {
    if (!isValidProduct(p)) {
      return false;
    }
  }
  return true;
}

const stock = [
  { id: "0", name: "banane", price: 3, quantity: 5 },
  { id: "1", name: "pomme", price: 2, quantity: 10 },
  { id: "2", name: "poire", price: 4, quantity: 3 },
];

const emptyStock = [];

const newP = { id: "3", name: "kiwi", price: 12, quantity: 2 };
const existingP = { id: "2", name: "poire", price: 4, quantity: 3 };

try {
  console.log(findProduct(stock, "1"));
} catch (e) {
  console.log(e.message);
}

try {
  console.log(findProduct(emptyStock, "1"));
} catch (e) {
  console.log(e.message);
}

try {
  console.log(findProduct(null, "1"));
} catch (e) {
  console.log(e.message);
}

try {
  console.log(findProduct(stock, "3"));
} catch (e) {
  console.log(e.message);
}

try {
  console.log(getTotalValue(stock));
} catch (e) {
  console.log(e.message);
}

try {
  console.log(getTotalValue(emptyStock));
} catch (e) {
  console.log(e.message);
}

try {
  console.log(updateQuantity(stock, "2", 2));
  console.log(stock[2].quantity);
} catch (e) {
  console.log(e.message);
}

try {
  console.log(updateQuantity(stock, "", 3));
  console.log(stock[2].quantity);
} catch (e) {
  console.log(e.message);
}

try {
  console.log(updateQuantity(stock, "2", 0));
  console.log(stock[2].quantity);
} catch (e) {
  console.log(e.message);
}

try {
  console.log(updateQuantity(stock, "2", null));
  console.log(stock[2].quantity);
} catch (e) {
  console.log(e.message);
}

try {
  console.log(updateQuantity(stock, "2"));
  console.log(stock[2].quantity);
} catch (e) {
  console.log(e.message);
}

try {
  console.log(updateQuantity(stock, "3", 12));
  console.log(stock[2].quantity);
} catch (e) {
  console.log(e.message);
}

try {
  console.log(addProduct(stock, newP));
} catch (e) {
  console.log(e.message);
}

try {
  console.log(addProduct(emptyStock, newP));
} catch (e) {
  console.log(e.message);
}

try {
  console.log(addProduct(stock, existingP));
} catch (e) {
  console.log(e.message);
}
