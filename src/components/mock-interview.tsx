
'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { aiMockInterview } from '@/ai/flows/ai-mock-interview';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Send, Sparkles, User, Bot, Lightbulb, Video } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

const setupSchema = z.object({
  jobDescription: z.string().min(50, 'Please provide a more detailed job description.'),
  resume: z.string().min(50, 'Please provide a more detailed resume.'),
});

const responseSchema = z.object({
  userResponse: z.string().min(10, 'Please provide a more detailed response.'),
});

type Message = {
  role: 'user' | 'ai' | 'feedback' | 'eye-contact';
  content: string;
};

export function MockInterview() {
  const [isSetup, setIsSetup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [interviewState, setInterviewState] = useState({
    jobDescription: '',
    resume: '',
    currentQuestion: '',
  });
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };
    if (isSetup) {
      getCameraPermission();
    }
  }, [isSetup, toast]);

  const setupForm = useForm<z.infer<typeof setupSchema>>({
    resolver: zodResolver(setupSchema),
    defaultValues: { jobDescription: '', resume: '' },
  });

  const responseForm = useForm<z.infer<typeof responseSchema>>({
    resolver: zodResolver(responseSchema),
    defaultValues: { userResponse: '' },
  });

  async function handleSetup(values: z.infer<typeof setupSchema>) {
    setIsLoading(true);
    const firstQuestion = 'Tell me about yourself and why you are interested in this role.';
    setInterviewState({
      jobDescription: values.jobDescription,
      resume: values.resume,
      currentQuestion: firstQuestion,
    });
    setMessages([{ role: 'ai', content: firstQuestion }]);
    setIsSetup(true);
    setIsLoading(false);
  }

  async function handleResponse(values: z.infer<typeof responseSchema>) {
    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: values.userResponse };
    setMessages((prev) => [...prev, userMessage]);
    responseForm.reset();

    try {
      const result = await aiMockInterview({
        ...interviewState,
        userResponse: values.userResponse,
        interviewQuestion: interviewState.currentQuestion,
      });

      const feedbackMessage: Message = { role: 'feedback', content: result.feedback };
      const eyeContactMessage: Message = { role: 'eye-contact', content: result.eyeContactFeedback };
      const aiMessage: Message = { role: 'ai', content: result.followUpQuestion };
      setMessages((prev) => [...prev, feedbackMessage, eyeContactMessage, aiMessage]);
      setInterviewState((prev) => ({ ...prev, currentQuestion: result.followUpQuestion }));
    } catch (error) {
      console.error('Error in mock interview:', error);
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

  if (!isSetup) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Prepare for Your Interview</CardTitle>
          <CardDescription>
            First, provide the job description and your resume. Our AI will use this to conduct a realistic mock interview.
          </CardDescription>
        </CardHeader>
        <Form {...setupForm}>
          <form onSubmit={setupForm.handleSubmit(handleSetup)}>
            <CardContent className="space-y-4">
              <FormField
                control={setupForm.control}
                name="jobDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste the full job description here..." {...field} rows={8} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={setupForm.control}
                name="resume"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Resume</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste your resume here..." {...field} rows={8} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Start Interview
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Video Feed</CardTitle>
            <CardDescription>The AI will analyze your eye contact and body language.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video bg-muted rounded-md overflow-hidden border">
              <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted />
            </div>
            {hasCameraPermission === false && (
              <Alert variant="destructive" className="mt-4">
                <Video className="h-4 w-4" />
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                  Please allow camera access in your browser settings to use this feature. The video feed is for local analysis and is not recorded.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="flex flex-col h-[70vh]">
          <CardHeader>
              <CardTitle className="font-headline text-2xl">Mock Interview with Lynx</CardTitle>
              <CardDescription>Answer the questions to the best of your ability to get feedback.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4 overflow-y-auto pr-6">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={cn('flex items-start gap-3', {
                  'justify-end': msg.role === 'user',
                })}
              >
                {msg.role !== 'user' && (
                  <div
                    className={cn(
                      'flex-shrink-0 size-8 rounded-full flex items-center justify-center',
                      {
                        'bg-primary text-primary-foreground': msg.role === 'ai',
                        'bg-accent text-accent-foreground': msg.role === 'feedback',
                        'bg-blue-500 text-white': msg.role === 'eye-contact',
                      }
                    )}
                  >
                    {msg.role === 'ai' && <Bot className="size-5" />}
                    {msg.role === 'feedback' && <Lightbulb className="size-5" />}
                    {msg.role === 'eye-contact' && <Video className="size-5" />}
                  </div>
                )}
                <div
                  className={cn('rounded-lg px-4 py-3 max-w-lg', {
                    'bg-primary text-primary-foreground': msg.role === 'user',
                    'bg-muted': msg.role !== 'user',
                  })}
                >
                  {msg.role === 'feedback' && <p className="font-bold mb-2 text-accent-foreground">Feedback:</p>}
                  {msg.role === 'eye-contact' && <p className="font-bold mb-2 text-blue-800">Eye Contact:</p>}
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
          <div className='p-4 border-t'>
            <Form {...responseForm}>
              <form onSubmit={responseForm.handleSubmit(handleResponse)} className="flex items-start gap-4">
                <FormField
                  control={responseForm.control}
                  name="userResponse"
                  render={({ field }) => (
                    <FormItem className="flex-grow">
                      <FormControl>
                        <Textarea placeholder="Type your response here..." {...field} rows={2} disabled={isLoading} />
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
    </div>
  );
}

    