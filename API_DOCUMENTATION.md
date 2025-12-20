# API Documentation - PassionBots Platform

## Base URL
- **Production**: `https://passionbots-internship.pages.dev`
- **Latest**: `https://505d4301.passionbots-internship.pages.dev`

---

## Authentication

Most endpoints are public. Admin endpoints require authentication via session cookie or API key.

### Admin Authentication
```http
POST /api/admin/login
Content-Type: application/json

{
  "password": "admin_password"
}
```

**Response:**
```json
{
  "success": true,
  "session_id": "xxxxx"
}
```

---

## Enrollment APIs

### 1. Submit Enrollment

**Endpoint:** `POST /api/enroll`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+919876543210",
  "course": "iot-internship",
  "college": "IIT Delhi",
  "year": "3rd Year",
  "package": "complete"
}
```

**Response:**
```json
{
  "success": true,
  "enrollment_id": 123
}
```

**Courses:**
- `iot-internship` - IoT & Robotics Internship
- `drone-course` - Drone Development Course
- `ros2-course` - ROS2 Nano Degree
- `model-rocketry` - Model Rocketry Program
- `isro-program` - ISRO Space Technology Program

**Packages:**
- `program-only` - Without hardware kit
- `complete` - With full hardware kits

---

### 2. Get All Enrollments (Admin)

**Endpoint:** `GET /api/enrollments`

**Headers:**
```http
Cookie: session_id=xxxxx
```

**Response:**
```json
{
  "results": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+919876543210",
      "course": "iot-internship",
      "college": "IIT Delhi",
      "year": "3rd Year",
      "package": "complete",
      "created_at": "2025-12-20T10:30:00Z"
    }
  ]
}
```

---

## Shopping Cart APIs

### 1. Add to Cart

**Endpoint:** `POST /api/cart/add`

**Request Body:**
```json
{
  "session_id": "user_session_123",
  "course": "isro-program",
  "package": "complete",
  "price": 14999
}
```

**Response:**
```json
{
  "success": true,
  "cart_id": 456,
  "expires_at": "2025-12-20T11:00:00Z"
}
```

**Note:** Cart items expire after 30 minutes.

---

### 2. Get Cart Items

**Endpoint:** `GET /api/cart/:session_id`

**Example:** `GET /api/cart/user_session_123`

**Response:**
```json
{
  "results": [
    {
      "id": 456,
      "session_id": "user_session_123",
      "course": "isro-program",
      "package": "complete",
      "price": 14999,
      "created_at": "2025-12-20T10:30:00Z",
      "expires_at": "2025-12-20T11:00:00Z"
    }
  ]
}
```

---

### 3. Remove from Cart

**Endpoint:** `DELETE /api/cart/:id`

**Example:** `DELETE /api/cart/456`

**Response:**
```json
{
  "success": true
}
```

---

### 4. Clear Expired Items

**Endpoint:** `POST /api/cart/clear-expired`

**Request Body:**
```json
{
  "session_id": "user_session_123"
}
```

**Response:**
```json
{
  "success": true,
  "removed_count": 2
}
```

---

## Coupon APIs

### 1. Validate Coupon

**Endpoint:** `POST /api/coupons/validate`

**Request Body:**
```json
{
  "code": "ISRO2026",
  "amount": 14999
}
```

**Response (Valid):**
```json
{
  "valid": true,
  "discount": 1500,
  "final_amount": 13499,
  "coupon": {
    "code": "ISRO2026",
    "discount_type": "fixed",
    "discount_value": 1500
  }
}
```

**Response (Invalid):**
```json
{
  "valid": false,
  "message": "Invalid or expired coupon"
}
```

---

### 2. Create Coupon (Admin)

**Endpoint:** `POST /api/coupons`

**Headers:**
```http
Cookie: session_id=xxxxx
```

**Request Body:**
```json
{
  "code": "NEWYEAR25",
  "discount_type": "percentage",
  "discount_value": 20,
  "min_amount": 5000,
  "max_uses": 100,
  "valid_until": "2025-01-31T23:59:59Z"
}
```

**Discount Types:**
- `percentage` - Percentage discount (e.g., 20 = 20%)
- `fixed` - Fixed amount discount (e.g., 1500 = ₹1,500)

**Response:**
```json
{
  "success": true,
  "coupon_id": 10
}
```

---

### 3. List All Coupons (Admin)

**Endpoint:** `GET /api/coupons`

**Headers:**
```http
Cookie: session_id=xxxxx
```

**Response:**
```json
{
  "results": [
    {
      "id": 10,
      "code": "NEWYEAR25",
      "discount_type": "percentage",
      "discount_value": 20,
      "min_amount": 5000,
      "max_uses": 100,
      "used_count": 15,
      "valid_from": null,
      "valid_until": "2025-01-31T23:59:59Z",
      "active": true,
      "created_at": "2025-12-20T10:00:00Z"
    }
  ]
}
```

---

### 4. Deactivate Coupon (Admin)

**Endpoint:** `PUT /api/coupons/:code/deactivate`

**Example:** `PUT /api/coupons/NEWYEAR25/deactivate`

**Headers:**
```http
Cookie: session_id=xxxxx
```

**Response:**
```json
{
  "success": true
}
```

---

## Payment APIs (Razorpay Integration)

### 1. Create Payment Order

**Endpoint:** `POST /api/payment/create-order`

**Request Body:**
```json
{
  "session_id": "user_session_123",
  "amount": 14999,
  "discount": 1500,
  "coupon_code": "ISRO2026"
}
```

**Response:**
```json
{
  "success": true,
  "order_id": "ORDER_1703068800_abc123",
  "amount": 13499,
  "currency": "INR"
}
```

---

### 2. Verify Payment

**Endpoint:** `POST /api/payment/verify`

**Request Body:**
```json
{
  "order_id": "ORDER_1703068800_abc123",
  "payment_id": "pay_razorpay_xyz789",
  "payment_method": "upi",
  "signature": "razorpay_signature_hash"
}
```

**Response:**
```json
{
  "success": true,
  "verified": true,
  "order_status": "completed"
}
```

---

### 3. Get Order Status

**Endpoint:** `GET /api/payment/order/:order_id`

**Example:** `GET /api/payment/order/ORDER_1703068800_abc123`

**Response:**
```json
{
  "order_id": "ORDER_1703068800_abc123",
  "session_id": "user_session_123",
  "amount": 14999,
  "discount": 1500,
  "final_amount": 13499,
  "coupon_code": "ISRO2026",
  "status": "completed",
  "payment_id": "pay_razorpay_xyz789",
  "payment_method": "upi",
  "created_at": "2025-12-20T10:30:00Z"
}
```

**Order Statuses:**
- `pending` - Payment not yet completed
- `completed` - Payment successful
- `failed` - Payment failed

---

## Analytics APIs

### 1. Track Event

**Endpoint:** `POST /api/analytics/track`

**Request Body:**
```json
{
  "visitor_id": "visitor_abc123",
  "page": "/isro-program",
  "action": "page_view",
  "metadata": {
    "referrer": "https://google.com",
    "device": "mobile",
    "browser": "Chrome"
  }
}
```

**Response:**
```json
{
  "success": true
}
```

**Common Actions:**
- `page_view` - User viewed a page
- `button_click` - User clicked a button
- `form_submit` - User submitted a form
- `add_to_cart` - User added item to cart
- `checkout_start` - User started checkout
- `payment_complete` - User completed payment

---

### 2. Get Analytics Summary (Admin)

**Endpoint:** `GET /api/analytics/summary`

**Headers:**
```http
Cookie: session_id=xxxxx
```

**Query Parameters:**
- `start_date` (optional): Start date in ISO format
- `end_date` (optional): End date in ISO format
- `page` (optional): Filter by specific page

**Example:** `GET /api/analytics/summary?start_date=2025-12-01&page=/isro-program`

**Response:**
```json
{
  "total_views": 5420,
  "unique_visitors": 3210,
  "top_pages": [
    { "page": "/isro-program", "views": 1250 },
    { "page": "/iot-internship", "views": 980 },
    { "page": "/drone-course", "views": 750 }
  ],
  "top_actions": [
    { "action": "page_view", "count": 5420 },
    { "action": "button_click", "count": 890 },
    { "action": "form_submit", "count": 340 }
  ]
}
```

---

### 3. Get Page Views by Date (Admin)

**Endpoint:** `GET /api/analytics/page-views`

**Headers:**
```http
Cookie: session_id=xxxxx
```

**Query Parameters:**
- `days` (optional): Number of days to fetch (default: 30)

**Response:**
```json
{
  "results": [
    { "date": "2025-12-20", "views": 245 },
    { "date": "2025-12-19", "views": 198 },
    { "date": "2025-12-18", "views": 302 }
  ]
}
```

---

## Admin Dashboard APIs

### 1. Get Dashboard Stats

**Endpoint:** `GET /api/admin/stats`

**Headers:**
```http
Cookie: session_id=xxxxx
```

**Response:**
```json
{
  "enrollments": {
    "total": 450,
    "today": 12,
    "this_week": 78,
    "this_month": 285
  },
  "revenue": {
    "total": 5678900,
    "today": 89994,
    "this_week": 456780,
    "this_month": 2345678
  },
  "visitors": {
    "total": 15420,
    "unique": 9876,
    "today": 340
  },
  "popular_courses": [
    { "course": "isro-program", "enrollments": 150 },
    { "course": "iot-internship", "enrollments": 120 },
    { "course": "drone-course", "enrollments": 95 }
  ]
}
```

---

### 2. Get Recent Enrollments

**Endpoint:** `GET /api/admin/enrollments/recent`

**Headers:**
```http
Cookie: session_id=xxxxx
```

**Query Parameters:**
- `limit` (optional): Number of results (default: 20, max: 100)

**Example:** `GET /api/admin/enrollments/recent?limit=10`

**Response:**
```json
{
  "results": [
    {
      "id": 450,
      "name": "Priya Sharma",
      "email": "priya@example.com",
      "course": "isro-program",
      "package": "complete",
      "created_at": "2025-12-20T11:45:00Z"
    }
  ]
}
```

---

### 3. Export Data (Admin)

**Endpoint:** `GET /api/admin/export/:type`

**Types:**
- `enrollments` - Export all enrollments
- `orders` - Export all orders
- `analytics` - Export analytics data

**Example:** `GET /api/admin/export/enrollments?format=csv`

**Query Parameters:**
- `format` (optional): `csv` or `json` (default: `csv`)
- `start_date` (optional): Start date filter
- `end_date` (optional): End date filter

**Headers:**
```http
Cookie: session_id=xxxxx
```

**Response:**
```csv
id,name,email,phone,course,package,created_at
1,John Doe,john@example.com,+919876543210,isro-program,complete,2025-12-20T10:30:00Z
```

---

## Error Responses

All API endpoints return consistent error responses:

**Format:**
```json
{
  "success": false,
  "error": "Error message here",
  "code": "ERROR_CODE"
}
```

**Common Error Codes:**
- `VALIDATION_ERROR` - Invalid request data
- `NOT_FOUND` - Resource not found
- `UNAUTHORIZED` - Authentication required
- `FORBIDDEN` - Insufficient permissions
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `SERVER_ERROR` - Internal server error

**HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

---

## Rate Limiting

All API endpoints are rate-limited to prevent abuse:

- **Public Endpoints**: 100 requests per minute per IP
- **Admin Endpoints**: 500 requests per minute per session
- **Payment Endpoints**: 10 requests per minute per session

**Rate Limit Headers:**
```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1703068920
```

---

## Webhooks (Coming Soon)

Future versions will support webhooks for:
- New enrollments
- Payment completions
- Coupon usage
- Cart abandonments

---

## SDK & Client Libraries

### JavaScript/TypeScript
```typescript
import { PassionBotsAPI } from '@passionbots/api-client';

const api = new PassionBotsAPI({
  baseUrl: 'https://passionbots-internship.pages.dev'
});

// Enroll a student
await api.enrollments.create({
  name: 'John Doe',
  email: 'john@example.com',
  course: 'isro-program',
  package: 'complete'
});

// Validate coupon
const result = await api.coupons.validate('ISRO2026', 14999);
console.log(result.discount); // 1500
```

---

## Testing

### Test Environment
- **Base URL**: `https://test.passionbots-internship.pages.dev`
- **Test Cards**: Use Razorpay test cards
- **Test Coupons**: `TEST10` (10% off), `TEST1000` (₹1000 off)

### Sample cURL Commands

**Enroll Student:**
```bash
curl -X POST https://passionbots-internship.pages.dev/api/enroll \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+919876543210",
    "course": "isro-program",
    "package": "complete"
  }'
```

**Validate Coupon:**
```bash
curl -X POST https://passionbots-internship.pages.dev/api/coupons/validate \
  -H "Content-Type: application/json" \
  -d '{
    "code": "ISRO2026",
    "amount": 14999
  }'
```

---

## Support

For API support and questions:
- **Email**: info@passionbots.in
- **WhatsApp**: +91 91373 61474
- **Documentation**: https://passionbots-internship.pages.dev/api-docs

---

**Last Updated**: December 20, 2025  
**API Version**: 1.0  
**Status**: Production
