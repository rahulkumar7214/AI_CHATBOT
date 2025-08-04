## 🤖 AI Chatbot — Powered by Gemini AI
- ✅ **User Authentication** via **Email OTP Verification**
- 🧵 **Create & Manage Multiple Chats**
- 💬 **Real-time AI Conversations**
- 💾 **Auto-Save Chat History** to MongoDB
- 🕒 **Revisit Previous Conversations**
- ⚡ **Clean, Minimal UI** with smooth UX

## ✨ Features
```
-> 🧠 Gemini-powered responses to user prompts
-> 💬 Chat history saved per user session
-> 🔐 User authentication and session handling
-> 📁 View, delete, and create new chat sessions
-> ⚙️ React frontend with Tailwind CSS styling
-> 📡 RESTful backend using Express.js and MongoDB

```

## 🛠️ Tech Stack

| Tech          | Description                    |
|---------------|--------------------------------|
| React         | Frontend UI                    |
| Tailwind CSS  | Styling Framework              |
| Node.js       | Backend runtime                |
| Express.js    | API server                     |
| MongoDB       | Database (via Mongoose)        |
| JWT & bcrypt  | Auth handling                  |
| Gemini API    | AI responses                   |


## 📂 Folder Structure 
```
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ └── index.js
├── frontend/
│ ├── components/
│ ├── contexts/
│ ├── pages/
│ └── App.jsx 

```

## 🚀 Getting Started
1. Clone the repo
```
git clone https://github.com/yourusername/ai-chatbot.git
cd ai-chatbot
```
2. Setup Backend
```
cd backend
npm install
npm run dev
```

3. Setup Frontend
```
cd frontend
npm install
npm run dev
```

4. 🔑 Environment Variables
```
PORT=5000
Db_url=your_mongodb_connection_string
Password=your_app_password_or_email_password
Gmail=your_email_address
Activation_sec=your_activation_secret_key
Jwt_sec=your_jwt_secret_key
```
5. 🧪 Gemini API Setup
```
1.Get API key from Google AI Studio
2.Replace the key in ChatContext.jsx:
  url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=YOUR_API_KEY"
```

## ⭐ Acknowledgements

- 🙏 **[Google Gemini API](https://deepmind.google/technologies/gemini/)** – Powering the AI intelligence behind this chatbot.
- ⚛️ **[React](https://reactjs.org/)** – For building the user interface.
- 🎨 **[Tailwind CSS](https://tailwindcss.com/)** – For rapid and responsive styling.
- 🧩 **[MERN Stack Community](https://www.mongodb.com/mern-stack)** – For full-stack development resources and support.

