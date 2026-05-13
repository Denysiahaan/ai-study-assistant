# Setup Guide - AI-Powered Study Assistant

This guide will help you set up and run the AI-Powered Study Assistant application.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 20.19+ or 22.12+ (recommended)
  - Check your version: `node --version`
  - Download from: https://nodejs.org/

- **npm**: Usually comes with Node.js
  - Check your version: `npm --version`

- **OpenAI API Key**: Required for AI functionality
  - Get one from: https://platform.openai.com/api-keys

## Step-by-Step Setup

### 1. Navigate to Project Directory

```bash
cd ai-study-assistant
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React and React DOM
- React Router DOM
- Tailwind CSS
- Lucide React (icons)
- jsPDF (PDF export)
- Marked (Markdown parsing)
- And more...

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# On Windows
copy .env.example .env

# On Mac/Linux
cp .env.example .env
```

Edit the `.env` file and add your OpenAI API key:

```
VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Important**: 
- Replace `sk-your-actual-api-key-here` with your actual OpenAI API key
- Never commit your `.env` file to version control
- The `.env` file is already in `.gitignore`

### 4. Start Development Server

```bash
npm run dev
```

You should see output similar to:

```
  VITE v8.0.12  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### 5. Open in Browser

Open your browser and navigate to:
```
http://localhost:5173
```

You should see the landing page of the AI-Powered Study Assistant!

## Troubleshooting

### Issue: "Cannot find module" errors

**Solution**: Delete `node_modules` and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: "API key not configured" error

**Solution**: 
1. Make sure your `.env` file exists in the root directory
2. Verify the API key format: `VITE_OPENAI_API_KEY=sk-...`
3. Restart the development server after creating/editing `.env`

### Issue: Port 5173 already in use

**Solution**: 
- Kill the process using port 5173, or
- Vite will automatically use the next available port

### Issue: Tailwind styles not loading

**Solution**:
1. Make sure `tailwind.config.js` exists
2. Verify `postcss.config.js` exists
3. Check that `index.css` has Tailwind directives
4. Restart the dev server

### Issue: Node version too old

**Solution**:
- Update Node.js to version 20.19+ or 22.12+
- Download from: https://nodejs.org/

## Testing the Application

### 1. Test Landing Page
- Navigate to `http://localhost:5173`
- You should see the hero section with "Start Learning" button
- Click "Start Learning" to go to the chat page

### 2. Test Chat Functionality
- Select a subject (e.g., Mathematics)
- Select a mode (e.g., Explain Mode)
- Type a question and press Enter
- Wait for AI response

### 3. Test Features
- **New Chat**: Click "New Chat" button
- **Dark Mode**: Click the moon/sun icon
- **Search**: Type in the search bar
- **Export**: Hover over a chat and click download icon
- **Rename**: Hover over a chat and click edit icon
- **Delete**: Hover over a chat and click trash icon

## Building for Production

### Build the application:

```bash
npm run build
```

This creates optimized files in the `dist/` directory.

### Preview production build:

```bash
npm run preview
```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Add environment variable in Vercel dashboard:
   - Go to your project settings
   - Add `VITE_OPENAI_API_KEY` with your API key

### Deploy to Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Deploy:
```bash
netlify deploy --prod
```

3. Add environment variable in Netlify dashboard:
   - Go to Site settings > Environment variables
   - Add `VITE_OPENAI_API_KEY` with your API key

## Project Structure Overview

```
ai-study-assistant/
├── src/
│   ├── components/       # React components
│   ├── pages/           # Page components
│   ├── services/        # API services
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── .env                 # Environment variables (create this)
├── .env.example         # Environment template
├── index.html           # HTML template
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
└── README.md            # Documentation
```

## Getting Help

If you encounter any issues:

1. Check this guide's troubleshooting section
2. Review the main README.md
3. Check the browser console for errors (F12)
4. Verify your OpenAI API key is valid
5. Make sure all dependencies are installed

## Next Steps

Once the application is running:

1. Explore different subjects and modes
2. Try asking various questions
3. Test the export to PDF feature
4. Customize the system prompts in `src/utils/systemPrompt.js`
5. Modify the styling in `src/index.css` or component files

## Additional Resources

- **React Documentation**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/
- **Vite**: https://vitejs.dev/
- **OpenAI API**: https://platform.openai.com/docs/
- **React Router**: https://reactrouter.com/

---

**Happy Learning! 🎓**
