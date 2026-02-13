# Private Notes App

 [![License: MIT](https://img.shields.io/badge/license-MIT-blue)]()
🔗 **Live Demo:** [Private Notes](https://privaten.netlify.app/)
>A secure web application that allows users to create private notes, protect them with a password,and share them using a short link. Notes can be edited with auto-save support and summarized using AI.
---
## ✨ Features
* Create private notes
* Auto-generate short (6-character) shareable links
* Password-protected note access
* Auto-save while editing (no duplicate links)
* AI-powered note summarization
* Responsive UI (mobile + desktop)
* No account or login required
---
## 🛠 Tech Stack
### Frontend
* React
* Axios
* Tailwind CSS
### Backend
* Flask
* MongoDB
* Python
* Google Gemini API
---
## 📂 Project Structure
```
project-root/
├── backend/
│ ├── app.py
│ ├── routes/
│ | ├── notes.py
│ ├── services/
│ | ├── gemini.py
│ ├── utils/
│ | ├── code_utils.py
│ | ├── password_utils.py
│ ├── config.py
│ ├── db.py
│ └── requirements.txt
│
├── frontend/
│ ├── src/
│ | ├── assets
│ | ├── components
│ | | ├── Layout.jsx
│ | | ├── Navbar.jsx
│ | | ├── NoteApp.jsx
│ | ├── pages
│ | | ├── About.jsx
│ | | ├── Contact.jsx
│ | | ├── Home.jsx
│ | ├── main.jsx
│ ├── public/
│ | ├── _redirects
│ └── package.json
│
└── README.md
```
---
## ⚙️ Setup Instructions

## Installation

#### Clone the repository and install dependencies:
```bash
git clone https://github.com/kunal0395/Private_Notes.git
cd Private_Notes
```
### 1️⃣ Backend Setup
```bash
cd Backend
pip install -r requirements.txt
python app.py
```
#### Create a .env file inside Backend/: 
```bash
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```
#### Backend will run at:
```bash
http://127.0.0.1:5000
```
### 2️⃣ Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```
#### Create a .env file inside Frontend/: 
```bash
VITE_API_BASE_URL=http://127.0.0.1:5000
```
#### Frontend will run at:
```bash
http://localhost:5173
```
---
## How It Works
- #### User writes a note
- #### Backend generates:
- -  #### A short 6-character link
- -  #### A secure password
- #### Note content is hidden until the correct password is entered
- #### Editing the note updates the same link (no new links created)
- #### AI summary can be generated on demand
---
## 🔒 Security Notes
- #### Passwords are securely hashed before storing
- #### Notes are password-protected
- #### Note content is stored as plaintext in the database
- #### Encryption at rest was not implemented as it was outside the assignment scope
---
## Future Improvements
- #### End-to-end encryption for note content so even the database cannot read stored notes
- #### Note expiration / self-destruct options (auto delete after time or after first view)
- #### User authentication to allow users to manage multiple notes securely
- #### Rich text editor (bold, lists, links) instead of plain text
- #### Rate limiting & abuse protection to prevent spam or brute-force password attempts
- #### Improved AI summaries with selectable summary length and language support
---
## Screenshots
### Home Page
<img width="1351" height="613" alt="image" src="https://github.com/user-attachments/assets/c6b644b4-53e9-4252-9448-e0fda6a2fa54" />

### Note Page
<img width="1352" height="609" alt="image" src="https://github.com/user-attachments/assets/6c977ccf-47e9-4dc4-80f9-e4d984978790" />

---
## License
This project is licensed under the MIT License.
