🎉 Birthday Event Entry & Raffle System

React + Firebase

A full-stack birthday event entry and raffle web application built with React and Firebase, designed with real-world production practices in mind: validation, security rules, admin-only access, and responsive UI.

This project was built as a fun but technically serious way to manage a birthday dinner draw while learning end-to-end application deployment.

🚀 Live Demo

🔗 Hosted App: https://semma-bday-7ab86.web.app

🧩 Features
👤 User Experience

Clean and intuitive entry form

Strong client-side validation:

First & last name validation

Email or Instagram handle validation

US phone number validation

Hard submission cutoff

Entries automatically close after the configured date & time (EST)

UI switches to “Draw Closed” state

Success confirmation with auto-redirect

Fully responsive design (desktop & mobile)

🔐 Admin Functionality

Secure admin-only dashboard

Random winner selection from valid entries

Winner details displayed instantly

Ability to re-pick a winner if needed

🔒 Security & Data Integrity

Firestore security rules enforce:

Public users can only submit entries

No public access to entries or admin data

Only admins can read entries or select winners

Admin access controlled via Firestore:

/admins/{uid}


Sensitive configuration stored in .env

Draw cutoff enforced at both UI and Firestore rules level

🛠 Tech Stack

Frontend: React (Vite)

Routing: React Router

Backend / Database: Firebase Firestore

Authentication: Firebase Auth

Hosting: Firebase Hosting

Styling: Custom CSS (desktop-first, mobile-optimized)

📁 Project Structure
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

🔐 Admin Authorization (How It Works)

Admin logs in using Firebase Authentication

Their Firebase UID is added manually to:

/admins/{uid}


Firestore rules enforce:

Only admins can read entries

Only admins can select or update winners

Public users can only create entries (before cutoff)

🧪 Running Locally
npm install
npm run dev


Then open:

http://localhost:5173

🚀 Deployment
npm run build
firebase deploy


This deploys:

Updated UI (dist/)

Firestore security rules

Indexes (if any)

📱 Mobile Responsiveness

Desktop layout preserved exactly

Mobile optimizations include:

Safe viewport units (svh)

Adaptive spacing and scaling

Scroll-safe layout

Non-overlapping footer

Tested on:

Desktop Chrome / Safari

Mobile Chrome & Safari

Responsive device simulators

📌 What I Learned

Designing Firestore security rules for real-world use

Admin-only access control using Firebase Auth

Preventing unwanted data access

Handling time-based logic (cutoff enforcement)

Debugging Firebase permission and deployment issues

Building responsive UIs without breaking desktop layout

End-to-end deployment with Firebase Hosting

🧠 Possible Future Improvements

Email or SMS notifications for winners

Rate limiting / bot protection

Admin audit logs

Server-synced countdown timer

Analytics for entry trends

👋 About Me

Built by Dathwik Kollikonda
🎓 Master’s student in Computer & Information Sciences
💻 Interested in full-stack development, cloud technologies, and scalable systems

🔗 LinkedIn:
https://www.linkedin.com/in/dathwik-k-23823b227/
