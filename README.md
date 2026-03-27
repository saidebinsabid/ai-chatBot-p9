# 🤖 Picaso - AI Chatbot Agent

**🌐 Live Demo:** [https://saidebinsabid.github.io/ai-chatBot-p9/](https://saidebinsabid.github.io/ai-chatBot-p9/)

Welcome to **Picaso**, a beginner-friendly Voice and Text AI Chatbot! 
This project is an excellent starting point for anyone learning HTML, CSS, and JavaScript. It features a stunning, modern glassmorphism design and the ability to interact via text or microphone voice commands.

---

## 📖 Short Description
Picaso is a simple AI agent built directly for the browser. You can type messages into the chat box or use the built-in browser Speech Recognition to actually *talk* to Picaso. When you ask it questions, Picaso responds with completely custom logic! What makes this project special is that all the code is heavily commented to act like a self-guided tutorial for beginners. 

## 🛠️ Technology Required
This project is built using pure, raw Web Technologies (No Bootstrap attached!):
* **⚛️ HTML5**: For the basic structure and layout.
* **🎨 CSS3**: For the beautiful gradient colors, glassmorphism UI, and styling.
* **⚡ JavaScript (Vanilla ES6)**: For the robot's brain, handling logic, and the Web Speech API.

### 🔗 Direct CDN Links
We use **FontAwesome** for our beautiful microphone icon. Here is the direct CDN link required in the HTML `<head>`:
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3pBnMFcV7oQPJkl9QevSCWr3W6A==" crossorigin="anonymous" referrerpolicy="no-referrer" />
```

---

## 🚀 How to Setup
Zero installation required! Because this project uses pure web languages:
1. Simply download or clone this project folder.
2. Open the completely styled `index.html` file in your favorite modern browser (like Google Chrome or Microsoft Edge).
3. Ensure you have an internet connection (so the FontAwesome icons and Web Speech API load properly).
4. Start chatting!

---

## ⚙️ How It Works

### 🗣️ 1. Voice Recognition
When you click the **Microphone Button** 🎤, the JavaScript triggers the browser's built-in `window.webkitSpeechRecognition()`. The browser listens to your voice, translates your spoken words into text, and drops them directly into the input box!

### 💬 2. Sending Messages
When you click **Send** 📤, the script takes your text and creates a brand-new user message "bubble". Using CSS tricks, your bubble automatically floats to the right side of the screen and turns purple.

### 🧠 3. Picaso's AI Brain
After a 1-second delay (to feel natural), the `script.js` file reads what you sent and runs it through a series of simple `if/else` checks. 
* If you say *"hello"*, Picaso will greet you. 
* If you ask about a *"ticket"*, Picaso will give you the hotline entirely automatically! 
* The AI message is then built as a bubble that floats to the left and turns orange.

---
*Happy Coding! 💻✨*
