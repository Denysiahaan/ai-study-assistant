import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import ChatInput from '../components/ChatInput';
import SubjectSelector from '../components/SubjectSelector';
import ModeSelector from '../components/ModeSelector';
import { 
  getConversations, 
  createConversation, 
  getConversation,
  updateConversation,
  deleteConversation,
  addMessage,
  getCurrentChatId,
  setCurrentChatId,
  renameConversation,
  getSettings,
  saveSettings,
} from '../utils/storage';
import { generateAIResponse, calculateConversationTokens } from '../services/aiService';
import { Activity } from 'lucide-react';
import jsPDF from 'jspdf';

const ChatPage = () => {
  const [conversations, setConversations] = useState([]);
  const [currentChatId, setCurrentChatIdState] = useState(null);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState('light');
  const [tokenCount, setTokenCount] = useState(0);

  // Load initial data
  useEffect(() => {
    const loadedConversations = getConversations();
    setConversations(loadedConversations);

    const savedChatId = getCurrentChatId();
    if (savedChatId && loadedConversations.find(c => c.id === savedChatId)) {
      loadConversation(savedChatId);
    } else if (loadedConversations.length > 0) {
      loadConversation(loadedConversations[0].id);
    } else {
      handleNewChat();
    }

    const settings = getSettings();
    setTheme(settings.theme || 'light');
    applyTheme(settings.theme || 'light');
  }, []);

  // Update token count when conversation changes
  useEffect(() => {
    if (currentConversation) {
      const tokens = calculateConversationTokens(currentConversation.messages);
      setTokenCount(tokens);
    }
  }, [currentConversation]);

  const applyTheme = (newTheme) => {
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleToggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    applyTheme(newTheme);
    saveSettings({ theme: newTheme });
  };

  const loadConversation = (id) => {
    const conv = getConversation(id);
    if (conv) {
      setCurrentConversation(conv);
      setCurrentChatIdState(id);
      setCurrentChatId(id);
    }
  };

  const handleNewChat = () => {
    const newConv = createConversation();
    setConversations(getConversations());
    loadConversation(newConv.id);
  };

  const handleSelectChat = (id) => {
    loadConversation(id);
  };

  const handleDeleteChat = (id) => {
    deleteConversation(id);
    const updatedConversations = getConversations();
    setConversations(updatedConversations);

    if (currentChatId === id) {
      if (updatedConversations.length > 0) {
        loadConversation(updatedConversations[0].id);
      } else {
        handleNewChat();
      }
    }
  };

  const handleRenameChat = (id, newTitle) => {
    renameConversation(id, newTitle);
    setConversations(getConversations());
    if (currentChatId === id) {
      loadConversation(id);
    }
  };

  const handleSubjectChange = (newSubject) => {
    if (currentConversation) {
      updateConversation(currentConversation.id, { subject: newSubject });
      loadConversation(currentConversation.id);
    }
  };

  const handleModeChange = (newMode) => {
    if (currentConversation) {
      updateConversation(currentConversation.id, { mode: newMode });
      loadConversation(currentConversation.id);
    }
  };

  const handleSendMessage = async (content) => {
    if (!currentConversation) return;

    // Add user message
    const userMessage = { role: 'user', content };
    addMessage(currentConversation.id, userMessage);
    
    // Reload conversation to get updated messages
    const updatedConv = getConversation(currentConversation.id);
    setCurrentConversation(updatedConv);
    setConversations(getConversations());

    // Generate AI response
    setIsLoading(true);
    try {
      const response = await generateAIResponse(
        updatedConv.messages,
        updatedConv.subject,
        updatedConv.mode
      );

      // Add AI message
      const aiMessage = { role: 'assistant', content: response.content };
      addMessage(currentConversation.id, aiMessage);

      // Reload conversation
      const finalConv = getConversation(currentConversation.id);
      setCurrentConversation(finalConv);
      setConversations(getConversations());
    } catch (error) {
      console.error('Error generating response:', error);
      
      // Add error message
      const errorMessage = {
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message}\n\nPlease make sure your OpenAI API key is configured correctly in the .env file.`,
      };
      addMessage(currentConversation.id, errorMessage);
      
      const finalConv = getConversation(currentConversation.id);
      setCurrentConversation(finalConv);
      setConversations(getConversations());
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportChat = (id) => {
    const conv = getConversation(id);
    if (!conv) return;

    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    const maxWidth = pageWidth - 2 * margin;
    let yPosition = margin;

    // Title
    pdf.setFontSize(16);
    pdf.setFont(undefined, 'bold');
    pdf.text(conv.title, margin, yPosition);
    yPosition += 10;

    // Metadata
    pdf.setFontSize(10);
    pdf.setFont(undefined, 'normal');
    pdf.text(`Subject: ${conv.subject} | Mode: ${conv.mode}`, margin, yPosition);
    yPosition += 5;
    pdf.text(`Date: ${new Date(conv.createdAt).toLocaleString()}`, margin, yPosition);
    yPosition += 15;

    // Messages
    pdf.setFontSize(11);
    conv.messages.forEach((msg, index) => {
      // Check if we need a new page
      if (yPosition > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
      }

      // Role label
      pdf.setFont(undefined, 'bold');
      const roleLabel = msg.role === 'user' ? 'You:' : 'AI:';
      pdf.text(roleLabel, margin, yPosition);
      yPosition += 7;

      // Message content
      pdf.setFont(undefined, 'normal');
      const lines = pdf.splitTextToSize(msg.content, maxWidth);
      
      lines.forEach(line => {
        if (yPosition > pageHeight - margin) {
          pdf.addPage();
          yPosition = margin;
        }
        pdf.text(line, margin, yPosition);
        yPosition += 6;
      });

      yPosition += 5; // Space between messages
    });

    pdf.save(`${conv.title.replace(/[^a-z0-9]/gi, '_')}.pdf`);
  };

  if (!currentConversation) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        conversations={conversations}
        currentChatId={currentChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        onRenameChat={handleRenameChat}
        onExportChat={handleExportChat}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
      
      <div className="flex-1 flex flex-col">
        {/* Top Controls */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <SubjectSelector
                value={currentConversation.subject}
                onChange={handleSubjectChange}
              />
              <ModeSelector
                value={currentConversation.mode}
                onChange={handleModeChange}
              />
            </div>
            
            {/* Token Counter */}
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Activity className="w-4 h-4" />
              <span>~{tokenCount} tokens</span>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <ChatWindow
          messages={currentConversation.messages}
          isLoading={isLoading}
        />

        {/* Input Area */}
        <ChatInput
          onSend={handleSendMessage}
          disabled={isLoading}
        />
      </div>
    </div>
  );
};

export default ChatPage;
