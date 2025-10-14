"use server";

import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

type LoginResult = 
  | { success: true; role: 'admin' | 'citizen'; redirectPath: string }
  | { success: false; error: string };

export async function handleLogin(credentials: z.infer<typeof loginSchema>): Promise<LoginResult> {
  const validatedCredentials = loginSchema.safeParse(credentials);

  if (!validatedCredentials.success) {
    return { success: false, error: "Invalid credentials format." };
  }

  const { email, password } = validatedCredentials.data;

  // Mock authentication logic
  if (email.toLowerCase() === 'admin@ecowise.com' && password === 'admin123') {
    return { success: true, role: 'admin', redirectPath: '/admin/dashboard' };
  }

  if (email.toLowerCase() === 'citizen@ecowise.com' && password === 'citizen123') {
    return { success: true, role: 'citizen', redirectPath: '/citizen/dashboard' };
  }
  
  if (email.toLowerCase() !== 'admin@ecowise.com' && email.includes('@ecowise.com')) {
     return { success: true, role: 'citizen', redirectPath: '/citizen/dashboard' };
  }


  return { success: false, error: "Invalid email or password." };
}
