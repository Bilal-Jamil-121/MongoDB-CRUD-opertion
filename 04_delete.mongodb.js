use('ecomerce')
db.products.deleteOne({ "name" : "Laptop"})
db.contacts.deleteOne({ "name" : "Alice Johnson"})
db.products.deleteMany({ "category" : "Electronics"})