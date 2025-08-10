import { Chatbot } from "@/components/chatbot";

export default function ChatbotPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold">AI Chatbot</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Have a question? Ask our AI assistant.
        </p>
      </header>
      <main>
        <Chatbot />
      </main>
    </div>
  );
}
