"use client";

import { useFormStatus } from "react-dom";
import { handleConsultation } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useRef, useState, useActionState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        "Get AI-Powered Recommendations"
      )}
    </Button>
  );
}

export function Consultation() {
  const initialState = { success: false, message: "", data: null };
  const [state, formAction] = useActionState(handleConsultation, initialState);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        setDialogOpen(true);
        formRef.current?.reset();
      } else {
        toast({
          variant: "destructive",
          title: "An Error Occurred",
          description: state.message,
        });
      }
    }
  }, [state, toast]);

  return (
    <>
      <section id="consultation" className="py-16 md:py-24 bg-background">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
              Ready to Elevate Your Business?
            </h2>
            <p className="text-lg text-muted-foreground">
              Our experts are here to help you design the perfect cloud architecture for your needs. Submit your requirements and get an instant, AI-powered analysis to start the conversation.
            </p>
            <p className="text-lg text-muted-foreground">
              We&apos;ll provide a preliminary recommendation and then follow up with a personalized consultation to dive deeper into your unique challenges and goals.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Request a Consultation</CardTitle>
              <CardDescription>
                Fill out the form below for an instant analysis of your needs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} action={formAction} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input id="email" name="email" type="email" placeholder="john@company.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" name="company" placeholder="Innovate Inc." required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="requirements">Business Requirements</Label>
                  <Textarea
                    id="requirements"
                    name="requirements"
                    placeholder="Describe your project, technical needs, scalability goals, etc. (min. 50 characters)"
                    required
                    minLength={50}
                    rows={6}
                  />
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline">Your AI Consultation Summary</DialogTitle>
            <DialogDescription>
              Based on your requirements, here is our initial analysis. An expert will be in touch shortly to discuss these recommendations in detail.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4 max-h-[70vh] overflow-y-auto pr-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg text-primary">Consultation Summary</h3>
              <p className="text-muted-foreground prose-p:my-2 prose-p:leading-relaxed">{state.data?.summary}</p>
            </div>
            <Separator />
            <div className="space-y-2">
              <h3 className="font-semibold text-lg text-primary">Recommended Solutions</h3>
              <div className="text-muted-foreground prose prose-sm max-w-none prose-p:my-2 prose-ul:list-disc prose-ul:ml-4 prose-li:my-1">
                {state.data?.recommendations}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
