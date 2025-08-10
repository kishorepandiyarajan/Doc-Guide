
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { chat } from '@/ai/flows/chatbot';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Send, User, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

type Message = {
  role: 'user' | 'ai';
  content: string;
};

export function Chatbot() {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      content: "Hello! I'm Lynx, the Unlock Pathways AI assistant. How can I help you today?",
    },
  ]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { message: '' },
  });

  async function handleSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: values.message };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    try {
      const result = await chat({ message: values.message });
      const aiMessage: Message = { role: 'ai', content: result.response };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error in chatbot:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An AI error occurred. Please try again.',
      });
      setMessages((prev) => prev.slice(0, -1)); // Remove user message on error
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="flex flex-col h-[70vh]">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Chat with Lynx</CardTitle>
        <CardDescription>Chat with our AI assistant to get your questions answered.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4 overflow-y-auto pr-6">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={cn('flex items-start gap-3', {
              'justify-end': msg.role === 'user',
            })}
          >
            {msg.role === 'ai' && (
              <div className="flex-shrink-0 size-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
                <Bot className="size-5" />
              </div>
            )}
            <div
              className={cn('rounded-lg px-4 py-3 max-w-lg', {
                'bg-primary text-primary-foreground': msg.role === 'user',
                'bg-muted': msg.role === 'ai',
              })}
            >
              <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
            </div>
            {msg.role === 'user' && (
              <div className="flex-shrink-0 size-8 rounded-full flex items-center justify-center bg-secondary text-secondary-foreground">
                <User className="size-5" />
              </div>
            )}
          </div>
        ))}
         {isLoading && (
            <div className="flex items-start gap-3">
                <div className="flex-shrink-0 size-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
                    <Bot className="size-5" />
                </div>
                <div className="rounded-lg px-4 py-3 max-w-lg bg-muted">
                    <Loader2 className="size-5 animate-spin" />
                </div>
            </div>
        )}
      </CardContent>
      <div className="p-4 border-t">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="flex items-start gap-4">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Textarea
                      placeholder="Type your message here..."
                      {...field}
                      rows={2}
                      disabled={isLoading}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          form.handleSubmit(handleSubmit)();
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} size="icon" className="shrink-0 mt-2">
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </form>
        </Form>
      </div>
    </Card>
  );
}
