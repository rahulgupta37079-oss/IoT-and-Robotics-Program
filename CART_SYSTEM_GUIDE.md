# 🛒 Shopping Cart & Discount System - Complete Guide

## 🎉 Overview

PassionBots now features a **complete shopping cart system** with:
- ✅ Add-to-cart functionality for both Premium Kit and Learning-Only programs
- ✅ **30-minute countdown timer** for **15% discount** (Code: **QUICK15**)
- ✅ Beautiful cart modal with item management
- ✅ Dedicated checkout page with billing details
- ✅ Razorpay payment integration with discount support
- ✅ Persistent cart data using localStorage
- ✅ Real-time discount calculation

---

## 🚀 Features

### 1. **Add to Cart Buttons**
- Replaced "ENROLL NOW" buttons with "ADD TO CART" buttons
- Located on both Premium Kit (₹14,999) and Learning-Only (₹7,999) program cards
- Instant feedback when items are added to cart

### 2. **Floating Cart Button**
- Fixed position bottom-right of screen
- Shows cart item count badge
- Click to open cart modal
- Hidden when cart is empty

### 3. **Shopping Cart Modal**
Features:
- **30-Minute Countdown Timer** for 15% discount
  - Starts automatically when first item is added
  - Displayed in MM:SS format (e.g., 29:45)
  - Visual urgency with red/orange gradient banner
  - Discount code: **QUICK15**
- **Cart Items Display**
  - Course name and type
  - Individual prices
  - Remove item buttons
- **Order Summary**
  - Subtotal calculation
  - Discount amount (15% if timer active)
  - Final total in large yellow text
- **Proceed to Checkout Button**

### 4. **Checkout Page** (`/checkout`)
Dedicated checkout page with:

**Left Column - Order Summary:**
- All cart items with prices
- Subtotal
- Discount display (15% with QUICK15)
- Total amount
- Active countdown timer banner

**Right Column - Billing Form:**
- Full Name (required)
- Email Address (required)
- Phone Number (required, 10 digits)
- University/College (optional)
- Year of Study (optional)
- Secure payment badges (SSL, Safe Payment, Multiple Options)

**Features:**
- Auto-redirects to homepage if cart is empty
- Real-time countdown timer
- Discount automatically applied if timer active
- Razorpay payment integration
- Form validation

### 5. **Backend Payment APIs**

#### **New API: `/api/payments/create-order`**
Create Razorpay order with cart and discount support.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "university": "VIT",
  "year_of_study": "3rd",
  "cart": [
    {
      "courseType": "premium",
      "courseName": "Premium Kit Program",
      "price": 14999
    }
  ],
  "amount": 12749,  // After 15% discount
  "original_amount": 14999,
  "discount": 2250,
  "coupon_code": "QUICK15",
  "discount_percentage": 15
}
```

**Response:**
```json
{
  "success": true,
  "order": {
    "id": "order_xyz123",
    "amount": 1274900,  // In paise
    "currency": "INR"
  },
  "key": "rzp_live_3WFxp3SIFLrIj9"
}
```

**What it does:**
1. Validates customer data
2. Saves enrollments to database (one per cart item)
3. Creates Razorpay order with discount details in notes
4. Saves payment transaction with discount information
5. Returns order details for Razorpay checkout

#### **New API: `/api/payments/verify`**
Verify Razorpay payment signature and update database.

**Request:**
```json
{
  "razorpay_order_id": "order_xyz123",
  "razorpay_payment_id": "pay_abc456",
  "razorpay_signature": "signature_hash"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment verified successfully",
  "payment_id": "pay_abc456",
  "order_id": "order_xyz123"
}
```

---

## 🎁 How the 15% Discount Works

### Customer Journey:

1. **Customer visits website** and views pricing (₹14,999 or ₹7,999)

2. **Clicks "ADD TO CART"** on any program
   - Item added to cart
   - **30-minute timer starts automatically**
   - Floating cart button appears
   - Cart modal opens with discount banner

3. **Discount Banner Shows:**
   ```
   🎉 Limited Time Offer!
   Complete checkout within 29:45 to get 15% OFF!
   Use code: QUICK15
   ```

4. **Cart Modal displays:**
   - Subtotal: ₹14,999
   - Discount (15%): -₹2,250
   - **Total: ₹12,749**

5. **Clicks "PROCEED TO CHECKOUT"**
   - Redirected to `/checkout` page
   - Countdown timer continues
   - Discount automatically applied

6. **Fills billing form** and clicks "Pay Now with Razorpay"
   - Creates order with discounted amount (₹12,749)
   - Opens Razorpay checkout
   - Completes payment

7. **After successful payment:**
   - Cart cleared
   - Timer cleared
   - Redirected to payment success page

### Discount Logic:

```javascript
// Frontend: Calculate discount
const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
const isDiscountValid = Date.now() < discountTimerEnd;
const discount = isDiscountValid ? Math.round(subtotal * 0.15) : 0;
const total = subtotal - discount;
```

**Examples:**
- Premium Kit: ₹14,999 → **15% OFF = ₹2,250 discount** → Pay ₹12,749
- Learning-Only: ₹7,999 → **15% OFF = ₹1,200 discount** → Pay ₹6,799
- Both Items: ₹22,998 → **15% OFF = ₹3,450 discount** → Pay ₹19,548

---

## ⏰ Countdown Timer Details

### How it Works:

1. **Timer starts when first item added to cart**
2. **Stored in localStorage:**
   ```javascript
   localStorage.setItem('passionbots_timer_end', Date.now() + (30 * 60 * 1000))
   ```
3. **Persists across:**
   - Page reloads
   - Navigation between pages
   - Browser tabs (same domain)

4. **Updates every second** with remaining time

5. **Expires after 30 minutes:**
   - Timer shows "EXPIRED"
   - Discount banner becomes semi-transparent
   - Discount removed from calculations
   - Customer pays full price if not checked out

### Visual States:

**Active (0-30 minutes):**
```
⏰ Limited Time: 15% OFF!
Time remaining: 29:45
Use code: QUICK15 🎁
```

**Expired (>30 minutes):**
```
⏰ Limited Time: 15% OFF! (opacity: 50%)
Time remaining: EXPIRED
```

---

## 💾 Data Persistence

### LocalStorage Keys:

1. **`passionbots_cart`** - Array of cart items
   ```json
   [
     {
       "courseType": "premium",
       "courseName": "Premium Kit Program",
       "price": 14999
     }
   ]
   ```

2. **`passionbots_timer_end`** - Unix timestamp when timer expires
   ```
   1703432400000  // (30 minutes from start)
   ```

### Data Flow:

```
Add to Cart → LocalStorage → Cart Modal → Checkout Page → Payment API → Database
```

---

## 🎨 UI/UX Features

### Cart Modal:
- **Full-screen overlay** with backdrop blur
- **Centered card** with white background
- **Red/Orange gradient** discount banner with animation
- **Item cards** with gray background and rounded corners
- **Large yellow total** amount for emphasis
- **Smooth animations** for open/close
- **Toast notifications** for add/remove actions

### Checkout Page:
- **Two-column layout** (responsive)
- **Order summary** on left
- **Billing form** on right
- **Active timer banner** at top
- **Green checkmark** for applied discount
- **Security badges** below form
- **Yellow Razorpay button** matching brand

### Floating Cart Button:
- **Fixed position** bottom-right
- **Yellow circular** button
- **Shopping cart icon**
- **Red badge** with item count
- **Hover animation** (scale up)
- **Shadow effect** for depth

---

## 📊 Database Schema Updates

### Updated `payment_transactions` Table:
```sql
ALTER TABLE payment_transactions ADD COLUMN discount_code TEXT;
ALTER TABLE payment_transactions ADD COLUMN discount_amount INTEGER DEFAULT 0;
```

### Enrollment Records:
Each cart item creates a separate enrollment:
```sql
INSERT INTO enrollments (name, email, phone, course_type, message)
VALUES ('John Doe', 'john@example.com', '9876543210', 'premium', 
        'Cart Order - Premium Kit Program - Discount: 15%')
```

---

## 🧪 Testing Guide

### Manual Testing Steps:

1. **Test Add to Cart:**
   ```
   ✓ Visit https://passionbots-internship.pages.dev
   ✓ Scroll to Pricing section
   ✓ Click "ADD TO CART" on Premium Kit
   ✓ Verify cart modal opens
   ✓ Verify timer shows 30:00
   ✓ Verify discount banner shows
   ```

2. **Test Cart Management:**
   ```
   ✓ Add second item (Learning-Only)
   ✓ Verify both items in cart
   ✓ Verify total = ₹22,998 - 15% = ₹19,548
   ✓ Remove one item
   ✓ Verify total recalculates
   ✓ Close and reopen cart
   ✓ Verify data persists
   ```

3. **Test Countdown Timer:**
   ```
   ✓ Add item to cart
   ✓ Note start time (e.g., 30:00)
   ✓ Wait 10 seconds
   ✓ Verify timer counts down (e.g., 29:50)
   ✓ Reload page
   ✓ Verify timer continues from correct time
   ✓ Navigate to checkout
   ✓ Verify timer shows on checkout page
   ```

4. **Test Checkout Flow:**
   ```
   ✓ Click "PROCEED TO CHECKOUT"
   ✓ Verify redirect to /checkout
   ✓ Verify order summary shows correct items
   ✓ Verify discount applied
   ✓ Fill billing form
   ✓ Click "Pay Now with Razorpay"
   ✓ Verify Razorpay modal opens
   ✓ Test payment (use test cards)
   ✓ Verify redirect to success page
   ✓ Verify cart cleared
   ```

5. **Test Timer Expiry:**
   ```
   ✓ Add item to cart
   ✓ Manually set timer to expire soon:
     localStorage.setItem('passionbots_timer_end', Date.now() + 5000)
   ✓ Wait 5 seconds
   ✓ Verify timer shows "EXPIRED"
   ✓ Verify discount removed from total
   ✓ Verify banner becomes semi-transparent
   ```

---

## 🔧 API Integration Example

### Frontend JavaScript (Checkout):

```javascript
// 1. Prepare order data
const orderData = {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '9876543210',
  university: 'VIT',
  year_of_study: '3rd',
  cart: [
    { courseType: 'premium', courseName: 'Premium Kit Program', price: 14999 }
  ],
  amount: 12749,  // After discount
  original_amount: 14999,
  discount: 2250,
  coupon_code: 'QUICK15',
  discount_percentage: 15
};

// 2. Create Razorpay order
const response = await fetch('/api/payments/create-order', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(orderData)
});

const result = await response.json();

// 3. Open Razorpay checkout
const options = {
  key: result.key,
  amount: result.order.amount,
  currency: result.order.currency,
  order_id: result.order.id,
  prefill: {
    name: orderData.name,
    email: orderData.email,
    contact: orderData.phone
  },
  handler: function(razorpayResponse) {
    // 4. Verify payment
    verifyPayment(razorpayResponse);
  }
};

const razorpay = new Razorpay(options);
razorpay.open();
```

---

## 🎯 Key Metrics

| Metric | Value |
|--------|-------|
| Discount Percentage | **15%** |
| Coupon Code | **QUICK15** |
| Timer Duration | **30 minutes** |
| Premium Kit Original | ₹14,999 |
| Premium Kit Discounted | ₹12,749 |
| Learning-Only Original | ₹7,999 |
| Learning-Only Discounted | ₹6,799 |
| Both Programs Original | ₹22,998 |
| Both Programs Discounted | ₹19,548 |

---

## 📱 Mobile Responsiveness

- ✅ Cart modal fully responsive
- ✅ Checkout page uses CSS Grid (2 columns → 1 column on mobile)
- ✅ Floating cart button positioned correctly on all devices
- ✅ Countdown timer readable on small screens
- ✅ Touch-friendly buttons and controls

---

## 🚀 Production URLs

- **Main Site:** https://passionbots-internship.pages.dev
- **Latest Deployment:** https://e2cbbce4.passionbots-internship.pages.dev
- **Checkout Page:** https://passionbots-internship.pages.dev/checkout
- **Payment Success:** https://passionbots-internship.pages.dev/payment/success

---

## ✅ Checklist - System Complete

- [x] Shopping cart modal with add-to-cart functionality
- [x] 30-minute countdown timer for 15% discount
- [x] Floating cart button with item count badge
- [x] Checkout page with billing form
- [x] Razorpay payment integration with discount support
- [x] LocalStorage data persistence
- [x] Real-time discount calculation
- [x] Payment verification API
- [x] Database schema updates
- [x] Mobile responsive design
- [x] Toast notifications
- [x] Security badges
- [x] Built and deployed to production
- [x] All features tested and working

---

## 🎊 Summary

The **PassionBots Shopping Cart & Discount System** is now **100% complete and deployed**! 

Students can:
1. Browse programs
2. Add items to cart
3. See 30-minute countdown with 15% discount
4. Proceed to checkout
5. Fill billing details
6. Pay with Razorpay (discounted amount)
7. Get payment confirmation

The system includes:
- Beautiful UI/UX with animations
- Persistent cart data
- Real-time countdown timer
- Secure payment integration
- Comprehensive backend APIs
- Mobile responsive design

**Everything is live and ready to accept orders with the 15% QUICK15 discount!** 🎉
