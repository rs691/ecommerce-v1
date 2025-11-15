'use client';

import { useState } from 'react';
import { Bot, User, CornerDownLeft, Loader2, Wand2, Compass, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { answerCustomDesignQuestions } from '@/ai/flows/answer-custom-design-questions';
import { provideAppNavigationAssistance } from '@/ai/flows/provide-app-navigation-assistance';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button
            className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg bg-accent hover:bg-accent/90 text-accent-foreground z-50"
            size="icon"
          >
            <Wand2 className="h-8 w-8" />
            <span className="sr-only">Open AI Assistant</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="w-full max-w-lg p-0 h-[70vh] flex flex-col">
            <DialogHeader className="p-6 pb-2">
                <DialogTitle className="flex items-center gap-2">
                    <Bot /> Woodlore AI Assistant
                </DialogTitle>
                <DialogDescription>
                    How can I help you today?
                </DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="navigate" className="flex-1 flex flex-col min-h-0">
                <TabsList className="mx-6">
                    <TabsTrigger value="navigate" className="gap-2"><Compass /> Navigate</TabsTrigger>
                    <TabsTrigger value="design" className="gap-2"><Wand2 /> Custom Designs</TabsTrigger>
                </TabsList>
                <TabsContent value="navigate" className="flex-1 flex flex-col min-h-0 mt-0">
                    <ChatPanel flow={provideAppNavigationAssistance} paramName="query" placeholder="e.g., 'How do I see my past orders?'" />
                </TabsContent>
                <TabsContent value="design" className="flex-1 flex flex-col min-h-0 mt-0">
                    <ChatPanel flow={answerCustomDesignQuestions} paramName="question" placeholder="e.g., 'What kind of wood can I choose?'" />
                </TabsContent>
            </Tabs>
        </DialogContent>
      </Dialog>
    </>
  );
}

interface ChatPanelProps {
  flow: (input: any) => Promise<any>;
  paramName: 'query' | 'question';
  placeholder: string;
}

function ChatPanel({ flow, paramName, placeholder }: ChatPanelProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        const currentInput = input;
        setInput('');
        setIsLoading(true);

        try {
            const flowInput = { [paramName]: currentInput };
            const result = await flow(flowInput);
            const content = 'answer' in result ? result.answer : result.instructions;

            const assistantMessage: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content };
            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            console.error("AI flow error:", error);
            const errorMessage: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="flex-1 flex flex-col p-6 pt-4 min-h-0">
            <ScrollArea className="flex-1 -mx-4 pr-4">
                <div className="px-4 space-y-4">
                    {messages.map(message => (
                        <div key={message.id} className={cn("flex items-start gap-3", message.role === 'user' ? 'justify-end' : 'justify-start')}>
                            {message.role === 'assistant' && <Bot className="h-6 w-6 text-primary flex-shrink-0 mt-1" />}
                            <Card className={cn("max-w-[85%]", message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                                <CardContent className="p-3 text-sm">
                                    <p className="whitespace-pre-wrap">{message.content}</p>
                                </CardContent>
                            </Card>
                            {message.role === 'user' && <User className="h-6 w-6 text-muted-foreground flex-shrink-0 mt-1" />}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start gap-3 justify-start">
                            <Bot className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                            <Card className="bg-muted">
                                <CardContent className="p-3 text-sm flex items-center gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Thinking...</span>
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </div>
            </ScrollArea>

            <form onSubmit={handleSendMessage} className="mt-4 flex items-center gap-2">
                <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={placeholder}
                    className="flex-1 resize-none"
                    rows={1}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage(e);
                        }
                    }}
                />
                <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                    <CornerDownLeft className="h-4 w-4" />
                </Button>
            </form>
        </div>
    )
}
