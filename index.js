// TASKKKKKKKKKKKK       [CRUD OPERATION]
//->5function:
//  get all product-- get product by id - create new product - editproduct by id -- delete by id 

const fs = require('fs');

const file = './CRUD.json';

const arr = [
    {
        id: 1,
        name: 'product1',
        desc: 'product',
        price: 10
    }
];

isExist();


// ---------------- IS EXIST ----------------

function isExist() {

    fs.access(file, fs.constants.F_OK | fs.constants.R_OK, (err) => {

        if (err) {

            console.log("file doesn't exist");

            fs.writeFile(
                file,
                JSON.stringify(arr, null, 2),
                'utf8',
                (err) => {

                    if (err) {
                        console.log(err);
                    }
                    else {
                        console.log("CRUD.json created");
                        getAllProducts();
                    }
                }
            );

        }
        else {

            console.log("file exists");

            getAllProducts();
        }

    });
}


// ---------------- GET ALL PRODUCTS ----------------

function getAllProducts() {

    fs.readFile(file, 'utf8', (err, content) => {

        if (err) {
            console.log(err);
            return;
        }

        const products = JSON.parse(content);

        console.log("All products:", products);

    });
}


// ---------------- GET PRODUCT BY ID ----------------

function getProductById(id) {

    fs.readFile(file, 'utf8', (err, content) => {

        if (err) {
            console.log(err);
            return;
        }

        const products = JSON.parse(content);

        const product = products.find((p) => p.id === id);

        if (product) {

            console.log(product);

        }
        else {

            console.log("Product not found");

        }

    });
}


// ---------------- CREATE PRODUCT ----------------

function createProduct(newProduct) {

    fs.readFile(file, 'utf8', (err, content) => {

        if (err) {
            console.log(err);
            return;
        }

        const products = JSON.parse(content);

        newProduct.id =
            products.length > 0
                ? products[products.length - 1].id + 1
                : 1;

        products.push(newProduct);

        fs.writeFile(
            file,
            JSON.stringify(products, null, 2),
            'utf8',
            (err) => {

                if (err) {

                    console.log(err);

                }
                else {

                    console.log("Product created:");
                    console.log(newProduct);

                }

            }
        );

    });
}


// ---------------- EDIT PRODUCT BY ID ----------------

function editProductById(id, newProduct) {

    fs.readFile(file, 'utf8', (err, content) => {

        if (err) {
            console.log(err);
            return;
        }

        const products = JSON.parse(content);

        const product = products.find((p) => p.id === id);

        if (product) {

            product.name = newProduct.name;
            product.desc = newProduct.desc;
            product.price = newProduct.price;

            fs.writeFile(
                file,
                JSON.stringify(products, null, 2),
                'utf8',
                (err) => {

                    if (err) {

                        console.log(err);

                    }
                    else {

                        console.log("Product updated:");
                        console.log(product);

                    }

                }
            );

        }
        else {

            console.log("Product not found");

        }

    });
}


// ---------------- DELETE PRODUCT BY ID ----------------

function deleteProductById(id) {

    fs.readFile(file, 'utf8', (err, content) => {

        if (err) {
            console.log(err);
            return;
        }

        const products = JSON.parse(content);

        const index = products.findIndex((p) => p.id === id);

        if (index === -1) {

            console.log("Product not found");
            return;

        }

        const deletedProduct = products.splice(index, 1);

        fs.writeFile(
            file,
            JSON.stringify(products, null, 2),
            'utf8',
            (err) => {

                if (err) {

                    console.log(err);

                }
                else {

                    console.log("Product deleted:");
                    console.log(deletedProduct[0]);

                }

            }
        );

    });
}


// ================= TEST FUNCTIONS =================

// Get product by ID
// getProductById(2);


// Create product
createProduct({
    name: 'productNANA',
    desc: 'productNANAN',
    price: 50
});


// Edit product
// editProductById(2, {
//     name: 'edited product',
//     desc: 'edited description',
//     price: 100
// });


// Delete product
// deleteProductById(2);