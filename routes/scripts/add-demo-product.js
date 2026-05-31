#!/usr/bin/env node

/**
 * Demo Product Creation Script
 * Creates a showcase product demonstrating all system features
 */

import fetch from "node-fetch";

const API_URL = "http://localhost:5000/api";

// Demo user account (create this first or use existing)
const demoUser = {
  email: "demo@example.com",
  password: "Demo@123456",
};

// Showcase product with all features
const showcaseProduct = {
  productName: "Premium Wireless Noise-Cancelling Headphones Pro",
  metaTitle: "Best Wireless Headphones with Active Noise Cancellation - 2026",
  productUrl: "premium-wireless-headphones-pro",
  price: 299.99,
  discountedPrice: 199.99,
  description: `
    <h3>Experience Ultimate Audio Excellence</h3>
    <p><strong>Premium Wireless Noise-Cancelling Headphones Pro</strong> - Designed for audiophiles and professionals who demand the best sound quality.</p>
    
    <h4>🎵 Key Features:</h4>
    <ul>
      <li><strong>Active Noise Cancellation (ANC):</strong> Industry-leading ANC technology reduces up to 99% of ambient noise</li>
      <li><strong>40-Hour Battery Life:</strong> Listen for days without recharging</li>
      <li><strong>Premium Sound Quality:</strong> 40mm drivers with hi-fi audio codec support</li>
      <li><strong>Bluetooth 5.3:</strong> Seamless connectivity with multiple devices</li>
      <li><strong>Comfortable Design:</strong> Adjustable headband with memory foam ear cups</li>
      <li><strong>Built-in Microphone:</strong> Crystal-clear calls with AI noise reduction</li>
    </ul>
    
    <h4>📊 Specifications:</h4>
    <ul>
      <li>Driver Size: 40mm</li>
      <li>Frequency Response: 20Hz - 20kHz</li>
      <li>Impedance: 32Ω</li>
      <li>Weight: 250g</li>
      <li>Colors Available: Midnight Black, Silver, Deep Blue</li>
    </ul>
    
    <h4>⭐ What Users Love:</h4>
    <p>"Best headphones I've ever owned! The noise cancellation is incredible and the battery lasts forever." - Sarah M.</p>
    <p>"Perfect for traveling and working. Highly recommended!" - James K.</p>
    
    <h4>🎁 In The Box:</h4>
    <ul>
      <li>Headphones (1x)</li>
      <li>USB-C Charging Cable</li>
      <li>3.5mm Audio Cable</li>
      <li>Carrying Case</li>
      <li>Quick Start Guide</li>
      <li>Warranty Card</li>
    </ul>
  `,
  mainImage:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
  gallery: [
    {
      url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
      alt: "Premium Wireless Headphones - Front View",
    },
    {
      url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop",
      alt: "Headphones - Side View showing comfort design",
    },
    {
      url: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&h=800&fit=crop",
      alt: "Headphones - Top View with noise cancellation badges",
    },
    {
      url: "https://images.unsplash.com/photo-1483389127117-b6a2102724ae?w=800&h=800&fit=crop",
      alt: "Headphones - Close-up of premium ear cups",
    },
    {
      url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=800&fit=crop",
      alt: "Product packaging and accessories included",
    },
  ],
  category: "electronics",
  status: "active",
};

async function createDemoProduct() {
  try {
    console.log("🚀 Starting Demo Product Creation...\n");

    // Step 1: Login or Register
    console.log("📝 Step 1: Authenticating user...");
    let loginResponse = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: demoUser.email,
        password: demoUser.password,
      }),
    });

    let authData = await loginResponse.json();

    // If login fails, try to register
    if (!loginResponse.ok) {
      console.log("   └─ User not found. Creating new account...");
      const registerResponse = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "demo_user",
          email: demoUser.email,
          password: demoUser.password,
        }),
      });

      authData = await registerResponse.json();
      if (!registerResponse.ok) {
        console.error("   ❌ Registration failed:", authData);
        return;
      }
      console.log("   ✅ Account created successfully!");
    } else {
      console.log("   ✅ Login successful!");
    }

    const token = authData.token;
    console.log(`   └─ Token: ${token.substring(0, 20)}...\n`);

    // Step 2: Create the product
    console.log("🎵 Step 2: Creating showcase product...");
    console.log(`   Product: ${showcaseProduct.productName}`);
    console.log(
      `   Price: $${showcaseProduct.price} → $${showcaseProduct.discountedPrice} (${Math.round(((showcaseProduct.price - showcaseProduct.discountedPrice) / showcaseProduct.price) * 100)}% OFF)`,
    );
    console.log(`   Images: ${showcaseProduct.gallery.length} gallery images`);

    const productResponse = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(showcaseProduct),
    });

    const productData = await productResponse.json();

    if (!productResponse.ok) {
      console.error("   ❌ Product creation failed:", productData);
      return;
    }

    console.log("   ✅ Product created successfully!\n");

    // Step 3: Display results
    console.log("📊 Created Product Details:");
    console.log("═".repeat(60));
    console.log(`ID: ${productData._id}`);
    console.log(`Name: ${productData.productName}`);
    console.log(`URL: ${productData.productUrl}`);
    console.log(`Category: ${productData.category}`);
    console.log(`Status: ${productData.status}`);
    console.log(`Price: $${productData.price}`);
    console.log(`Discounted Price: $${productData.discountedPrice}`);
    console.log(
      `Discount: ${Math.round(((productData.price - productData.discountedPrice) / productData.price) * 100)}% OFF`,
    );
    console.log(`Gallery Images: ${productData.gallery.length}`);
    console.log(
      `Description Length: ${productData.description.length} characters`,
    );
    console.log("═".repeat(60));

    console.log("\n🎉 SUCCESS! Product added to the system!\n");
    console.log("📱 You can now:");
    console.log("  1. View it in the Dashboard");
    console.log("  2. Click to see the detailed product page");
    console.log("  3. Test the image slider and gallery");
    console.log("  4. Edit or delete it");
    console.log(
      `  5. Access via URL: http://localhost:5174/product/${productData._id}\n`,
    );
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

createDemoProduct();
