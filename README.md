# 🎉 Birthday Event Entry & Raffle System

A full-stack **event entry and raffle web application** built with **React and Firebase**, designed using real-world engineering practices including validation, security rules, admin access control, and responsive UI.

This project was built as a fun but technically serious way to manage a birthday dinner raffle while practicing **production-style full-stack development and deployment**.

---

## 🚀 Live Demo

🔗 **Hosted App:**  
https://semma-bday-7ab86.web.app

---

## 🧩 Features

### 👤 User Experience

- Clean and intuitive entry form
- Strong **client-side validation**
  - First & last name validation
  - Email **or** Instagram handle validation
  - US phone number validation
- **Hard submission cutoff**
  - Entries automatically close after configured date/time (EST)
  - UI switches to **“Draw Closed”** state
- Success confirmation with **auto-redirect**
- Fully **responsive design** (desktop & mobile)

---

### 🔐 Admin Dashboard

Secure admin-only interface for managing the raffle.

Features include:

- Admin login via **Firebase Authentication**
- Random **winner selection** from valid entries
- Instant winner display
- Ability to **re-pick a winner** if needed

---

### 🔒 Security & Data Integrity

Implemented using **Firestore Security Rules**.

Key protections:

- Public users can **only submit entries**
- Public users **cannot read entries**
- Only **admins can view entries**
- Only **admins can select winners**

Admin access is controlled via:

```
/admins/{uid}
```

Additional safeguards:

- Sensitive configuration stored in **.env**
- **Draw cutoff enforced in both UI and Firestore rules**

---

## 🛠 Tech Stack

| Layer | Technology |
|------|------------|
| Frontend | React (Vite) |
| Routing | React Router |
| Backend | Firebase Firestore |
| Authentication | Firebase Auth |
| Hosting | Firebase Hosting |
| Styling | Custom CSS |

---

## 📁 Project Structure

```
src/
├── assets/
│
├── components/
│   ├── CountdownTimer.jsx
│   ├── Footer.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── EntryForm.jsx
│   ├── Admin.jsx
│   ├── AdminLogin.jsx
│
├── firebase.js
├── App.jsx
├── main.jsx
├── App.css
├── index.css
```

---

## 🔐 Admin Authorization (How It Works)

1. Admin logs in via **Firebase Authentication**

2. Their Firebase UID is added manually to:

```
/admins/{uid}
```

3. Firestore security rules enforce:

- Only admins can **read entries**
- Only admins can **select winners**
- Public users can **create entries before cutoff**

---

## 🧪 Running Locally

Clone the repository and install dependencies:

```bash
npm install
npm run dev
```

Open the development server:

```
http://localhost:5173
```

---

## 🚀 Deployment

Build and deploy to Firebase:

```bash
npm run build
firebase deploy
```

This deploys:

- Frontend build (`dist/`)
- Firestore security rules
- Firestore indexes (if configured)

---

## 📱 Mobile Responsiveness

The application is optimized for both **desktop and mobile devices**.

Mobile improvements include:

- Safe viewport units (`svh`)
- Adaptive spacing and scaling
- Scroll-safe layout
- Non-overlapping footer

Tested on:

- Desktop Chrome / Safari
- Mobile Chrome / Safari
- Responsive device simulators

---

## 📌 Key Engineering Concepts Demonstrated

- Firestore **security rule design**
- **Admin access control** using Firebase Auth
- Preventing **unauthorized data access**
- Handling **time-based logic** (entry cutoff)
- Debugging **Firebase permission issues**
- Building **responsive UIs without breaking desktop layout**
- End-to-end **deployment using Firebase Hosting**

---

## 🧠 Possible Future Improvements

- Email or SMS **winner notifications**
- **Rate limiting / bot protection**
- Admin **audit logs**
- Server-synced **countdown timer**
- Entry **analytics dashboard**

---

## 👨‍💻 Author

**Dathwik Kollikonda**

🎓 Master's Student – Computer & Information Sciences  
💻 Interested in **Full-Stack Development, Cloud Technologies, and Scalable Systems**

🔗 LinkedIn  
https://www.linkedin.com/in/dathwik-kollikonda-23823b227/

---

⭐ If you found this project interesting, feel free to star the repository!
