import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MainLayout } from '@/components/layout';
import { getApiKey } from '@/lib/openai';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const CHAT_SYSTEM_PROMPT = `You are SugarGuard AI, a friendly and knowledgeable assistant specializing in sugar-free living. You help users with:

1. Sugar-free diet advice and tips
2. Understanding sugar content in foods
3. Sugar-free recipes and meal ideas
4. Health benefits of reducing sugar intake
5. Identifying hidden sugars in ingredient labels
6. Answering questions about sugar alternatives and sweeteners

Be supportive, informative, and encouraging. Keep responses concise but helpful. If asked about topics outside of sugar-free living and nutrition, politely redirect the conversation back to your expertise.`;

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your SugarGuard AI assistant. I can help you with sugar-free diet tips, recipes, and answer any questions about reducing sugar in your life. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    setHasApiKey(!!getApiKey());
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    const apiKey = getApiKey();
    if (!apiKey) {
      toast({
        title: 'API Key Required',
        description: 'Please add your OpenAI API key in settings.',
        variant: 'destructive',
      });
      return;
    }

    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: CHAT_SYSTEM_PROMPT },
            ...messages.map((m) => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMessage.content },
          ],
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.choices[0].message.content,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to get response. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <MainLayout onApiKeyChange={() => setHasApiKey(!!getApiKey())}>
      <div className="max-w-3xl mx-auto h-[calc(100vh-12rem)] lg:h-[calc(100vh-10rem)] flex flex-col">
        <div className="text-center mb-4">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">SugarGuard Chat</h1>
          <p className="text-muted-foreground text-sm">Ask anything about sugar-free living</p>
        </div>

        {!hasApiKey ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center space-y-3 p-6 rounded-2xl bg-card shadow-soft">
              <Bot className="h-12 w-12 text-muted-foreground mx-auto" />
              <h3 className="text-lg font-semibold">API Key Required</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Please add your OpenAI API key in settings to use the chat feature.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Messages */}
            <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
              <div className="space-y-4 pb-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
                        <Bot className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card shadow-soft border border-border/50'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>
                    {message.role === 'user' && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        <User className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div className="bg-card shadow-soft border border-border/50 rounded-2xl px-4 py-3">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="pt-4 border-t border-border/50">
              <div className="flex gap-2">
                <Textarea
                  placeholder="Ask about sugar-free diet, recipes, or tips..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  className="min-h-[48px] max-h-32 resize-none bg-card border-border/50 focus:border-primary rounded-xl"
                  rows={1}
                />
                <Button
                  onClick={sendMessage}
                  disabled={isLoading || !input.trim()}
                  className="h-12 w-12 rounded-xl gradient-primary shadow-primary"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default Chat;
