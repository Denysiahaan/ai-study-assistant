# AI-Powered Study Assistant

A modern, fully functional web application that helps students study more effectively using AI technology. Built with React, Tailwind CSS, and OpenAI API.

![AI Study Assistant](https://img.shields.io/badge/React-18.3-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8) ![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features

### Core Functionality
- **Multiple Study Modes**
  - 🔍 **Explain Mode**: Get detailed explanations with examples and analogies
  - ❓ **Quiz Mode**: Generate practice questions with answers
  - 📝 **Summary Mode**: Create concise bullet-point summaries

- **Subject Specialization**
  - Mathematics (with formulas and step-by-step solutions)
  - Programming (with code examples)
  - Database (with SQL examples)
  - Physics (with formulas and practical examples)
  - Chemistry (with equations)
  - Statistics (with formulas and interpretations)
  - General (adaptive to any topic)

### Advanced Features
- ✅ **Conversation Persistence**: All chats saved in LocalStorage
- ✅ **Chat History Management**: Resume, rename, delete conversations
- ✅ **Auto-generated Titles**: From first user message
- ✅ **Dark/Light Mode**: Toggle with persistent preference
- ✅ **Search Functionality**: Search through chat history
- ✅ **Export to PDF**: Download conversations as PDF files
- ✅ **Markdown Support**: Rich text formatting in AI responses
- ✅ **Code Highlighting**: Syntax highlighting for code blocks
- ✅ **Copy Code Button**: Easy code copying from responses
- ✅ **Token Counter**: Track conversation token usage
- ✅ **Typing Animation**: Visual feedback while AI is thinking
- ✅ **Responsive Design**: Works on desktop and mobile

## 🚀 Quick Start

### Prerequisites
- Node.js 20.19+ or 22.12+ (recommended)
- npm or yarn
- OpenAI API key

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd ai-study-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```
   VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
ai-study-assistant/
├── src/
│   ├── components/
│   │   ├── ChatInput.jsx          # Message input component
│   │   ├── ChatWindow.jsx         # Chat display area
│   │   ├── LandingHero.jsx        # Landing page hero section
│   │   ├── MessageBubble.jsx      # Individual message component
│   │   ├── ModeSelector.jsx       # Study mode selector
│   │   ├── Sidebar.jsx            # Conversation sidebar
│   │   └── SubjectSelector.jsx    # Subject selector
│   ├── pages/
│   │   ├── ChatPage.jsx           # Main chat interface
│   │   └── LandingPage.jsx        # Landing page
│   ├── services/
│   │   └── aiService.js           # OpenAI API integration
│   ├── utils/
│   │   ├── storage.js             # LocalStorage utilities
│   │   └── systemPrompt.js        # Dynamic prompt generation
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── .env.example                   # Environment variables template
├── tailwind.config.js             # Tailwind configuration
├── vite.config.js                 # Vite configuration
└── package.json                   # Dependencies
```

## 🎨 Tech Stack

- **Frontend Framework**: React 18.3 with Vite
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router DOM 7.1
- **AI Integration**: OpenAI API (GPT-3.5-turbo)
- **Icons**: Lucide React
- **PDF Export**: jsPDF
- **Markdown**: Marked
- **Storage**: LocalStorage API

## 💡 Usage Guide

### Getting Started
1. Click "Start Learning" on the landing page
2. Select your subject and study mode
3. Start asking questions!

### Study Modes

**Explain Mode** 🔍
- Best for understanding new concepts
- Provides detailed explanations with examples
- Use when you need in-depth understanding

**Quiz Mode** ❓
- Best for testing your knowledge
- Generates practice questions
- Use when you want to prepare for exams

**Summary Mode** 📝
- Best for quick reviews
- Creates concise bullet points
- Use when you need to review quickly

### Managing Conversations
- **New Chat**: Click the "New Chat" button
- **Switch Chats**: Click on any conversation in the sidebar
- **Rename**: Hover over a chat and click the edit icon
- **Delete**: Hover over a chat and click the trash icon
- **Export**: Hover over a chat and click the download icon
- **Search**: Use the search bar to find specific conversations

### Keyboard Shortcuts
- `Enter`: Send message
- `Shift + Enter`: New line in message
- `Esc`: Cancel editing conversation title

## 🔧 Configuration

### API Configuration
The app uses OpenAI's GPT-3.5-turbo model by default. You can modify the model in `src/services/aiService.js`:

```javascript
const requestBody = {
  model: 'gpt-3.5-turbo', // Change to 'gpt-4' if you have access
  temperature: 0.7,
  max_tokens: 2000,
};
```

### Customizing Subjects
Add or modify subjects in `src/utils/systemPrompt.js`:

```javascript
const SUBJECT_PROMPTS = {
  yourSubject: "Your custom prompt here...",
  // ... other subjects
};
```

### Customizing Modes
Add or modify modes in `src/utils/systemPrompt.js`:

```javascript
const MODE_PROMPTS = {
  yourMode: "Your custom mode prompt...",
  // ... other modes
};
```

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🚀 Deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Add your `VITE_OPENAI_API_KEY` in Vercel dashboard

### Netlify
1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy --prod`
3. Add your `VITE_OPENAI_API_KEY` in Netlify dashboard

### Environment Variables
Don't forget to add your environment variables in your deployment platform:
- `VITE_OPENAI_API_KEY`: Your OpenAI API key

## 🎯 Features Checklist

- ✅ Landing page with hero section
- ✅ Chat interface with sidebar
- ✅ Multiple subjects (7 subjects)
- ✅ Multiple modes (3 modes)
- ✅ Dynamic system prompts
- ✅ Conversation persistence (LocalStorage)
- ✅ Resume previous conversations
- ✅ Auto-generated chat titles
- ✅ Rename conversations
- ✅ Delete conversations
- ✅ Search chat history
- ✅ Dark/Light mode toggle
- ✅ Export to PDF
- ✅ Markdown rendering
- ✅ Code syntax highlighting
- ✅ Copy code button
- ✅ Typing animation
- ✅ Token usage indicator
- ✅ Responsive design
- ✅ Error handling

## 🐛 Troubleshooting

### API Key Issues
- Make sure your `.env` file is in the root directory
- Verify your API key is valid and has credits
- Check that the key starts with `sk-`

### Build Issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm run build -- --force`

### Styling Issues
- Make sure Tailwind is properly configured
- Check that `index.css` imports Tailwind directives

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📧 Support

If you encounter any issues or have questions, please open an issue on GitHub.

## 🙏 Acknowledgments

- OpenAI for the GPT API
- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide for the beautiful icons

---

**Built with ❤️ for students everywhere**
