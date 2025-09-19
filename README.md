# Organic Oils Website with Firebase Integration

This is a premium organic oils website built with HTML, CSS, JavaScript, and Firebase integration.

## Features

- Responsive design with Tailwind CSS
- Shopping cart functionality
- WhatsApp integration for orders
- Firebase backend integration
- **Admin Panel** for product management
- Dynamic product loading from Firebase
- Order tracking and management
- Ready for Firebase hosting

## Firebase Setup Instructions

### 1. Install Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Login to Firebase

```bash
firebase login
```

### 3. Initialize Firebase Project

```bash
firebase init hosting
```

When prompted:
- Select "Use an existing project" or create a new one
- Set public directory to "." (current directory)
- Configure as single-page app: No
- Don't overwrite index.html

### 4. Update Configuration Files

#### Update `.firebaserc`
Replace `your-firebase-project-id` with your actual Firebase project ID.

#### Update `firebase-config.js`
Replace the `firebaseConfig` object with your Firebase project configuration from the Firebase Console.

### 5. Deploy to Firebase

```bash
firebase deploy
```

## Project Structure

```
oil-website/
├── oil_website.html      # Main website file
├── admin.html           # Admin panel for product management
├── firebase.json        # Firebase hosting configuration
├── .firebaserc         # Firebase project configuration
├── firebase-config.js  # Firebase initialization
├── populate-products.js # Script to populate initial products
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## Firebase Services Used

- **Firebase Hosting**: For website deployment
- **Firestore**: For database (ready for future features)
- **Firebase Auth**: For authentication (ready for future features)
- **Firebase Storage**: For file storage (ready for future features)

## Admin Panel Usage

### Accessing Admin Panel
- Navigate to `admin.html` or click the "Admin" link in the main website navigation
- The admin panel provides a complete dashboard for managing your business

### Managing Products
1. **Add New Products**: Click "Add New Product" button
2. **Edit Products**: Click the edit button on any product row
3. **Delete Products**: Click the delete button (use with caution)
4. **Product Fields**:
   - Name: Product name
   - Price: Price in ₹ (Indian Rupees)
   - Image URL: Direct link to product image
   - Description: Product description and benefits

### Dashboard Features
- **Total Products**: Count of all products
- **Total Orders**: Number of orders received
- **Customers**: Unique customer count
- **Revenue**: Total revenue from orders
- **Recent Orders**: Latest 10 orders with status

## Initial Setup

### Populate Products
1. Open your website in the browser
2. Open Developer Console (F12)
3. Run: `populateInitialProducts()`
4. This will add all 9 initial products to Firebase

### Customization

The website is ready for Firebase integration. You can:

1. ✅ **User authentication** (ready to implement)
2. ✅ **Store product data in Firestore** (implemented)
3. ✅ **Add order management** (implemented)
4. ✅ **Implement user profiles** (ready to implement)
5. ✅ **Add admin panel** (implemented)

## Support

For Firebase-related issues, refer to the [Firebase Documentation](https://firebase.google.com/docs).

## License

MIT License - feel free to use and modify as needed.
