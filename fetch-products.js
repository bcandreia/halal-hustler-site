require('dotenv').config();
const fs = require('fs/promises');

const headers = {
  Authorization: `Bearer ${process.env.PRINTIFY_TOKEN}`,
  'User-Agent': 'HalalHustlerApparel-Sync'
};

async function run() {
  const shopsRes = await fetch('https://api.printify.com/v1/shops.json', { headers });
  const shops = await shopsRes.json();

  console.log("🛍 Shops response:", shops); // <- Debug log

  if (!shops.length) {
    console.log("❌ No shops found. Is your token correct?");
    return;
  }

  const shopId = shops[0].id;

  const productsRes = await fetch(`https://api.printify.com/v1/shops/${shopId}/products.json`, { headers });
  const productsJson = await productsRes.json();
  const products = productsJson.data;

  console.log("📦 Products response:", products); // <- Debug log

  await fs.writeFile('./data/products.json', JSON.stringify(products, null, 2));
  console.log(`✅ Saved ${products.length} products to data/products.json`);
}

run().catch(console.error);
