import { marked } from 'marked';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

// Configure marked options
marked.setOptions({
  breaks: true,
  gfm: true,
});

const MessageBubble = ({ message }) => {
  const [copiedCode, setCopiedCode] = useState(null);
  const isUser = message.role === 'user';

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(index);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const renderContent = () => {
    if (isUser) {
      return <div className="whitespace-pre-wrap">{message.content}</div>;
    }

    // Parse markdown for AI messages
    const html = marked(message.content);
    
    return (
      <div
        className="markdown-content"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  };

  // Extract code blocks for copy functionality
  const renderWithCodeCopy = () => {
    if (isUser) {
      return renderContent();
    }

    const codeBlockRegex = /```[\s\S]*?```/g;
    const codeBlocks = message.content.match(codeBlockRegex) || [];
    
    if (codeBlocks.length === 0) {
      return renderContent();
    }

    let content = message.content;
    const elements = [];
    let lastIndex = 0;
    let codeIndex = 0;

    codeBlocks.forEach((block) => {
      const blockIndex = content.indexOf(block, lastIndex);
      
      // Add text before code block
      if (blockIndex > lastIndex) {
        const textBefore = content.substring(lastIndex, blockIndex);
        elements.push(
          <div
            key={`text-${codeIndex}`}
            className="markdown-content"
            dangerouslySetInnerHTML={{ __html: marked(textBefore) }}
          />
        );
      }

      // Extract code content
      const codeContent = block.replace(/```[\w]*\n?/, '').replace(/```$/, '');
      
      // Add code block with copy button
      elements.push(
        <div key={`code-${codeIndex}`} className="relative group my-3">
          <button
            onClick={() => copyToClipboard(codeContent, codeIndex)}
            className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
            title="Copy code"
          >
            {copiedCode === codeIndex ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4 text-gray-300" />
            )}
          </button>
          <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <code>{codeContent}</code>
          </pre>
        </div>
      );

      lastIndex = blockIndex + block.length;
      codeIndex++;
    });

    // Add remaining text
    if (lastIndex < content.length) {
      const textAfter = content.substring(lastIndex);
      elements.push(
        <div
          key={`text-end`}
          className="markdown-content"
          dangerouslySetInnerHTML={{ __html: marked(textAfter) }}
        />
      );
    }

    return <div>{elements}</div>;
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={isUser ? 'chat-bubble-user' : 'chat-bubble-ai'}>
        {renderWithCodeCopy()}
      </div>
    </div>
  );
};

export default MessageBubble;
