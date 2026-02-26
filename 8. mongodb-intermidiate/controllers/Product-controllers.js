// const Product = require('../models/Product-model');
const Product = require('../Model/Product'); 



const getProductsAnalysis = async (req, res)=> {
    try {
        const result = await Product.aggregate([
            {
                $match : {
                    category : "Electronics"
                },
                
                 
            },
            {
                $group :  {
                   _id : null,
                   totalRevenue : {
                    $sum : "$price"
                   },
                   avgprice : {
                    $avg : "$price"
                   },
                   maxPrice : {
                    $max : "$price"
                   },
                   minPrice : {
                    $min : "$price"
                   }
                   
                }
            }, {
                $project : {
                    _id : 0,
                    totalRevenue : 1,
                    avgprice : 1,
                    maxPrice : 1,
                    minPrice : 1,
                    priceRange : {
                        $subtract : ["$maxPrice", "$minPrice" ]
                    }
                }
            }
            
        ])
        res.status(200).json({
            success : true,
            data : result
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'Something went wrong please try again later'
        })   
    }
}


const getProductsStart = async (req, res) => {
    try {
        const result = await Product.aggregate([
            // stage 1 : filter inStock true and price >= 100
            {
                $match : {
                    inStock : true,
                    price : {
                        $gte : 100
                    }
                }
            }, 
            // stage 2 : group by category and calculate avg price and count
            {
                $group :  {
                   _id : '$category',
                   avgprice : {
                    $avg : '$price'
                   },
                   count : {
                    $sum : 1
                   }
                }
            }
        ]) 

        res.status(200).json({
            success : true,
            data : result
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'Something went wrong please try again later'
        })   
    }
}

const insertSampleProducts = async(req, res) => {
    try {
        const   sampleProducts = [
            {
                name : "Laptop",
                category : "Electronics",
                price : 1200,
                inStock : true,
                tag : ["computer", "technology"]
            },
            {
                name : "Headphones",
                category : "Electronics",
                price : 150,
                inStock : true,
                tag : ["audio", "music"]
            },
            {
                name : "Smartphone",
                category : "Electronics",
                price : 800,
                inStock : false,
                tag : ["mobile", "communication"]
            },
            {
                name : "Running Shoes",
                category : "Sport",
                price : 89,
                inStock : true,
                tag : ["footwear", "fitness"]
            },
            {
                name : "Novel Book",
                category : "Books",
                price : 20,
                inStock : true,
                tag : ["literature", "reading"]
            }
        ];
        const result = await Product.insertMany(sampleProducts);
        res.status(200).json({
            success : true,
            message : `Inserted ${result.length} sample products successfully`
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'Something went wrong please try again later'
        })
        
    }
}


module.exports = {
    insertSampleProducts,
    getProductsStart,
    getProductsAnalysis
}