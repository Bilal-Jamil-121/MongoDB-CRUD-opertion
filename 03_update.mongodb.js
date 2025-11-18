use('ecomerce')
db.products.updateOne(
  { "name": "Laptop" },
  { $set: { "price": 1500 } }
)
db.products.updateMany(
  { "category": "Electronics" },
  { $inc: { "stock": 10 } }
)

