# FundRaise API Documentation

## Base URL
```
http://localhost:8000/api
```

## Authentication
All protected endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <your_access_token>
```

## Response Format
All responses are in JSON format.

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register/`

Request:
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword",
  "password_confirm": "securepassword",
  "first_name": "John",
  "last_name": "Doe"
}
```

Response (201):
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "profile": {
      "bio": null,
      "avatar_url": null,
      "phone_number": null,
      "city": null,
      "country": null,
      "total_donated": 0
    }
  }
}
```

### Login User
**POST** `/auth/login/`

Request:
```json
{
  "username": "john_doe",
  "password": "securepassword"
}
```

Response (200):
```json
{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "profile": {...}
  }
}
```

---

## 📢 Campaign Endpoints

### Get All Campaigns
**GET** `/campaigns/`

Query Parameters:
- `page`: Page number (default: 1)
- `page_size`: Results per page (default: 10)

Response (200):
```json
{
  "count": 25,
  "next": "http://localhost:8000/api/campaigns/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "title": "Help Build a School",
      "description": "We need funds to build a school...",
      "goal_amount": "50000.00",
      "current_amount": "12500.00",
      "category": "education",
      "image_url": "https://example.com/image.jpg",
      "created_at": "2024-01-15T10:30:00Z",
      "creator": {
        "id": 1,
        "username": "john_doe",
        "email": "john@example.com"
      },
      "progress_percentage": 25.0,
      "is_active": true,
      "donation_count": 5
    }
  ]
}
```

### Get Campaign Details
**GET** `/campaigns/{id}/`

Response (200):
```json
{
  "id": 1,
  "title": "Help Build a School",
  "description": "We need funds to build a school...",
  "goal_amount": "50000.00",
  "current_amount": "12500.00",
  "category": "education",
  "image_url": "https://example.com/image.jpg",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-16T12:00:00Z",
  "end_date": "2024-12-31T23:59:59Z",
  "creator": {...},
  "comments": [
    {
      "id": 1,
      "user": {...},
      "content": "This is a great campaign!",
      "created_at": "2024-01-15T11:00:00Z",
      "updated_at": "2024-01-15T11:00:00Z"
    }
  ],
  "donations": [
    {
      "id": 1,
      "donor": {...},
      "amount": "500.00",
      "message": "Happy to help!",
      "created_at": "2024-01-15T10:45:00Z",
      "is_anonymous": false
    }
  ],
  "progress_percentage": 25.0,
  "is_active": true,
  "donation_count": 5
}
```

### Create Campaign
**POST** `/campaigns/` (Authenticated)

Request:
```json
{
  "title": "Help Build a School",
  "description": "We need funds to build a school...",
  "goal_amount": "50000.00",
  "category": "education",
  "image_url": "https://example.com/image.jpg",
  "end_date": "2024-12-31T23:59:59Z"
}
```

Response (201):
```json
{
  "id": 1,
  "title": "Help Build a School",
  "description": "We need funds to build a school...",
  "goal_amount": "50000.00",
  "current_amount": "0.00",
  "category": "education",
  "image_url": "https://example.com/image.jpg",
  "created_at": "2024-01-15T10:30:00Z",
  "creator": {...},
  "progress_percentage": 0.0,
  "is_active": true,
  "donation_count": 0
}
```

### Update Campaign
**PUT** `/campaigns/{id}/` (Owner only)

Request:
```json
{
  "title": "Updated Title",
  "description": "Updated description...",
  "goal_amount": "75000.00"
}
```

Response (200):
Same as campaign detail

### Delete Campaign
**DELETE** `/campaigns/{id}/` (Owner only)

Response (204): No content

### Get My Campaigns
**GET** `/campaigns/my_campaigns/` (Authenticated)

Response (200): Array of campaigns created by the user

### Get Funded Campaigns
**GET** `/campaigns/funded_campaigns/` (Authenticated)

Response (200): Array of campaigns the user has donated to

### Donate to Campaign
**POST** `/campaigns/{id}/donate/` (Authenticated)

Request:
```json
{
  "amount": "100.00",
  "message": "Happy to help!",
  "is_anonymous": false
}
```

Response (201):
```json
{
  "id": 1,
  "donor": {...},
  "amount": "100.00",
  "message": "Happy to help!",
  "created_at": "2024-01-15T11:00:00Z",
  "is_anonymous": false
}
```

### Comment on Campaign
**POST** `/campaigns/{id}/comment/` (Authenticated)

Request:
```json
{
  "content": "This is a great campaign!"
}
```

Response (201):
```json
{
  "id": 1,
  "user": {...},
  "content": "This is a great campaign!",
  "created_at": "2024-01-15T11:00:00Z",
  "updated_at": "2024-01-15T11:00:00Z"
}
```

---

## 👤 User Endpoints

### Get Current User Profile
**GET** `/users/me/` (Authenticated)

Response (200):
```json
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "profile": {
    "bio": "I love helping others",
    "avatar_url": "https://example.com/avatar.jpg",
    "phone_number": "+1234567890",
    "city": "New York",
    "country": "USA",
    "total_donated": "1500.00"
  }
}
```

### Update User Profile
**PUT** `/users/update_profile/` (Authenticated)

Request:
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "bio": "I love helping others",
  "avatar_url": "https://example.com/avatar.jpg",
  "phone_number": "+1234567890",
  "city": "New York",
  "country": "USA"
}
```

Response (200):
Same as get profile

### Get User Details
**GET** `/users/{id}/` (Authenticated)

Response (200):
Same as get profile

---

## 💰 Donation Endpoints

### Get All Donations
**GET** `/donations/`

Query Parameters:
- `page`: Page number
- `page_size`: Results per page

Response (200):
```json
{
  "count": 50,
  "next": "...",
  "previous": null,
  "results": [
    {
      "id": 1,
      "donor": {...},
      "amount": "100.00",
      "message": "Happy to help!",
      "created_at": "2024-01-15T11:00:00Z",
      "is_anonymous": false
    }
  ]
}
```

### Get My Donations
**GET** `/donations/my_donations/` (Authenticated)

Response (200):
Array of donations by the current user

---

## 💬 Comment Endpoints

### Get All Comments
**GET** `/comments/`

Response (200):
Array of all comments

### Create Comment
**POST** `/comments/` (Authenticated)

Request:
```json
{
  "campaign": 1,
  "content": "Great campaign!"
}
```

Response (201):
```json
{
  "id": 1,
  "user": {...},
  "campaign": 1,
  "content": "Great campaign!",
  "created_at": "2024-01-15T11:00:00Z",
  "updated_at": "2024-01-15T11:00:00Z"
}
```

### Update Comment
**PUT** `/comments/{id}/` (Owner only)

Request:
```json
{
  "content": "Updated content"
}
```

Response (200):
Updated comment object

### Delete Comment
**DELETE** `/comments/{id}/` (Owner only)

Response (204): No content

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid input"
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "error": "Permission denied"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Rate Limiting
Default: 100 requests per hour

## Pagination
Default page size: 10 results per page

## Sorting
Results are sorted by created_at (newest first)

---

## Example JavaScript Usage with Axios

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Example: Get all campaigns
async function getCampaigns() {
  try {
    const response = await api.get('/campaigns/');
    console.log(response.data);
  } catch (error) {
    console.error('Error:', error.response.data);
  }
}

// Example: Create a campaign
async function createCampaign(data) {
  try {
    const response = await api.post('/campaigns/', data);
    console.log(response.data);
  } catch (error) {
    console.error('Error:', error.response.data);
  }
}

// Example: Donate to campaign
async function donateToCampaign(campaignId, donationData) {
  try {
    const response = await api.post(`/campaigns/${campaignId}/donate/`, donationData);
    console.log(response.data);
  } catch (error) {
    console.error('Error:', error.response.data);
  }
}
```

---

## WebSocket Support (Future)
Currently not implemented. Can be added for real-time notifications.

---

**API Version**: 1.0
**Last Updated**: 2024
