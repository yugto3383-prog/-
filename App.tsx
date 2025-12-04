import React, { useState } from 'react';
import AvatarCanvas from './components/AvatarCanvas';
import Controls from './components/Controls';
import { ColorTheme, AvatarExpression, ChatMessage } from './types';
import { sendMessageToGemini } from './services/geminiService';

const App: React.FC = () => {
  const [theme, setTheme] = useState<ColorTheme>(ColorTheme.AURORA);
  const [expression, setExpression] = useState<AvatarExpression>(AvatarExpression.NEUTRAL);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async (message: string) => {
    // 1. Add user message
    const newHistory = [...chatHistory, { role: 'user', text: message } as ChatMessage];
    setChatHistory(newHistory);
    setIsTyping(true);

    // 2. Temporarily set expression to thinking
    const previousExpression = expression;
    setExpression(AvatarExpression.THINKING);

    // 3. Call Gemini
    const response = await sendMessageToGemini(newHistory, message);

    // 4. Update state with response
    setIsTyping(false);
    setChatHistory([...newHistory, { role: 'model', text: response.text }]);
    
    // 5. Update expression based on AI sentiment
    setExpression(response.suggestedExpression || previousExpression);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-50 selection:bg-cyan-100 selection:text-cyan-900">
      
      {/* Background ambience */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-100/50 rounded-full blur-[120px]" />
         <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-100/50 rounded-full blur-[120px]" />
      </div>

      {/* Main Avatar Stage */}
      <main className="absolute inset-0 z-10 flex flex-col items-center justify-center">
        <div className="flex-1 w-full max-w-4xl flex items-center justify-center p-8">
          <AvatarCanvas 
            expression={expression} 
            theme={theme} 
          />
        </div>
        
        {/* Placeholder for visual balance so avatar isn't too low */}
        <div className="h-32 w-full shrink-0 md:hidden" />
      </main>

      {/* Floating Controls & Chat */}
      <Controls 
        currentTheme={theme}
        setTheme={setTheme}
        currentExpression={expression}
        setExpression={setExpression}
        chatHistory={chatHistory}
        onSendMessage={handleSendMessage}
        isTyping={isTyping}
      />

    </div>
  );
};

export default App;
