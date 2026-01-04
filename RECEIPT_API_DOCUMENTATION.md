# Donation Receipt System - API Documentation

## 🔵 USER ENDPOINTS

### 1. Create Payment Order
**POST** `/user/create-order`

**Headers:**
```json
{
  "Content-Type": "application/json"
}
```

**Payload:**
```json
{
  "campaignId": "6942ea48441db882885e8b70",
  "amount": 500,
  "fullName": "John Doe",
  "email": "john@example.com",
  "phoneNumber": "9876543210",
  "pan": "ABCDE1234F",
  "aadhaar": "123456789012",
  "address": "123 Main Street, Mumbai, Maharashtra - 400001"
}
```

**Required Fields:**
- `campaignId` (ObjectId)
- `amount` (Number, minimum 1)
- `fullName` (String)
- `email` (String)
- `phoneNumber` (String)

**Optional Fields:**
- `pan` (String)
- `aadhaar` (String)
- `address` (String)

**Response (200):**
```json
{
  "status": true,
  "message": "Order created successfully",
  "data": {
    "orderId": "order_PQRst123xyz",
    "amount": 50000,
    "currency": "INR",
    "keyId": "rzp_test_xxxxx",
    "campaignTitle": "Education for All",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phoneNumber": "9876543210"
  }
}
```

---

### 2. Verify Payment & Auto-Generate Receipt
**POST** `/user/verify-payment`

**Headers:**
```json
{
  "Content-Type": "application/json"
}
```

**Payload:**
```json
{
  "orderId": "order_PQRst123xyz",
  "paymentId": "pay_ABCdef456GHI",
  "signature": "generated_razorpay_signature_hash"
}
```

**Response (200):**
```json
{
  "status": true,
  "message": "Payment verified successfully",
  "data": {
    "paymentId": "pay_ABCdef456GHI",
    "orderId": "order_PQRst123xyz",
    "amount": 500,
    "status": "captured",
    "receiptId": "677b2c8a1234567890abcdef",
    "receiptNo": "MDR/2024-2025/0001"
  }
}
```

---

### 3. Get My Donation Receipts
**GET** `/user/my-receipts?email=john@example.com`

**Query Parameters:**
- `email` (String, required) - User's email address

**Response (200):**
```json
{
  "status": true,
  "message": "Receipts retrieved successfully",
  "count": 3,
  "data": [
    {
      "_id": "677b2c8a1234567890abcdef",
      "receiptNo": "MDR/2024-2025/0001",
      "campaignId": {
        "_id": "6942ea48441db882885e8b70",
        "title": "Education for All",
        "image": "https://..."
      },
      "campaignName": "Education for All",
      "donorInfo": {
        "fullName": "John Doe",
        "email": "john@example.com",
        "phone": "9876543210",
        "pan": "ABCDE1234F",
        "aadhaar": "123456789012",
        "address": "123 Main Street, Mumbai, Maharashtra - 400001"
      },
      "amount": 500,
      "razorpayOrderId": "order_PQRst123xyz",
      "razorpayPaymentId": "pay_ABCdef456GHI",
      "paymentMethod": "Razorpay",
      "financialYear": "2024-2025",
      "status": "issued",
      "isDownloaded": false,
      "downloadedAt": null,
      "createdAt": "2024-12-30T10:30:00.000Z",
      "updatedAt": "2024-12-30T10:30:00.000Z"
    }
  ]
}
```

---

### 4. Get Specific Receipt by ID
**GET** `/user/receipt/:receiptId`

**Example:** `/user/receipt/677b2c8a1234567890abcdef`

**Response (200):**
```json
{
  "status": true,
  "message": "Receipt retrieved successfully",
  "data": {
    "_id": "677b2c8a1234567890abcdef",
    "receiptNo": "MDR/2024-2025/0001",
    "campaignId": {
      "_id": "6942ea48441db882885e8b70",
      "title": "Education for All",
      "image": "https://..."
    },
    "paymentId": {
      "_id": "677b2c8a1234567890abc123",
      "orderId": "order_PQRst123xyz",
      "paymentId": "pay_ABCdef456GHI",
      "amount": 500,
      "status": "captured"
    },
    "campaignName": "Education for All",
    "donorInfo": {
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "pan": "ABCDE1234F",
      "aadhaar": "123456789012",
      "address": "123 Main Street, Mumbai, Maharashtra - 400001"
    },
    "amount": 500,
    "razorpayOrderId": "order_PQRst123xyz",
    "razorpayPaymentId": "pay_ABCdef456GHI",
    "paymentMethod": "Razorpay",
    "financialYear": "2024-2025",
    "status": "issued",
    "isDownloaded": false,
    "downloadedAt": null,
    "createdAt": "2024-12-30T10:30:00.000Z",
    "updatedAt": "2024-12-30T10:30:00.000Z"
  }
}
```

---

### 5. Mark Receipt as Downloaded
**PUT** `/user/receipt/:receiptId/download`

**Example:** `/user/receipt/677b2c8a1234567890abcdef/download`

**Response (200):**
```json
{
  "status": true,
  "message": "Receipt marked as downloaded",
  "data": {
    "_id": "677b2c8a1234567890abcdef",
    "receiptNo": "MDR/2024-2025/0001",
    "status": "downloaded",
    "isDownloaded": true,
    "downloadedAt": "2024-12-30T11:00:00.000Z"
  }
}
```

---

## 🔴 ADMIN ENDPOINTS

**All admin endpoints require authentication headers:**
```json
{
  "authorization": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usertype": "Admin"
}
```

---

### 1. Get All Receipts (with Pagination & Filters)
**GET** `/admin/all-receipts`

**Query Parameters:**
- `page` (Number, default: 1)
- `limit` (Number, default: 20)
- `search` (String, optional) - Search by name, email, or receipt number
- `status` (String, optional) - Filter by status: "issued", "downloaded", "emailed"
- `startDate` (Date, optional) - Filter from date
- `endDate` (Date, optional) - Filter to date

**Example:** `/admin/all-receipts?page=1&limit=10&search=john&status=downloaded`

**Response (200):**
```json
{
  "status": true,
  "message": "Receipts retrieved successfully",
  "data": [
    {
      "_id": "677b2c8a1234567890abcdef",
      "receiptNo": "MDR/2024-2025/0001",
      "campaignId": {
        "_id": "6942ea48441db882885e8b70",
        "title": "Education for All",
        "image": "https://..."
      },
      "campaignName": "Education for All",
      "donorInfo": {
        "fullName": "John Doe",
        "email": "john@example.com",
        "phone": "9876543210",
        "pan": "ABCDE1234F",
        "aadhaar": "123456789012",
        "address": "123 Main Street, Mumbai"
      },
      "amount": 500,
      "razorpayOrderId": "order_PQRst123xyz",
      "razorpayPaymentId": "pay_ABCdef456GHI",
      "paymentMethod": "Razorpay",
      "financialYear": "2024-2025",
      "status": "downloaded",
      "isDownloaded": true,
      "downloadedAt": "2024-12-30T11:00:00.000Z",
      "createdAt": "2024-12-30T10:30:00.000Z",
      "updatedAt": "2024-12-30T11:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 45,
    "page": 1,
    "limit": 10,
    "totalPages": 5
  }
}
```

---

### 2. Get Specific Receipt by ID (Admin)
**GET** `/admin/receipt/:receiptId`

**Example:** `/admin/receipt/677b2c8a1234567890abcdef`

**Response:** (Same as User endpoint #4)

---

### 3. Get Receipt Statistics
**GET** `/admin/receipt-stats`

**Response (200):**
```json
{
  "status": true,
  "message": "Statistics retrieved successfully",
  "data": {
    "totalReceipts": 145,
    "downloadedReceipts": 120,
    "notDownloadedReceipts": 25,
    "totalAmount": 125000,
    "currentFinancialYear": "2024-2025",
    "currentYearReceipts": 89,
    "currentYearAmount": 78500
  }
}
```

---

## 📋 RECEIPT DATA MODEL

### DonationReceipt Schema
```javascript
{
  receiptNo: "MDR/2024-2025/0001",        // Auto-generated
  userId: ObjectId (optional),             // If user is logged in
  paymentId: ObjectId,                     // Reference to UserPayment
  campaignId: ObjectId,                    // Reference to Campaign
  campaignName: "Campaign Title",
  donorInfo: {
    fullName: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
    pan: "ABCDE1234F",
    aadhaar: "123456789012",
    address: "Full Address"
  },
  amount: 500,
  paymentMethod: "Razorpay",
  razorpayOrderId: "order_PQRst123xyz",
  razorpayPaymentId: "pay_ABCdef456GHI",
  financialYear: "2024-2025",              // Auto-calculated
  status: "issued",                         // issued | downloaded | emailed
  isDownloaded: false,
  downloadedAt: null,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔄 PAYMENT FLOW WITH RECEIPT

1. **Frontend** → `POST /user/create-order` with donor info
   - Collects: name, email, phone, pan, aadhaar, address
   - Backend creates payment record with all donor details

2. **Razorpay Payment Gateway** → User completes payment

3. **Frontend** → `POST /user/verify-payment`
   - Backend verifies signature
   - Updates campaign amounts & donors
   - **AUTO-CREATES receipt with unique number**
   - Returns receiptId & receiptNo

4. **Frontend** → `GET /user/receipt/:receiptId`
   - Fetch full receipt data
   - Generate PDF using jsPDF
   - Show preview + download button

5. **User Downloads PDF** → `PUT /user/receipt/:receiptId/download`
   - Mark as downloaded (optional tracking)

6. **My Donations Page** → `GET /user/my-receipts?email=user@email.com`
   - List all user's receipts
   - Re-download any receipt

---

## ⚙️ RECEIPT NUMBER FORMAT

**Pattern:** `MDR/YYYY-YYYY/NNNN`

**Example:** `MDR/2024-2025/0001`

- **MDR** - Donation Receipt prefix
- **YYYY-YYYY** - Financial Year (April to March)
- **NNNN** - Sequential number (auto-increment per financial year)

**Logic:**
- Financial year starts April 1st
- Numbers reset each financial year
- Auto-generated on receipt creation
- Guaranteed unique per financial year

---

## 🚨 ERROR RESPONSES

### 400 Bad Request
```json
{
  "status": false,
  "message": "Full name, email, and phone number are required"
}
```

### 404 Not Found
```json
{
  "status": false,
  "message": "Receipt not found"
}
```

### 500 Server Error
```json
{
  "status": false,
  "message": "Failed to create order. Please try again.",
  "error": "Detailed error message (development only)"
}
```

---

## 🎯 TESTING FLOW

### Step 1: Create Order
```bash
curl -X POST http://localhost:8196/user/create-order \
  -H "Content-Type: application/json" \
  -d '{
    "campaignId": "6942ea48441db882885e8b70",
    "amount": 500,
    "fullName": "Test User",
    "email": "test@example.com",
    "phoneNumber": "9876543210",
    "pan": "ABCDE1234F",
    "aadhaar": "123456789012",
    "address": "Test Address, Mumbai"
  }'
```

### Step 2: After Razorpay Payment, Verify
```bash
curl -X POST http://localhost:8196/user/verify-payment \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "order_from_step1",
    "paymentId": "pay_from_razorpay",
    "signature": "signature_from_razorpay"
  }'
```

### Step 3: Get Receipt
```bash
curl http://localhost:8196/user/receipt/677b2c8a1234567890abcdef
```

### Step 4: Get All User Receipts
```bash
curl http://localhost:8196/user/my-receipts?email=test@example.com
```

### Step 5: Admin - Get All Receipts
```bash
curl http://localhost:8196/admin/all-receipts \
  -H "authorization: YOUR_ADMIN_TOKEN" \
  -H "usertype: Admin"
```

---

## 📝 NEXT STEPS (Frontend)

1. Update payment form to collect: pan, aadhaar, address
2. Install jsPDF: `npm install jspdf`
3. Create ReceiptTemplate component
4. After payment success, fetch receipt data
5. Generate PDF with receipt design
6. Show download button
7. Create "My Donations" page
8. List all receipts with re-download option
