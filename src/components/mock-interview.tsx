
'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { aiMockInterview } from '@/ai/flows/ai-mock-interview';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Send, Sparkles, User, Bot, Lightbulb, Mic, BrainCircuit, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const setupSchema = z.object({
  jobDescription: z.string().min(50, 'Please provide a more detailed job description.'),
  resume: z.string().min(50, 'Please provide a more detailed resume.'),
});

const responseSchema = z.object({
  userResponse: z.string().min(10, 'Please provide a more detailed response.'),
});

type Message = {
  role: 'user' | 'ai' | 'feedback' | 'vocal-confidence' | 'eye-contact';
  content: string;
  audioUrl?: string;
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
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isSetup) {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({video: true});
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
          setHasCameraPermission(true);
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings for eye contact feedback.',
          });
        }
      };
      getCameraPermission();
    }
  }, [isSetup, toast]);

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.audioUrl && audioRef.current) {
      audioRef.current.src = lastMessage.audioUrl;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.error("Audio play failed", e));
      }
    }
  }, [messages]);


  const setupForm = useForm<z.infer<typeof setupSchema>>({
    resolver: zodResolver(setupSchema),
    defaultValues: { jobDescription: '', resume: '' },
  });

  const responseForm = useForm<z.infer<typeof responseSchema>>({
    resolver: zodResolver(responseSchema),
    defaultValues: { userResponse: '' },
  });

  const generateAndPlayAudio = async (text: string) => {
    try {
      const { audio } = await textToSpeech({ text });
      return audio;
    } catch (error) {
      console.error('Error generating audio:', error);
      toast({
        variant: 'destructive',
        title: 'Audio Error',
        description: 'Failed to generate audio for the question.',
      });
      return undefined;
    }
  }

  async function handleSetup(values: z.infer<typeof setupSchema>) {
    setIsLoading(true);
    try {
      const firstQuestion = 'Tell me about yourself and why you are interested in this role.';
      const audioUrl = await generateAndPlayAudio(firstQuestion);

      setInterviewState({
        jobDescription: values.jobDescription,
        resume: values.resume,
        currentQuestion: firstQuestion,
      });

      setMessages([{ role: 'ai', content: firstQuestion, audioUrl }]);
      setIsSetup(true);
    } catch(error) {
      console.error('Error starting interview:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to start the interview. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const captureFrame = (): string | undefined => {
    if (!hasCameraPermission || !videoRef.current) {
      return undefined;
    }
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg');
  };

  async function handleResponse(values: z.infer<typeof responseSchema>) {
    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: values.userResponse };
    setMessages((prev) => [...prev, userMessage]);
    responseForm.reset();

    try {
      const photoDataUri = captureFrame();

      const result = await aiMockInterview({
        ...interviewState,
        userResponse: values.userResponse,
        interviewQuestion: interviewState.currentQuestion,
        photoDataUri,
      });
      
      const audioUrl = await generateAndPlayAudio(result.followUpQuestion);

      const feedbackMessage: Message = { role: 'feedback', content: result.feedback };
      const vocalConfidenceMessage: Message = { role: 'vocal-confidence', content: result.vocalConfidenceFeedback };
      const eyeContactMessage: Message = { role: 'eye-contact', content: result.eyeContactFeedback };
      const aiMessage: Message = { role: 'ai', content: result.followUpQuestion, audioUrl };

      const newMessages = [feedbackMessage, vocalConfidenceMessage];
      if (hasCameraPermission) {
        newMessages.push(eyeContactMessage);
      }
      newMessages.push(aiMessage);

      setMessages((prev) => [...prev, ...newMessages]);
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
            Provide the job description and your resume to start. Our AI will then conduct a mock interview with you, providing feedback on your answers, vocal tone, and eye contact.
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
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className='font-headline text-2xl'>Your Camera</CardTitle>
        </CardHeader>
        <CardContent>
          <div className='aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center'>
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
          </div>
          {!hasCameraPermission && (
            <Alert variant="destructive" className='mt-4'>
              <AlertTitle>Camera Access Required</AlertTitle>
              <AlertDescription>
                Please allow camera access to get feedback on your eye contact.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      <Card className="flex flex-col h-[80vh]">
          <CardHeader>
              <CardTitle className="font-headline text-2xl">Mock Interview</CardTitle>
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
                        'bg-purple-500 text-white': msg.role === 'vocal-confidence',
                        'bg-blue-500 text-white': msg.role === 'eye-contact'
                      }
                    )}
                  >
                    {msg.role === 'ai' && <BrainCircuit className="size-5" />}
                    {msg.role === 'feedback' && <Lightbulb className="size-5" />}
                    {msg.role === 'vocal-confidence' && <Mic className="size-5" />}
                    {msg.role === 'eye-contact' && <Eye className="size-5" />}
                  </div>
                )}
                <div
                  className={cn('rounded-lg px-4 py-3 max-w-lg', {
                    'bg-primary text-primary-foreground': msg.role === 'user',
                    'bg-muted': msg.role !== 'user',
                  })}
                >
                  {msg.role === 'feedback' && <p className="font-bold mb-1 text-accent-foreground">Feedback:</p>}
                  {msg.role === 'vocal-confidence' && <p className="font-bold mb-1 text-purple-800">Vocal Confidence:</p>}
                  {msg.role === 'eye-contact' && <p className="font-bold mb-1 text-blue-800">Eye Contact:</p>}
                  
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  
                  {msg.role === 'ai' && msg.audioUrl && (
                      <audio ref={audioRef} src={msg.audioUrl} className="hidden" />
                  )}
                </div>
                {msg.role === 'user' && (
                  <div className="flex-shrink-0 size-8 rounded-full flex items-center justify-center bg-secondary text-secondary-foreground">
                    <User className="size-5" />
                  </div>
                )}
              </div>
            ))}
             {isLoading && messages.length > 0 && (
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
