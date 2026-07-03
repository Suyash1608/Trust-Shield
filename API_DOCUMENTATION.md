# TrustCover Backend API Documentation

This document outlines the API endpoints, request payloads, and expected response formats required to connect the TrustCover frontend to the future backend.

## 1. Global Setup & Standard Formats

The React frontend is configured to connect to the backend using `axios` with the following standards:

**Base URL**
By default, the application connects to `http://localhost:5000/api`. This can be configured via the `VITE_API_BASE_URL` environment variable.

**Authentication**
For protected routes, the frontend automatically attaches a JSON Web Token (JWT) in the headers:
```http
Authorization: Bearer <your_jwt_token>
```

**Standard Response Format**
The backend must consistently return JSON in this structure so the frontend's `useApi` hook can parse it properly:

*On Success (200 OK or 201 Created):*
```json
{
  "success": true,
  "data": { ... }, 
  "message": "Optional success message"
}
```

*On Error (400, 401, 500, etc.):*
```json
{
  "success": false,
  "message": "Detailed error message to show the user"
}
```
*(Note: Returning a `401 Unauthorized` status code triggers the frontend to automatically clear the local storage and redirect the user to the `/login` page).*

---

## 2. Authentication Endpoints

### `POST /api/auth/login`
- **Purpose**: Authenticates a user and returns a token.
- **Request Payload**:
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword123"
  }
  ```
- **Expected Response `data` Object**:
  ```json
  {
    "token": "eyJhbG...",
    "user": {
      "id": "123",
      "name": "John Doe",
      "email": "user@example.com",
      "role": "user" // or "admin" (Dictates routing)
    }
  }
  ```

### `POST /api/auth/register`
- **Purpose**: Creates a new user account.
- **Request Payload**:
  ```json
  {
    "name": "John Doe",
    "phone": "9876543210",
    "email": "user@example.com",
    "password": "securepassword123"
  }
  ```
- **Expected Response**: Same structure as `login` (returns token & user object to auto-login).

---

## 3. Quotes / Form Submission Endpoints

These are the endpoints where the multi-step React forms will submit their data for processing and quotation generation.

### `POST /api/quotes/motor` (Used for both Car and Bike)
- **Request Payload**:
  ```json
  {
    "make": "Hyundai",
    "model": "Creta", 
    "variant": "SX",
    "city": "Mumbai",
    "year": "2024",
    "countryCode": "+91",
    "fullName": "John Doe",
    "mobile": "9876543210",
    "whatsappUpdates": true
  }
  ```

### `POST /api/quotes/health`
- **Request Payload**: (Aggregated from the multi-step health flow)
  ```json
  {
    "members": ["self", "spouse", "son"], 
    "memberAges": {
      "self": 30,
      "spouse": 28,
      "son": 5
    },
    "city": "Mumbai",
    "fullName": "John Doe",
    "mobile": "9876543210",
    "countryCode": "+91",
    "medicalHistory": ["Diabetes", "None"] 
  }
  ```

### `POST /api/quotes/travel`
- **Request Payload**:
  ```json
  {
    "destination": "USA",
    "startDate": "2024-04-01",
    "endDate": "2024-04-10",
    "travellers": 2,
    "travellerAges": [28, 30]
  }
  ```

### `POST /api/quotes/life`
- **Request Payload**:
  ```json
  {
    "gender": "Male",
    "fullName": "John Doe",
    "dobDay": "15",
    "dobMonth": "08",
    "dobYear": "1990",
    "mobile": "9876543210",
    "countryCode": "+91"
  }
  ```

### `POST /api/quotes/investment`
- **Request Payload**:
  ```json
  {
    "fullName": "User Name",
    "email": "[EMAIL_ADDRESS]",
    "mobile": "9876543210",
    "countryCode": "+91"
  }
  ```

### `POST /api/quotes/commercial`
- **Request Payload**:
  ```json
  {
    "vehicleType": "Passenger Carrying",
    "category": "Taxi", 
    "subCategory": "Public", 
    "gvwRange": "1000-2000kg",
    "registrationYear": "2024",
    "isBrandNew": true
  }
  ```

---

## 4. User & Admin Dashboards (Protected Routes)

### `GET /api/user/profile`
- **Purpose**: Fetch details of the currently logged-in user.
- **Headers Needed**: `Authorization: Bearer <token>`
- **Expected Response**: User object (name, email, phone, past policies, etc.).

### `GET /api/user/dashboard`
- **Purpose**: Fetch data for the user dashboard (e.g., active policies, recent quotes).
- **Headers Needed**: `Authorization: Bearer <token>`
- **Expected Response**: Array of the user's active quotes or plans.

### `GET /api/admin/dashboard`
- **Purpose**: Fetch analytics, all users, or platform-wide active quotes for the Admin panel.
- **Headers Needed**: `Authorization: Bearer <token>` (Must belong to an admin user)

---

## 5. Public / Informational Endpoints

These endpoints are used by the unauthenticated, static public pages of the application.

### `GET /api/public/home`
- **Purpose**: Fetch dynamic content for the landing page (e.g., stats, active partners, testimonials).
- **Expected Response**:
  ```json
  {
    "success": true,
    "data": {
      "activeUsers": "10k+",
      "claimsSettled": "99%",
      "partners": [...]
    }
  }
  ```

### `GET /api/public/about`
- **Purpose**: Fetch content for the About Us page (team members, company history).
- **Expected Response**: Array of team members or company timeline data.

### `POST /api/public/contact` *(Optional)*
- **Purpose**: Receive messages from the "Contact Us" form. *(Note: Currently configured to use EmailJS in the frontend, but you can build this endpoint if you want to handle it on your backend instead)*.
- **Request Payload**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "subject": "Question about Health Insurance",
    "message": "I would like to know..."
  }
  ```

---

## Implementation Tip for Frontend

Currently, the frontend forms push data into React Router's `location.state` using `navigate()` to move to a dummy prices view. When the backend is ready, you will replace the `navigate(...)` functions in files like `src/features/quotes/pages/CarQuestions.jsx` (inside the `submitFinalForm` function) with standard HTTP POST requests using the `api.post()` utility or the generic `useApi` hook.
