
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

type LoginStep = 'roleSelection' | 'credentials';

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [loginStep, setLoginStep] = useState<LoginStep>('roleSelection');
  const [selectedRole, setSelectedRole] = useState<'admin' | 'citizen' | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function onRoleSelect(role: 'admin' | 'citizen') {
    setSelectedRole(role);
    setLoginStep('credentials');
  }

  function handleCredentialsSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedRole) return;
    
    startTransition(async () => {
      const result = await handleLogin({ role: selectedRole, username, password });
      if (result.success) {
        toast({
          title: "Login Successful",
          description: "Redirecting to language selection...",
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
  
  const handleBack = () => {
    setLoginStep('roleSelection');
    setSelectedRole(null);
    setUsername('');
    setPassword('');
  }

  return (
    <Card>
      <CardContent className="p-6">
        {loginStep === 'roleSelection' ? (
          <div className="space-y-4">
              <Button 
                  className="w-full" 
                  disabled={isPending}
                  onClick={() => onRoleSelect('admin')}
              >
                <UserCog className="mr-2 h-4 w-4" />
                Sign in as Administrator
              </Button>
              <Button 
                  variant="secondary"
                  className="w-full" 
                  disabled={isPending}
                  onClick={() => onRoleSelect('citizen')}
              >
                 <User className="mr-2 h-4 w-4" />
                Sign in as Citizen
              </Button>
          </div>
        ) : (
          <form onSubmit={handleCredentialsSubmit} className="space-y-4">
             <div className="flex items-center mb-4">
                <Button variant="ghost" size="icon" onClick={handleBack} className="mr-2 h-8 w-8">
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <h2 className="text-lg font-semibold">{selectedRole === 'admin' ? 'Administrator' : 'Citizen'} Sign In</h2>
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
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (selectedRole === 'admin' ? <UserCog className="mr-2 h-4 w-4" /> : <User className="mr-2 h-4 w-4" />)}
              Sign In
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
