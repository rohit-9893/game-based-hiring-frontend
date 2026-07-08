# API Contract - Authentication

This document outlines the API contracts for authentication. The backend developer should implement these endpoints following the specifications below.

All requests and responses should use the `application/json` content type.

---

## 1. Login
Authenticates an existing user.

* **Endpoint:** `/auth/login`
* **Method:** `POST`
* **Headers:**
  ```http
  Content-Type: application/json
  ```

### Request
```json
{
  "email": "hr@company.com",
  "password": "password123"
}
```

### Response (200 OK)
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-hr-1",
    "name": "John HR",
    "email": "hr@company.com",
    "role": "HR",
    "companyId": "company-1",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=JohnHR"
  }
}
```

### Error Responses
* **400 Bad Request:** Missing email or password.
* **401 Unauthorized:** Invalid credentials.

---

## 2. Register
Registers a new user (HR, Candidate, etc.).

* **Endpoint:** `/auth/register`
* **Method:** `POST`
* **Headers:**
  ```http
  Content-Type: application/json
  ```

### Request
```json
{
  "name": "Alex Candidate",
  "email": "candidate@test.com",
  "password": "password123",
  "role": "CANDIDATE",
  "companyName": null
}
```

### Response (201 Created)
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-candidate-1",
    "name": "Alex Candidate",
    "email": "candidate@test.com",
    "role": "CANDIDATE",
    "companyId": null,
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=AlexCandidate"
  }
}
```

### Error Responses
* **400 Bad Request:** Validation failed or missing fields.
* **409 Conflict:** Email already registered.

---

## 3. Forgot Password
Triggers a password recovery flow.

* **Endpoint:** `/auth/forgot-password`
* **Method:** `POST`
* **Headers:**
  ```http
  Content-Type: application/json
  ```

### Request
```json
{
  "email": "candidate@test.com"
}
```

### Response (200 OK)
```json
{
  "success": true,
  "message": "Password reset instructions have been sent to your email address."
}
```

### Error Responses
* **400 Bad Request:** Invalid or missing email.
* **404 Not Found:** Email not registered.

---

## 4. Get Current User Profile
Retrieves the profile of the currently logged-in user.

* **Endpoint:** `/auth/me`
* **Method:** `GET`
* **Headers:**
  ```http
  Authorization: Bearer <token>
  ```

### Request
*(None)*

### Response (200 OK)
```json
{
  "id": "user-candidate-1",
  "name": "Alex Candidate",
  "email": "candidate@test.com",
  "role": "CANDIDATE",
  "companyId": null,
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=AlexCandidate"
}
```

### Error Responses
* **401 Unauthorized:** Invalid or expired token.
