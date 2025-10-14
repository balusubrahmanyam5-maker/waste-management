"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, UserCog, User } from "lucide-react";
import { handleLogin } from "../actions";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  function onLogin(role: 'admin' | 'citizen') {
    startTransition(async () => {
      const result = await handleLogin({ role });
      if (result.success) {
        toast({
          title: "Login Successful",
          description: "Redirecting to your dashboard...",
        });
        router.push(result.redirectPath);
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: result.error,
        });
      }
    });
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
            <Button 
                className="w-full" 
                disabled={isPending}
                onClick={() => onLogin('admin')}
            >
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserCog className="mr-2 h-4 w-4" />}
              Sign in as Administrator
            </Button>
            <Button 
                variant="secondary"
                className="w-full" 
                disabled={isPending}
                onClick={() => onLogin('citizen')}
            >
               {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <User className="mr-2 h-4 w-4" />}
              Sign in as Citizen
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
