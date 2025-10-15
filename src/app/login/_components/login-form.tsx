
"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, UserCog, User, ArrowLeft } from "lucide-react";
import { handleLogin } from "../actions";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [loginStep, setLoginStep] = useState<'roleSelection' | 'adminCredentials'>('roleSelection');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function onLogin(role: 'admin' | 'citizen') {
    if (role === 'admin') {
      setLoginStep('adminCredentials');
      return;
    }
    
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

  function handleAdminLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
     startTransition(async () => {
      const result = await handleLogin({ role: 'admin', username, password });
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
        {loginStep === 'roleSelection' ? (
          <div className="space-y-4">
              <Button 
                  className="w-full" 
                  disabled={isPending}
                  onClick={() => onLogin('admin')}
              >
                <UserCog className="mr-2 h-4 w-4" />
                Sign in as Administrator
              </Button>
              <Button 
                  variant="secondary"
                  className="w-full" 
                  disabled={isPending}
                  onClick={() => onLogin('citizen')}
              >
                 <User className="mr-2 h-4 w-4" />
                Sign in as Citizen
              </Button>
          </div>
        ) : (
          <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
             <div className="flex items-center mb-4">
                <Button variant="ghost" size="icon" onClick={() => setLoginStep('roleSelection')} className="mr-2 h-8 w-8">
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <h2 className="text-lg font-semibold">Administrator Sign In</h2>
            </div>
            <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                    id="username"
                    type="text"
                    placeholder="Enter any username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    disabled={isPending}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                    id="password"
                    type="password"
                    placeholder="Enter any password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isPending}
                />
            </div>
            <Button 
                type="submit"
                className="w-full" 
                disabled={isPending || !username || !password}
            >
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserCog className="mr-2 h-4 w-4" />}
              Sign In
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
