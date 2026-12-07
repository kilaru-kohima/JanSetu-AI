
# 🌐 JanSetu AI

### Connecting Citizens to Government Benefits

JanSetu AI is an AI-powered multilingual full-stack web application designed to help Indian citizens discover government schemes, check potential eligibility, and access information in their preferred language.
## 🌐 Live Demo

- Frontend: https://jan-setu-ai-snowy.vercel.app
- Backend: https://jansetu-backend-oregon.onrender.com
- Schemes API: https://jansetu-backend-oregon.onrender.com/api/schemes

## 🎯 Problem Statement

Many citizens are unaware of government welfare schemes due to language barriers, limited awareness, and complex eligibility requirements.

JanSetu AI aims to bridge this gap through an accessible and user-friendly digital platform.

## ✨ Key Features

- AI-powered chatbot using Google Gemini
- English and Telugu language support
- Voice-based input and audio responses
- Database of 20 government schemes
- Government scheme search and category filters
- Preliminary eligibility checker
- Direct links to official government websites
- Responsive user interface

## 🛠️ Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | React.js, Vite, CSS |
| Backend | Java, Spring Boot |
| | Database | MySQL (Local), TiDB Cloud (Production) | MySQL |
| Artificial Intelligence | Google Gemini API |
| Voice Assistance | Web Speech API |
| API Communication | REST API |
| Version Control | Git and GitHub 
| Database | TiDB Cloud (MySQL-compatible) |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Spring Boot REST API]
    C --> D[MySQL Database]
    C --> E[Google Gemini API]
```

## 🚀 Running the Project

### Prerequisites

- Java 21
- Node.js and npm
- MySQL
- Gemini API Key

### Backend

Configure the MySQL database named `jansetu_db`.

Set the following environment variables:

- `DB_PASSWORD`
- `GEMINI_API_KEY`

Run the Spring Boot application using STS or Maven:

```bash
cd backend
mvnw.cmd spring-boot:run
```

Backend runs on port 8080.
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `FRONTEND_URL`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## 🔐 Security

API keys and database passwords are managed using environment variables rather than being hardcoded into the source code.

## 🌍 Social Impact

- Improves awareness of government welfare schemes
- Reduces language barriers
- Promotes digital inclusion
- Makes government scheme information more accessible
- Supports citizens through voice-based interaction

## 🔮 Future Enhancements

- Support for additional Indian languages
- More central and state government schemes
- Personalized scheme recommendations
- Application tracking
- Mobile application

## 📸 Project Screenshots

### 🏠 Home Page
![Home Page](screenshots/homepage.png)

### 📋 Government Schemes
![Government Schemes](screenshots/schemes.png)

### ✅ Eligibility Checker
![Eligibility Checker](screenshots/eligibility.png)

### 🤖 AI Chatbot
![AI Chatbot](screenshots/chatbot.png)

### 🌐 Telugu Language Support
![Telugu Interface](screenshots/telugu.png)

## ⚠️ Disclaimer

JanSetu AI is an independent educational and social impact project. It is not an official government platform. Users must verify final eligibility and scheme information through official government websites.

## 👩‍💻 Developer

**Kohima Kilaru**

B.Tech — KL University

GitHub: https://github.com/kilaru-kohima
