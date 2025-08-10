
'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { aiMockInterview } from '@/ai/flows/ai-mock-interview';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { generateImage } from '@/ai/flows/generate-image';
import { generateVideo } from '@/ai/flows/generate-video';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Send, Sparkles, User, Bot, Lightbulb, Video, Mic, BrainCircuit } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';

const setupSchema = z.object({
  jobDescription: z.string().min(50, 'Please provide a more detailed job description.'),
  resume: z.string().min(50, 'Please provide a more detailed resume.'),
});

const responseSchema = z.object({
  userResponse: z.string().min(10, 'Please provide a more detailed response.'),
});

type Message = {
  role: 'user' | 'ai' | 'feedback' | 'eye-contact' | 'vocal-confidence';
  content: string;
  audioUrl?: string;
};

export function MockInterview() {
  const [isSetup, setIsSetup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [interviewerVideoUrl, setInterviewerVideoUrl] = useState<string | null>(null);
  const [interviewState, setInterviewState] = useState({
    jobDescription: '',
    resume: '',
    currentQuestion: '',
  });
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const interviewerVideoRef = useRef<HTMLVideoElement>(null);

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

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.audioUrl && audioRef.current) {
      audioRef.current.src = lastMessage.audioUrl;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.error("Audio play failed", e));
      }

      if (interviewerVideoRef.current) {
        const videoPromise = interviewerVideoRef.current.play();
        if(videoPromise !== undefined) {
            videoPromise.catch(e => console.error("Video play failed", e));
        }
      }

      audioRef.current.onended = () => {
        if (interviewerVideoRef.current) {
          interviewerVideoRef.current.pause();
        }
      };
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
    setIsGenerating(true);

    try {
      toast({ title: 'Generating virtual interviewer...', description: 'This may take a minute. Please wait.' });
      const { imageUrl } = await generateImage({ prompt: "A photorealistic image of a professional interviewer, headshot, with a neutral office background." });
      
      try {
        const { videoUrl } = await generateVideo({ 
          imageUrl, 
          prompt: "Make the person in the image talk and blink their eyes, as if they are speaking on a video call." 
        });
        setInterviewerVideoUrl(videoUrl);
      } catch (e) {
        toast({
          variant: 'destructive',
          title: 'Asset Generation Error',
          description: 'Failed to generate the virtual interviewer. Please try again.',
        });
      }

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
      console.error('Error generating assets:', error);
      toast({
        variant: 'destructive',
        title: 'Asset Generation Error',
        description: 'Failed to generate the virtual interviewer. Please try again.',
      });
    } finally {
      setIsGenerating(false);
      setIsLoading(false);
    }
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
      
      const audioUrl = await generateAndPlayAudio(result.followUpQuestion);

      const feedbackMessage: Message = { role: 'feedback', content: result.feedback };
      const eyeContactMessage: Message = { role: 'eye-contact', content: result.eyeContactFeedback };
      const vocalConfidenceMessage: Message = { role: 'vocal-confidence', content: result.vocalConfidenceFeedback };
      const aiMessage: Message = { role: 'ai', content: result.followUpQuestion, audioUrl };

      setMessages((prev) => [...prev, feedbackMessage, eyeContactMessage, vocalConfidenceMessage, aiMessage]);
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
            Provide the job description and your resume to start. Our AI will then conduct a mock interview with you.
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
                {isGenerating ? 'Generating Interviewer...' : 'Start Interview'}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    );
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="flex flex-col gap-6 lg:order-2">
         <Card>
          <CardHeader>
            <CardTitle className="font-headline">Virtual Interviewer</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="relative aspect-video bg-muted rounded-md overflow-hidden border">
                {isGenerating && <Skeleton className="w-full h-full" />}
                {!isGenerating && interviewerVideoUrl && (
                    <video ref={interviewerVideoRef} src={interviewerVideoUrl} loop className="w-full h-full object-cover" muted />
                )}
             </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Video Feed</CardTitle>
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
                  Please allow camera access in your browser settings to use this feature.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
      <Card className="flex flex-col h-[80vh] lg:h-auto lg:max-h-[calc(100vh-12rem)] lg:order-1 lg:row-span-2">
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
                        'bg-blue-500 text-white': msg.role === 'eye-contact',
                        'bg-purple-500 text-white': msg.role === 'vocal-confidence'
                      }
                    )}
                  >
                    {msg.role === 'ai' && <BrainCircuit className="size-5" />}
                    {msg.role === 'feedback' && <Lightbulb className="size-5" />}
                    {msg.role === 'eye-contact' && <Video className="size-5" />}
                    {msg.role === 'vocal-confidence' && <Mic className="size-5" />}
                  </div>
                )}
                <div
                  className={cn('rounded-lg px-4 py-3 max-w-lg', {
                    'bg-primary text-primary-foreground': msg.role === 'user',
                    'bg-muted': msg.role !== 'user',
                  })}
                >
                  {msg.role === 'feedback' && <p className="font-bold mb-1 text-accent-foreground">Feedback:</p>}
                  {msg.role === 'eye-contact' && <p className="font-bold mb-1 text-blue-800">Eye Contact:</p>}
                  {msg.role === 'vocal-confidence' && <p className="font-bold mb-1 text-purple-800">Vocal Confidence:</p>}
                  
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
