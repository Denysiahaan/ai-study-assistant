# Quick Start Guide 🚀

Get your AI-Powered Study Assistant running in 5 minutes!

## Prerequisites ✅

- Node.js 20.19+ or 22.12+
- npm (comes with Node.js)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Installation Steps

### 1️⃣ Navigate to Project

```bash
cd ai-study-assistant
```

### 2️⃣ Install Dependencies

```bash
npm install
```

⏱️ This takes about 30-60 seconds.

### 3️⃣ Configure API Key

**Windows:**
```bash
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

Then edit `.env` and add your API key:
```
VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
```

### 4️⃣ Start Development Server

```bash
npm run dev
```

**Or use the start scripts:**

**Windows:**
```bash
start.bat
```

**Mac/Linux:**
```bash
chmod +x start.sh
./start.sh
```

### 5️⃣ Open in Browser

Navigate to: **http://localhost:5173**

🎉 **You're ready to learn!**

---

## First Steps

1. **Click "Start Learning"** on the landing page
2. **Select a subject** (e.g., Mathematics)
3. **Choose a mode** (e.g., Explain Mode)
4. **Ask a question** (e.g., "What is calculus?")
5. **Get AI-powered help!**

---

## Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install dependencies
npm install
```

---

## Troubleshooting

### ❌ "API key not configured"
**Solution**: Make sure `.env` file exists with your API key

### ❌ "Port already in use"
**Solution**: Vite will use the next available port automatically

### ❌ "Cannot find module"
**Solution**: Run `npm install` again

### ❌ Node version error
**Solution**: Update Node.js to 20.19+ or 22.12+

---

## Features to Try

- 🎨 **Dark Mode**: Click the moon icon
- 📥 **Export**: Hover over a chat and click download
- 🔍 **Search**: Use the search bar to find chats
- ✏️ **Rename**: Click the edit icon on any chat
- 🗑️ **Delete**: Click the trash icon to remove chats

---

## Need More Help?

- 📖 **Full Setup Guide**: See `SETUP_GUIDE.md`
- 📚 **Features List**: See `FEATURES.md`
- 🔧 **API Docs**: See `API_DOCUMENTATION.md`
- 📋 **Complete Info**: See `README.md`

---

## Quick Tips

💡 **Tip 1**: Press `Enter` to send, `Shift+Enter` for new line

💡 **Tip 2**: Switch subjects and modes anytime

💡 **Tip 3**: All chats are saved automatically

💡 **Tip 4**: Use Quiz Mode to test your knowledge

💡 **Tip 5**: Export important chats as PDF

---

**Happy Learning! 🎓**
