# Wolf Rescue & Rehabilitation Center

A responsive React.js + Firebase web application for a **Wolf Rescue & Rehabilitation Center** built around wildlife welfare, protected-contact sanctuary care, veterinary record tracking, and statutory compliance for India / Tamil Nadu.

> **Wildlife & Legal Notice:** A wolf is a wild animal, never a domestic dog or ordinary pet. All sample records in this repository are **fictional demonstration data** and must not be treated as real veterinary records, legal permissions, or recovery outcomes. Facilities must not operate without verified legal authorization from the Tamil Nadu Forest Department and competent wildlife authorities under the Wildlife (Protection) Act, 1972 (as amended).

---

## Project Structure

```text
wolf-rescue/
├── public/
│   └── images/
│       ├── hero-wolf.jpg
│       ├── enclosure-habitat.jpg
│       ├── indoor-den.jpg
│       └── wolf-enrichment.jpg
├── src/
│   ├── components/
│   │   ├── AdminDashboard.jsx
│   │   ├── DailyRoutineSection.jsx
│   │   ├── DietVetSection.jsx
│   │   ├── EnclosureSection.jsx
│   │   ├── EnrichmentSection.jsx
│   │   ├── Footer.jsx
│   │   ├── GallerySection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── LivingSpaceSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── RegulationsSection.jsx
│   │   ├── SafetyProtocolsSection.jsx
│   │   └── StaffVisitorSection.jsx
│   ├── context/
│   │   └── ToastContext.jsx
│   ├── data/
│   │   └── sampleData.js
│   ├── firebase/
│   │   ├── config.js
│   │   └── services.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── firebase.json
├── firestore.indexes.json
├── firestore.rules
├── index.html
├── package.json
├── storage.rules
└── vite.config.js
```

---

## Firestore Collections Schema

1. **`wolf_profile`**
   - `wolfName` (string), `species` (string), `age` (string), `rescueDate` (string), `rescueBackground` (string), `currentHealthStatus` (string), `recoveryProgress` (number 0–100), `profileImage` (string URL), `milestones` (array)
2. **`daily_care_logs`** (Staff-only)
   - `date` (string), `feedingRecords` (string), `waterMonitoring` (string), `activityObservations` (string), `behaviourObservations` (string), `caretakerNotes` (string)
3. **`medical_records`** (Staff-only)
   - `examDate` (string), `healthObservations` (string), `treatmentRecords` (string), `vaccinationRecords` (string), `medicationPrescribed` (string), `nextAppointment` (string)
4. **`enrichment_records`** (Staff-only)
   - `activityName` (string), `activityDate` (string), `activityDescription` (string), `responseObservations` (string)
5. **`staff_members`** (Staff-only)
   - `staffName` (string), `role` (string), `contactDetails` (string), `authorizationStatus` (`Authorized` | `Restricted` | `Pending Verification`)
6. **`visitor_records`** (Create-validated public safety acknowledgement; read/manage strictly staff-only)
   - `visitorName` (string), `visitDate` (string), `visitorCount` (number 1–20), `safetyAcknowledgement` (boolean `true`)
7. **`gallery_images`** (Public read, staff-only write)
   - `title` (string), `category` (string), `caption` (string), `imageUrl` (string)

---

## Local Installation & Running in VS Code

1. Open the `wolf-rescue` folder in VS Code:
   ```bash
   cd wolf-rescue
   code .
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Fill in your Firebase Web App SDK values (`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`).
   - Never place private Firebase Admin SDK service account JSON keys inside the frontend project.
   - *(Note: If `.env` is left blank, the app runs in Local Demonstration Preview mode using fictional sample data.)*
4. Start the development server from the VS Code terminal:
   ```bash
   npm run dev
   ```
5. Open the local URL shown by Vite (default `http://localhost:5173`). Use `/admin` or the **Admin Login** button to open the staff portal.

---

## Setting Up Authorized Staff in Firebase

1. Enable **Email/Password** authentication in **Firebase Console → Authentication → Sign-in method**.
2. Create a staff user in **Authentication → Users** and copy their **User UID**.
3. Authorize that UID using either method enforced by `firestore.rules` and `storage.rules`:
   - **Recommended:** Create a Firestore document at `staff_members/<USER_UID>` with:
     ```json
     {
       "staffName": "Dr. Sanctuary Vet",
       "role": "Lead Wildlife Veterinarian",
       "contactDetails": "+91-44-0000-0101",
       "authorizationStatus": "Authorized"
     }
     ```
   - **Or** assign an Auth custom claim `{ "staff": true }` via a secure server-side Admin script.

---

## Deploying to Firebase Hosting & Security Rules

1. Install Firebase CLI globally (if not installed):
   ```bash
   npm install -g firebase-tools
   ```
2. Sign in and select your Firebase project:
   ```bash
   firebase login
   firebase use --add
   ```
3. Build the production React bundle:
   ```bash
   npm run build
   ```
4. Deploy Hosting, Firestore Rules, Indexes, and Storage Rules:
   ```bash
   firebase deploy
   ```
