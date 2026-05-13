import { BookOpen, Brain, MessageSquare, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingHero = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Explain Difficult Concepts',
      description: 'Get clear, step-by-step explanations for any topic you\'re studying',
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Summarize Materials',
      description: 'Quickly understand key points from your lecture materials',
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'Generate Quizzes',
      description: 'Practice with AI-generated questions tailored to your topics',
    },
    {
      icon: <Save className="w-8 h-8" />,
      title: 'Save Chat History',
      description: 'Continue your learning journey across multiple sessions',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="gradient-bg text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            AI-Powered Study Assistant
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-indigo-100">
            Your personal AI tutor for every subject
          </p>
          <p className="text-lg mb-10 text-indigo-50 max-w-2xl mx-auto">
            Master any subject with personalized explanations, practice quizzes, and intelligent summaries. 
            Study smarter, not harder.
          </p>
          <button
            onClick={() => navigate('/chat')}
            className="bg-white text-indigo-600 hover:bg-indigo-50 font-bold py-4 px-10 rounded-full text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
          >
            Start Learning
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="flex-1 bg-gray-50 dark:bg-gray-900 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900 dark:text-gray-100">
            Everything You Need to Excel
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card hover:scale-105 transition-transform duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 text-indigo-600 dark:text-indigo-400">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <div className="card max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 gradient-text">
                Powered by Advanced AI
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Our AI tutor adapts to your learning style and provides personalized assistance 
                across multiple subjects including Mathematics, Programming, Physics, Chemistry, 
                Statistics, and more.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {['Mathematics', 'Programming', 'Database', 'Physics', 'Chemistry', 'Statistics'].map((subject) => (
                  <span
                    key={subject}
                    className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-600 dark:text-gray-400">
          <p>© 2026 AI-Powered Study Assistant. Built with React & OpenAI.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingHero;
