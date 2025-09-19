// Script to populate Firebase with initial products
// Run this in your browser console after Firebase is initialized

async function populateInitialProducts() {
    if (typeof firebase === 'undefined' || !window.firebaseApp) {
        console.error('Firebase not available');
        return;
    }

    const initialProducts = [
        {
            name: "Organic Sesame Oil",
            price: 520.00,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAziwjsndvDv7zdXKHxY9vejctZWSIKcVMHw&s",
            description: "Rich in antioxidants and perfect for Asian cuisine. Cold-pressed from premium sesame seeds."
        },
        {
            name: "Organic Sunflower Oil",
            price: 450.00,
            image: "https://www.kraftchemical.com/wp-content/uploads/2023/09/benefits-of-sunflower-oil.jpg",
            description: "High in vitamin E with a light flavor. Ideal for cooking, baking, and salad dressings."
        },
        {
            name: "Organic Mustard Oil",
            price: 480.00,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZS-uaxfow1l9WYK2sCntHogFB0YSqiUkfqw&s",
            description: "Strong flavor with numerous health benefits. Traditionally used in Indian cooking."
        },
        {
            name: "Organic Black Sesame Oil",
            price: 480.00,
            image: "https://5.imimg.com/data5/SELLER/Default/2024/5/421573414/KT/KO/HQ/196894676/black-sesame-oil-500x500.png",
            description: "Source of vitamin E and essential fatty acids, helps moisturize the skin, improve skin elasticity, and promote shiny, healthy hair."
        },
        {
            name: "Organic Groundnut Oil",
            price: 350.00,
            image: "https://udupifresh.com/cdn/shop/products/converted-Oil-Groundnut_4.jpg?v=1629477081",
            description: "Rich in unsaturated fats, particularly monounsaturated fats (MUFA) like oleic acid, which are beneficial for heart health."
        },
        {
            name: "Organic Safflower Oil",
            price: 500.00,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLFjEH6U3VuZ1tmIYDcE89mMu8JPmDNCRhiw&s",
            description: "Heart health, blood sugar regulation, and skin and hair care. Known for its high linoleic acid content."
        },
        {
            name: "Organic Coconut Oil",
            price: 800.00,
            image: "https://img.freepik.com/free-photo/jug-coconut-oil-whit-coconut-put-dark-background_1150-28252.jpg",
            description: "Good source of antioxidants, which help neutralize damaging molecules called free radicals."
        },
        {
            name: "Organic Castor Oil",
            price: 450.00,
            image: "https://img.forestessentialsindia.com/blog/wp-content/uploads/2021/03/Castor-oil-1.jpg",
            description: "Provides health benefits for the face and skin, including helping manage acne, moisturizing, and reducing inflammation."
        },
        {
            name: "Organic Flax Seeds Oil",
            price: 500.00,
            image: "https://www.practostatic.com/fit/c57b0b2894872798f083967c12c734dc4086afff",
            description: "Helps lower cholesterol and blood sugar and to treat digestive conditions."
        }
    ];

    try {
        console.log('Starting to populate products...');
        
        for (const product of initialProducts) {
            // Add timestamp
            const productData = {
                ...product,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            };
            
            await window.firebaseApp.db.collection('products').add(productData);
            console.log(`Added: ${product.name}`);
        }
        
        console.log('All products added successfully!');
        alert('Products populated successfully! Refresh the page to see them.');
        
    } catch (error) {
        console.error('Error populating products:', error);
        alert('Error populating products. Check console for details.');
    }
}

// Function to clear all products (use with caution)
async function clearAllProducts() {
    if (confirm('Are you sure you want to delete ALL products? This cannot be undone!')) {
        try {
            const snapshot = await window.firebaseApp.db.collection('products').get();
            const batch = window.firebaseApp.db.batch();
            
            snapshot.docs.forEach((doc) => {
                batch.delete(doc.ref);
            });
            
            await batch.commit();
            console.log('All products deleted successfully!');
            alert('All products deleted!');
            
        } catch (error) {
            console.error('Error deleting products:', error);
            alert('Error deleting products. Check console for details.');
        }
    }
}

// Export functions to global scope
window.populateInitialProducts = populateInitialProducts;
window.clearAllProducts = clearAllProducts;

console.log('Product population script loaded!');
console.log('Use populateInitialProducts() to add initial products');
console.log('Use clearAllProducts() to remove all products (use with caution)');
